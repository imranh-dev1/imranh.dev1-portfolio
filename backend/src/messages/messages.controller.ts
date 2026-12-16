import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { createMessageSchema } from './message.schemas.js';
import type { CreateMessageInput } from './message.schemas.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { JwtAuthGuard } from '../auth/auth.guard.js';

@Controller()
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('contact')
  create(@Body(new ZodValidationPipe(createMessageSchema)) body: CreateMessageInput) {
    return this.messagesService.create(body);
  }

  @Get('messages')
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.messagesService.findAll();
  }

  @Delete('messages/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.messagesService.remove(id);
  }
}
