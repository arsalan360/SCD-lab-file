"""Course domain model for the Smart University Timetable Generator (FR-01)."""

from dataclasses import dataclass, asdict
from typing import Any, Dict


@dataclass
class Course:
    """Represents a university course offering assigned to an instructor and section."""

    id: str
    code: str
    title: str
    credit_hours: int
    weekly_sessions: int
    instructor_id: str
    section_id: str
    requires_lab: bool = False
    section_code: str = ""

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Course":
        return cls(
            id=str(data["id"]),
            code=str(data["code"]),
            title=str(data["title"]),
            credit_hours=int(data.get("credit_hours", 3)),
            weekly_sessions=int(data.get("weekly_sessions", 1)),
            instructor_id=str(data["instructor_id"]),
            section_id=str(data["section_id"]),
            requires_lab=bool(data.get("requires_lab", False)),
            section_code=str(data.get("section_code", "")),
        )
