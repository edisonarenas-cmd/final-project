# Retail Management System ERD

This ERD follows the Retail Management System entities in the supplied Lab 3–6 materials.

```mermaid
erDiagram
    EMPLOYEES ||--o{ ORDERS : processes
    CUSTOMERS ||--o{ ORDERS : places
    CATEGORIES ||--o{ PRODUCTS : groups
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : references

    EMPLOYEES {
        int employeeId PK
        varchar firstName
        varchar lastName
        varchar username UK
        varchar password "bcrypt hash"
        varchar role
    }
    CUSTOMERS {
        int customerId PK
        varchar firstName
        varchar lastName
        varchar email UK
        varchar contactNumber
    }
    CATEGORIES {
        int categoryId PK
        varchar categoryName UK
        varchar description
    }
    PRODUCTS {
        int productId PK
        varchar productName
        int categoryId FK
        decimal price
        int stockQuantity
    }
    ORDERS {
        int orderId PK
        int customerId FK
        int employeeId FK
        datetime orderDate
        decimal totalAmount
        varchar paymentMethod
        varchar status
    }
    ORDER_ITEMS {
        int orderItemId PK
        int orderId FK
        int productId FK
        int quantity
        decimal unitPrice
        decimal subtotal
    }
```

`orders` and `order_items` model the sales transaction and line items described as Sale and SaleDetail in the Lab 4 data dictionary. A sale may contain multiple order items; each line refers to one product. Product category, customer, and employee details are stored once and referenced by foreign keys.
