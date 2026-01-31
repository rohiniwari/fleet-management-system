# User Schema

Table Name: users

Columns:
- id (uuid, primary key)
- name (text)
- email (text, unique)
- password (text)
- role (customer | owner | driver)
- created_at (timestamp)

Constraints:
- Email must be unique
- Role must be valid

Relationships:
- A user can act as customer, owner, or driver
