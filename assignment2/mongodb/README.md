# MongoDB Setup and Execution

Database: `F1_analytics_2015-2026`

Primary collections:
- `driver_standings`
- `constructor_standings`

Reference collections:
- `drivers`
- `constructors`

## Execute in MongoDB Compass
1. Open the database and select the required collection.
2. Select Aggregations.
3. Open the corresponding query JSON in `queries/`.
4. Copy only the JSON array stored in the `pipeline` property.
5. Paste/import the pipeline and execute.
6. Export results as JSON and save them under `outputs/`.

## Execute in mongosh
Run `scripts/run_all_queries.js` after connecting to the cluster and selecting the database. The script prints results for all three pipelines.

The scripts assume the field names and collection names match the processed dataset. Validate the schema in your own Atlas database before interpreting results.
