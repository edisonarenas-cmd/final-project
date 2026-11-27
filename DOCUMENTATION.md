# Retail Management System — Technical Documentation

**Course:** ITEC 116 — Systems Integration Backend Prototype  
**System:** Retail Management System  
**Student:** Edison Arenas (confirm name/section before submission)  
**GitHub repository:** Add your public repository URL after publishing  
**Demo video:** Add your shareable video URL after recording

## 1. Project Overview

This backend manages the core records for a small retail store: customer profiles, product categories and stock, orders, and order line items. Employee accounts authenticate through JWT. It implements the resource model and API conventions shown in the supplied Lab 3–6 materials.

## 2. System Analysis

Employees need to maintain customer and product data and record sales. The system stores product categories once and references them from products; orders reference the customer and employee who placed/processed them; order items reference products and orders. This avoids repeating descriptive records in transaction rows.

## 3. System Architecture

```text
Postman/client → NestJS controller → service → TypeORM repository → MySQL
       ↑                ↑                 ↑
       └──────── JSON response ───────────┘
              JwtAuthGuard protects resources
```

`src/main.ts` configures `/api/v1` and global DTO validation. Controllers define HTTP routes, resource services perform persistence through TypeORM repositories, entities map to MySQL, and `JwtAuthGuard` verifies bearer tokens. Login is the public exception.

## 4. Database Design

Tables: `employees`, `customers`, `categories`, `products`, `orders`, and `order_items`. Each has an integer primary key. Foreign keys enforce Category 1:M Product, Customer 1:M Order, Employee 1:M Order, Order 1:M OrderItem, and Product 1:M OrderItem. Monetary values use `DECIMAL(10,2)`. Employee password values are bcrypt hashes. SQL is in `database/retail_management.sql`; TypeORM mappings are in `src/entities.ts`; the visual ERD is in `docs/ERD.md`.

## 5. REST API Design

Base path: `http://localhost:3000/api/v1`. CRUD uses GET, POST, PUT, and DELETE; missing records return 404, malformed payloads return 400, and protected routes without a valid token return 401. POST creates records with 201. All resources below are protected by JWT.

| Method | Resource path | Purpose |
|---|---|---|
| POST | `/auth/login` | Login; returns JWT |
| GET, POST | `/customers` | List/create customers |
| GET, PUT, DELETE | `/customers/:id` | Read/update/delete customer |
| GET, POST | `/categories` | List/create categories |
| GET, PUT, DELETE | `/categories/:id` | Read/update/delete category |
| GET, POST | `/products` | List/create products |
| GET, PUT, DELETE | `/products/:id` | Read/update/delete product |
| GET, POST | `/orders` | List/create orders |
| GET, PUT, DELETE | `/orders/:id` | Read/update/delete order |
| GET, POST | `/order-items` | List/create order items |
| GET, PUT, DELETE | `/order-items/:id` | Read/update/delete order item |

Total: 26 routes (25 CRUD + login). DTOs validate required strings, numbers, foreign key IDs, email format, and positive quantities. The exported Postman collection is in `postman/retail-management.postman_collection.json`.

## 6. Authentication and Security

`POST /api/v1/auth/login` verifies the username/password against the employee table using bcrypt and returns a signed 8-hour JWT. `JwtAuthGuard` checks `Authorization: Bearer <token>` on all resource controllers. The employee password column is excluded from normal ORM selects. `ValidationPipe` strips/rejects unknown fields. Secrets and database credentials belong in local `.env`, which is ignored by Git. Replace all sample secret/password values before use.

## 7. Backend Implementation

NestJS module configuration and TypeORM connection are in `src/app.module.ts`; entities and relations in `src/entities.ts`; controllers, DTOs, and services in `src/resources.ts`; authentication is in `src/auth.ts`; generic repository CRUD behavior is in `src/common/resource.service.ts`. The administrator seed script creates a bcrypt hash and requires a local password from `.env`.

## 8. API Testing and Validation

Import the supplied Postman collection, set the local environment values, and run Login first. Login stores the JWT in collection variables. For CRUD testing, create prerequisite records first (category before product, customer and employee before order, order and product before order item), then exercise list/read/update/delete. No screenshots or live test results are included yet; capture representative successful responses from your local MySQL-backed run for final submission.

## 9. Conclusion

The prototype delivers a layered, relational retail API with JWT-protected CRUD resources. A real MySQL instance and local seed credentials are required to run it. Before presenting, verify the database connection and demonstrate each request flow using your own environment.

## 10. References

- ITEC 116 Final Project Student Copy, supplied course brief.
- Laboratory Activities 3–6, Retail Management System, supplied project materials.
- NestJS documentation: https://docs.nestjs.com/
- TypeORM documentation: https://typeorm.io/
- Example project organization reference (different system domain: student attendance): https://github.com/squiddd666/final-project

## Appendix

Setup and route details are in `README.md`. Export final documentation to PDF after filling the GitHub/video links and capturing actual Postman/database screenshots. The video, GitHub publication, five meaningful Git commits, and live presentation require the student's own accounts and participation.
