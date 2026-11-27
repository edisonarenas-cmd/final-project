CREATE DATABASE IF NOT EXISTS retail_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE retail_management;

CREATE TABLE employees (
  employeeId INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL COMMENT 'bcrypt hash; never plaintext',
  role VARCHAR(20) NOT NULL DEFAULT 'staff'
);
CREATE TABLE customers (
  customerId INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE,
  contactNumber VARCHAR(20)
);
CREATE TABLE categories (
  categoryId INT AUTO_INCREMENT PRIMARY KEY,
  categoryName VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(255)
);
CREATE TABLE products (
  productId INT AUTO_INCREMENT PRIMARY KEY,
  productName VARCHAR(100) NOT NULL,
  categoryId INT NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  stockQuantity INT NOT NULL DEFAULT 0 CHECK (stockQuantity >= 0),
  CONSTRAINT fk_product_category FOREIGN KEY (categoryId) REFERENCES categories(categoryId) ON DELETE RESTRICT
);
CREATE TABLE orders (
  orderId INT AUTO_INCREMENT PRIMARY KEY,
  customerId INT NOT NULL,
  employeeId INT NOT NULL,
  orderDate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  totalAmount DECIMAL(10,2) NOT NULL DEFAULT 0,
  paymentMethod VARCHAR(30) NOT NULL DEFAULT 'Cash',
  status VARCHAR(20) NOT NULL DEFAULT 'Pending',
  CONSTRAINT fk_order_customer FOREIGN KEY (customerId) REFERENCES customers(customerId) ON DELETE RESTRICT,
  CONSTRAINT fk_order_employee FOREIGN KEY (employeeId) REFERENCES employees(employeeId) ON DELETE RESTRICT
);
CREATE TABLE order_items (
  orderItemId INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  unitPrice DECIMAL(10,2) NOT NULL CHECK (unitPrice >= 0),
  subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
  CONSTRAINT fk_item_order FOREIGN KEY (orderId) REFERENCES orders(orderId) ON DELETE CASCADE,
  CONSTRAINT fk_item_product FOREIGN KEY (productId) REFERENCES products(productId) ON DELETE RESTRICT
);
