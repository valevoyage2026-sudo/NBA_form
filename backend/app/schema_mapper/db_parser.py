from __future__ import annotations

from typing import Any, Mapping


def collect_database_columns(schema: Mapping[str, Any]) -> list[dict[str, str]]:
    """Extract table and column pairs from the database schema."""
    database_columns: list[dict[str, str]] = []

    for table_name, table_details in schema.items():
        columns = table_details.get("columns", [])
        for column in columns:
            if isinstance(column, dict) and "name" in column:
                column_name = str(column["name"]).strip()
                if column_name:
                    database_columns.append(
                        {
                            "table": str(table_name),
                            "column": column_name,
                            "full_name": f"{table_name}.{column_name}",
                        }
                    )

    return database_columns
