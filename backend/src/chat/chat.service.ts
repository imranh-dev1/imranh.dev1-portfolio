import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ChatMessageInput } from './chat.schemas.js';

type ChatMsg = { role: 'user' | 'assistant'; content: string; at: string };

function replyFor(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('project')) return "You can explore my projects in the Projects section. I’ve built full-stack apps like DevReview, Rent Nest, Hostel Hub and more. Want details about a specific one?";
  if (m.includes('skill') || m.includes('stack') || m.includes('tech')) return "I work with React, Next.js, TypeScript, Node.js/NestJS, PostgreSQL, Prisma, MongoDB and more. Check the Skills section for the full list.";
  if (m.includes('contact') || m.includes('hire') || m.includes('email')) return "You can reach me via the Contact form below, or email me at imranh.dev1@gmial.com.";
  if (m.includes('experience') || m.includes('work')) return "I’m a Front-End Developer at Softvence Agency and a Web Development Intern at Zidio Development. See the Experience section for details.";
  if (m.includes('hello') || m.includes('hi') || m.includes('hey')) return "Hi! I'm your portfolio assistant. Ask me about my projects, skills, or experience.";
  return "Thanks for your message! I'm a simple portfolio assistant. You can ask about my projects, skills, experience, or how to contact me.";
}

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async send(input: ChatMessageInput) {
    const now = new Date().toISOString();
    const userMsg: ChatMsg = { role: 'user', content: input.message, at: now };
    const botMsg: ChatMsg = { role: 'assistant', content: replyFor(input.message), at: new Date().toISOString() };

    const existing = await this.prisma.chatConversation.findUnique({ where: { sessionId: input.sessionId } });
    const prev = (existing?.messages as unknown as ChatMsg[] | null) || [];
    const messages = [...prev, userMsg, botMsg];

    await this.prisma.chatConversation.upsert({
      where: { sessionId: input.sessionId },
      update: { messages: messages as any, visitorName: input.visitorName ?? existing?.visitorName, visitorEmail: input.visitorEmail ?? existing?.visitorEmail },
      create: { sessionId: input.sessionId, visitorName: input.visitorName ?? null, visitorEmail: input.visitorEmail ?? null, messages: messages as any },
    });

    return { success: true, data: { reply: botMsg.content, messages } };
  }

  async history(sessionId: string) {
    const convo = await this.prisma.chatConversation.findUnique({ where: { sessionId } });
    return { success: true, data: (convo?.messages as unknown as ChatMsg[] | null) || [] };
  }
}
