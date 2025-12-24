import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.modul';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(3000);
}
bootstrap();
