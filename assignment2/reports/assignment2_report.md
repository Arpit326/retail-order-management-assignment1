# Assignment 2 — Formula 1 Championship Analytics

**Course:** Database Management Systems  
**Student:** Arpit Ganotra | **Roll number:** 075012  
**Programme:** PGDM — Big Data Analytics, FORE School of Management  
**Dataset:** F1DB Formula 1 Database, release `v2026.23.0`  
**Analysis period:** 2015–2026  
**MongoDB database:** `F1_analytics_2015-2026`

---

## Executive summary

This assignment uses Formula 1 championship standings to examine two management questions. The first evaluates driver championship momentum by comparing cumulative points and positions at the season midpoint and final round. The second evaluates constructor seasonal performance shifts using the same midpoint-to-final comparison.

Three MongoDB aggregation pipelines are prepared: two for driver momentum and one for constructor performance movement. The pipelines calculate second-half points as the difference between final cumulative standings and midpoint cumulative standings. They also calculate championship position movement.

The four CSV inputs required for the analysis and a reproducible data-preparation/import workflow are included in this assignment folder. The pipelines and documentation are prepared, but the database queries have not been executed in the student's MongoDB environment in this session. Numerical findings and screenshots must be added after execution; no result values are fabricated in this report.

## 1. Dataset and preparation

- Original dataset: F1DB Formula 1 Database — https://github.com/f1db/f1db
- Release: `v2026.23.0`
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0).
- Processed subset: 2015–2026, source: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026

This folder includes four CSV inputs: driver standings, constructor standings, driver reference data and constructor reference data. A Python standard-library script converts them into typed JSON Lines files for MongoDB import. Full provenance and import instructions are in [data/README.md](../data/README.md).

## 2. Business Problem 1 — Driver Championship Momentum

### 2.1 Business question

Which drivers gained the most championship points after the season midpoint, and which drivers improved their championship position by the final round?

### 2.2 Stakeholders and decision use

Driver management, team sporting directors and performance analysts can use this analysis during season reviews to identify late-season scoring momentum and championship position recovery.

### 2.3 Metrics

- Midpoint round = ceiling of (final round number ÷ 2).
- Second-half points = final cumulative driver points − midpoint cumulative driver points.
- Position improvement = midpoint position − final position. A positive value indicates improvement.

Only driver-season records with standings snapshots at both comparison rounds are included.

### 2.4 Query 1 — Driver second-half points momentum

The first pipeline compares cumulative points at the midpoint and final round, derives points added after the midpoint and ranks drivers within each season. Collection: `driver_standings`.

### 2.5 Query 2 — Driver championship position recovery

The second pipeline calculates the change in championship position and uses second-half points as a supporting indicator. Collection: `driver_standings`.

### 2.6 Interpretation framework

High second-half points combined with a positive position improvement indicate a strong late-season championship recovery. High points without a position gain may mean competitors also scored heavily. Interpret both measures together.

## 3. Business Problem 2 — Constructor Seasonal Performance Shift

### 3.1 Business question

Which constructors strengthened or weakened their championship position after the midpoint of a season?

### 3.2 Stakeholders and decision use

Team principals, technical directors, strategy departments and sponsors can use the comparison for season-end reviews and to identify teams whose relative championship position changed during the latter half of the calendar.

### 3.3 Metrics

- Second-half points = final cumulative constructor points − midpoint cumulative constructor points.
- Points change percentage = second-half points ÷ midpoint cumulative points × 100, when midpoint cumulative points are greater than zero.
- Position improvement = midpoint position − final position.

### 3.4 Query 3 — Constructor seasonal performance shift

The pipeline compares constructor cumulative points and position at the midpoint and final round. It calculates second-half points, percentage change relative to midpoint points and position improvement. Collection: `constructor_standings`.

### 3.5 Interpretation framework

A constructor adding substantial points and improving its position may have strengthened its competitive standing in the second half. A high percentage change should be considered alongside absolute points, particularly when the midpoint points base is small.

## 4. Methodology and limitations

The midpoint round is defined as `ceil(maximum season round / 2)`. For example, a 22-round season uses round 11. The final round is the maximum round recorded for that season.

The standings collections contain cumulative totals. Therefore, second-half points are calculated by subtracting the midpoint cumulative total from the final cumulative total; cumulative values are not summed across rounds.

Only entities with a standings snapshot at both comparison points are included. A driver who enters after the midpoint may be excluded rather than having missing points treated as zero. Points systems and sprint formats can vary across seasons, so cross-season comparisons require context. Historical constructor rebrands are not consolidated. Position movement is descriptive and does not establish the cause of a change.

## 5. Results and discussion — complete after execution

Insert actual query results after running the three pipelines. For each query, report the top three relevant entities per season, metric values and a short interpretation. Include MongoDB Compass screenshots or exported JSON outputs in the `outputs/` directory.

| Query | Result summary to complete |
|---|---|
| BP1 Q1 | Top drivers by second-half points, by season |
| BP1 Q2 | Drivers with largest positive championship position movement |
| BP2 Q1 | Constructors ranked by second-half points and position improvement |

## 6. Recommendations — complete from actual results

Recommendations must be linked to observed output. Possible discussion areas include late-season execution, development timing, driver adaptation and team performance trajectory. Avoid causal claims unless supported by additional evidence.

## 7. Reproducibility

1. Run `python assignment2/scripts/prepare_dataset.py` from the repository root.
2. Import the four generated JSONL files into MongoDB using the commands in [data/README.md](../data/README.md).
3. Run `mongosh "$MONGODB_URI" --file assignment2/scripts/run_all_queries.js`.
4. Export actual results and save them in `outputs/`.
5. Complete findings and recommendations using those outputs.

**Execution status:** Source CSVs and the data-preparation workflow are included; query pipelines and documentation are prepared; live MongoDB execution and result capture remain to be completed.

## References

- F1DB contributors, F1DB Formula 1 Database, release v2026.23.0, CC BY 4.0: https://github.com/f1db/f1db
- Processed F1 dataset, 2015–2026: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026
- Assignment format reference: https://github.com/YashAhlawat07/DBMS-Individual-Assignment-1/tree/main/assignment2

**AI-use disclosure:** AI assistance was used to structure the analysis, draft aggregation pipelines and prepare documentation. The student should execute, validate and review all outputs before submission.
