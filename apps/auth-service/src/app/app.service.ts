import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AppService {
  constructor(private readonly jwtService: JwtService) {}

  login(credential: { username: string; password: string }) {
    if (credential.username === 'admin' && credential.password === 'password') {
      const payload = {
        sub: '123', // canonical JWT subject
        roles: ['admin'], // use array directly
      };

      const token = this.jwtService.sign(payload);
      return { token };
    }

    throw new UnauthorizedException('Invalid Credentials');
  }

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verify<{
        sub: string;
        roles: string[];
      }>(token);

      return {
        valid: true,
        user: {
          userId: decoded.sub,
          roles: decoded.roles,
        },
      };
    } catch {
      return {
        valid: false,
        user: null,
      };
    }
  }
}
