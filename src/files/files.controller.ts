import { Controller, Post, UploadedFile, UseInterceptors, Body, Req, Res, HttpStatus, Get, Param, UseGuards, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { UploadFileDto } from './dto/upload-file.dto';
import { Request, Response } from 'express';

@Controller('files')
export class FilesController {
  private readonly logger = new Logger(FilesController.name);
  constructor(private readonly filesService: FilesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: any,
    @Body() body: UploadFileDto,
    @Req() req: Request,
    @Res() res: Response
  ) {
  this.logger.log('POST /files uploadFile called');
  // Validate file size (max 50MB)
    if (!file || file.size > 50 * 1024 * 1024) {
      return res.status(HttpStatus.BAD_REQUEST).json({ message: 'File is required and must be <= 50MB.' });
    }
    // TODO: Replace with real user ID from auth
    const userId = '00000000-0000-0000-0000-000000000000';
  const uuid = await this.filesService.uploadFile(file, userId);
  this.logger.log(`File uploaded: uuid=${uuid}`);
  return res.status(HttpStatus.CREATED).json({ uuid });
  }

  @Get(':uuid')
  @UseGuards(AuthGuard('jwt'))
  async downloadFile(
    @Param('uuid') uuid: string,
    @Res() res: Response
  ) {
  this.logger.log(`GET /files/${uuid} downloadFile called`);
  const fileStream = await this.filesService.downloadFile(uuid);
    if (!fileStream) {
  this.logger.warn(`File not found: uuid=${uuid}`);
  return res.status(HttpStatus.NOT_FOUND).json({ message: 'File not found' });
    }
    res.setHeader('Content-Type', fileStream.contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileStream.originalName}"`);
  this.logger.log(`File download started: uuid=${uuid}`);
  fileStream.stream.pipe(res);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async listFiles(@Req() req: Request, @Res() res: Response) {
    // TODO: Replace with real user ID from auth
    const userId = '00000000-0000-0000-0000-000000000000';
  this.logger.log('GET /files listFiles called');
  const files = await this.filesService.listFiles(userId);
  this.logger.log(`Files listed: count=${files.length}`);
  return res.status(HttpStatus.OK).json(files);
  }
}
