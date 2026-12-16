import "dotenv/config";
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ZodValidationPipe } from './common/zod-validation.pipe.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { instrument: ObserveInstrument });

  app.setGlobalPrefix('api');
  app.use(cookieParser());
  app.enableCors({
    origin: process.env.FRONTEND_URL?.split(',').map((s) => s.trim()).filter(Boolean) || 'http://localhost:3000',
    credentials: true,
  });
  app.useGlobalPipes(new ZodValidationPipe());

  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
