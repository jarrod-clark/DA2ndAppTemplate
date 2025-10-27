import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { METHODS } from 'http';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const config = new DocumentBuilder()
  .setTitle('Bridge App')
  .setDescription('The Bridge app API description')
  .setVersion('0.1')
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.use((req, res, next) => {
    logger.log(`${req.method} ${req.url} from origin ${req.headers.origin} - Headers: ${JSON.stringify({
      authorization: req.headers.authorization ? req.headers.authorization : 'Missing',
      contentType: req.headers['content-type'],
    })}`);
    const start = Date.now();
    res.on('finish', () => {
      logger.log(`${req.method} ${req.url} responded ${res.statusCode} in ${Date.now() - start}ms`);
    });
    next();
  });

  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3001'
  console.log('CORS origin: ' + corsOrigin)
  app.enableCors({
    origin: corsOrigin.split(','),
    methods: 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true,
    maxAge: 3600,
    preflightContinue: false,
  })

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
