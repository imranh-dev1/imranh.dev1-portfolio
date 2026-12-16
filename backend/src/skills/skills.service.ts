import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateSkillInput, UpdateSkillInput } from './skill.schemas.js';

@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { order: 'asc' }, { createdAt: 'asc' }],
    });
    return { success: true, data: items };
  }

  async create(body: CreateSkillInput) {
    const item = await this.prisma.skill.create({ data: body as any });
    return { success: true, data: item, message: 'Skill created' };
  }

  async update(id: string, body: UpdateSkillInput) {
    const item = await this.prisma.skill.update({ where: { id }, data: body as any });
    return { success: true, data: item, message: 'Skill updated' };
  }

  async remove(id: string) {
    await this.prisma.skill.delete({ where: { id } });
    return { success: true, message: 'Skill deleted' };
  }
}
