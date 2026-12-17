# Assignment 2 Dataset — F1DB 2015–2026

## Included source files

| CSV file | MongoDB collection | Use |
|---|---|---|
| `f1db-races-driver-standings.csv` | `driver_standings` | Driver cumulative standings by season and round |
| `f1db-races-constructor-standings.csv` | `constructor_standings` | Constructor cumulative standings by season and round |
| `f1db-drivers.csv` | `drivers` | Driver ID-to-name lookup |
| `f1db-constructors.csv` | `constructors` | Constructor ID-to-name lookup |

## Provenance and attribution

Original dataset: F1DB Formula 1 Database, release `v2026.23.0`, licensed under Creative Commons Attribution 4.0 International (CC BY 4.0): https://github.com/f1db/f1db

Processed 2015–2026 subset source: https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026

The four CSV inputs required for this assignment are included here so Assignment 2 does not depend on files stored in Assignment 1 or on a separate local dataset. Retain the attribution when reusing the processed subset.

## Prepare import files

From the repository root, run:

```bash
python assignment2/scripts/prepare_dataset.py
```

The Python script uses only the standard library. It converts numeric and boolean columns to proper JSON types and creates newline-delimited JSON files in `assignment2/data/mongoimport/`.

## Import into MongoDB

Set your connection string as the `MONGODB_URI` environment variable in your terminal. Do not place credentials in this repository. Run from the repository root. For PowerShell, set it with `$env:MONGODB_URI = "<YOUR_MONGODB_URI>"`; for macOS/Linux, use `export MONGODB_URI="<YOUR_MONGODB_URI>"`. Then run:

```bash
mongoimport --uri "$MONGODB_URI" --db F1_analytics_2015-2026 --collection drivers --file assignment2/data/mongoimport/drivers.jsonl
mongoimport --uri "$MONGODB_URI" --db F1_analytics_2015-2026 --collection constructors --file assignment2/data/mongoimport/constructors.jsonl
mongoimport --uri "$MONGODB_URI" --db F1_analytics_2015-2026 --collection driver_standings --file assignment2/data/mongoimport/driver_standings.jsonl
mongoimport --uri "$MONGODB_URI" --db F1_analytics_2015-2026 --collection constructor_standings --file assignment2/data/mongoimport/constructor_standings.jsonl
```

Import into a clean target database. Re-running the commands without replacing the collections can create duplicate documents. If you need to replace an existing import, verify that the target collections contain nothing you need and use `--drop` for the relevant collection import.

## Verify import

In mongosh:

```javascript
use("F1_analytics_2015-2026")
db.driver_standings.countDocuments()
db.constructor_standings.countDocuments()
db.drivers.countDocuments()
db.constructors.countDocuments()
db.driver_standings.findOne()
db.constructor_standings.findOne()
```

Confirm that `year`, `round`, `positionNumber` and `points` are numeric, and driver/constructor identifiers are strings before running the aggregation pipelines.
