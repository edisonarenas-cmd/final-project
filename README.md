# Retail Management System API

NestJS + TypeORM backend for the Retail Management System from Labs 3–6. It uses MySQL, employee login with bcrypt password hashing, and JWT protected versioned REST routes.

## Requirements

- Node.js 20+ and npm
- MySQL 8+

## Run locally

1. Create the database and tables by importing `database/retail_management.sql` into MySQL.
2. Copy `.env.example` to `.env`. Set your MySQL details and replace `JWT_SECRET` and `SEED_ADMIN_PASSWORD` with private values. Use a seed password of at least 12 characters.
3. Install dependencies: `npm install`
4. Create the administrator: `npm run db:seed`
5. Start Nest in development mode: `npm run start:dev`
6. Import `postman/retail-management.postman_collection.json` into Postman. Login with the seed username/password; copy the returned token into the collection `token` variable.

Base URL: `http://localhost:3000/api/v1`. `DB_SYNCHRONIZE` defaults to false; use the included SQL schema as the source of truth.

## Routes

`POST /auth/login` is public. All resource routes require `Authorization: Bearer <JWT>`.

| Resource | Routes |
|---|---|
| Customers | `GET/POST /customers`, `GET/PUT/DELETE /customers/:id` |
| Categories | `GET/POST /categories`, `GET/PUT/DELETE /categories/:id` |
| Products | `GET/POST /products`, `GET/PUT/DELETE /products/:id` |
| Orders | `GET/POST /orders`, `GET/PUT/DELETE /orders/:id` |
| Order items | `GET/POST /order-items`, `GET/PUT/DELETE /order-items/:id` |

This is 25 CRUD endpoints plus login. DTO validation rejects invalid fields and payloads. Product, order, and order-item create/update requests use foreign key IDs such as `categoryId`, `customerId`, `employeeId`, `orderId`, and `productId`.

## Architecture and database

Request flow: Postman → versioned controller → resource service → TypeORM repository → MySQL. `JwtAuthGuard` validates bearer tokens for resources. The employee password field is excluded from standard selects and hashes are generated with bcrypt by the seed script. Entities and their relations are defined in `src/entities.ts`.

See [`docs/ERD.md`](docs/ERD.md) for the entity relationship diagram and [`DOCUMENTATION.md`](DOCUMENTATION.md) for the technical documentation draft.

## Demo account

The seed script creates a local administrator account using `.env` values. Never commit `.env`, share its values, or use the sample password for a public deployment.
