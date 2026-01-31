# Vehicle Schema

Table Name: vehicles

Columns:
- id (uuid, primary key)
- name (text)
- registration_number (text, unique)
- allowed_passengers (integer)
- isAvailable (boolean, default true)
- driver_id (uuid, nullable)
- rate_per_km (numeric)
- owner_id (uuid)
- created_at (timestamp)

Constraints:
- Registration number must be unique
- Only owners can create vehicles

Relationships:
- One owner can have many vehicles
- One driver can be assigned to one vehicle
