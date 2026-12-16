import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { SkillsService } from './skills.service.js';
import { createSkillSchema, updateSkillSchema } from './skill.schemas.js';
import type { CreateSkillInput, UpdateSkillInput } from './skill.schemas.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  findAll() {
    return this.skillsService.findAll();
  }

  @Post()
  create(@Body(new ZodValidationPipe(createSkillSchema)) body: CreateSkillInput) {
    return this.skillsService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateSkillSchema)) body: UpdateSkillInput,
  ) {
    return this.skillsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.skillsService.remove(id);
  }
}
