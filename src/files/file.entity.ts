import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('files')
export class FileEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string = '';

  @Column()
  user_id: string = '';

  @Column()
  original_file_name: string = '';

  @Column()
  stored_file_name: string = '';

  @Column()
  s3_key: string = '';

  @Column('bigint')
  size: number = 0;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  upload_date: Date = new Date();

  @Column({ nullable: true })
  content_type?: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;
}
