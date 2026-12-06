import { NestFactory } from '@nestjs/core';
import { DogsController } from './controllers/dogs.controller.js';
import { DogsService } from './services/dogs.service.js';
import { HomeController } from './controllers/home.controller.js';
import { HomeService } from './services/home.service.js';

async function bootstrap() {
  const app = await NestFactory.create({
    controllers: [
      DogsController, 
      HomeController
    ],
    
    providers: [
      DogsService, 
      HomeService
    ],
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
