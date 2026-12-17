# Dataset Profile and Quality Notes

## Source and scope
- F1DB Formula 1 Database, release `v2026.23.0`.
- Source: https://github.com/f1db/f1db
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0).
- Analytical period: 2015–2026 inclusive.
- Processed subset: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026
- Referenced MongoDB database: `F1_analytics_2015-2026`.

## Collections and reference counts
| Collection | Documents | Record meaning |
|---|---:|---|
| drivers | 59 | Driver reference |
| constructors | 23 | Constructor reference |
| circuits | 33 | Circuit reference |
| races | 256 | Grand Prix event |
| race_results | 5,207 | Driver's entry/result in a Grand Prix |
| qualifying_results | 5,190 | Driver qualifying result |
| pit_stops | 9,117 | Recorded pit stop |
| driver_standings | 5,364 | Driver championship snapshot |
| constructor_standings | 2,599 | Constructor championship snapshot |
| **Total** | **27,848** | |

These are the reference counts documented for the supplied dataset profile; verify live counts in your own Atlas database before submission.

## Fields used in this assignment
| Field | Meaning | Treatment |
|---|---|---|
| year | Season year | Partition key |
| round | Round number | Sort key and midpoint |
| driverId | Driver identifier | Driver grouping key |
| constructorId | Constructor identifier | Constructor grouping key |
| points | Cumulative championship points | Compare midpoint and final snapshots |
| positionNumber | Championship position | Lower number is a better position |

## Quality and validation
Before interpreting results, confirm:
- `year`, `round`, and the relevant entity ID are present.
- Each entity has no duplicate standings row for a given season and round.
- Midpoint and final snapshots exist for each included entity.
- `points` and `positionNumber` are numeric and consistent with the collection schema.
- Final-round selection is correct for every season.
- The calculated second-half points equal final cumulative points less midpoint cumulative points.

Do not treat missing midpoint snapshots as zero. Retain entity IDs in outputs and map them to names using `drivers` or `constructors` reference collections where needed.
