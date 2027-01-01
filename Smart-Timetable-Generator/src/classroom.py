"""Classroom and StudentSection domain models (FR-03)."""

from dataclasses import dataclass, asdict
from typing import Any, Dict


@dataclass
class Classroom:
    """Represents a lecture room or laboratory."""

    id: str
    room_number: str
    capacity: int
    room_type: str  # "lecture" or "lab"
    building: str = ""

    def can_host(self, section_size: int, requires_lab: bool) -> bool:
        """Check whether this room satisfies both capacity and room-type rules."""
        if self.capacity < section_size:
            return False
        if requires_lab and self.room_type != "lab":
            return False
        return True

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Classroom":
        room_type = str(data.get("room_type", "lecture")).lower()
        if room_type not in ("lecture", "lab"):
            raise ValueError(f"Invalid room_type '{room_type}'; expected 'lecture' or 'lab'.")
        return cls(
            id=str(data["id"]),
            room_number=str(data["room_number"]),
            capacity=int(data["capacity"]),
            room_type=room_type,
            building=str(data.get("building", "")),
        )


@dataclass
class StudentSection:
    """Represents a student cohort/section and its expected enrollment size."""

    id: str
    name: str
    size: int
    department: str = ""

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "StudentSection":
        return cls(
            id=str(data["id"]),
            name=str(data["name"]),
            size=int(data["size"]),
            department=str(data.get("department", "")),
        )
