"""Timetable data structures, interval overlap math, persistence, and CSV/JSON/HTML export (FR-04, FR-06, FR-09)."""

import csv
import html
import json
from dataclasses import dataclass, field, asdict
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from .classroom import Classroom, StudentSection
from .course import Course
from .instructor import Instructor


def parse_time_to_minutes(hhmm: str) -> int:
    """Convert 24-hour 'HH:MM' string to minutes since midnight."""
    parts = hhmm.strip().split(":")
    if len(parts) != 2:
        raise ValueError(f"Invalid time format '{hhmm}'; expected HH:MM.")
    hours, minutes = int(parts[0]), int(parts[1])
    if not (0 <= hours <= 23 and 0 <= minutes <= 59):
        raise ValueError(f"Out-of-range time '{hhmm}'.")
    return hours * 60 + minutes


def format_time_12h(hhmm: str) -> str:
    """Convert 24-hour 'HH:MM' to zero-padded 12-hour university format (e.g. '13:30' -> '01:30')."""
    parts = hhmm.strip().split(":")
    if len(parts) != 2:
        return hhmm
    h24 = int(parts[0])
    m = parts[1]
    h12 = 12 if h24 % 12 == 0 else h24 % 12
    return f"{h12:02d}:{m}"


def format_range_12h(start_time: str, end_time: str) -> str:
    """Format start/end times in official timetable style (e.g. '02:30 – 05:25')."""
    return f"{format_time_12h(start_time)} – {format_time_12h(end_time)}"


@dataclass
class TimeSlot:
    """Represents a daily scheduling interval with 24-hour bounds and readable 12-hour label."""

    id: str
    label: str
    start_time: str  # HH:MM (24h)
    end_time: str    # HH:MM (24h)

    def overlaps(self, other: "TimeSlot") -> bool:
        """Detect discrete AND partial overlaps using half-open interval intersection [start, end)."""
        if self.id == other.id:
            return True
        s1, e1 = parse_time_to_minutes(self.start_time), parse_time_to_minutes(self.end_time)
        s2, e2 = parse_time_to_minutes(other.start_time), parse_time_to_minutes(other.end_time)
        return s1 < e2 and s2 < e1

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "TimeSlot":
        start_time = str(data["start_time"])
        end_time = str(data["end_time"])
        return cls(
            id=str(data["id"]),
            label=str(data.get("label") or format_range_12h(start_time, end_time)),
            start_time=start_time,
            end_time=end_time,
        )


@dataclass
class TimetableEntry:
    """Single scheduled class session on a given day and time slot."""

    id: str
    course_id: str
    session_number: int
    instructor_id: str
    classroom_id: str
    section_id: str
    day: str
    slot_id: str

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "TimetableEntry":
        return cls(
            id=str(data["id"]),
            course_id=str(data["course_id"]),
            session_number=int(data.get("session_number", 1)),
            instructor_id=str(data["instructor_id"]),
            classroom_id=str(data["classroom_id"]),
            section_id=str(data["section_id"]),
            day=str(data["day"]),
            slot_id=str(data["slot_id"]),
        )


