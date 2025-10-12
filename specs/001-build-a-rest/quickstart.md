# Quickstart: File Upload/Download API

## Prerequisites
- NodeJS (latest LTS)
- NestJS framework
- AWS account with S3 bucket (production)
- Postgres database
- OAuth2 provider credentials (for Authorization Code flow)
- MinIO for local S3 testing

## Setup
1. Clone the repository and checkout the `001-build-a-rest` branch.
2. Install dependencies: `npm install`
3. Configure environment variables:
   - AWS S3 credentials and bucket name (production) or MinIO endpoint/access keys (local)
   - Postgres connection string
   - OAuth2 client ID/secret, redirect URIs
   - JWT secret
4. Run database migrations to create the `files` and `users` tables.
5. Start MinIO locally for S3-compatible storage (if testing locally).
6. Start the server: `npm run start`

## Usage
- **Upload file:**
  - POST `/api/files` (multipart/form-data, field: `file`)
  - Returns: `{ uuid: "..." }`
- **Download file:**
  - GET `/api/files/{uuid}`
- **List files:**
  - GET `/api/files`
- **Delete file:**
  - DELETE `/api/files/{uuid}`

All endpoints require JWT authentication. Obtain a JWT by logging in via OAuth2 Authorization Code flow.

## Notes
- Uploaded files are renamed to a UUID with the original extension and stored in S3 (or MinIO locally).
- S3 keys and file metadata are persisted in Postgres.
- The upload endpoint returns the UUID for client reference.
- File size is limited to 50 MB per upload.
