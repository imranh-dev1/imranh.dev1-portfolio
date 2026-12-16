import { Body, Controller, Get, Post } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { createMessageSchema } from './message.schemas.js';
import type { CreateMessageInput } from './message.schemas.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';

@Controller()
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('contact')
  create(@Body(new ZodValidationPipe(createMessageSchema)) body: CreateMessageInput) {
    return this.messagesService.create(body);
  }

  @Get('messages')
  findAll() {
    return this.messagesService.findAll();
  }
}
