"""Unit tests for TimetableDataset, official schedule integrity, exports, and AI validator gate."""

import tempfile
import unittest
from pathlib import Path

from src.ai_assistant import review_ai_change
from src.scheduler import validate_timetable
from src.timetable import TimetableDataset, format_range_12h

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "sample_data.json"


class TestTimetableAndExports(unittest.TestCase):
    def setUp(self) -> None:
        self.dataset = TimetableDataset.load_json(DATA_PATH)

    def test_official_fall_2026_schedule_is_valid(self) -> None:
        res = validate_timetable(self.dataset.entries, self.dataset)
        self.assertTrue(res.valid, f"Expected 0 conflicts, found {res.conflicts}")
        self.assertEqual(len(self.dataset.entries), 20)
        self.assertEqual(len(self.dataset.courses), 7)
        self.assertEqual(len(self.dataset.instructors), 7)

    def test_12_hour_time_formatting_and_merged_lab_block(self) -> None:
        self.assertEqual(format_range_12h("13:30", "14:25"), "01:30 – 02:25")
        self.assertEqual(format_range_12h("14:30", "17:25"), "02:30 – 05:25")
        mon_blocks = self.dataset.merged_blocks_for_day("Monday")
        lab_block = [b for b in mon_blocks if b[2].course_id == "crs-cse-301p"]
        self.assertEqual(len(lab_block), 1)
        start, end, _entry, hours = lab_block[0]
        self.assertEqual(format_range_12h(start, end), "02:30 – 05:25")
        self.assertEqual(hours, 3)

    def test_save_json_csv_and_printable_html(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            json_path = self.dataset.save_json(base / "saved.json")
            csv_path = self.dataset.export_csv(base / "schedule.csv")
            html_path = self.dataset.export_printable_html(base / "schedule.html")

            reloaded = TimetableDataset.load_json(json_path)
            self.assertEqual(len(reloaded.entries), 20)
            csv_text = csv_path.read_text(encoding="utf-8")
            self.assertIn("Fauzan Saeed (FS.)", csv_text)
            self.assertIn("02:30 – 03:25", csv_text)
            html_text = html_path.read_text(encoding="utf-8")
            self.assertIn("02:30 – 05:25", html_text)
            self.assertIn("CS LAB", html_text)

    def test_ai_proposal_is_blocked_when_conflicting(self) -> None:
        """AI correctness rule: conflicting AI edit must be flagged invalid."""
        bad_proposal = {
            "entry_id": "ent-thu-1",  # CNS-302
            "target_day": "Monday",
            "target_slot_id": "slot-0830",  # Already occupied by CSE-304 in R-303
            "target_classroom_id": "room-303",
            "reason": "Move CNS-302 to Monday morning",
        }
        reviewed = review_ai_change(bad_proposal, self.dataset)
        self.assertFalse(reviewed.valid)
        self.assertGreater(len(reviewed.conflicts), 0)

    def test_ai_proposal_passes_when_valid(self) -> None:
        good_proposal = {
            "entry_id": "ent-thu-1",  # CNS-302
            "target_day": "Tuesday",
            "target_slot_id": "slot-0830",
            "target_classroom_id": "room-302",
            "reason": "Move one CNS-302 lecture to free Tuesday slot",
        }
        reviewed = review_ai_change(good_proposal, self.dataset)
        self.assertTrue(reviewed.valid)
        self.assertEqual(len(reviewed.conflicts), 0)


if __name__ == "__main__":
    unittest.main()
