# Assignment 2 — Formula 1 Championship Analytics

**Course:** Database Management Systems  
**Student:** Arpit Ganotra | **Roll number:** 075012  
**Programme:** PGDM — Big Data Analytics  
**Institution:** FORE School of Management

## 1. Project overview

This assignment uses Formula 1 championship standings to examine two management questions:

1. **Driver Championship Momentum:** identify drivers gaining points and improving their championship position after the season midpoint.
2. **Constructor Seasonal Performance Shift:** compare constructor points and championship positions at the season midpoint and final round.

Three MongoDB aggregation pipelines are provided: two for drivers and one for constructors.

## 2. Folder contents

- `data/` — four source CSV files, provenance and import instructions.
- `queries/` — three aggregation pipelines in JSON wrapper files.
- `scripts/prepare_dataset.py` — converts CSV files to typed JSON Lines using Python's standard library.
- `scripts/run_all_queries.js` — runs all three pipelines against the Assignment 2 database.
- `mongodb/README.md` — import and execution instructions.
- `documentation/` — business problems, metrics, dataset profile and validation checklist.
- `reports/assignment2_report.md` — academic report.
- `outputs/` — location for actual query exports and screenshots after execution.
- `diagrams/` — diagram documentation.

## 3. Dataset

F1DB Formula 1 Database, release `v2026.23.0`, CC BY 4.0. The four CSV inputs required for this analysis are included in this folder. See [data/README.md](data/README.md) for attribution and import instructions.

## 4. Business problems and queries

| ID | Business problem | Collection | Analysis |
|---|---|---|---|
| BP1 Q1 | Driver Championship Momentum | `driver_standings` | Points added after midpoint |
| BP1 Q2 | Driver Championship Momentum | `driver_standings` | Championship position improvement |
| BP2 Q1 | Constructor Seasonal Performance Shift | `constructor_standings` | Points added, percentage change and position movement |

Midpoint round = ceiling of half the season's maximum round. Final round = maximum round recorded for that season. As standings points are cumulative, second-half points are calculated as final cumulative points minus midpoint cumulative points.

## 5. Run Assignment 2 independently

Requirements: Python 3, MongoDB Database Tools (`mongoimport`) and MongoDB Shell (`mongosh`).

1. From the repository root, run `python assignment2/scripts/prepare_dataset.py`.
2. Set your MongoDB connection string in the `MONGODB_URI` environment variable.
3. Follow [data import instructions](data/README.md) to import the four collections into `F1_analytics_2015-2026`.
4. Run `mongosh "$MONGODB_URI" --file assignment2/scripts/run_all_queries.js` (in PowerShell, use `mongosh "$env:MONGODB_URI" --file assignment2/scripts/run_all_queries.js`).

The complete import and query workflow is contained within Assignment 2. It does not depend on Assignment 1.

## 6. Results and evidence

The query files and report are prepared, but no live MongoDB execution is claimed. After running the pipelines, save actual JSON results and Compass screenshots in `outputs/`, then complete the results and recommendations sections in [the report](reports/assignment2_report.md).

## 7. AI-use note

AI assistance was used to help structure the business analysis, develop aggregation pipelines and prepare documentation. The student should execute and review the queries, validate the outputs and ensure they can explain the methodology and results.
