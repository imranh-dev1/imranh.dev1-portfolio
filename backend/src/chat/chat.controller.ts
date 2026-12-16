import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { chatMessageSchema } from './chat.schemas.js';
import type { ChatMessageInput } from './chat.schemas.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';

@Controller('chat')
export class ChatController {
  constructor(private readonly chat: ChatService) {}

  @Post()
  send(@Body(new ZodValidationPipe(chatMessageSchema)) body: ChatMessageInput) {
    return this.chat.send(body);
  }

  @Get('history')
  history(@Query('sessionId') sessionId: string) {
    return this.chat.history(sessionId || '');
  }
}
