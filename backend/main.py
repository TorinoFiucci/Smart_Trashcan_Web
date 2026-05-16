from fastapi import FastAPI, HTTPException, Request
from database import get_db_pool
import services
from datetime import datetime
import asyncpg

app = FastAPI(title="Büdipest API")

import asyncio

@app.on_event("startup")
async def startup():
    for _ in range(20):
        try:
            app.state.pool = await get_db_pool()
            return
        except Exception:
            await asyncio.sleep(2)
    raise Exception("DB Connection Failed after 40 seconds")

@app.on_event("shutdown")
async def shutdown():
    await app.state.pool.close()

@app.post("/api/trashcans")
async def register_trashcan(request: Request):
    data = await request.json()
    query = """
    INSERT INTO trashcans (id, name, location_lat, location_lon, max_height_cm, full_threshold_cm)
    VALUES ($1, $2, $3, $4, $5, $6)
    """
    try:
        await request.app.state.pool.execute(
            query, 
            data['id'], data['name'], float(data['location_lat']), 
            float(data['location_lon']), float(data['max_height_cm']), float(data['full_threshold_cm'])
        )
        return {"message": "Success"}
    except asyncpg.exceptions.UniqueViolationError:
        raise HTTPException(status_code=400, detail="Trashcan ID already exists")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.put("/api/trashcans/{id}")
async def update_trashcan(id: str, request: Request):
    data = await request.json()
    try:
        query = """
        UPDATE trashcans 
        SET name=$1, location_lat=$2, location_lon=$3, max_height_cm=$4, full_threshold_cm=$5
        WHERE id=$6
        """
        result = await request.app.state.pool.execute(
            query, data['name'], float(data['location_lat']), 
            float(data['location_lon']), float(data['max_height_cm']), float(data['full_threshold_cm']), id
        )
        if result == "UPDATE 0":
            raise HTTPException(status_code=404, detail="Trashcan not found")
        return {"message": "Success"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/trashcans/{id}")
async def delete_trashcan(id: str, request: Request):
    try:
        await request.app.state.pool.execute("DELETE FROM trashcan_metrics WHERE device_id = $1", id)
        result = await request.app.state.pool.execute("DELETE FROM trashcans WHERE id = $1", id)
        if result == "DELETE 0":
            raise HTTPException(status_code=404, detail="Trashcan not found")
        return {"message": "Success"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/trashcans")
async def get_all_trashcans(request: Request):
    query = """
    SELECT t.id, t.name, t.location_lat, t.location_lon, t.max_height_cm, t.full_threshold_cm,
           (SELECT distance_cm FROM trashcan_metrics WHERE device_id = t.id ORDER BY time DESC LIMIT 1) as current_distance,
           (SELECT time FROM trashcan_metrics WHERE device_id = t.id ORDER BY time DESC LIMIT 1) as last_updated
    FROM trashcans t
    """
    records = await request.app.state.pool.fetch(query)
    return [dict(r) for r in records]

@app.get("/api/trashcans/{device_id}/history")
async def get_history(device_id: str, request: Request, hours: int = 24):
    query = """
    SELECT time, distance_cm 
    FROM trashcan_metrics 
    WHERE device_id = $1 AND time > NOW() - INTERVAL '1 hour' * $2
    ORDER BY time ASC
    """
    records = await request.app.state.pool.fetch(query, device_id, hours)
    return [dict(r) for r in records]

@app.get("/api/trashcans/{device_id}/prediction")
async def get_prediction(device_id: str, request: Request):
    # Predict exactly when distance approaches full threshold utilizing TimescaleDB linear regression
    query = """
    SELECT 
        regr_slope(distance_cm, extract(epoch from time)) as slope,
        regr_intercept(distance_cm, extract(epoch from time)) as intercept
    FROM trashcan_metrics 
    WHERE device_id = $1 AND time > NOW() - INTERVAL '24 hours';
    """
    row = await request.app.state.pool.fetchrow(query, device_id)
    if not row or row['slope'] is None:
        raise HTTPException(status_code=404, detail="Not enough data for prediction")
    
    slope = row['slope']
    intercept = row['intercept']
    
    t_query = "SELECT full_threshold_cm FROM trashcans WHERE id = $1"
    t_row = await request.app.state.pool.fetchrow(t_query, device_id)
    if not t_row:
        raise HTTPException(status_code=404, detail="Trashcan not found")
        
    threshold = t_row['full_threshold_cm']
    
    # A positive or zero slope means the distance is growing/constant (e.g emptying or static)
    if slope >= 0:
        return {"predicted_full_timestamp": None, "message": "Trashcan is not filling up currently.", "slope": slope}
        
    # threshold = slope * X + intercept => X = (threshold - intercept) / slope
    predicted_epoch = (threshold - intercept) / slope
    
    return {
        "device_id": device_id,
        "predicted_full_timestamp": int(predicted_epoch),
        "predicted_full_datetime": datetime.utcfromtimestamp(predicted_epoch).isoformat(),
        "slope": slope,
        "intercept": intercept,
        "threshold": threshold
    }

@app.get("/api/routes/optimize")
async def get_optimized_route(request: Request):
    query = """
    SELECT t.id, t.name, t.location_lat, t.location_lon, t.max_height_cm, t.full_threshold_cm,
           (SELECT distance_cm FROM trashcan_metrics WHERE device_id = t.id ORDER BY time DESC LIMIT 1) as current_distance
    FROM trashcans t
    """
    bins = await request.app.state.pool.fetch(query)
    
    # Identify bins within 10cm of the threshold
    full_bins = [dict(b) for b in bins if b['current_distance'] is not None and b['current_distance'] <= (b['full_threshold_cm'] + 10)]
    
    if not full_bins:
        return {"route": [], "message": "No trashcans require collection directly."}
        
    optimized_route = services.optimize_route_local(full_bins)
    
    return {"route": optimized_route}
