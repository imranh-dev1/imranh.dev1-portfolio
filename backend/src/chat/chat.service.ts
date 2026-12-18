import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import type { ChatMessageInput } from "./chat.schemas.js";
import { ChatAiService, ChatAiError } from "./chat-ai.service.js";
import { answerFromDatabase, linksForQuestion } from "./chat-fallback.js";
import {
  PortfolioContextService,
  type PortfolioContext,
} from "./portfolio-context.service.js";
import type { ChatLink, ChatMode, ChatMsg, ChatSendResult } from "./chat.types.js";

function normaliseMessages(value: unknown): ChatMsg[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is ChatMsg => {
    if (typeof item !== "object" || item === null) return false;
    const candidate = item as Partial<ChatMsg>;
    return (
      (candidate.role === "user" || candidate.role === "assistant") &&
      typeof candidate.content === "string" &&
      typeof candidate.at === "string"
    );
  });
}

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly portfolioContext: PortfolioContextService,
    private readonly ai: ChatAiService,
  ) {}

  async send(input: ChatMessageInput): Promise<{ success: true; data: ChatSendResult }> {
    const userMsg: ChatMsg = {
      role: "user",
      content: input.message,
      at: new Date().toISOString(),
    };

    let previous: ChatMsg[];
    let context: PortfolioContext;

    try {
      const [conversation, loadedContext] = await Promise.all([
        this.prisma.chatConversation.findUnique({
          where: { sessionId: input.sessionId },
        }),
        this.portfolioContext.load(),
      ]);
      previous = normaliseMessages(conversation?.messages);
      context = loadedContext;
    } catch (error) {
      this.logger.error("Could not load portfolio context for chat", error as Error);
      const reply =
        "I'm having trouble accessing the portfolio database right now. Please try again shortly.";
      const botMsg: ChatMsg = {
        role: "assistant",
        content: reply,
        at: new Date().toISOString(),
        mode: "database",
        error: true,
      };
      return {
        success: true,
        data: { reply, messages: [userMsg, botMsg], mode: "database", links: [] },
      };
    }

    const links: ChatLink[] = linksForQuestion(input.message, context);
    let reply: string;
    let mode: ChatMode;
    let notice: string | undefined;

    if (this.ai.isEnabled()) {
      try {
        reply = await this.ai.answer(input.message, context, previous);
        mode = "ai";
      } catch (error) {
        const err = error as Error;
        this.logger.warn(`AI provider failed; using database answers instead: ${err.message}`);

        const aiError = error instanceof ChatAiError ? error : undefined;
        if (aiError?.kind === "timeout") {
          notice = "The AI provider took too long to respond; answered from the portfolio database.";
        } else if (aiError?.kind === "rate_limit") {
          notice = "The AI provider is rate-limited right now; answered from the portfolio database.";
        } else if (aiError?.kind === "auth") {
          notice = "The AI provider is not available right now; answered from the portfolio database.";
        } else {
          notice = "AI provider unavailable; answered from the portfolio database.";
        }

        reply = answerFromDatabase(input.message, context);
        mode = "database";
      }
    } else {
      reply = answerFromDatabase(input.message, context);
      mode = "database";
      notice = "AI provider is not configured; answered from the portfolio database.";
    }

    const assistantMsg: ChatMsg = {
      role: "assistant",
      content: reply,
      at: new Date().toISOString(),
      ...(links.length ? { links } : {}),
      mode,
      ...(notice ? { notice } : {}),
    };
    const messages = [...previous, userMsg, assistantMsg];

    try {
      await this.prisma.chatConversation.upsert({
        where: { sessionId: input.sessionId },
        update: {
          messages: messages as unknown as object,
          visitorName: input.visitorName ?? undefined,
          visitorEmail: input.visitorEmail ?? undefined,
        },
        create: {
          sessionId: input.sessionId,
          visitorName: input.visitorName ?? null,
          visitorEmail: input.visitorEmail ?? null,
          messages: messages as unknown as object,
        },
      });
    } catch (error) {
      // Transcript persistence must not break the answer itself.
      this.logger.error("Could not persist chat conversation", error as Error);
    }

    return {
      success: true,
      data: { reply, messages, mode, links, ...(notice ? { notice } : {}) },
    };
  }

  async history(sessionId: string): Promise<{ success: true; data: ChatMsg[] }> {
    if (!sessionId?.trim()) return { success: true, data: [] };
    try {
      const conversation = await this.prisma.chatConversation.findUnique({
        where: { sessionId },
      });
      return { success: true, data: normaliseMessages(conversation?.messages) };
    } catch (error) {
      this.logger.error("Could not load chat history", error as Error);
      return { success: true, data: [] };
    }
  }
}
