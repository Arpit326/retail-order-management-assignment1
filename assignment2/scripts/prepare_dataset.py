#!/usr/bin/env python3
"""Convert included F1DB CSVs into typed JSON Lines for mongoimport.
Run from any directory: python assignment2/scripts/prepare_dataset.py
Uses only Python's standard library.
"""
import csv, json
from pathlib import Path

ASSIGNMENT = Path(__file__).resolve().parents[1]
DATA = ASSIGNMENT / "data"
OUT = DATA / "mongoimport"
SOURCES = {
    "f1db-drivers.csv": "drivers.jsonl",
    "f1db-constructors.csv": "constructors.jsonl",
    "f1db-races-driver-standings.csv": "driver_standings.jsonl",
    "f1db-races-constructor-standings.csv": "constructor_standings.jsonl",
}
INT_FIELDS = {
    "raceId", "year", "round", "positionDisplayOrder", "positionNumber",
    "positionsGained", "permanentNumber", "bestChampionshipPosition",
    "bestStartingGridPosition", "bestRaceResult", "bestSprintRaceResult",
    "totalChampionshipWins", "totalRaceEntries", "totalRaceStarts",
    "totalRaceWins", "totalRaceLaps", "totalPodiums", "totalPolePositions",
    "totalFastestLaps", "totalSprintRaceStarts", "totalSprintRaceWins",
    "totalDriverOfTheDay", "totalGrandSlams", "total1And2Finishes", "totalPodiumRaces",
}
FLOAT_FIELDS = {"points", "totalPoints", "totalChampionshipPoints"}
BOOL_FIELDS = {"championshipWon"}

def convert(field, raw):
    value = (raw or "").strip()
    if not value:
        return None
    if field in BOOL_FIELDS:
        if value.lower() in ("true", "1"): return True
        if value.lower() in ("false", "0"): return False
        raise ValueError(f"Invalid boolean {field}={value!r}")
    if field in INT_FIELDS: return int(value)
    if field in FLOAT_FIELDS: return float(value)
    return value

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for source_name, output_name in SOURCES.items():
        source = DATA / source_name
        if not source.exists():
            raise FileNotFoundError(source)
        count = 0
        with source.open(encoding="utf-8-sig", newline="") as src, (OUT / output_name).open("w", encoding="utf-8") as dst:
            reader = csv.DictReader(src)
            if not reader.fieldnames: raise ValueError(f"Missing CSV header: {source}")
            for row in reader:
                doc = {k: convert(k, v) for k, v in row.items() if k is not None}
                dst.write(json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + "\n")
                count += 1
        total += count
        print(f"{source_name}: {count:,} rows -> {output_name}")
    print(f"Prepared {total:,} documents in {OUT}")

if __name__ == "__main__":
    main()
