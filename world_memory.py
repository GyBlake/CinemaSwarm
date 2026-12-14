"""Local, namespaced lexical retrieval for CinemaSwarm world packages.

Uses SQLite FTS5 from the Python standard library. Each database is bound to one
world_id; retrieval never searches across world packages.
"""
from __future__ import annotations

import json
import re
import sqlite3
from pathlib import Path
from typing import Any


INDEXABLE_SECTIONS = (
    "premise", "creator_recalled_thread", "entities", "relationships",
    "chronology", "glossary", "mechanics", "opening_arc", "canon_locks",
    "production_contract", "doctrine",
)


def _render(value: Any) -> str:
    if isinstance(value, str):
        return value
    return json.dumps(value, ensure_ascii=False, sort_keys=True)


def _records(index: dict, brief: str) -> list[dict[str, str]]:
    world_id = index["world_id"]
    records = [{
        "record_id": f"{world_id}:series-brief",
        "world_id": world_id,
        "kind": "series_brief",
        "label": index.get("title", world_id),
        "body": brief,
        "source": "series.txt",
        "certainty": "creator_supplied_brief",
    }]
    for section in INDEXABLE_SECTIONS:
        value = index.get(section)
        if value is None:
            continue
        values = value if isinstance(value, list) else [value]
        for number, item in enumerate(values, start=1):
            if isinstance(item, dict):
                label = (
                    item.get("name") or item.get("term") or item.get("title")
                    or item.get("id") or f"{section}-{number}"
                )
                source = item.get("source") or "world-index.json"
                certainty = item.get("certainty") or item.get("status") or "indexed_context"
                record_id = item.get("id") or f"{section}-{number}"
            else:
                label = f"{section}-{number}" if isinstance(value, list) else section
                source = "world-index.json"
                certainty = "indexed_context"
                record_id = f"{section}-{number}"
            records.append({
                "record_id": f"{world_id}:{section}:{record_id}",
                "world_id": world_id,
                "kind": section,
                "label": str(label),
                "body": _render(item),
                "source": str(source),
                "certainty": str(certainty),
            })
    for number, source in enumerate(index.get("source_documents", []), start=1):
        records.append({
            "record_id": f"{world_id}:source:{number}",
            "world_id": world_id,
            "kind": "source_document",
            "label": str(source),
            "body": str(source),
            "source": str(source),
            "certainty": "source_inventory_only",
        })
    return records


def build_world_index(world_dir: Path, database: Path) -> dict[str, Any]:
    brief_path = world_dir / "series.txt"
    json_path = world_dir / "world-index.json"
    if not brief_path.is_file() or not json_path.is_file():
        raise FileNotFoundError("World package requires series.txt and world-index.json")
    brief = brief_path.read_text(encoding="utf-8")
    index = json.loads(json_path.read_text(encoding="utf-8"))
    world_id = index.get("world_id")
    isolation = index.get("isolation")
    if not isinstance(world_id, str) or not world_id.strip():
        raise ValueError("World index must declare a non-empty world_id")
    if not isinstance(isolation, dict) or isolation.get("namespace") != world_id:
        raise ValueError("World namespace must match world_id")
    records = _records(index, brief)
    database.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(database) as conn:
        conn.execute("PRAGMA foreign_keys=ON")
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS world_meta (
                singleton INTEGER PRIMARY KEY CHECK(singleton=1),
                world_id TEXT NOT NULL,
                schema_version TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS memory_records (
                record_id TEXT PRIMARY KEY,
                world_id TEXT NOT NULL,
                kind TEXT NOT NULL,
                label TEXT NOT NULL,
                body TEXT NOT NULL,
                source TEXT NOT NULL,
                certainty TEXT NOT NULL
            );
            CREATE VIRTUAL TABLE IF NOT EXISTS memory_fts USING fts5(
                record_id UNINDEXED, world_id UNINDEXED, kind, label, body, source,
                tokenize='unicode61'
            );
        """)
        existing = conn.execute(
            "SELECT world_id FROM world_meta WHERE singleton=1"
        ).fetchone()
        if existing and existing[0] != world_id:
            raise ValueError(
                f"Database belongs to {existing[0]!r}; refusing to mix {world_id!r}"
            )
        conn.execute(
            "INSERT OR REPLACE INTO world_meta(singleton,world_id,schema_version) VALUES(1,?,?)",
            (world_id, index.get("schema_version", "1")),
        )
        conn.execute("DELETE FROM memory_records")
        conn.execute("DELETE FROM memory_fts")
        vector_table = conn.execute(
            "SELECT 1 FROM sqlite_master WHERE type='table' AND name='memory_vectors'"
        ).fetchone()
        if vector_table:
            # The source records may have changed; never retain stale embeddings.
            conn.execute("DELETE FROM memory_vectors")
        conn.executemany(
            """INSERT INTO memory_records
               (record_id,world_id,kind,label,body,source,certainty)
               VALUES(:record_id,:world_id,:kind,:label,:body,:source,:certainty)""",
            records,
        )
        conn.executemany(
            """INSERT INTO memory_fts(record_id,world_id,kind,label,body,source)
               VALUES(:record_id,:world_id,:kind,:label,:body,:source)""",
            records,
        )
    return {"world_id": world_id, "records": len(records), "database": str(database)}


def search_world(database: Path, query: str, limit: int = 8) -> list[dict[str, str]]:
    if not query.strip():
        raise ValueError("Search query cannot be empty")
    if limit < 1 or limit > 50:
        raise ValueError("Search limit must be between 1 and 50")
    tokens = re.findall(r"\w+", query, flags=re.UNICODE)
    if not tokens:
        raise ValueError("Search query must contain searchable words")
    fts_query = " AND ".join('"' + token.replace('"', '""') + '"' for token in tokens)
    if not database.is_file():
        raise FileNotFoundError(f"World memory index not found: {database}")
    with sqlite3.connect(database) as conn:
        meta = conn.execute(
            "SELECT world_id FROM world_meta WHERE singleton=1"
        ).fetchone()
        if not meta:
            raise ValueError("Database has no world namespace metadata")
        world_id = meta[0]
        rows = conn.execute(
            """SELECT r.record_id,r.kind,r.label,r.body,r.source,r.certainty
               FROM memory_fts f
               JOIN memory_records r ON r.record_id=f.record_id
               WHERE memory_fts MATCH ? AND f.world_id=?
               ORDER BY bm25(memory_fts), r.kind, r.label
               LIMIT ?""",
            (fts_query, world_id, limit),
        ).fetchall()
    return [
        {"record_id": row[0], "kind": row[1], "label": row[2],
         "body": row[3], "source": row[4], "certainty": row[5],
         "world_id": world_id}
        for row in rows
    ]