@dataclass
class TimetableDataset:
    """Complete container for all university scheduling entities and weekly entries."""

    university: str
    term: str
    program: str
    days: List[str]
    time_slots: List[TimeSlot]
    sections: List[StudentSection]
    instructors: List[Instructor]
    classrooms: List[Classroom]
    courses: List[Course]
    entries: List[TimetableEntry] = field(default_factory=list)

    def sorted_slots(self) -> List[TimeSlot]:
        return sorted(
            self.time_slots,
            key=lambda s: (parse_time_to_minutes(s.start_time), parse_time_to_minutes(s.end_time)),
        )

    def course_map(self) -> Dict[str, Course]:
        return {c.id: c for c in self.courses}

    def instructor_map(self) -> Dict[str, Instructor]:
        return {i.id: i for i in self.instructors}

    def room_map(self) -> Dict[str, Classroom]:
        return {r.id: r for r in self.classrooms}

    def section_map(self) -> Dict[str, StudentSection]:
        return {s.id: s for s in self.sections}

    def slot_map(self) -> Dict[str, TimeSlot]:
        return {s.id: s for s in self.time_slots}

    def to_dict(self) -> Dict[str, Any]:
        return {
            "university": self.university,
            "term": self.term,
            "program": self.program,
            "days": list(self.days),
            "time_slots": [s.to_dict() for s in self.time_slots],
            "sections": [s.to_dict() for s in self.sections],
            "instructors": [i.to_dict() for i in self.instructors],
            "classrooms": [r.to_dict() for r in self.classrooms],
            "courses": [c.to_dict() for c in self.courses],
            "entries": [e.to_dict() for e in self.entries],
        }

    def save_json(self, path: str | Path) -> Path:
        out = Path(path)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(self.to_dict(), indent=2), encoding="utf-8")
        return out

    @classmethod
    def load_json(cls, path: str | Path) -> "TimetableDataset":
        raw = json.loads(Path(path).read_text(encoding="utf-8"))
        return cls(
            university=str(raw.get("university", "UIT University")),
            term=str(raw.get("term", "Fall 2026")),
            program=str(raw.get("program", "Semester VI - BS SE (4YR) - A")),
            days=list(raw["days"]),
            time_slots=[TimeSlot.from_dict(s) for s in raw["time_slots"]],
            sections=[StudentSection.from_dict(s) for s in raw["sections"]],
            instructors=[Instructor.from_dict(i) for i in raw["instructors"]],
            classrooms=[Classroom.from_dict(r) for r in raw["classrooms"]],
            courses=[Course.from_dict(c) for c in raw["courses"]],
            entries=[TimetableEntry.from_dict(e) for e in raw.get("entries", [])],
        )

    def merged_blocks_for_day(self, day: str) -> List[Tuple[str, str, TimetableEntry, int]]:
        """Group consecutive identical entries on a day into (start_time, end_time, entry, hours)."""
        s_map = self.slot_map()
        slots = self.sorted_slots()
        slot_index = {s.id: idx for idx, s in enumerate(slots)}
        day_entries = sorted(
            [e for e in self.entries if e.day == day and e.slot_id in slot_index],
            key=lambda e: slot_index[e.slot_id],
        )
        blocks: List[Tuple[str, str, TimetableEntry, int]] = []
        for entry in day_entries:
            slot = s_map[entry.slot_id]
            if blocks:
                prev_start, prev_end, prev_entry, prev_hours = blocks[-1]
                gap = parse_time_to_minutes(slot.start_time) - parse_time_to_minutes(prev_end)
                same = (
                    prev_entry.course_id == entry.course_id
                    and prev_entry.classroom_id == entry.classroom_id
                    and prev_entry.instructor_id == entry.instructor_id
                    and prev_entry.section_id == entry.section_id
                )
                if same and 0 <= gap <= 10:
                    blocks[-1] = (prev_start, slot.end_time, prev_entry, prev_hours + 1)
                    continue
            blocks.append((slot.start_time, slot.end_time, entry, 1))
        return blocks

    def format_text_table(self, active_days_only: bool = True) -> str:
        """Return a readable text summary table for CLI display."""
        c_map = self.course_map()
        i_map = self.instructor_map()
        r_map = self.room_map()
        s_map = self.section_map()
        days_to_show = [d for d in self.days if any(e.day == d for e in self.entries)] if active_days_only else self.days
        if not days_to_show:
            days_to_show = self.days

        lines = [
            f"{self.university} — Time Table: {self.term}",
            f"{self.program}",
            "=" * 88,
        ]
        for day in days_to_show:
            blocks = self.merged_blocks_for_day(day)
            lines.append(f"\n[{day.upper()}] ({sum(b[3] for b in blocks)} hrs)")
            if not blocks:
                lines.append("  Free")
                continue
            for start, end, entry, hours in blocks:
                course = c_map.get(entry.course_id)
                inst = i_map.get(entry.instructor_id)
                room = r_map.get(entry.classroom_id)
                sec = s_map.get(entry.section_id)
                time_lbl = format_range_12h(start, end)
                c_label = f"{course.code} — {course.title}" if course else entry.course_id
                lines.append(
                    f"  {time_lbl} ({hours}h) | {c_label} | {room.room_number if room else entry.classroom_id} "
                    f"| {inst.name if inst else entry.instructor_id} | {sec.name if sec else entry.section_id}"
                )
        return "\n".join(lines)

    def export_csv(self, path: str | Path) -> Path:
        """Export the timetable to a readable CSV file (FR-09)."""
        out = Path(path)
        out.parent.mkdir(parents=True, exist_ok=True)
        c_map, i_map, r_map, s_map, t_map = (
            self.course_map(),
            self.instructor_map(),
            self.room_map(),
            self.section_map(),
            self.slot_map(),
        )
        day_rank = {d: idx for idx, d in enumerate(self.days)}
        slot_rank = {s.id: idx for idx, s in enumerate(self.sorted_slots())}
        ordered = sorted(
            self.entries,
            key=lambda e: (day_rank.get(e.day, 99), slot_rank.get(e.slot_id, 99)),
        )
        with out.open("w", newline="", encoding="utf-8") as fh:
            writer = csv.writer(fh)
            writer.writerow(
                ["Day", "Time", "Course Code", "Course Title", "Type", "Instructor", "Room", "Section", "Session"]
            )
            for e in ordered:
                c = c_map.get(e.course_id)
                i = i_map.get(e.instructor_id)
                r = r_map.get(e.classroom_id)
                s = s_map.get(e.section_id)
                t = t_map.get(e.slot_id)
                writer.writerow([
                    e.day,
                    t.label if t else e.slot_id,
                    c.code if c else e.course_id,
                    c.title if c else "",
                    "Lab" if (c and c.requires_lab) else "Lecture",
                    i.name if i else e.instructor_id,
                    r.room_number if r else e.classroom_id,
                    s.name if s else e.section_id,
                    e.session_number,
                ])
        return out

    def export_printable_html(self, path: str | Path) -> Path:
        """Export a clean print-to-PDF HTML table matching the official sheet layout (zero external dependencies)."""
        out = Path(path)
        out.parent.mkdir(parents=True, exist_ok=True)
        c_map, i_map, r_map = self.course_map(), self.instructor_map(), self.room_map()
        slots = self.sorted_slots()
        active_days = [d for d in self.days if any(e.day == d for e in self.entries)] or self.days

        head_cells = "".join(
            f"<th>{html.escape(format_time_12h(s.start_time))} –<br>{html.escape(format_time_12h(s.end_time))}</th>"
            for s in slots
        )
        rows_html: List[str] = []
        for day in active_days:
            cells: List[str] = [f"<td class='day'>{html.escape(day)}</td>"]
            i = 0
            while i < len(slots):
                slot = slots[i]
                matches = [e for e in self.entries if e.day == day and e.slot_id == slot.id]
                if not matches:
                    cells.append("<td></td>")
                    i += 1
                    continue
                if len(matches) == 1:
                    entry = matches[0]
                    span = 1
                    while i + span < len(slots):
                        nxt = [e for e in self.entries if e.day == day and e.slot_id == slots[i + span].id]
                        if (
                            len(nxt) == 1
                            and nxt[0].course_id == entry.course_id
                            and nxt[0].classroom_id == entry.classroom_id
                            and nxt[0].instructor_id == entry.instructor_id
                        ):
                            span += 1
                        else:
                            break
                    c = c_map.get(entry.course_id)
                    inst = i_map.get(entry.instructor_id)
                    room = r_map.get(entry.classroom_id)
                    rng = format_range_12h(slot.start_time, slots[i + span - 1].end_time)
                    cells.append(
                        f"<td colspan='{span}' class='filled'>"
                        f"<div class='time'>{html.escape(rng)}</div>"
                        f"<div class='title'>{html.escape(c.title if c else entry.course_id)}</div>"
                        f"<div class='code'>({html.escape(c.code if c else entry.course_id)})</div>"
                        f"<div class='inst'>{html.escape(inst.name if inst else entry.instructor_id)}</div>"
                        f"<div class='room'>{html.escape(room.room_number if room else entry.classroom_id)}</div>"
                        f"</td>"
                    )
                    i += span
                else:
                    inner = "<hr>".join(
                        html.escape(f"{c_map[e.course_id].code} · {r_map[e.classroom_id].room_number}")
                        for e in matches
                        if e.course_id in c_map and e.classroom_id in r_map
                    )
                    cells.append(f"<td class='filled'>{inner}</td>")
                    i += 1
            rows_html.append("<tr>" + "".join(cells) + "</tr>")

        doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>{html.escape(self.university)} — {html.escape(self.term)} Timetable</title>
