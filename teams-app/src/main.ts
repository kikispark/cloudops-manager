import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  const config = new DocumentBuilder()
    .setTitle('CloudOps Manager API')
    .setDescription('Projects, servers, applications, monitoring and alerts')
    .setVersion('1.0')
    .addBearerAuth()

    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  app.use(
    '/docs',
    apiReference({
      content: document,
      persistAuth: true,
      showDeveloperTools: 'never',
      telemetry: false,
      agent: { disabled: true },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
