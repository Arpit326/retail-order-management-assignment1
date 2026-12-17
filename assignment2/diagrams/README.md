# Diagrams

The current analysis uses aggregation pipelines over the standings collections. Add an ER diagram or pipeline flow diagram here if required by the course submission rubric.

Core relationships:
- `driver_standings.driverId` → `drivers.id`
- `constructor_standings.constructorId` → `constructors.id`
- `driver_standings.year, round` and `constructor_standings.year, round` identify season-round snapshots.
