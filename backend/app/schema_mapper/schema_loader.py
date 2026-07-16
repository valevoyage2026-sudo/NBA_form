from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Optional


def resolve_backend_root() -> Path:
    """Return the backend directory that contains the schema files."""
    return Path(__file__).resolve().parents[2]


def load_json_file(path: Path) -> Any:
    """Load a JSON document from disk."""
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def load_frontend_schema(path: Optional[Path] = None) -> dict[str, Any]:
    """Load the frontend schema JSON file."""
    schema_path = path or (resolve_backend_root() / "frontend_schema.json")
    return load_json_file(schema_path)


def load_database_schema(path: Optional[Path] = None) -> dict[str, dict[str, Any]]:
    """Load the database schema JSON file."""
    schema_path = path or (resolve_backend_root() / "schema_data")
    with schema_path.open("r", encoding="utf-8") as handle:
        raw_content = handle.read().strip()

    if not raw_content:
        return {}

    return json.loads(raw_content)
