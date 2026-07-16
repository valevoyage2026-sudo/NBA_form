# Schema Mapper

This folder contains the backend-only schema comparison and field mapping layer for the NBA Recommendation Engine.

## What was implemented

The schema mapper performs the following tasks:

1. Reads the frontend schema from the backend schema file.
2. Reads the PostgreSQL-style database schema from the saved schema data file.
3. Recursively collects frontend fields such as:
   - admissions.n
   - admissions.n1
   - placementInput.fs
   - newEvent.year
4. Extracts database tables and columns from the database schema.
5. Compares frontend fields with database columns using matching rules such as:
   - exact match
   - case-insensitive match
   - snake_case vs camelCase
   - similar names
6. Produces a mapping JSON file that records the result for each frontend field.

## Why this was implemented

This layer was added to fulfill the requested task of comparing the frontend schema with the database schema and generating a mapping artifact without changing the frontend.

The goal was to create a modular backend component that can:
- separate schema loading from parsing and matching
- keep the logic easy to extend later
- generate a reusable mapping file for downstream use
- avoid any SQL generation or database access

## Folder structure and file purposes

- schema_loader.py: loads the frontend schema JSON and the database schema data file from disk
- frontend_parser.py: recursively collects frontend field paths such as admissions.n and newEvent.year
- db_parser.py: extracts database tables and their columns into a flat list for comparison
- matcher.py: applies the comparison rules and assigns statuses such as matched, computed, or unknown
- mapping_generator.py: orchestrates the full flow and writes the final mapping JSON file
- output/field_mapping.json: generated output file containing the final schema mapping results
- __init__.py: marks the folder as a Python package for imports

## Example usage

Run the generator with:

```python
from app.schema_mapper.mapping_generator import generate_field_mapping

mapping = generate_field_mapping()
print(mapping)
```

## Example output

```json
{
  "admissions.n": {
    "status": "matched",
    "table": "admission_statistics",
    "column": "sanctioned_intake_n",
    "confidence": 0.91
  },
  "placementInput.fs": {
    "status": "matched",
    "table": "placements",
    "column": "placed_students",
    "confidence": 0.88
  },
  "facultyStudentRatio": {
    "status": "computed",
    "sources": [
      "students",
      "faculty"
    ]
  },
  "unknownField": {
    "status": "unknown"
  }
}
```

## Notes

- This implementation is backend-only.
- No FastAPI endpoints were added.
- No SQL generation was implemented.
- No live PostgreSQL queries were performed.
- The mapper works only on schema comparison and file-based output generation.
