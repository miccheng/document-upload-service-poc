import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(private readonly jwtService: JwtService) {}

  async validateUser(payload: any): Promise<any> {
    this.logger.log(`Validating user from JWT payload: ${JSON.stringify(payload)}`);
    // TODO: Implement user validation logic
    return { userId: payload.sub, email: payload.email };
  }

  async login(user: any) {
    this.logger.log(`Logging in user: ${user.email}`);
    const payload = { sub: user.userId, email: user.email };
    const token = this.jwtService.sign(payload);
    this.logger.log(`JWT issued for user: ${user.email}`);
    return {
      access_token: token,
    };
  }
}
