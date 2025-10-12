# Implementation Plan: REST API for File Upload/Download to AWS S3

**Branch**: `001-build-a-rest` | **Date**: 2025-10-12 | **Spec**: [specs/001-build-a-rest/spec.md]
**Input**: Feature specification from `/specs/001-build-a-rest/spec.md`

## Summary

This feature delivers a secure REST API for uploading, downloading, listing, and deleting files using NodeJS and NestJS. Files are stored in AWS S3 with UUID-based keys, and all S3 keys and metadata are persisted in a Postgres database. Uploaded files are renamed to a UUID (with original extension preserved). Endpoints are protected with JWT tokens, and OAuth2 Authorization Code flow is used for login. The upload endpoint returns the UUID for client reference. File size is limited to 50 MB. For local testing, MinIO will be used as a mock S3 service.

## Technical Context

**Language/Version**: NodeJS (latest LTS)  
**Primary Dependencies**: NestJS, AWS SDK, JWT, OAuth2, Vite (unit testing)  
**Storage**: AWS S3 (files, production), MinIO (mock S3, local testing), Postgres (file/user metadata)  
**Testing**: Vite (unit), [integration: TBD]  
**Target Platform**: Linux server  
**Project Type**: Web backend API  
**Performance Goals**: Upload/download <50MB in <10s (95% of time), 100 concurrent users  
**Constraints**: Secure endpoints, JWT protection, OAuth2 login, file size ≤ 50 MB  
**Scale/Scope**: 100+ concurrent users, scalable

## Constitution Check

- Code Quality: All code must follow style guides, be documented, and reviewed.
- Testing Standards: Automated unit tests (Vite) required for all features; integration tests planned.
- User Experience Consistency: API responses and error messages must be consistent and clear.
- Performance Requirements: File operations must meet defined speed and concurrency targets.

**GATE: All constitution principles are satisfied by the plan.**

## Project Structure

```
specs/001-build-a-rest/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── openapi.yaml
├── checklists/
│   └── requirements.md
```

Source code (to be implemented):
```
src/
├── main.ts
├── app.module.ts
├── files/
│   ├── files.controller.ts
│   ├── files.service.ts
│   ├── files.module.ts
│   └── dto/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   └── strategies/
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.module.ts
│   └── dto/
├── database/
│   └── ...
```

tests/
├── contract/
├── integration/
├── unit/
```

**Structure Decision**: Single backend project with modular structure for files, auth, users, and database. All API contracts and documentation are maintained in the feature directory.
