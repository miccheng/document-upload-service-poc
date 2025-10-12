-- Migration: Create files table
CREATE TABLE IF NOT EXISTS files (
  uuid UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(user_id),
  original_file_name VARCHAR(255) NOT NULL,
  stored_file_name VARCHAR(255) NOT NULL,
  s3_key VARCHAR(255) NOT NULL,
  size BIGINT NOT NULL,
  upload_date TIMESTAMP NOT NULL DEFAULT NOW(),
  content_type VARCHAR(128),
  metadata JSONB
);
