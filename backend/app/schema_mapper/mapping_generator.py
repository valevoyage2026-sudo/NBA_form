from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Optional

try:
    from .schema_loader import load_database_schema, load_frontend_schema, resolve_backend_root
    from .frontend_parser import collect_frontend_fields
    from .db_parser import collect_database_columns
    from .matcher import match_field
except ImportError:  # pragma: no cover
    from schema_loader import load_database_schema, load_frontend_schema, resolve_backend_root
    from frontend_parser import collect_frontend_fields
    from db_parser import collect_database_columns
    from matcher import match_field


def generate_field_mapping(
    frontend_schema_path: Optional[Path] = None,
    database_schema_path: Optional[Path] = None,
    output_path: Optional[Path] = None,
) -> dict[str, Any]:
    """Create the field-to-database-column mapping JSON."""
    frontend_schema = load_frontend_schema(frontend_schema_path)
    database_schema = load_database_schema(database_schema_path)

    frontend_fields = collect_frontend_fields(frontend_schema)
    database_columns = collect_database_columns(database_schema)

    mapping: dict[str, Any] = {}
    for field_name in frontend_fields:
        mapping[field_name] = match_field(field_name, database_columns)

    if output_path is None:
        output_path = Path(__file__).resolve().parent / "output" / "field_mapping.json"

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(mapping, indent=2), encoding="utf-8")

    return mapping


if __name__ == "__main__":
    generate_field_mapping()
