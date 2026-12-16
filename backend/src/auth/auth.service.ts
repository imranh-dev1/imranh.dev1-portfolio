import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import type { LoginInput, ChangePasswordInput } from './auth.schemas.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  private sign(payload: { sub: string; email: string; role: string }) {
    return this.jwt.signAsync(payload, {
      secret: this.config.get<string>('JWT_SECRET') || 'portfolio-secret-change-me',
      expiresIn: '7d',
    });
  }

  async login(input: LoginInput) {
    const admin = await this.prisma.admin.findUnique({ where: { email: input.email.toLowerCase() } });
    if (!admin || !admin.isActive) {
      throw new UnauthorizedException({ success: false, message: 'Invalid email or password' });
    }
    const ok = await bcrypt.compare(input.password, admin.password);
    if (!ok) throw new UnauthorizedException({ success: false, message: 'Invalid email or password' });

    const token = await this.sign({ sub: admin.id, email: admin.email, role: admin.role });
    return {
      token,
      user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    };
  }

  async me(userId: string) {
    const admin = await this.prisma.admin.findUnique({ where: { id: userId } });
    if (!admin) throw new UnauthorizedException({ success: false, message: 'Unauthorized' });
    return { success: true, data: { id: admin.id, name: admin.name, email: admin.email, role: admin.role } };
  }

  async changePassword(userId: string, input: ChangePasswordInput) {
    const admin = await this.prisma.admin.findUnique({ where: { id: userId } });
    if (!admin) throw new UnauthorizedException({ success: false, message: 'Unauthorized' });

    const ok = await bcrypt.compare(input.currentPassword, admin.password);
    if (!ok) throw new BadRequestException({ success: false, message: 'Current password is incorrect' });

    const hashed = await bcrypt.hash(input.newPassword, 10);
    await this.prisma.admin.update({ where: { id: userId }, data: { password: hashed } });
    return { success: true, message: 'Password changed successfully' };
  }
}
