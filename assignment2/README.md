# Assignment 2 — Two Business Problems, Analysed With Queries

**Student:** Arpit Ganotra  
**Roll number:** 075012  
**Institution:** FORE School of Management  
**Programme:** PGDM (BDA)  
**Status:** Query development and documentation prepared; MongoDB execution and student review remain.

**AI-use disclosure:** AI tools assisted with research planning, aggregation query development and documentation. The student should execute and validate the pipelines, review the findings and ensure the submission reflects their own understanding.

## Dataset
F1DB Formula 1 Database, release v2026.23.0, CC BY 4.0. Source: https://github.com/f1db/f1db. The processed 2015–2026 subset is available in [the companion F1 analytics repository](https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics), under data/processed/2015-2026/.

The referenced Atlas database is `F1_analytics_2015-2026`. It contains nine collections and 27,848 documents according to the dataset profile. This assignment uses `driver_standings` and `constructor_standings`.

## Business problems
1. **BP1 — Driver Championship Momentum:** compare drivers' cumulative points and championship positions at the season midpoint and final round to identify late-season scoring momentum and position recovery.
2. **BP2 — Constructor Seasonal Performance Shift:** compare constructor points and championship positions at the midpoint and season end to identify teams gaining or losing momentum in the second half.

Stakeholders, populations, fields, metrics, assumptions and limitations are documented in [business_problems_and_metrics.md](documentation/business_problems_and_metrics.md).

## Run the queries
Use MongoDB Compass Aggregations against the following collections:
1. `queries/BP1_Q1_driver_second_half_momentum.json` — `driver_standings`
2. `queries/BP1_Q2_driver_championship_position_recovery.json` — `driver_standings`
3. `queries/BP2_Q1_constructor_seasonal_performance_shift.json` — `constructor_standings`

**MongoDB Compass import note:** Each query JSON file is a wrapper object containing metadata and a `pipeline` field. For **Import Pipeline from Text**, use only the array inside `pipeline`, not the outer wrapper object.

## Results and evidence
- [Analysis report](reports/assignment2_report.md)
- [Business problems and metrics](documentation/business_problems_and_metrics.md)
- [Dataset profile and quality notes](documentation/dataset_profile_and_quality.md)
- [Validation checklist](documentation/validation_report.md)
- [MongoDB execution instructions](mongodb/README.md)
- [Runnable mongosh script](scripts/run_all_queries.js)

Query outputs are intentionally not fabricated. Run all three pipelines in your MongoDB database and save the returned documents in `outputs/`.

## Limitations
These are descriptive comparisons, not causal explanations. Points systems and sprint formats can vary across seasons. Midpoint comparisons require a standings snapshot at the exact midpoint round and at the final round. Drivers or constructors without both snapshots are excluded. Constructor identities are not consolidated across historical rebrands.

## Completion checklist
- [x] Same F1DB dataset and period as the reference project
- [x] Two distinct business problems and three aggregation pipelines prepared
- [x] Methodology, assumptions and limitations documented
- [ ] Execute all three pipelines in MongoDB Compass or mongosh
- [ ] Save actual outputs and screenshots in `outputs/`
- [ ] Complete findings and recommendations using actual outputs
- [ ] Student review and course submission
