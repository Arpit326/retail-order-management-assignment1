# MongoDB Validation Report

**Status:** Prepared for student execution. No live Atlas execution is claimed in this report.

## Pre-submission checks
1. Confirm database name: `F1_analytics_2015-2026`.
2. Confirm collections: `driver_standings`, `constructor_standings`, `drivers`, and `constructors`.
3. Confirm fields: `year`, `round`, `driverId` / `constructorId`, `points`, `positionNumber`.
4. Check for duplicate entity-season-round standings records.
5. Check that every included entity has both a midpoint and final-round snapshot.
6. Verify second-half points as final cumulative points minus midpoint cumulative points.
7. Verify that a positive position-improvement value means the final position number is smaller.
8. Save the actual result documents and Compass screenshots in `outputs/`.

## Output files to add after execution
- `outputs/BP1_Q1_driver_second_half_momentum.json`
- `outputs/BP1_Q2_driver_championship_position_recovery.json`
- `outputs/BP2_Q1_constructor_seasonal_performance_shift.json`

Do not insert invented or illustrative values as actual query findings. Record execution date, database/collection used and any filters applied.
