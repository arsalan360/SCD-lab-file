"""Constraint validation engine and backtracking timetable generator (FR-05, FR-07, FR-08)."""

from dataclasses import dataclass, field
from enum import Enum
from typing import Dict, List, Optional, Set, Tuple

from .timetable import TimetableDataset, TimetableEntry, TimeSlot


class ConflictType(str, Enum):
    INSTRUCTOR_OVERLAP = "INSTRUCTOR_OVERLAP"
    ROOM_OVERLAP = "ROOM_OVERLAP"
    SECTION_OVERLAP = "SECTION_OVERLAP"
    INSTRUCTOR_UNAVAILABLE = "INSTRUCTOR_UNAVAILABLE"
    ROOM_CAPACITY = "ROOM_CAPACITY"
    ROOM_TYPE_MISMATCH = "ROOM_TYPE_MISMATCH"
    MISSING_REFERENCE = "MISSING_REFERENCE"


@dataclass
class Conflict:
    conflict_type: ConflictType
    label: str
    message: str
    entry_ids: List[str]
    day: Optional[str] = None
    slot_id: Optional[str] = None


@dataclass
class ValidationResult:
    valid: bool
    conflicts: List[Conflict] = field(default_factory=list)

    @property
    def conflict_entry_ids(self) -> Set[str]:
        ids: Set[str] = set()
        for conflict in self.conflicts:
            ids.update(conflict.entry_ids)
        return ids


@dataclass
class GenerationResult:
    entries: List[TimetableEntry]
    validation: ValidationResult
    unscheduled: List[str]
    iterations: int


def validate_timetable(
    entries: List[TimetableEntry],
    dataset: TimetableDataset,
) -> ValidationResult:
    """Validate timetable entries against all 6 scheduling constraints plus partial interval overlaps."""
    conflicts: List[Conflict] = []

    course_map = dataset.course_map()
    inst_map = dataset.instructor_map()
    room_map = dataset.room_map()
    sec_map = dataset.section_map()
    slot_map = dataset.slot_map()
    valid_days = set(dataset.days)

    # 1. Unary checks per entry
    for entry in entries:
        course = course_map.get(entry.course_id)
        inst = inst_map.get(entry.instructor_id)
        room = room_map.get(entry.classroom_id)
        section = sec_map.get(entry.section_id)
        slot = slot_map.get(entry.slot_id)

        if not all([course, inst, room, section, slot]) or entry.day not in valid_days:
            conflicts.append(
                Conflict(
                    conflict_type=ConflictType.MISSING_REFERENCE,
                    label="Invalid Reference",
                    message=f"Entry {entry.id} references a missing course, instructor, room, section, day, or slot.",
                    entry_ids=[entry.id],
                    day=entry.day,
                    slot_id=entry.slot_id,
                )
            )
            continue

        assert course and inst and room and section and slot

        if not inst.is_available(entry.day, entry.slot_id):
            conflicts.append(
                Conflict(
                    conflict_type=ConflictType.INSTRUCTOR_UNAVAILABLE,
                    label="Instructor Unavailable",
                    message=f"{inst.name} is unavailable on {entry.day} ({slot.label}) for {course.code}.",
                    entry_ids=[entry.id],
                    day=entry.day,
                    slot_id=entry.slot_id,
                )
            )

        if room.capacity < section.size:
            conflicts.append(
                Conflict(
                    conflict_type=ConflictType.ROOM_CAPACITY,
                    label="Capacity Exceeded",
                    message=(
                        f"{room.room_number} holds {room.capacity} students, "
                        f"but {section.name} requires {section.size} for {course.code}."
                    ),
                    entry_ids=[entry.id],
                    day=entry.day,
                    slot_id=entry.slot_id,
                )
            )

        if course.requires_lab and room.room_type != "lab":
            conflicts.append(
                Conflict(
                    conflict_type=ConflictType.ROOM_TYPE_MISMATCH,
                    label="Lab Room Required",
                    message=(
                        f"{course.code} ({course.title}) requires a laboratory room, "
                        f"but is assigned to {room.room_number} ({room.room_type})."
                    ),
                    entry_ids=[entry.id],
                    day=entry.day,
                    slot_id=entry.slot_id,
                )
            )

    # 2. Pairwise overlap checks (discrete + partial intervals on same day)
    for i in range(len(entries)):
        for j in range(i + 1, len(entries)):
            a, b = entries[i], entries[j]
            if a.day != b.day:
                continue
            slot_a, slot_b = slot_map.get(a.slot_id), slot_map.get(b.slot_id)
            if not slot_a or not slot_b or not slot_a.overlaps(slot_b):
                continue

            code_a = course_map[a.course_id].code if a.course_id in course_map else a.course_id
            code_b = course_map[b.course_id].code if b.course_id in course_map else b.course_id
            time_lbl = slot_a.label if slot_a.id == slot_b.id else f"{slot_a.label} & {slot_b.label}"

            if a.instructor_id == b.instructor_id:
                inst_name = inst_map[a.instructor_id].name if a.instructor_id in inst_map else a.instructor_id
                conflicts.append(
                    Conflict(
                        conflict_type=ConflictType.INSTRUCTOR_OVERLAP,
                        label="Instructor Double-Booked",
                        message=f"{inst_name} is assigned to both {code_a} and {code_b} on {a.day} ({time_lbl}).",
                        entry_ids=[a.id, b.id],
                        day=a.day,
                        slot_id=a.slot_id,
                    )
                )

            if a.classroom_id == b.classroom_id:
                room_num = room_map[a.classroom_id].room_number if a.classroom_id in room_map else a.classroom_id
                conflicts.append(
                    Conflict(
                        conflict_type=ConflictType.ROOM_OVERLAP,
                        label="Room Double-Booked",
                        message=f"{room_num} hosts both {code_a} and {code_b} on {a.day} ({time_lbl}).",
                        entry_ids=[a.id, b.id],
                        day=a.day,
                        slot_id=a.slot_id,
                    )
                )

            if a.section_id == b.section_id:
                sec_name = sec_map[a.section_id].name if a.section_id in sec_map else a.section_id
                conflicts.append(
                    Conflict(
                        conflict_type=ConflictType.SECTION_OVERLAP,
                        label="Section Overlap",
                        message=f"{sec_name} has overlapping classes ({code_a} and {code_b}) on {a.day} ({time_lbl}).",
                        entry_ids=[a.id, b.id],
                        day=a.day,
                        slot_id=a.slot_id,
                    )
                )

    return ValidationResult(valid=len(conflicts) == 0, conflicts=conflicts)


