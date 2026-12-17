# Assignment 2 — Two Business Problems, Analysed With Queries

**Student:** Arpit Ganotra  
**Roll number:** 075012  
**Programme:** PGDM — Big Data Analytics, FORE School of Management  
**Dataset:** F1DB Formula 1 Database, release v2026.23.0  
**Analysis period:** 2015–2026  
**MongoDB database:** `F1_analytics_2015-2026`

---

## Executive summary

This assignment uses Formula 1 championship standings to examine two management questions. The first evaluates driver championship momentum by comparing cumulative points and positions at the season midpoint and final round. The second evaluates constructor seasonal performance shifts using the same midpoint-to-final comparison.

Three MongoDB aggregation pipelines are prepared: two for driver momentum and one for constructor performance movement. The pipelines calculate second-half points as the difference between final cumulative standings and midpoint cumulative standings. They also calculate championship position movement.

The pipelines are prepared for execution in MongoDB Compass or mongosh. Actual result documents and numerical findings must be inserted after execution against the student's MongoDB database. No output values are fabricated in this report.

## 1. Dataset, source and scope

- **Source:** F1DB Formula 1 Database — https://github.com/f1db/f1db
- **Release:** `v2026.23.0`
- **Licence:** Creative Commons Attribution 4.0 International (CC BY 4.0).
- **Processed subset:** 2015–2026, available at https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026
- **Database:** `F1_analytics_2015-2026`

The referenced dataset profile documents nine collections and 27,848 documents. The assignment primarily analyses `driver_standings` and `constructor_standings`. The reference collections `drivers` and `constructors` can be used to map entity IDs to names.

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

### 2.6 Interpretation
High second-half points combined with a positive position improvement indicate a strong late-season championship recovery. High points without a position gain may mean competitors also scored heavily. Interpret both measures together.

## 3. Business Problem 2 — Constructor Seasonal Performance Shift

### 3.1 Business question
Which constructors strengthened or weakened their championship position after the midpoint of a season?

### 3.2 Stakeholders and decision use
Team principals, technical directors, strategy departments and sponsors can use the comparison for season-end reviews and to identify teams whose relative championship position changed during the latter half of the calendar.

### 3.3 Metrics
- Second-half points = final cumulative constructor points − midpoint cumulative constructor points.
- Points change percentage = second-half points ÷ midpoint cumulative points × 100, when midpoint points are greater than zero.
- Position improvement = midpoint position − final position.

### 3.4 Query 3 — Constructor first-half versus second-half performance
The pipeline compares constructor cumulative points and position at the midpoint and final round. It calculates second-half points, percentage change relative to midpoint points and position improvement. Collection: `constructor_standings`.

### 3.5 Interpretation
A constructor adding substantial points and improving its position may have strengthened its competitive standing in the second half. A high percentage change should be considered alongside absolute points, particularly when the midpoint points base is small.

## 4. Methodology and limitations

The midpoint round is defined as `ceil(maximum season round / 2)`. For example, a 22-round season uses round 11. The final round is the maximum round recorded for the season.

The standings collections contain cumulative totals. Therefore, second-half points are calculated by subtracting the midpoint cumulative total from the final cumulative total; cumulative values are not summed across rounds.

Only entities with a standings snapshot at both comparison points are included. A driver who enters after the midpoint may be excluded rather than having missing points treated as zero. Points systems and sprint formats can vary across seasons, so cross-season comparisons require context. Historical constructor rebrands are not consolidated. Position movement is descriptive and does not establish the cause of a change.

## 5. Results and discussion — complete after execution

Insert actual query results after running the three pipelines. For each query, report the top three relevant entities per season, the metric values and a short interpretation. Include MongoDB Compass screenshots or exported JSON outputs in the `outputs/` directory.

| Query | Result summary to complete |
|---|---|
| BP1 Q1 | Top drivers by second-half points, by season |
| BP1 Q2 | Drivers with largest positive championship position movement |
| BP2 Q1 | Constructors ranked by second-half points and position improvement |

## 6. Recommendations — complete from actual results

Recommendations must be linked to the observed output. Possible discussion areas include late-season execution, development timing, driver adaptation and team performance trajectory. Avoid causal claims unless supported by additional evidence.

## 7. Execution instructions

1. Load the supplied processed CSV files into MongoDB using the documented collection names.
2. Select database `F1_analytics_2015-2026`.
3. Open the relevant standings collection in MongoDB Compass and select Aggregations.
4. Copy only the array inside the `pipeline` field of the corresponding query JSON file.
5. Run the pipeline, export the result documents and capture screenshots.
6. Complete the results and recommendations sections using the actual returned documents.

**Execution status:** Query pipelines and documentation have been prepared; they have not been executed against the student's Atlas instance in this session.

## References
- F1DB contributors, F1DB Formula 1 Database, release v2026.23.0, CC BY 4.0: https://github.com/f1db/f1db
- Processed F1 dataset, 2015–2026: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026
- Assignment format reference: https://github.com/YashAhlawat07/DBMS-Individual-Assignment-1/tree/main/assignment2

**AI-use disclosure:** AI assistance was used to structure the analysis, draft aggregation pipelines and prepare documentation. The student should execute, validate and review all outputs before submission.
