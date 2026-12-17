# Data Cleaning and Validation Report

## 1. Purpose

The raw seed collections deliberately include common data-quality problems. The preparation script creates clean operational collections while retaining raw collections for comparison and auditability.

## 2. Seeded issues and treatment

| Issue | Example in raw data | Cleaning treatment |
|---|---|---|
| Duplicate customer | Two customer records share a normalised email | Keep the first record in deterministic customer-ID order |
| Missing contact data | A customer has no email | Preserve as `null`; do not invent contact details |
| Inconsistent phone format | Spaces, punctuation or a leading zero/country code | Remove non-digits and standardise valid Indian 10-digit numbers to `+91-XXXXXXXXXX` |
| Category variants | `electronics`, `home and kitchen`, padded `FASHION` | Map to canonical category labels |
| Numeric value stored as text | Product price such as `"1299.50"` | Convert to a number; reject invalid or negative values |
| Invalid date | An order date contains `not-a-date` | Exclude the invalid order |
| Invalid quantity | An order line has a negative quantity | Remove the invalid line; retain the order only if a valid line remains |
| Broken reference | A payment points to a non-existent order | Exclude the orphan payment |
| Inconsistent casing/whitespace | Status and method values vary in case or contain spaces | Trim and map to canonical values |

## 3. Cleaning sequence

1. Read source data from the four `*_raw` collections.
2. Normalise customer email and remove duplicate non-null email values.
3. Normalise valid Indian phone numbers and preserve missing contact values as null.
4. Convert product prices and stock quantities to numeric values; standardise category labels.
5. Parse order dates into BSON Date values and reject invalid dates or unknown customers.
6. Remove invalid order lines and reject orders with no remaining valid items.
7. Exclude payments with missing order references, invalid methods/statuses or invalid amounts.
8. Insert cleaned collections, create unique identifier indexes and add indexes used for joins.
9. Apply MongoDB JSON Schema validators and run referential-integrity checks.

## 4. Expected counts for the supplied seed

The following counts are derived from the records in `01_setup_and_seed.js` and the rules in `02_clean_and_validate.js`. The script prints actual counts each time it is executed.

| Collection | Raw count | Expected clean count | Explanation |
|---|---:|---:|---|
| Customers | 5 | 4 | One duplicate email record removed |
| Products | 4 | 4 | All records retained after type/category standardisation |
| Orders | 4 | 3 | One invalid-date order excluded |
| Payments | 5 | 4 | One payment with an unknown order excluded |

One line with a negative quantity is removed from an otherwise valid order. A customer with a missing email remains in the cleaned collection with a null email.

## 5. Validation and integrity controls

The cleaning script creates unique indexes for customer, product, order and payment identifiers. It also creates a partial unique index for non-null customer emails.

Strict collection validators enforce required fields, BSON types, allowed categories/statuses and non-negative prices/amounts. Runtime integrity checks count:
- orders with no matching customer;
- payments with no matching order;
- order line items with no matching product;
- retained order line items with non-positive quantities.

The expected result for all four integrity checks is zero. If any check is non-zero, the script stops with an error rather than presenting the dataset as clean.

## 6. Evidence

Use the before/after counts and integrity summary printed by mongosh as execution evidence. Add genuine screenshots or exported output only after running the scripts. The expected counts in this document are a reference for checking the supplied seed, not a claim that the scripts have been run in a live database.
