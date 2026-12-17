# MongoDB Setup and Execution — Assignment 2

Database: `F1_analytics_2015-2026`

Required collections: `driver_standings`, `constructor_standings`, `drivers`, `constructors`.

## Prepare and import data

The four source CSV files and full instructions are included in [data/README.md](../data/README.md). From the repository root:

1. Run `python assignment2/scripts/prepare_dataset.py`.
2. Set your connection string in the `MONGODB_URI` environment variable.
3. Run the four `mongoimport` commands in the dataset README.
4. Verify the collection counts and numeric field types.

## Execute in MongoDB Compass

1. Open the required database and collection.
2. Select Aggregations.
3. Open the corresponding JSON file in `queries/`.
4. Copy only the array inside its `pipeline` property; the outer object is metadata.
5. Execute the pipeline, export the returned documents and save them under `outputs/`.

## Execute all queries in mongosh

From the repository root, after importing the data:

```bash
mongosh "$MONGODB_URI" --file assignment2/scripts/run_all_queries.js
```

The script selects the Assignment 2 database explicitly and runs all three pipelines.

## Interpretation checks

- `year`, `round`, `positionNumber` and `points` must be numeric.
- `driverId` and `constructorId` must be strings.
- Only entities with both midpoint and final-round snapshots are compared.
- Missing midpoint snapshots are not treated as zero.
- Positive position improvement means the final position number is lower.

No live Atlas execution is claimed until the queries are run in your environment.
