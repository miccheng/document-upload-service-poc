# Tasks: REST API for File Upload/Download to AWS S3

## Phase 1: Setup Tasks
- T001: Initialize NodeJS project and install dependencies (NestJS, AWS SDK, JWT, OAuth2, Vite, pg, MinIO SDK) [P]
- T002: Set up project structure as per plan.md (src/, files/, auth/, users/, database/, tests/) [P]
- T003: Configure environment variables for AWS S3, MinIO, Postgres, OAuth2, JWT [P]
- T004: Set up and run MinIO locally for S3-compatible storage [P]
- T005: Set up and run Postgres database locally [P]
- T006: Create database migrations for files and users tables [P]

## Phase 2: Foundational Tasks
- T007: Implement base NestJS app module and main entry point
- T008: Implement database connection and ORM setup for Postgres
- T009: Implement OAuth2 Authorization Code flow for login
- T010: Implement JWT token issuance and validation middleware
- T011: Implement user entity/model and service
- T012: Implement file entity/model and service

## Phase 3: User Story 1 - Upload a File (P1)
- T013: Implement file upload endpoint (POST /api/files) [US1]
- T014: Generate UUID for each upload and rename file to UUID + extension [US1]
- T015: Store file in S3/MinIO using UUID filename [US1]
- T016: Persist file metadata and S3 key in Postgres [US1]
- T017: Return UUID in upload response payload [US1]
- T018: Handle file size validation (max 50 MB) [US1]
- T019: Handle duplicate file names (no overwrite) [US1]
- T020: Return clear error messages for invalid upload requests [US1]
- T021: [Optional] Unit tests for upload logic (if requested)

## Phase 4: User Story 2 - Download a File (P2)
- T022: Implement file download endpoint (GET /api/files/{uuid}) [US2]
- T023: Fetch file metadata from Postgres by UUID [US2]
- T024: Retrieve file from S3/MinIO by UUID [US2]
- T025: Return file as download with correct content type and filename [US2]
- T026: Handle file not found and error cases [US2]
- T027: [Optional] Unit tests for download logic (if requested)

## Phase 5: User Story 3 - List and Delete Files (P3)
- T028: Implement list files endpoint (GET /api/files) [US3]
- T029: Implement delete file endpoint (DELETE /api/files/{uuid}) [US3]
- T030: Fetch all files for authenticated user from Postgres [US3]
- T031: Delete file from S3/MinIO and remove metadata from Postgres [US3]
- T032: Handle file not found and error cases for delete [US3]
- T033: [Optional] Unit tests for list and delete logic (if requested)

## Phase 6: Polish & Cross-Cutting Concerns
- T034: Ensure consistent API error handling and response formatting
- T035: Add OpenAPI (Swagger) documentation for all endpoints
- T036: Add environment-specific configuration for S3/MinIO and Postgres
- T037: Review and refactor code for maintainability and code quality
- T038: Update quickstart.md and documentation as needed

## Dependencies
- Setup and foundational tasks must be completed before any user story implementation.
- User stories are independent and can be implemented in order of priority (P1, P2, P3).

## Parallel Execution Examples
- T001-T006 can be done in parallel.
- Within each user story, tasks that touch different files (e.g., controller vs. service) can be parallelized (marked [P]).

## Implementation Strategy
- MVP: Complete all tasks for User Story 1 (Upload a File) for a working file upload API.
- Incrementally add download, list, and delete features in subsequent phases.

---

**Total tasks:** 38
- User Story 1: 9
- User Story 2: 6
- User Story 3: 6
- Setup/Foundational/Polish: 17
- Parallel opportunities: Setup (6), within stories (as marked)
- Each user story is independently testable as an increment.

**tasks.md ready for execution.**
