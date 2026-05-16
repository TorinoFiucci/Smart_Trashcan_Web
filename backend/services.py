import math

def calculate_distance(lat1, lon1, lat2, lon2):
    # Simple Euclidean distance proxy for local scale routing (like inside parks/squares)
    # Returns distance squared for relative comparisons without float square root overhead.
    return (lat1 - lat2)**2 + (lon1 - lon2)**2

def optimize_route_local(trashcans):
    """
    Uses a simple Nearest Neighbor algorithm which acts as a Traveling Salesperson solution.
    This works excellently for off-road routing like park pathways.
    """
    if not trashcans:
        return []
    
    unvisited = list(trashcans)
    # Start route from the first required bin (or this could be changed to the depot/truck location)
    current = unvisited.pop(0)
    route = [current]
    
    while unvisited:
        # Find the absolute nearest neighbor directly via Euclidean math
        nearest = min(unvisited, key=lambda t: calculate_distance(
            current['location_lat'], current['location_lon'],
            t['location_lat'], t['location_lon']
        ))
        route.append(nearest)
        unvisited.remove(nearest)
        current = nearest
        
    return route
