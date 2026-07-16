from __future__ import annotations

import re
from difflib import SequenceMatcher
from typing import Any, Mapping, Sequence


def normalize_name(value: str) -> str:
    """Convert names to a comparable snake_case form."""
    cleaned = re.sub(r"(?<!^)(?=[A-Z])", "_", value)
    cleaned = re.sub(r"[^a-zA-Z0-9]+", "_", cleaned)
    cleaned = cleaned.strip("_")
    return cleaned.lower()


def tokenize(value: str) -> list[str]:
    """Split a normalized name into meaningful tokens."""
    normalized = normalize_name(value)
    return [token for token in normalized.split("_") if token]


def _explicit_score(frontend_field: str, table_name: str, column_name: str) -> float | None:
    """Apply hand-crafted rules for fields that clearly relate to known schema columns."""
    field = frontend_field.strip().lower()
    table = table_name.strip().lower()
    column = column_name.strip().lower()
    field_parts = [part for part in frontend_field.split(".") if part]
    field_last = field_parts[-1] if field_parts else frontend_field
    field_prefix = field_parts[:-1] if len(field_parts) > 1 else []

    if field.startswith("years."):
        year_aliases = {
            "cay": "is_cay",
            "caym1": "is_caym1",
            "caym2": "is_caym2",
            "caym3": "is_caym3",
            "caym4": "is_caym4",
            "caym5": "is_caym5",
            "caym6": "is_caym6",
        }
        expected = year_aliases.get(field_last.lower())
        if expected and column == expected:
            return 1.0

    if field.startswith("admissions."):
        admissions_aliases = {
            "n": "sanctioned_intake_n",
            "n1": "students_admitted_n1",
            "n2": "lateral_entry_n2",
            "n3": "separate_division_n3",
            "n4": "supernumerary_n4",
        }
        expected = admissions_aliases.get(field_last.lower())
        if expected and column == expected:
            return 1.0
        if table.startswith("admission") or "admission" in table or "intake" in column or "admitted" in column:
            return 0.8

    if field.startswith("placementinput."):
        placement_aliases = {
            "fs": "final_year_students_fs",
            "x": "placement_percentage",
            "y": "average_placement_p",
            "z": "placement_index_points",
        }
        expected = placement_aliases.get(field_last.lower())
        if expected and column == expected:
            return 1.0
        if table.startswith("placement") or "placement" in table or "placement" in column:
            return 0.82

    if field.startswith("academicperformance."):
        if table.startswith("academic_performance") or "academic_performance" in table:
            return 0.8
        if "academic" in table and "year" in table:
            return 0.78

    if field.startswith("cohortprogression."):
        if table.startswith("academic_performance") or "academic" in table:
            return 0.72

    if field.startswith("newevent."):
        if field_last == "year" and (column == "year_label" or column == "academic_year_label"):
            return 0.95
        if table.startswith("academic") and "year" in column:
            return 0.7

    if field.startswith("newparticipation."):
        participation_aliases = {
            "year": "year_label",
            "student": "students_involved",
            "event": "publication_type",
            "date": "created_at",
        }
        expected = participation_aliases.get(field_last.lower())
        if expected and column == expected:
            return 0.95
        if table.startswith("department") or "publication" in table or "students" in column:
            return 0.74

    if field_last == "year" and (column == "year_label" or column == "academic_year_label"):
        return 0.8

    if field_last in {"student", "students"} and ("student" in column or "students" in column):
        return 0.78

    if field_last in {"date", "created_at"} and column in {"created_at", "updated_at"}:
        return 0.72

    return None


def score_candidate(frontend_field: str, table_name: str, column_name: str) -> float:
    """Return a similarity score for a frontend field against a database column."""
    explicit_score = _explicit_score(frontend_field, table_name, column_name)
    if explicit_score is not None:
        return round(explicit_score, 2)

    field_parts = [part for part in frontend_field.split(".") if part]
    field_last = field_parts[-1] if field_parts else frontend_field
    field_prefix = field_parts[:-1] if len(field_parts) > 1 else []

    normalized_field = normalize_name(frontend_field)
    normalized_column = normalize_name(column_name)
    normalized_table = normalize_name(table_name)
    normalized_field_last = normalize_name(field_last)

    if normalized_field == f"{normalized_table}_{normalized_column}":
        return 1.0

    if normalized_field_last == normalized_column:
        return 0.95

    if frontend_field.lower() == column_name.lower():
        return 0.95

    score = 0.0
    score += SequenceMatcher(None, normalized_field_last, normalized_column).ratio() * 0.55
    score += SequenceMatcher(None, normalize_name(" ".join(field_prefix)), normalized_table).ratio() * 0.25

    field_tokens = set(tokenize(frontend_field))
    column_tokens = set(tokenize(column_name))
    table_tokens = set(tokenize(table_name))

    overlap = len(field_tokens & column_tokens) / max(1, len(field_tokens | column_tokens))
    score += overlap * 0.15

    table_overlap = len(field_tokens & table_tokens) / max(1, len(field_tokens | table_tokens))
    score += table_overlap * 0.05

    if re.search(r"\d+", field_last) and re.search(r"\d+", column_name):
        score += 0.05

    return round(score, 2)


def match_field(frontend_field: str, database_columns: Sequence[Mapping[str, str]]) -> dict[str, Any]:
    """Match a frontend field to a database column using heuristic scoring."""
    best_score = 0.0
    best_match: dict[str, str] | None = None

    for candidate in database_columns:
        score = score_candidate(frontend_field, str(candidate["table"]), str(candidate["column"]))
        if score > best_score:
            best_score = score
            best_match = {
                "table": str(candidate["table"]),
                "column": str(candidate["column"]),
            }

    if best_match and best_score >= 0.75:
        return {
            "status": "matched",
            "table": best_match["table"],
            "column": best_match["column"],
            "confidence": best_score,
        }

    if best_match and best_score >= 0.55:
        return {
            "status": "computed",
            "sources": [best_match["table"]],
        }

    return {"status": "unknown"}