def validate_proposed_edit(
    candidate: TimetableEntry,
    existing_entries: List[TimetableEntry],
    dataset: TimetableDataset,
) -> Tuple[bool, List[Conflict], List[TimetableEntry]]:
    """Validate a single new or edited entry before accepting it (FR-07)."""
    without_self = [e for e in existing_entries if e.id != candidate.id]
    combined = without_self + [candidate]
    result = validate_timetable(combined, dataset)
    relevant = [c for c in result.conflicts if candidate.id in c.entry_ids]
    return (len(relevant) == 0, relevant, combined)


def generate_timetable(
    dataset: TimetableDataset,
    prefer_mornings: bool = True,
    max_iterations: int = 8000,
) -> GenerationResult:
    """Automatically generate a conflict-free timetable using backtracking with MRV ordering (FR-05)."""
    inst_map = dataset.instructor_map()
    sec_map = dataset.section_map()
    slot_map = dataset.slot_map()
    sorted_slots = dataset.sorted_slots()

    tasks: List[Tuple[str, str, int, str, str, int, bool]] = []
    for course in dataset.courses:
        sec_size = sec_map[course.section_id].size if course.section_id in sec_map else 0
        for s_num in range(1, max(1, course.weekly_sessions) + 1):
            tasks.append(
                (
                    course.id,
                    course.code,
                    s_num,
                    course.instructor_id,
                    course.section_id,
                    sec_size,
                    course.requires_lab,
                )
            )

    # Order most-constrained sessions first: labs -> least flexible instructor -> largest section
    tasks.sort(
        key=lambda t: (
            0 if t[6] else 1,
            len(inst_map[t[3]].availability) if t[3] in inst_map else 0,
            -t[5],
            t[2],
        )
    )

    def eligible_rooms(sec_size: int, requires_lab: bool):
        strict = [
            r
            for r in dataset.classrooms
            if r.capacity >= sec_size and ((requires_lab and r.room_type == "lab") or (not requires_lab and r.room_type == "lecture"))
        ]
        if strict or requires_lab:
            return sorted(strict, key=lambda r: r.capacity)
        fallback = [r for r in dataset.classrooms if r.capacity >= sec_size]
        return sorted(fallback, key=lambda r: r.capacity)

    def conflicts_with_placed(
        inst_id: str,
        room_id: str,
        sec_id: str,
        day: str,
        slot: TimeSlot,
        placed: List[TimetableEntry],
    ) -> bool:
        inst = inst_map.get(inst_id)
        if not inst or not inst.is_available(day, slot.id):
            return True
        for p in placed:
            if p.day != day:
                continue
            p_slot = slot_map.get(p.slot_id)
            if not p_slot or not slot.overlaps(p_slot):
                continue
            if p.instructor_id == inst_id or p.classroom_id == room_id or p.section_id == sec_id:
                return True
        return False

    def candidates_for(task, placed: List[TimetableEntry]):
        c_id, _code, _snum, inst_id, sec_id, sec_size, requires_lab = task
        rooms = eligible_rooms(sec_size, requires_lab)
        same_course_days = {p.day for p in placed if p.course_id == c_id}
        day_load: Dict[str, int] = {d: sum(1 for p in placed if p.day == d and p.section_id == sec_id) for d in dataset.days}
        opts = []
        for d_idx, day in enumerate(dataset.days):
            for s_idx, slot in enumerate(sorted_slots):
                for r_idx, room in enumerate(rooms):
                    if conflicts_with_placed(inst_id, room.id, sec_id, day, slot, placed):
                        continue
                    score = (
                        (100 if day in same_course_days else 0)
                        + day_load[day] * 6
                        + (s_idx * 2 if prefer_mornings else 0)
                        + r_idx * 0.5
                        + d_idx * 0.25
                    )
                    opts.append((score, day, slot.id, room.id))
        opts.sort(key=lambda item: item[0])
        return opts

    iterations = 0
    placed: List[TimetableEntry] = []
    best: List[TimetableEntry] = []

    def backtrack(idx: int) -> bool:
        nonlocal iterations, best
        if idx == len(tasks):
            best = list(placed)
            return True
        if len(placed) > len(best):
            best = list(placed)
        iterations += 1
        if iterations > max_iterations:
            return False

        task = tasks[idx]
        c_id, _code, s_num, inst_id, sec_id, _size, _lab = task
        for _score, day, slot_id, room_id in candidates_for(task, placed):
            placed.append(
                TimetableEntry(
                    id=f"ent-{c_id}-s{s_num}",
                    course_id=c_id,
                    session_number=s_num,
                    instructor_id=inst_id,
                    classroom_id=room_id,
                    section_id=sec_id,
                    day=day,
                    slot_id=slot_id,
                )
            )
            if backtrack(idx + 1):
                return True
            placed.pop()
            if iterations > max_iterations:
                return False
        return False

    solved = backtrack(0)
    final_entries = list(best)
    unscheduled: List[str] = []

    if not solved:
        placed_keys = {(e.course_id, e.session_number) for e in final_entries}
        for task in tasks:
            c_id, code, s_num, inst_id, sec_id, sec_size, requires_lab = task
            if (c_id, s_num) in placed_keys:
                continue
            opts = candidates_for(task, final_entries)
            if opts:
                _score, day, slot_id, room_id = opts[0]
                final_entries.append(
                    TimetableEntry(
                        id=f"ent-{c_id}-s{s_num}",
                        course_id=c_id,
                        session_number=s_num,
                        instructor_id=inst_id,
                        classroom_id=room_id,
                        section_id=sec_id,
                        day=day,
                        slot_id=slot_id,
                    )
                )
            else:
                reason = (
                    f"No {'lab' if requires_lab else 'room'} with capacity >= {sec_size}"
                    if not eligible_rooms(sec_size, requires_lab)
                    else "No conflict-free day/slot available"
                )
                unscheduled.append(f"{code} session #{s_num}: {reason}")

    validation = validate_timetable(final_entries, dataset)
    return GenerationResult(
        entries=final_entries,
        validation=validation,
        unscheduled=unscheduled,
        iterations=iterations,
    )
