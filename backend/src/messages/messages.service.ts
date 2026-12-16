import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMessageInput } from './message.schemas.js';

@Injectable()
export class MessagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(body: CreateMessageInput) {
    const item = await this.prisma.message.create({ data: body });
    return { success: true, data: item, message: 'Message sent successfully!' };
  }

  async findAll() {
    const items = await this.prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return { success: true, data: items };
  }

  async remove(id: string) {
    await this.prisma.message.delete({ where: { id } });
    return { success: true, message: 'Message deleted' };
  }
}
