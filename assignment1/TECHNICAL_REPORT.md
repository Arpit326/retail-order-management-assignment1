# Assignment 1 — MongoDB Technical Due Diligence Report

**Student:** Arpit Ganotra  
**Roll Number:** 075012  
**Institution:** FORE School of Management  
**Project:** Retail Order Management System  
**Repository folder:** `assignment1/`

## Executive Summary

The Retail Order Management assignment was reviewed through repository inspection, data-quality checks and MongoDB execution using a separate temporary audit database. The cleaning outcomes and all eight documented query operations were verified against the supplied synthetic retail dataset. No existing databases were modified.

## Verified Collection Counts

| Collection | Raw documents | Clean documents |
|---|---:|---:|
| Customers | 5 | 4 |
| Products | 4 | 4 |
| Orders | 4 | 3 |
| Payments | 5 | 4 |
| **Total** | **18** | **15** |

## Data Integrity Verification

The audit reported:

- Zero orders referencing missing customers.
- Zero payments referencing missing orders.
- Zero order items referencing missing products.
- Zero invalid retained order quantities.
- Zero duplicate IDs in cleaned collections.
- Zero duplicate non-null customer email addresses.

## Query Verification

All eight documented query operations returned successfully:

1. Retrieve delivered orders.
2. Sort the product catalogue by price.
3. Group orders by fulfilment status.
4. Calculate order values from embedded line items.
5. Join orders with customer details.
6. Join successful payments with order details.
7. Aggregate product demand by units.
8. Report document counts across collections.

## Recommended Refinements

- Retain a clear warning that the seed script drops and recreates the target database.
- Validate payment amounts using a finite-number check.
- Define whether cancelled orders should contribute to units-sold calculations.
- Confirm that unique indexes and JSON Schema validators are enforced in the target MongoDB instance.
- Preserve genuine execution screenshots and exported query outputs as submission evidence.

## Final Assessment

The data-cleaning workflow, referential-integrity checks and eight query operations are technically coherent within the audit scope. Remaining work is to confirm index and schema-validator enforcement and retain actual execution evidence. This review does not certify compliance with every requirement in the official assignment rubric.
