import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileEntity } from './file.entity';
import { v4 as uuidv4 } from 'uuid';
import * as Minio from 'minio';

const minioClient = new Minio.Client({
  endPoint: process.env.S3_ENDPOINT?.replace('http://', '').replace('https://', '') || 'localhost',
  port: process.env.S3_ENDPOINT?.startsWith('https://') ? 443 : 9000,
  useSSL: process.env.S3_ENDPOINT?.startsWith('https://') || false,
  accessKey: process.env.S3_ACCESS_KEY || 'minioadmin',
  secretKey: process.env.S3_SECRET_KEY || 'minioadmin',
});
const bucket = process.env.S3_BUCKET || 'sdd-demo-files';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(FileEntity)
    private readonly fileRepository: Repository<FileEntity>,
  ) {}

  async uploadFile(file: any, userId: string): Promise<string> {
    // Generate UUID
    const uuid = uuidv4();
    // Extract extension
    const ext = file.originalname.split('.').pop();
    const storedFileName = `${uuid}${ext ? '.' + ext : ''}`;
    // Upload to MinIO/S3
    await minioClient.putObject(
      bucket,
      storedFileName,
      file.buffer,
      file.size,
      {
        'Content-Type': file.mimetype,
        'X-Amz-Meta-Original-Name': file.originalname,
      },
    );
    // Persist metadata in Postgres
    const entity = this.fileRepository.create({
      uuid,
      user_id: userId,
      original_file_name: file.originalname,
      stored_file_name: storedFileName,
      s3_key: storedFileName,
      size: file.size,
      content_type: file.mimetype,
      metadata: {},
    });
    await this.fileRepository.save(entity);
    return uuid;
  }

  async downloadFile(uuid: string): Promise<{stream: NodeJS.ReadableStream, contentType: string, originalName: string} | null> {
    const file = await this.fileRepository.findOneBy({ uuid });
    if (!file) return null;
    try {
      const stream = await minioClient.getObject(bucket, file.stored_file_name);
      return {
        stream,
        contentType: file.content_type || 'application/octet-stream',
        originalName: file.original_file_name,
      };
    } catch (err) {
      return null;
    }
  }

  async listFiles(userId: string): Promise<any[]> {
    const files = await this.fileRepository.find({ where: { user_id: userId } });
    return files.map(f => ({
      uuid: f.uuid,
      original_file_name: f.original_file_name,
      stored_file_name: f.stored_file_name,
      size: f.size,
      upload_date: f.upload_date,
      content_type: f.content_type,
    }));
  }
}
