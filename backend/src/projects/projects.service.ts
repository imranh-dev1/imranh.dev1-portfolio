import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateProjectInput, UpdateProjectInput } from './project.schemas.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findPublished() {
    const items = await this.prisma.project.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    return { success: true, data: items };
  }

  async findAll() {
    const items = await this.prisma.project.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    return { success: true, data: items };
  }

  async findOne(id: string) {
    const item = await this.prisma.project.findUnique({ where: { id } });
    if (!item) throw new NotFoundException({ success: false, statusCode: 404, message: 'Project not found' });
    return { success: true, data: item };
  }

  async create(body: CreateProjectInput) {
    const item = await this.prisma.project.create({
      data: {
        ...body,
        techStack: body.technologies ?? [],
        stats: body.stats ?? undefined,
      } as any,
    });
    return { success: true, data: item, message: 'Project created' };
  }

  async update(id: string, body: UpdateProjectInput) {
    await this.findOne(id);
    const item = await this.prisma.project.update({
      where: { id },
      data: {
        ...body,
        ...(body.technologies ? { techStack: body.technologies } : {}),
      } as any,
    });
    return { success: true, data: item, message: 'Project updated' };
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.project.delete({ where: { id } });
    return { success: true, message: 'Project deleted' };
  }
}
