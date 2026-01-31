# Trip Schema

Table Name: trips

Columns:
- id (uuid, primary key)
- customer_id (uuid)
- vehicle_id (uuid)
- start_date (date)
- end_date (date)
- location (text)
- distance_km (numeric)
- passengers (integer)
- tripCost (numeric, default 0)
- isCompleted (boolean, default false)
- created_at (timestamp)

Constraints:
- Passengers must not exceed vehicle capacity
- Vehicle must be available for trip creation

Relationships:
- One customer can create multiple trips
- One vehicle can be used for multiple trips
