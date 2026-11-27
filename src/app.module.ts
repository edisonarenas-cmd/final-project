import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ENTITIES, Customer, Category, Product, RetailOrder, OrderItem } from './entities.js';
import { AuthController, AuthService, JwtAuthGuard } from './auth.js';
import { CustomersController, CustomersService, CategoriesController, CategoriesService, ProductsController, ProductsService, OrdersController, OrdersService, OrderItemsController, OrderItemsService } from './resources.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ imports: [ConfigModule], inject: [ConfigService], useFactory: (config: ConfigService) => ({
      type: 'mysql' as const, host: config.get<string>('DB_HOST', 'localhost'), port: Number(config.get('DB_PORT', 3306)),
      username: config.get<string>('DB_USERNAME', 'root'), password: config.get<string>('DB_PASSWORD', ''), database: config.get<string>('DB_DATABASE', 'retail_management'),
      entities: ENTITIES, synchronize: config.get('DB_SYNCHRONIZE', 'false') === 'true',
    }) }),
    TypeOrmModule.forFeature(ENTITIES),
    JwtModule.registerAsync({ imports: [ConfigModule], inject: [ConfigService], useFactory: (config: ConfigService) => ({ secret: config.get('JWT_SECRET', 'local-development-secret-change-this'), signOptions: { expiresIn: '8h' } }) }),
  ],
  controllers: [AuthController, CustomersController, CategoriesController, ProductsController, OrdersController, OrderItemsController],
  providers: [AuthService, JwtAuthGuard, CustomersService, CategoriesService, ProductsService, OrdersService, OrderItemsService],
})
export class AppModule {}
