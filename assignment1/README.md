# Retail Order Management System (MongoDB)

**DBMS Assignment — MongoDB Basics & Data Preparation**  
**Student:** Arpit Ganotra | **Roll No.:** 075012  
**FORE School of Management**

A synthetic retail database demonstrating MongoDB document modelling, embedding vs referencing, data cleaning, validation, and queries.

## Collections
- `customers` — customer profiles.
- `products` — product catalogue, pricing, and inventory.
- `orders` — order header, embedded line items, and a reference to the customer.
- `payments` — payment transactions referencing orders.

## Model rationale
Order line items are embedded because they are normally retrieved with the order and preserve the purchased item snapshot. Customers, products, and payments are separate collections because they are independently maintained and may participate in one-to-many relationships.

## Planned project files
- `docs/data-model.md` — entities, relationships, and embedding/reference rationale.
- `docs/data-dictionary.md` — field definitions, types, units, and allowed values.
- `docs/data-cleaning-report.md` — seeded data issues, cleaning actions, and before/after counts.
- `mongodb/01_setup_and_seed.js` — database setup and synthetic raw records.
- `mongodb/02_clean_and_validate.js` — cleaning, validation, and integrity checks.
- `mongodb/03_queries.js` — filters, projections, sorting, counts, and relationship-aware queries.

## Running
Run the JavaScript files in order using `mongosh`:
```javascript
load("mongodb/01_setup_and_seed.js")
load("mongodb/02_clean_and_validate.js")
load("mongodb/03_queries.js")
```

The scripts use the database `retail_order_management`. The seed script drops and recreates only that database. All data is fictional and generated for academic demonstration.
