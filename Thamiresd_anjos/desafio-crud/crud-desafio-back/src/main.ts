import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe} from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe(
    {whitelist: true, // Remove propriedades não definidas no DTO
    forbidNonWhitelisted: true, // Lança um erro se houver propriedades não definidas no DTO
    transform: true, // Transforma os tipos de dados automaticamente com base nas definições do DTO
  }
  ));

  app.enableCors(); // Habilita CORS para permitir requisições de diferentes origens
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
