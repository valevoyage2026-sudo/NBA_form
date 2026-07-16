from __future__ import annotations

from typing import Any


def collect_frontend_fields(schema: dict[str, Any], prefix: tuple[str, ...] = ()) -> list[str]:
    """Recursively collect frontend field paths from the schema structure."""
    fields: list[str] = []

    for key, value in schema.items():
        if key in {"type", "rows"}:
            continue

        if isinstance(value, dict):
            if "columns" in value and isinstance(value["columns"], list):
                for column in value["columns"]:
                    if isinstance(column, dict) and "name" in column:
                        field_name = ".".join([*prefix, key, str(column["name"])])
                        fields.append(field_name)
            else:
                child_prefix = (*prefix, key)
                fields.extend(collect_frontend_fields(value, child_prefix))
        elif isinstance(value, list):
            continue
        else:
            field_name = ".".join([*prefix, key]) if prefix else str(key)
            fields.append(field_name)

    return fields
