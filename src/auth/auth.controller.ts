import { Controller, Post, Req, Res, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Req() req: Request, @Res() res: Response) {
    // TODO: Replace with real OAuth2 login flow
    const user = { userId: '00000000-0000-0000-0000-000000000000', email: 'user@example.com' };
    const token = await this.authService.login(user);
    return res.status(HttpStatus.OK).json(token);
  }
}
