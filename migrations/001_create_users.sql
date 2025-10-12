-- Migration: Create users table
CREATE TABLE IF NOT EXISTS users (
  user_id UUID PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  oauth_provider VARCHAR(64),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
