# Dataset Profile and Quality Notes

## Source and scope

- Original dataset: F1DB Formula 1 Database, release `v2026.23.0`.
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0).
- Original source: https://github.com/f1db/f1db
- Processed subset: 2015–2026.
- Processed subset source: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026
- Four source CSV files are included in [the Assignment 2 data folder](../data/).

## Included collections

| Source CSV | MongoDB collection | Key fields |
|---|---|---|
| `f1db-races-driver-standings.csv` | `driver_standings` | raceId, year, round, positionNumber, driverId, points |
| `f1db-races-constructor-standings.csv` | `constructor_standings` | raceId, year, round, positionNumber, constructorId, points |
| `f1db-drivers.csv` | `drivers` | id, name |
| `f1db-constructors.csv` | `constructors` | id, name |

The broader reference project documents nine collections and 27,848 records across its full database. This submission includes the four source files required for the current analysis, rather than claiming that the full nine-collection database is included.

## Type preparation

The included `scripts/prepare_dataset.py` uses Python's standard library to convert CSV rows into JSON Lines:
- year, round, race IDs and position fields are converted to integers;
- points fields are converted to numeric values;
- championship flags are converted to booleans;
- driver and constructor IDs remain strings;
- empty CSV values become null.

The script prints the actual row count processed for each file. MongoDB collection counts should be recorded after import; reference-project totals are not proof of a live import.

## Quality checks before analysis

Confirm:
1. `year`, `round`, `positionNumber` and `points` are numeric.
2. `driverId` and `constructorId` are strings.
3. No duplicate standings rows exist for the same entity, season and round.
4. Each season's maximum round corresponds to the final standings snapshot.
5. Included entities have both midpoint and final snapshots.
6. Second-half points equal final cumulative points minus midpoint cumulative points.

Do not treat missing midpoint snapshots as zero. Retain entity IDs in outputs and use the `drivers` and `constructors` reference collections to map IDs to names when discussing results.
