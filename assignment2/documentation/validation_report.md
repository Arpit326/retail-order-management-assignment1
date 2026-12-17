# MongoDB Validation Report

**Status:** Dataset inputs and validation steps are included. Live database execution has not been performed in this session.

## 1. Source and import checks

- [x] Four source CSV files are included in `assignment2/data/`.
- [x] A Python standard-library conversion script is included.
- [ ] Run `python assignment2/scripts/prepare_dataset.py` successfully.
- [ ] Import the four generated JSONL files into MongoDB.
- [ ] Record actual imported document counts.
- [ ] Confirm database name: `F1_analytics_2015-2026`.

## 2. Schema checks

- [ ] `year`, `round`, `positionNumber` and `points` are numeric in both standings collections.
- [ ] `driverId` and `constructorId` are strings.
- [ ] `drivers.id` and `constructors.id` match the standings identifiers.

## 3. Analytical checks

- [ ] No duplicate entity-season-round standings records exist.
- [ ] Maximum round per year matches the final round represented in the standings data.
- [ ] Midpoint round follows the documented ceiling convention.
- [ ] Included entities have both midpoint and final-round snapshots.
- [ ] Second-half points equal final cumulative points minus midpoint cumulative points.
- [ ] Positive position improvement means the final position number is smaller.

## 4. Evidence to save

After executing the queries, save:
- `outputs/BP1_Q1_driver_second_half_momentum.json`
- `outputs/BP1_Q2_driver_championship_position_recovery.json`
- `outputs/BP2_Q1_constructor_seasonal_performance_shift.json`
- genuine MongoDB Compass screenshots showing the collection, pipeline and returned documents.

Record the execution date, database, collection and any filters. Do not add invented values or screenshots. Complete the report's findings and recommendations only from actual outputs.
