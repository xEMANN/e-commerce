import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { logger } from './middleware/logger.middleware';
import * as express from 'express';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const port = process.env.PORT || 447;
  const app = await NestFactory.create(AppModule);
  app.use("/uploads", express.static("./src/uploads"));
  app.useGlobalPipes(new ValidationPipe({
  transform: true,
  whitelist: true,
}));
  app.use(logger);
  await app.listen(port, () => {
    console .log(`Server is running on http://localhost:${port}`)
  });
}
bootstrap();
