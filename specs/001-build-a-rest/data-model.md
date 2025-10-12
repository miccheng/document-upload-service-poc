# Data Model: REST API for File Upload/Download to AWS S3

## Entities

### File
- **uuid**: string (primary key, unique, generated on upload)
- **user_id**: string (owner of the file)
- **original_file_name**: string (user-supplied file name, including extension)
- **stored_file_name**: string (UUID + extension, used as S3 key)
- **s3_key**: string (full S3 object key, matches stored_file_name)
- **size**: integer (bytes)
- **upload_date**: datetime
- **content_type**: string (MIME type)
- **metadata**: object (optional, additional info)

### User
- **user_id**: string (primary key)
- **email**: string
- **oauth_provider**: string (if applicable)
- **created_at**: datetime

## Relationships
- Each File is owned by one User (user_id foreign key)

## Validation Rules
- File size must not exceed 50 MB
- File extension must be preserved in stored_file_name
- uuid must be unique for each file
- s3_key must match stored_file_name
- Only authenticated users can upload, list, download, or delete files

## State Transitions
- On upload: generate UUID, rename file to UUID + extension, persist metadata in DB, upload to S3, return UUID
- On delete: remove DB record, delete S3 object
- On download: fetch by UUID, retrieve S3 object
