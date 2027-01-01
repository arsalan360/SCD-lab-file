"""Unit tests for timetable generation and constraint validation (Lab #12 Section 10)."""

import unittest
from pathlib import Path

from src.classroom import Classroom
from src.scheduler import (
    ConflictType,
    generate_timetable,
    validate_proposed_edit,
    validate_timetable,
)
from src.timetable import TimeSlot, TimetableDataset, TimetableEntry

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "sample_data.json"


class TestSchedulerAndConstraints(unittest.TestCase):
    def setUp(self) -> None:
        self.dataset = TimetableDataset.load_json(DATA_PATH)

    def test_valid_timetable_can_be_generated(self) -> None:
        """Suggested case 1: A valid timetable can be generated from suitable input data."""
        result = generate_timetable(self.dataset)
        expected = sum(c.weekly_sessions for c in self.dataset.courses)
        self.assertTrue(result.validation.valid, f"Unexpected conflicts: {result.validation.conflicts}")
        self.assertEqual(len(result.unscheduled), 0)
        self.assertEqual(len(result.entries), expected)

    def test_instructor_cannot_teach_overlapping_classes(self) -> None:
        """Suggested case 2: Same instructor cannot be assigned to overlapping classes."""
        entries = [
            TimetableEntry("a", "crs-cse-301", 1, "ins-uw", "lab-cl-lib", "sec-bsse-a", "Monday", "slot-0830"),
            TimetableEntry("b", "crs-cse-301p", 1, "ins-uw", "lab-cs", "sec-bsse-a", "Monday", "slot-0830"),
        ]
        res = validate_timetable(entries, self.dataset)
        self.assertFalse(res.valid)
        self.assertTrue(any(c.conflict_type == ConflictType.INSTRUCTOR_OVERLAP for c in res.conflicts))

    def test_room_cannot_host_overlapping_classes(self) -> None:
        """Suggested case 3: Same room cannot be assigned to overlapping classes."""
        entries = [
            TimetableEntry("a", "crs-cns-302", 1, "ins-fs", "room-302", "sec-bsse-a", "Thursday", "slot-0830"),
            TimetableEntry("b", "crs-msc-203", 1, "ins-shr", "room-302", "sec-bsse-a", "Thursday", "slot-0830"),
        ]
        res = validate_timetable(entries, self.dataset)
        self.assertFalse(res.valid)
        self.assertTrue(any(c.conflict_type == ConflictType.ROOM_OVERLAP for c in res.conflicts))

    def test_section_cannot_have_overlapping_classes(self) -> None:
        """Suggested case 4: Same section cannot have overlapping classes."""
        entries = [
            TimetableEntry("a", "crs-cns-302", 1, "ins-fs", "room-302", "sec-bsse-a", "Tuesday", "slot-0930"),
            TimetableEntry("b", "crs-cse-304", 1, "ins-mur", "room-303", "sec-bsse-a", "Tuesday", "slot-0930"),
        ]
        res = validate_timetable(entries, self.dataset)
        self.assertFalse(res.valid)
        self.assertTrue(any(c.conflict_type == ConflictType.SECTION_OVERLAP for c in res.conflicts))

    def test_invalid_manual_edit_is_rejected_with_message(self) -> None:
        """Suggested case 5: An invalid manual edit is rejected and an appropriate message is shown."""
        target = self.dataset.entries[0]  # CSE-304 on Monday 08:30
        bad_edit = TimetableEntry(
            id=target.id,
            course_id=target.course_id,
            session_number=target.session_number,
            instructor_id=target.instructor_id,
            classroom_id="room-302",  # Occupied by CNS-302
            section_id=target.section_id,
            day="Thursday",
            slot_id="slot-0830",
        )
        valid, conflicts, _updated = validate_proposed_edit(bad_edit, self.dataset.entries, self.dataset)
        self.assertFalse(valid)
        self.assertGreaterEqual(len(conflicts), 2)
        self.assertTrue(all(len(c.message) > 10 for c in conflicts))

    def test_insufficient_capacity_and_unsuitable_room_type_rejected(self) -> None:
        """Suggested case 6: Room with insufficient capacity or unsuitable room type is rejected."""
        self.dataset.classrooms.append(Classroom("room-tiny", "R-Tiny", 25, "lecture", "Annex"))
        entries = [
            TimetableEntry("cap", "crs-cns-302", 1, "ins-fs", "room-tiny", "sec-bsse-a", "Wednesday", "slot-0830"),
            TimetableEntry("lab", "crs-cse-301p", 1, "ins-tah", "room-301", "sec-bsse-a", "Friday", "slot-0930"),
        ]
        res = validate_timetable(entries, self.dataset)
        types = {c.conflict_type for c in res.conflicts}
        self.assertIn(ConflictType.ROOM_CAPACITY, types)
        self.assertIn(ConflictType.ROOM_TYPE_MISMATCH, types)

    def test_instructor_unavailable_slot_rejected(self) -> None:
        """Additional check: Scheduling during an instructor's unavailable slot is rejected."""
        entries = [
            TimetableEntry("u1", "crs-cse-304", 1, "ins-mur", "room-303", "sec-bsse-a", "Friday", "slot-1630"),
        ]
        res = validate_timetable(entries, self.dataset)
        self.assertFalse(res.valid)
        self.assertTrue(any(c.conflict_type == ConflictType.INSTRUCTOR_UNAVAILABLE for c in res.conflicts))

    def test_partial_interval_overlap_detected(self) -> None:
        """Additional check: Partial overlap between custom longer intervals is caught."""
        self.dataset.time_slots.append(TimeSlot("slot-long", "09:00 – 10:30", "09:00", "10:30"))
        entries = [
            TimetableEntry("p1", "crs-cns-302", 1, "ins-fs", "room-302", "sec-bsse-a", "Wednesday", "slot-0830"),
            TimetableEntry("p2", "crs-msc-203", 1, "ins-shr", "room-302", "sec-bsse-a", "Wednesday", "slot-long"),
        ]
        res = validate_timetable(entries, self.dataset)
        self.assertFalse(res.valid)
        self.assertTrue(any(c.conflict_type == ConflictType.ROOM_OVERLAP for c in res.conflicts))


if __name__ == "__main__":
    unittest.main()
