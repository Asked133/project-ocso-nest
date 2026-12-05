# OCSO API

API REST para administrar una cadena de tiendas: regiones, sucursales, gerentes, empleados, proveedores y productos. La construí en el taller *Desarrollo Web Avanzado con React, NestJS y AWS* de la Facultad de Informática de la UAQ (feb – may 2025).

El frontend está en [project-ocso-front](https://github.com/Asked133/project-ocso-front).

## Stack

- **Node.js + NestJS + TypeScript**
- **PostgreSQL** con **TypeORM**, levantado con Docker Compose
- **Autenticación con JWT** (cookie o Bearer token) y **roles**: Admin, Manager y Employee
- **AWS S3** para subir archivos de los empleados
- **Swagger** para documentar y probar la API
- Validación de datos con `class-validator`

## Módulos y endpoints

| Módulo | Endpoints |
|---|---|
| `auth` | `POST /auth/register/:id`, `POST /auth/login`, `PATCH /auth/:id` |
| `regions` | CRUD completo |
| `locations` | CRUD completo |
| `managers` | CRUD completo |
| `employees` | CRUD completo + `POST /employees/:id/upload` (archivo a S3) |
| `providers` | CRUD completo + búsqueda por nombre |
| `products` | Alta y consulta |

La documentación interactiva queda en `http://localhost:4000/api`.

## Cómo correrlo

1. Crea un archivo `.env` en la raíz:

```env
name=ocso
pass=tu_password
host=localhost
port=5432
allowedOrigin=http://localhost:3000
JWT_KEY=una_llave_larga_y_secreta
accesskey_bucket=TU_ACCESS_KEY
secretkey_bucket=TU_SECRET_KEY
```

2. Levanta la base de datos y la API:

```bash
docker compose up -d
npm install
npm run start:dev
```

La API corre en `http://localhost:4000`.
