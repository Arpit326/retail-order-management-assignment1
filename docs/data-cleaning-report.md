# Data Cleaning and Validation Report

## Seeded quality issues
The seed script intentionally creates representative source-data defects so that the preparation stage can be demonstrated.

| Issue | Raw example | Treatment |
|---|---|---|
| Duplicate customer | Two rows share the same email with different customer IDs | Keep the first canonical customer; remap references if required |
| Missing contact data | Customer email absent | Preserve as `null`; do not fabricate |
| Inconsistent phone format | Spaces, punctuation, or missing country prefix | Strip non-digits and standardise valid 10-digit Indian numbers to `+91-XXXXXXXXXX` |
| Category variants | `electronics`, `Home and Kitchen` | Map to canonical category labels |
| Inconsistent numeric type | Product price stored as a numeric string | Convert to a number; reject non-numeric values |
| Invalid date | Unparseable order date string | Exclude the invalid order from the cleaned collection |
| Invalid quantity | Negative line-item quantity | Remove the invalid line; retain order only if at least one valid line remains |
| Broken reference | Payment points to a non-existent order | Exclude orphan payment |
| Category/status whitespace or casing | Mixed case and extra spaces | Trim and map to canonical values |

## Cleaning sequence
1. Copy source records to raw collections (the seed collections are named `*_raw`).
2. Deduplicate customers using normalised email as the business key; retain a deterministic first record.
3. Preserve absent contact values as null and normalise valid phone numbers.
4. Convert prices to numeric values and map category labels to the approved vocabulary.
5. Parse dates into BSON Date values; reject records with unparseable mandatory dates.
6. Remove invalid order line items and reject orders with no remaining valid items.
7. Check customer, product, and order references; remove payments whose order does not exist.
8. Insert the prepared records into validated operational collections.

## Expected before/after counts for the supplied seed
The script prints actual counts at runtime. With the included sample records, the expected outcomes are:

| Collection | Raw records | Clean records | Explanation |
|---|---:|---:|---|
| Customers | 5 | 4 | One duplicate customer removed |
| Products | 4 | 4 | Type and category normalisation; no product rejected |
| Orders | 4 | 3 | One invalid-date order rejected |
| Payments | 5 | 4 | One payment with a broken order reference rejected |

One order also contains an invalid negative-quantity line item; that line is removed while its other valid item remains. A customer with a missing email remains in the cleaned data with a null email.

## Validation checks
The cleaning script reports:
- uniqueness of primary identifiers;
- numeric price, amount, and quantity types;
- valid order date values;
- positive line-item quantities;
- existing customer references for orders;
- existing order references for payments;
- product references for embedded order items.

The expected final state is zero duplicate customer IDs, zero orphan order/payment references, and no negative or zero quantities in retained order items.
