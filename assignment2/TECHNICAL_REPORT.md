# Assignment 2 — MongoDB Technical Due Diligence Report

**Student:** Arpit Ganotra  
**Roll Number:** 075012  
**Institution:** FORE School of Management  
**Project:** Formula 1 Championship Analytics  
**Repository folder:** `assignment2/`

## Executive Summary

The Formula 1 Championship Analytics assignment was reviewed through repository inspection, data-quality checks and live MongoDB Atlas execution using a separate temporary audit database. The four source CSV files were imported, and all three aggregation pipelines executed successfully. No existing databases were modified.

## Verified Collection Counts

| Collection | Documents |
|---|---:|
| Drivers | 59 |
| Constructors | 23 |
| Driver standings | 5,364 |
| Constructor standings | 2,599 |
| **Total** | **8,045** |

## Data Quality Verification

- Zero duplicate driver-season-round records.
- Zero duplicate constructor-season-round records.
- Year, round and points fields were numeric.
- Driver and constructor identifiers were strings.
- Twelve seasons were represented, from 2015 through 2026.
- The 2026 data contained 23 rounds.
- Collection counts and per-year aggregate summaries matched a separate accessible F1 Atlas database. This was not a byte-for-byte comparison.

## Aggregation Pipeline Execution

| Pipeline | Analysis | Returned records |
|---|---|---:|
| BP1 Q1 | Driver second-half points momentum | 252 |
| BP1 Q2 | Driver championship-position recovery | 252 |
| BP2 Q1 | Constructor seasonal performance shift | 122 |

## Illustrative 2026 Findings

- Max Verstappen added 229 points after the midpoint and improved four championship positions.
- Mercedes added 311 constructor points after the midpoint.
- Red Bull added 296 constructor points and improved one championship position.

## Recommended Refinements

- Filter BP1 Q2 to positive position improvements when the objective is to identify only drivers who moved up.
- Enrich the outputs with driver and constructor names through the reference collections.
- Preserve exported aggregation results in JSON format.
- Add genuine MongoDB Compass screenshots as execution evidence.

## Final Assessment

The dataset checks and three aggregation pipelines support the analytical structure of the assignment within the audit scope. The principal refinements are to sharpen the position-recovery metric, enrich result labels and retain execution evidence. The cross-database comparison was at aggregate level, not byte-for-byte. This review does not certify compliance with every requirement in the official assignment rubric.
