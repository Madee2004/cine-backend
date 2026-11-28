
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // Validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuración de OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Sistema de Gestión de Cine')
    .setDescription(
      'API REST para administrar salas, géneros, películas, funciones, clientes y venta de boletos. Práctica TAW-251.',
    )
    .setVersion('1.0.0')
    .addTag('Salas', 'Administración de salas de cine')
    .addTag('Géneros', 'Administración de géneros')
    .addTag('Películas', 'Administración de películas')
    .addTag('Funciones', 'Programación de funciones')
    .addTag('Clientes', 'Administración de clientes')
    .addTag('Boletos', 'Venta y anulación de boletos')
    .addTag('Autenticación', 'Registro e inicio de sesión')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);


  for (const [path, operations] of Object.entries(document.paths)) {
    if (!operations) continue;

    if (
      path === '/auth/register' ||
      path === '/auth/login'
    ) {
      continue;
    }

    for (const method of ['post', 'patch', 'delete'] as const) {
      const operation = operations[method];

      if (operation) {
        operation.security = [{ bearer: [] }];

        operation.responses = {
          ...operation.responses,
          '401': {
            description: 'Token requerido, inválido o expirado',
          },
        };
      }
    }
  }


  // Configuración de Scalar
  app.use(
    '/docs',
    apiReference({
      content: document,
    }),
  );

  const port = Number(configService.get('PORT') ?? 3000);

  await app.listen(port);

  console.log(`API: http://localhost:${port}`);
  console.log(`Scalar: http://localhost:${port}/docs`);
}

bootstrap();
