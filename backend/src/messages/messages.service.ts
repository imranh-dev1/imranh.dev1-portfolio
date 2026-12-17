import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsService } from '../common/notifications.service.js';
import type { CreateMessageInput } from './message.schemas.js';

@Injectable()
export class MessagesService {
  private readonly logger = new Logger(MessagesService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(body: CreateMessageInput) {
    const item = await this.prisma.message.create({ data: body });

    // Save to DB first (source of truth). Email notification/reply is best-effort.
    void this.notifications.notifyContactMessage(body).catch((error: unknown) => {
      this.logger.error('Contact message saved but notification flow failed', error as Error);
    });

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
