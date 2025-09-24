import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { METHODS } from 'http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
  .setTitle('Bridge App')
  .setDescription('The Bridge app API description')
  .setVersion('0.1')
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3001'
  console.log('CORS origin: ' + corsOrigin)
  app.enableCors({
    origin: corsOrigin.split(','),
    methods: 'GET, POST, PUT, DELETE, OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true,
    maxAge: 3600
  })

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
