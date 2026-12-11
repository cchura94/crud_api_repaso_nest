import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // validacion con class-validation
    app.useGlobalPipes(new ValidationPipe());

  // swagger
   const config = new DocumentBuilder()
    .setTitle('CRUD usuarios')
    .setDescription('The CRUD API description')
    .setVersion('1.0')
    .addTag('usuarios')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);


  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
