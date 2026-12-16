import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateExperienceInput, UpdateExperienceInput } from './experience.schemas.js';

@Injectable()
export class ExperiencesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.experience.findMany({
      orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    });
    return { success: true, data: items };
  }

  async create(body: CreateExperienceInput) {
    const item = await this.prisma.experience.create({ data: body as any });
    return { success: true, data: item, message: 'Experience created' };
  }

  async update(id: string, body: UpdateExperienceInput) {
    const item = await this.prisma.experience.update({ where: { id }, data: body as any });
    return { success: true, data: item, message: 'Experience updated' };
  }

  async remove(id: string) {
    await this.prisma.experience.delete({ where: { id } });
    return { success: true, message: 'Experience deleted' };
  }
}
