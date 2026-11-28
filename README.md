# Sistema de Gestión de Cine

Práctica TAW-251 — Desarrollo Web Backend.

API REST desarrollada con NestJS, TypeORM y PostgreSQL para la administración de un cine, su cartelera, funciones y venta de boletos.

## Tecnologías utilizadas

- Node.js
- TypeScript
- NestJS
- TypeORM
- PostgreSQL
- Class Validator
- Scalar y OpenAPI
- JWT
- bcrypt

## Arquitectura

El proyecto implementa una arquitectura en N-capas:

Controller → Service → Repository → PostgreSQL

## Módulos

| Módulo | Descripción | Endpoints |
|---|---|---:|
| Salas | Administración de salas | 5 |
| Géneros | Géneros cinematográficos | 5 |
| Películas | Cartelera y asignación de géneros | 7 |
| Funciones | Programación de funciones | 5 |
| Clientes | Administración de clientes | 5 |
| Boletos | Venta y anulación de boletos | 5 |
| Autenticación | Registro e inicio de sesión | 2 |
| **Total** | | **34** |

## Relaciones

- Sala — Función: uno a muchos.
- Película — Función: uno a muchos.
- Película — Género: muchos a muchos mediante tabla intermedia automática.
- Función — Cliente: muchos a muchos mediante la entidad Boleto.

## Reglas de negocio

- No se permite vender dos veces el mismo asiento para una función.
- El número de asiento debe encontrarse dentro de la capacidad de la sala.
- Si no se proporciona el precio pagado, se utiliza el precio de la función.
- Las reglas también se validan al actualizar un boleto.
- Las eliminaciones se realizan mediante borrado lógico.

## Instalación

### 1. Clonar el repositorio

    git clone https://github.com/Madee2004/cine-backend
    cd cine-backend

### 2. Instalar las dependencias

    npm ci

### 3. Crear la base de datos

Ingresar a PostgreSQL y ejecutar:

    CREATE DATABASE cine_db;

### 4. Configurar las variables de entorno

Copiar el archivo `.env.example` como `.env` y configurar las credenciales de PostgreSQL y la clave secreta JWT.

### 5. Ejecutar el proyecto

    npm run start:dev

Para compilar el proyecto:

    npm run build

## Documentación de la API

La documentación interactiva está disponible en:

http://localhost:3000/docs

## Autenticación

El sistema utiliza JWT para proteger las operaciones de escritura.

- POST /auth/register: registrar un usuario.
- POST /auth/login: obtener un token JWT.
- GET: acceso público.
- POST, PATCH y DELETE: requieren autenticación, excepto las rutas de registro e inicio de sesión.

Para utilizar un endpoint protegido, enviar el encabezado:

    Authorization: Bearer TOKEN

## Códigos de respuesta

| Código | Descripción |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado |
| 400 | Datos inválidos o incumplimiento de reglas de negocio |
| 401 | No autorizado |
| 404 | Recurso no encontrado |
| 409 | Conflicto de registro |

## Evidencia de funcionamiento

![Documentación Scalar](evidencias/scalar.png)

## Autor

Nombre: Aguilar Morejón Camila Madeleine

Materia: TAW-251 — Desarrollo Web Backend

Gestión: 2026