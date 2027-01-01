"""Instructor domain model with day/slot availability checks (FR-02)."""

from dataclasses import dataclass, field, asdict
from typing import Any, Dict, List


@dataclass
class Instructor:
    """Represents a faculty member and their available day::slot_id pairs."""

    id: str
    name: str
    email: str = ""
    availability: List[str] = field(default_factory=list)

    def is_available(self, day: str, slot_id: str) -> bool:
        """Return True if the instructor is available at the given day and slot."""
        return f"{day}::{slot_id}" in self.availability

    def set_availability(self, day: str, slot_id: str, available: bool) -> None:
        key = f"{day}::{slot_id}"
        if available and key not in self.availability:
            self.availability.append(key)
        elif not available and key in self.availability:
            self.availability.remove(key)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Instructor":
        return cls(
            id=str(data["id"]),
            name=str(data["name"]),
            email=str(data.get("email", "")),
            availability=list(data.get("availability", [])),
        )
