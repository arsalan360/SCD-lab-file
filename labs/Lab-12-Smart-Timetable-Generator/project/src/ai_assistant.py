"""AI-assisted scheduling helper with mandatory deterministic validation (Lab #12 Section 6).

AI correctness rule: Never trust an AI-generated timetable or edit without validating it
against all applicable scheduling constraints. Suggestions are always reviewable and never
silently overwrite an approved schedule.
"""

import json
import os
import urllib.error
import urllib.request
from dataclasses import dataclass
from typing import Any, Dict, List, Optional

from .scheduler import Conflict, validate_proposed_edit, validate_timetable
from .timetable import TimetableDataset, TimetableEntry

DEFAULT_MODEL = "gemini-helium"
GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"


@dataclass
class ReviewedProposal:
    """An AI-proposed entry edit paired with the application's independent validation verdict."""

    entry_id: str
    course_code: str
    proposed_entry: TimetableEntry
    reason: str
    valid: bool
    conflicts: List[Conflict]


def review_ai_change(
    proposal: Dict[str, Any],
    dataset: TimetableDataset,
) -> ReviewedProposal:
    """Convert a structured AI edit dict into a TimetableEntry and run deterministic validation."""
    entry_id = str(proposal.get("entry_id", ""))
    base = next((e for e in dataset.entries if e.id == entry_id), None)
    if not base:
        dummy = TimetableEntry(
            id=entry_id or "unknown",
            course_id=str(proposal.get("course_id", "")),
            session_number=int(proposal.get("session_number", 1)),
            instructor_id=str(proposal.get("instructor_id", "")),
            classroom_id=str(proposal.get("classroom_id", "")),
            section_id=str(proposal.get("section_id", "")),
            day=str(proposal.get("day", "")),
            slot_id=str(proposal.get("slot_id", "")),
        )
        ok, conflicts, _all = validate_proposed_edit(dummy, dataset.entries, dataset)
        return ReviewedProposal(
            entry_id=dummy.id,
            course_code=str(proposal.get("course_code", dummy.course_id)),
            proposed_entry=dummy,
            reason=str(proposal.get("reason", "AI proposal")),
            valid=ok,
            conflicts=conflicts,
        )

    candidate = TimetableEntry(
        id=base.id,
        course_id=base.course_id,
        session_number=base.session_number,
        instructor_id=str(proposal.get("target_instructor_id") or base.instructor_id),
        classroom_id=str(proposal.get("target_classroom_id") or base.classroom_id),
        section_id=base.section_id,
        day=str(proposal.get("target_day") or base.day),
        slot_id=str(proposal.get("target_slot_id") or base.slot_id),
    )
    ok, conflicts, _all = validate_proposed_edit(candidate, dataset.entries, dataset)
    course = dataset.course_map().get(base.course_id)
    return ReviewedProposal(
        entry_id=base.id,
        course_code=course.code if course else base.course_id,
        proposed_entry=candidate,
        reason=str(proposal.get("reason", "AI proposed reschedule")),
        valid=ok,
        conflicts=conflicts,
    )


def propose_change_with_gemini(
    user_request: str,
    dataset: TimetableDataset,
    api_key: Optional[str] = None,
) -> Dict[str, Any]:
    """Call Gemini Interactions API using stdlib urllib to propose structured schedule edits.

    Raises RuntimeError with a clear message when GEMINI_API_KEY is unset or the API fails.
    """
    key = api_key or os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        raise RuntimeError(
            "GEMINI_API_KEY is not set in the environment. "
            "Export it first (`export GEMINI_API_KEY=...`) to use live AI suggestions."
        )

    payload = {
        "model": DEFAULT_MODEL,
        "store": False,
        "system_instruction": (
            "You are a university timetable assistant. Return valid JSON with keys "
            "'summary' (string) and 'changes' (list of objects with entry_id, target_day, "
            "target_slot_id, target_classroom_id, target_instructor_id, reason). "
            "Use ONLY IDs from the provided dataset. Every suggestion will be validated locally."
        ),
        "input": (
            f"Dataset:\n{json.dumps(dataset.to_dict())}\n\n"
            f"User request:\n{user_request}"
        ),
        "response_format": {
            "type": "text",
            "mime_type": "application/json",
            "schema": {
                "type": "object",
                "properties": {
                    "summary": {"type": "string"},
                    "changes": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "entry_id": {"type": "string"},
                                "target_day": {"type": "string"},
                                "target_slot_id": {"type": "string"},
                                "target_classroom_id": {"type": "string"},
                                "target_instructor_id": {"type": "string"},
                                "reason": {"type": "string"},
                            },
                            "required": ["entry_id", "reason"],
                        },
                    },
                },
                "required": ["summary", "changes"],
            },
        },
    }

    req = urllib.request.Request(
        GEMINI_ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": key,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"Gemini API error ({exc.code}): {detail}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Network error contacting Gemini API: {exc.reason}") from exc

    raw_text = (body.get("output_text") or "").strip()
    if not raw_text:
        raise RuntimeError("Gemini returned an empty response.")
    parsed = json.loads(raw_text)
    reviewed = [review_ai_change(ch, dataset) for ch in parsed.get("changes", [])]
    return {"summary": parsed.get("summary", ""), "reviewed_changes": reviewed}
