"""Primary processing module for the student record application."""

import random
from typing import Any, Dict

FAILURE_RATE = 0.35
PASS_MARK = 40.0


class ProcessingError(Exception):
    """Raised when the primary module simulates an internal failure."""


def calculate_result(record: Dict[str, Any]) -> Dict[str, Any]:
    """Calculate percentage and pass/fail status of one student."""
    obtained = float(record["obtained"])
    total = float(record["total"])
    if total <= 0:
        raise ValueError("Total marks must be greater than zero.")
    percentage = round(obtained / total * 100, 2)
    return {
        "id": record["id"],
        "marks": obtained,
        "percentage": percentage,
        "status": "Pass" if percentage >= PASS_MARK else "Fail",
    }


def process_record(
    record: Dict[str, Any],
    failure_rate: float = FAILURE_RATE,
) -> Dict[str, Any]:
    """Process one record, pretending the module can fail randomly."""
    # random is used only to simulate failures, not for security
    if random.random() < failure_rate:  # nosec B311
        raise ProcessingError(f"primary module crashed on {record['id']}")
    return calculate_result(record)
