-- General syntax for granting permissions
GRANT permission_name ON object_type object_name TO username;

-- Multiple permissions
GRANT permission1, permission2 ON object_type object_name TO username;

-- Remove permissions
REVOKE permission_name ON object_type object_name FROM username;

-- Multiple permissions
REVOKE permission1, permission2 ON object_type object_name FROM username;







Examples of permission names:

CONNECT, CREATE, USAGE, SELECT, INSERT, UPDATE, DELETE, ALL PRIVILEGES.

Remember:
- GRANT = give permission.
- REVOKE = remove permission.
- TO = recipient.
- FROM = user losing permission.






-- 1. Allow database connection
GRANT CONNECT ON DATABASE test_db TO tes2_user;

-- 2. Allow schema access and object creation
GRANT USAGE, CREATE ON SCHEMA public TO tes2_user;

-- 3. Allow CRUD on existing tables
GRANT SELECT, INSERT, UPDATE, DELETE
ON ALL TABLES IN SCHEMA public
TO tes2_user;

-- 4. Allow sequence operations
GRANT USAGE, SELECT, UPDATE
ON ALL SEQUENCES IN SCHEMA public
TO tes2_user;

-- 5. Set default privileges for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tes2_user;

-- 6. Set default privileges for future sequences
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO tes2_user;