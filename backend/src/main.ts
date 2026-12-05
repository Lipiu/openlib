import { NestFactory } from '@nestjs/core';
import { DogsController } from './controllers/dogs.controller.js';
import { DogsService } from './services/dogs.service.js';

async function bootstrap() {
  const app = await NestFactory.create({
    controllers: [DogsController],
    providers: [DogsService],
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
