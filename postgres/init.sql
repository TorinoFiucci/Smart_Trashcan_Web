CREATE EXTENSION IF NOT EXISTS timescaledb;

CREATE TABLE IF NOT EXISTS trashcans (
    id TEXT PRIMARY KEY,
    name TEXT,
    location_lat DOUBLE PRECISION,
    location_lon DOUBLE PRECISION,
    max_height_cm DOUBLE PRECISION,
    full_threshold_cm DOUBLE PRECISION
);

CREATE TABLE IF NOT EXISTS trashcan_metrics (
    time TIMESTAMPTZ NOT NULL,
    device_id TEXT NOT NULL REFERENCES trashcans(id),
    distance_cm DOUBLE PRECISION
);

-- Convert standard Postgres table into a TimescaleDB hypertable
SELECT create_hypertable('trashcan_metrics', 'time', if_not_exists => TRUE);

-- Insert mock data mapping physical traits and coordinates for the backend algorithms
INSERT INTO trashcans (id, name, location_lat, location_lon, max_height_cm, full_threshold_cm) VALUES
('01', 'Park Bin 1', 47.4979, 19.0402, 180.0, 5.0),
('02', 'Park Bin 2', 47.4980, 19.0405, 120.0, 4.0),
('03', 'Square Bin 1', 47.4985, 19.0410, 200.0, 5.0),
('04', 'Square Bin 2', 47.4986, 19.0412, 200.0, 5.0)
ON CONFLICT DO NOTHING;
