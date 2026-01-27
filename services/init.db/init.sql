CREATE DATABASE user_db;

CREATE USER user_service WITH PASSWORD 'password';

GRANT ALL PRIVILEGES ON DATABASE user_db TO user_service;

-- schema access (CRITICAL)
\c user_db
GRANT ALL PRIVILEGES ON SCHEMA public TO user_service;

-- future tables/sequences
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT ALL ON TABLES TO user_service;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT ALL ON SEQUENCES TO user_service;

