import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class UploadFileDto {
  @IsNotEmpty()
  @IsString()
  original_file_name: string;

  @IsNotEmpty()
  @IsNumber()
  size: number;

  @IsOptional()
  @IsString()
  content_type?: string;
}
