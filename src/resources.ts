import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsEmail, IsInt, IsNumber, IsOptional, IsString, Min, MinLength } from 'class-validator';
import { Repository } from 'typeorm';
import { Category, Customer, OrderItem, Product, RetailOrder } from './entities.js';
import { ResourceService } from './common/resource.service.js';
import { JwtAuthGuard } from './auth.js';

export class CustomerDto { @IsString() @MinLength(1) firstName: string; @IsString() @MinLength(1) lastName: string; @IsOptional() @IsEmail() email?: string; @IsOptional() @IsString() contactNumber?: string; }
export class CategoryDto { @IsString() @MinLength(1) categoryName: string; @IsOptional() @IsString() description?: string; }
export class ProductDto { @IsString() @MinLength(1) productName: string; @IsInt() @Min(1) categoryId: number; @IsNumber() @Min(0) price: number; @IsInt() @Min(0) stockQuantity: number; }
export class OrderDto { @IsInt() @Min(1) customerId: number; @IsInt() @Min(1) employeeId: number; @IsOptional() @IsString() paymentMethod?: string; @IsOptional() @IsString() status?: string; }
export class OrderItemDto { @IsInt() @Min(1) orderId: number; @IsInt() @Min(1) productId: number; @IsInt() @Min(1) quantity: number; @IsNumber() @Min(0) unitPrice: number; @IsNumber() @Min(0) subtotal: number; }

export class CustomersService extends ResourceService<Customer> { constructor(@InjectRepository(Customer) r: Repository<Customer>) { super(r, { orders: true }); } }
export class CategoriesService extends ResourceService<Category> { constructor(@InjectRepository(Category) r: Repository<Category>) { super(r); } }
export class ProductsService extends ResourceService<Product> { constructor(@InjectRepository(Product) r: Repository<Product>) { super(r, { category: true }); } }
export class OrdersService extends ResourceService<RetailOrder> { constructor(@InjectRepository(RetailOrder) r: Repository<RetailOrder>) { super(r, { customer: true, employee: true, items: { product: true } }); } }
export class OrderItemsService extends ResourceService<OrderItem> { constructor(@InjectRepository(OrderItem) r: Repository<OrderItem>) { super(r, { order: true, product: true }); } }

@UseGuards(JwtAuthGuard)
@Controller('customers')
export class CustomersController {
  constructor(private readonly s: CustomersService) {}
  @Get() all() { return this.s.findAll(); }
  @Get(':id') one(@Param('id', ParseIntPipe) id: number) { return this.s.findOne(id); }
  @Post() create(@Body() body: CustomerDto) { return this.s.create(body as any); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: CustomerDto) { return this.s.update(id, body as any); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.s.remove(id); }
}
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly s: CategoriesService) {}
  @Get() all() { return this.s.findAll(); }
  @Get(':id') one(@Param('id', ParseIntPipe) id: number) { return this.s.findOne(id); }
  @Post() create(@Body() body: CategoryDto) { return this.s.create(body as any); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: CategoryDto) { return this.s.update(id, body as any); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.s.remove(id); }
}
@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly s: ProductsService) {}
  @Get() all() { return this.s.findAll(); }
  @Get(':id') one(@Param('id', ParseIntPipe) id: number) { return this.s.findOne(id); }
  @Post() create(@Body() body: ProductDto) { return this.s.create(body as any); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: ProductDto) { return this.s.update(id, body as any); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.s.remove(id); }
}
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly s: OrdersService) {}
  @Get() all() { return this.s.findAll(); }
  @Get(':id') one(@Param('id', ParseIntPipe) id: number) { return this.s.findOne(id); }
  @Post() create(@Body() body: OrderDto) { return this.s.create(body as any); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: OrderDto) { return this.s.update(id, body as any); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.s.remove(id); }
}
@UseGuards(JwtAuthGuard)
@Controller('order-items')
export class OrderItemsController {
  constructor(private readonly s: OrderItemsService) {}
  @Get() all() { return this.s.findAll(); }
  @Get(':id') one(@Param('id', ParseIntPipe) id: number) { return this.s.findOne(id); }
  @Post() create(@Body() body: OrderItemDto) { return this.s.create(body as any); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: OrderItemDto) { return this.s.update(id, body as any); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.s.remove(id); }
}
