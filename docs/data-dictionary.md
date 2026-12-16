# Data Dictionary

All amounts are in Indian rupees (INR); timestamps are stored as BSON Date values in UTC. Identifiers are strings generated for this assignment.

## customers

| Field | Type | Meaning / unit | Allowed values / validation |
|---|---|---|---|
| customer_id | string | Unique customer key | Required, unique, non-empty |
| name | string | Customer's display name | Required, trimmed, non-empty |
| email | string or null | Email contact | Lowercase; unique when present; null allowed for missing source data |
| phone | string or null | Contact number | Normalised to `+91-XXXXXXXXXX`; null allowed |
| city | string | City of residence | Required, trimmed |
| created_at | Date | Customer creation timestamp | Valid BSON Date |

## products

| Field | Type | Meaning / unit | Allowed values / validation |
|---|---|---|---|
| product_id | string | Unique product key | Required, unique |
| name | string | Product name | Required, non-empty |
| category | string | Product category | Electronics, Home & Kitchen, Fashion, Grocery |
| unit_price | number | Selling price (INR per unit) | Number, >= 0 |
| stock_qty | integer | Available units | Integer, >= 0 |
| active | boolean | Whether product is available | true / false |

## orders

| Field | Type | Meaning / unit | Allowed values / validation |
|---|---|---|---|
| order_id | string | Unique order key | Required, unique |
| customer_id | string | Customer foreign key | Must match an existing customer |
| order_date | Date | Order placement time | Valid BSON Date |
| status | string | Fulfilment state | Placed, Processing, Shipped, Delivered, Cancelled |
| items | array of objects | Purchased line items | At least one valid item |
| items.product_id | string | Product foreign key | Must match an existing product |
| items.product_name | string | Purchase-time product name | Required snapshot |
| items.unit_price | number | Purchase-time unit price (INR) | Number, >= 0 |
| items.quantity | integer | Number of units | Integer, > 0 |
| currency | string | Currency code | INR |

## payments

| Field | Type | Meaning / unit | Allowed values / validation |
|---|---|---|---|
| payment_id | string | Unique payment key | Required, unique |
| order_id | string | Order foreign key | Must match an existing order |
| amount | number | Amount attempted/paid (INR) | Number, >= 0 |
| method | string | Payment channel | UPI, Card, Net Banking, COD |
| status | string | Payment outcome | Successful, Pending, Failed, Refunded |
| paid_at | Date or null | Payment event time | Valid BSON Date or null |

## Missing-value policy
- Missing email and phone are represented as `null`, not empty strings or invented contact details.
- Required identifiers, customer names, product names, order dates, and order references cannot be null.
- A payment timestamp may be null for an unpaid/pending attempt.
- Invalid order records are excluded from the cleaned operational collection and retained in the raw seed only for auditability.