<style>
  body {{ font-family: Arial, sans-serif; margin: 24px; color: #0f172a; }}
  h1 {{ text-align: center; font-size: 20px; margin: 0 0 4px; color: #0b2239; }}
  p {{ text-align: center; font-size: 13px; margin: 0 0 18px; color: #475569; }}
  table {{ width: 100%; border-collapse: collapse; table-layout: fixed; }}
  th, td {{ border: 1px solid #cbd5e1; padding: 8px; vertical-align: top; font-size: 11px; }}
  th {{ background: #0b2239; color: #fff; text-align: center; }}
  td.day {{ background: #f1f5f9; font-weight: bold; text-align: center; vertical-align: middle; width: 92px; }}
  td.filled {{ background: #f8fafc; }}
  .time {{ font-weight: bold; color: #1d4ed8; margin-bottom: 4px; }}
  .title {{ font-weight: bold; color: #0f172a; }}
  .code {{ color: #475569; margin-bottom: 4px; }}
  .room {{ font-weight: bold; margin-top: 2px; }}
  @media print {{ body {{ margin: 10px; }} }}
</style>
</head>
<body>
  <h1>{html.escape(self.university)} — Time Table: {html.escape(self.term)}</h1>
  <p>{html.escape(self.program)}</p>
  <table>
    <thead><tr><th>Period / Time<br>Days</th>{head_cells}</tr></thead>
    <tbody>{''.join(rows_html)}</tbody>
  </table>
</body>
</html>"""
        out.write_text(doc, encoding="utf-8")
        return out
