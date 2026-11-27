import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn() employeeId: number;
  @Column({ length: 50 }) firstName: string;
  @Column({ length: 50 }) lastName: string;
  @Column({ unique: true, length: 50 }) username: string;
  @Column({ select: false }) password: string;
  @Column({ default: 'staff', length: 20 }) role: string;
  @OneToMany(() => RetailOrder, (order) => order.employee) orders: RetailOrder[];
}

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn() customerId: number;
  @Column({ length: 50 }) firstName: string;
  @Column({ length: 50 }) lastName: string;
  @Column({ unique: true, nullable: true, length: 100 }) email: string;
  @Column({ nullable: true, length: 20 }) contactNumber: string;
  @OneToMany(() => RetailOrder, (order) => order.customer) orders: RetailOrder[];
}

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn() categoryId: number;
  @Column({ unique: true, length: 60 }) categoryName: string;
  @Column({ nullable: true, length: 255 }) description: string;
  @OneToMany(() => Product, (product) => product.category) products: Product[];
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn() productId: number;
  @Column({ length: 100 }) productName: string;
  @ManyToOne(() => Category, (category) => category.products, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'categoryId' }) category: Category;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) price: string;
  @Column({ type: 'int', default: 0 }) stockQuantity: number;
  @OneToMany(() => OrderItem, (item) => item.product) orderItems: OrderItem[];
}

@Entity('orders')
export class RetailOrder {
  @PrimaryGeneratedColumn() orderId: number;
  @ManyToOne(() => Customer, (customer) => customer.orders, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'customerId' }) customer: Customer;
  @ManyToOne(() => Employee, (employee) => employee.orders, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'employeeId' }) employee: Employee;
  @CreateDateColumn({ type: 'datetime' }) orderDate: Date;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 }) totalAmount: string;
  @Column({ length: 30, default: 'Cash' }) paymentMethod: string;
  @Column({ length: 20, default: 'Pending' }) status: string;
  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true }) items: OrderItem[];
}

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn() orderItemId: number;
  @ManyToOne(() => RetailOrder, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' }) order: RetailOrder;
  @ManyToOne(() => Product, (product) => product.orderItems, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'productId' }) product: Product;
  @Column({ type: 'int' }) quantity: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) unitPrice: string;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) subtotal: string;
}

export const ENTITIES = [Employee, Customer, Category, Product, RetailOrder, OrderItem];
