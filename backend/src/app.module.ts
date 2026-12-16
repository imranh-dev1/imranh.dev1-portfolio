import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { createObserveModule } from "@nestjs/observe";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { PrismaModule } from "./prisma/prisma.module.js";
import { ProjectsModule } from "./projects/projects.module.js";
import { ExperiencesModule } from "./experiences/experiences.module.js";
import { SkillsModule } from "./skills/skills.module.js";
import { MessagesModule } from "./messages/messages.module.js";
import { ContentController } from "./common/content.controller.js";
import { AuthModule } from "./auth/auth.module.js";
import { ChatModule } from "./chat/chat.module.js";

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? "YOUR_APP_KEY",
      appSecret: process.env.OBSERVE_APP_SECRET ?? "YOUR_APP_SECRET",
      serviceId: "portfolio-backend",
    }),
    PrismaModule,
    AuthModule,
    ChatModule,
    ProjectsModule,
    ExperiencesModule,
    SkillsModule,
    MessagesModule,
  ],
  controllers: [AppController, ContentController],
  providers: [AppService],
})
export class AppModule {}
