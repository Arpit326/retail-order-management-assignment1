# Data Model and Schema Design

## Domain
A small online retailer that records customers, products, orders, and payment attempts. The dataset is synthetic.

## Entities and identifiers

| Collection | Identifier | Purpose |
|---|---|---|
| customers | `customer_id` | Customer profile and contact information |
| products | `product_id` | Product catalogue, price, and inventory |
| orders | `order_id` | Order header, customer reference, and purchased line items |
| payments | `payment_id` | Payment attempt/status for an order |

## Relationships

- One customer can place many orders (1:M). `orders.customer_id` references `customers.customer_id`.
- One order contains one or more line items. Each line item stores `product_id`, `product_name` snapshot, `unit_price`, and `quantity`.
- One product can appear in many order line items (1:M across orders). The order embeds the product identifier and purchase-time name/price snapshot.
- One order can have multiple payment attempts (1:M). `payments.order_id` references `orders.order_id`.

## Relationship sketch

```text
CUSTOMERS (1) ───────< ORDERS (1) ───────< PAYMENTS
                           |
                           | embeds
                           v
                      ORDER ITEMS >──── PRODUCTS
                              product_id reference
```

## Embedding vs referencing decisions

**Embed order items inside orders.** Items are usually read with the order; keeping quantity and purchase-time price together gives a stable transaction snapshot even if the catalogue price changes later. It also avoids a separate read for every line item.

**Reference customers from orders.** Customer profiles are shared across many orders and may be updated independently. Duplicating a full customer profile in every order would create update anomalies.

**Reference orders from payments.** An order may have multiple payment attempts, and payment records have an independent lifecycle/status. A separate collection makes that one-to-many relationship explicit.

**Keep products in their own collection.** Products are maintained independently and reused across many orders. The order item keeps a small purchase-time snapshot rather than embedding the entire product document.

## Example document shapes

### customers
```javascript
{ customer_id: "C001", name: "Aarav Mehta", email: "aarav@example.com",
  phone: "+91-9876543210", city: "Delhi", created_at: ISODate("2025-11-10T00:00:00Z") }
```

### products
```javascript
{ product_id: "P001", name: "Wireless Mouse", category: "Electronics",
  unit_price: 799.00, stock_qty: 42, active: true }
```

### orders
```javascript
{ order_id: "O1001", customer_id: "C001", order_date: ISODate("2026-01-15T10:30:00Z"),
  status: "Delivered", items: [
    { product_id: "P001", product_name: "Wireless Mouse", unit_price: 799.00, quantity: 2 }
  ], currency: "INR" }
```

### payments
```javascript
{ payment_id: "PAY5001", order_id: "O1001", amount: 1598.00,
  method: "UPI", status: "Successful", paid_at: ISODate("2026-01-15T10:31:00Z") }
```
