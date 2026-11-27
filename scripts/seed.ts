import 'reflect-metadata';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { ENTITIES, Employee } from '../src/entities.js';

const dataSource = new DataSource({ type: 'mysql', host: process.env.DB_HOST ?? 'localhost', port: Number(process.env.DB_PORT ?? 3306), username: process.env.DB_USERNAME ?? 'root', password: process.env.DB_PASSWORD ?? '', database: process.env.DB_DATABASE ?? 'retail_management', entities: ENTITIES });
await dataSource.initialize();
const username = process.env.SEED_ADMIN_USERNAME ?? 'admin';
const password = process.env.SEED_ADMIN_PASSWORD;
if (!password || password.length < 12) throw new Error('Set SEED_ADMIN_PASSWORD to a unique password of at least 12 characters before seeding.');
const employees = dataSource.getRepository(Employee);
if (!(await employees.findOneBy({ username }))) {
  await employees.save(employees.create({ firstName: 'System', lastName: 'Administrator', username, password: await bcrypt.hash(password, 12), role: 'admin' }));
  console.log(`Created administrator account: ${username}`);
} else console.log(`Administrator account already exists: ${username}`);
await dataSource.destroy();
