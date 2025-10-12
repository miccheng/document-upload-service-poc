# Postgres Local Setup Guide

## Prerequisites
- Docker installed (recommended)

## Quick Start (Docker)

1. Pull the Postgres Docker image:
   ```sh
   docker pull postgres:15
   ```
2. Run Postgres server:
   ```sh
   docker run -d \
     -p 5432:5432 \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=postgres \
     -e POSTGRES_DB=sdd_demo \
     -v $(pwd)/pgdata:/var/lib/postgresql/data \
     --name sdd-demo-postgres \
     postgres:15
   ```
3. Connect using a client:
   - Host: `localhost`
   - Port: `5432`
   - User: `postgres`
   - Password: `postgres`
   - Database: `sdd_demo`

## Notes
- Data is stored in `./pgdata` (relative to your project root).
- Use the credentials as in `.env.example`.
