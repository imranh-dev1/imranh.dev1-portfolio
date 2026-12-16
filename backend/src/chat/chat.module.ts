import { Module } from "@nestjs/common";
import { ChatController } from "./chat.controller.js";
import { ChatService } from "./chat.service.js";
import { ChatAiService } from "./chat-ai.service.js";
import { PortfolioContextService } from "./portfolio-context.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
  imports: [PrismaModule],
  controllers: [ChatController],
  providers: [ChatService, ChatAiService, PortfolioContextService],
})
export class ChatModule {}
