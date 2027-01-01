"""Checkpoint and recovery helpers for the student record application."""

import json
from typing import Any, Dict, List, Optional

CHECKPOINT_FILE = "checkpoint.json"
BACKUP_FILE = "checkpoint_backup.json"


def save_checkpoint(
    state: Dict[str, Any],
    path: str = CHECKPOINT_FILE,
) -> None:
    """Write the progress to disk and refresh the backup copy."""
    with open(path, "w", encoding="utf-8") as checkpoint:
        json.dump(state, checkpoint, indent=4)
    with open(BACKUP_FILE, "w", encoding="utf-8") as backup:
        json.dump(state, backup, indent=4)


def create_checkpoint(
    records: List[Dict[str, Any]],
    path: str = CHECKPOINT_FILE,
) -> Dict[str, Any]:
    """Create a fresh checkpoint before the run starts."""
    state: Dict[str, Any] = {
        "total_records": len(records),
        "next_index": 0,
        "results": [],
    }
    save_checkpoint(state, path)
    return state


def _load_backup() -> Optional[Dict[str, Any]]:
    """Load the backup copy when the main checkpoint cannot be used."""
    try:
        with open(BACKUP_FILE, encoding="utf-8") as backup:
            return json.load(backup)
    except (OSError, json.JSONDecodeError):
        print("[Recovery] Backup copy is also unusable.")
        return None


def load_checkpoint(
    path: str = CHECKPOINT_FILE,
) -> Optional[Dict[str, Any]]:
    """Read the checkpoint and check that it has the expected fields."""
    try:
        with open(path, encoding="utf-8") as checkpoint:
            state = json.load(checkpoint)
    except FileNotFoundError:
        print("[Recovery] No checkpoint found, starting a new run.")
        return None
    except json.JSONDecodeError:
        print("[Recovery] Checkpoint is corrupted, trying backup copy.")
        return _load_backup()

    if not all(key in state for key in ("total_records", "next_index", "results")):
        print("[Recovery] Checkpoint is missing required fields, trying backup copy.")
        return _load_backup()
    return state


def recover(path: str = CHECKPOINT_FILE) -> Optional[Dict[str, Any]]:
    """Restore the last valid checkpoint so processing can resume safely."""
    state = load_checkpoint(path)
    if state is not None:
        done = len(state["results"])
        print(
            f"[Recovery] Checkpoint restored: {done} record(s) completed, "
            "resuming from there."
        )
    return state
