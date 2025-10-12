# MinIO Local Setup Guide

## Prerequisites
- Docker installed (recommended)

## Quick Start (Docker)

1. Pull the MinIO Docker image:
   ```sh
   docker pull minio/minio
   ```
2. Run MinIO server:
   ```sh
   docker run -d \
     -p 9000:9000 \
     -p 9001:9001 \
     -e MINIO_ROOT_USER=minioadmin \
     -e MINIO_ROOT_PASSWORD=minioadmin \
     -v $(pwd)/minio/data:/data \
     --name minio \
     minio/minio server /data --console-address ":9001"
   ```
3. Access the MinIO console at [http://localhost:9001](http://localhost:9001) (user: minioadmin, password: minioadmin)
4. Create a bucket named `sdd-demo-files` (or as set in your `.env`)

## Notes
- The MinIO server will be available at `http://localhost:9000`.
- Use the credentials and endpoint as in `.env.example`.
- Data is stored in `./minio/data` (relative to your project root).
