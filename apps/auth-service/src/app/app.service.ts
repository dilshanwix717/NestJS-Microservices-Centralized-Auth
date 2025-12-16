import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AppService {
  constructor(private jwtService: JwtService) {}
  login(credential: { username: string; password: string }) {
    // 🛑 For demo: Hardcoded user, replace with DB logic in production
    if (credential.username === 'admin' && credential.password === 'password') {
      const payload = {
        sub: '123',
        username: credential.username,
        role: 'admin',
      };
      const token = this.jwtService.sign(payload);
      return { token };
    }
    throw new UnauthorizedException('Invalid Credentials');
  }

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verify(token);
      return { valid: true, userId: decoded.sub, role: decoded.role };
    } catch (err) {
      return { valid: false, userId: null, role: null };
    }
  }
}
