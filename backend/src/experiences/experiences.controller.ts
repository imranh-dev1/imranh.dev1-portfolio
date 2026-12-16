import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ExperiencesService } from './experiences.service.js';
import { createExperienceSchema, updateExperienceSchema } from './experience.schemas.js';
import type { CreateExperienceInput, UpdateExperienceInput } from './experience.schemas.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { JwtAuthGuard } from '../auth/auth.guard.js';

@Controller('experiences')
export class ExperiencesController {
  constructor(private readonly experiencesService: ExperiencesService) {}

  @Get()
  findAll() {
    return this.experiencesService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body(new ZodValidationPipe(createExperienceSchema)) body: CreateExperienceInput) {
    return this.experiencesService.create(body);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateExperienceSchema)) body: UpdateExperienceInput,
  ) {
    return this.experiencesService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.experiencesService.remove(id);
  }
}
