"""Interactive CLI for the Smart University Timetable Generator (CSE-301 Lab #12)."""

import sys
from pathlib import Path

from .ai_assistant import propose_change_with_gemini
from .classroom import Classroom
from .course import Course
from .instructor import Instructor
from .scheduler import generate_timetable, validate_proposed_edit, validate_timetable
from .timetable import TimeSlot, TimetableDataset, TimetableEntry, format_range_12h

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "sample_data.json"
EXPORT_DIR = Path(__file__).resolve().parent.parent / "exports"


def print_validation(dataset: TimetableDataset) -> None:
    result = validate_timetable(dataset.entries, dataset)
    if result.valid:
        print(f"\n[VALID] {len(dataset.entries)} scheduled session(s) — 0 conflicts.")
        return
    print(f"\n[INVALID] {len(result.conflicts)} conflict(s) detected:")
    for idx, c in enumerate(result.conflicts, 1):
        print(f"  {idx}. [{c.label}] {c.message}")


def run_cli() -> None:
    if not DATA_PATH.exists():
        print(f"Dataset not found at {DATA_PATH}")
        sys.exit(1)

    dataset = TimetableDataset.load_json(DATA_PATH)
    print(f"\nLoaded: {dataset.university} — {dataset.term} ({dataset.program})")

    while True:
        print("\n--- Smart University Timetable Generator ---")
        print("1. View Weekly Timetable (Official 12-hour timings)")
        print("2. Validate Timetable (Check all 6 constraints)")
        print("3. Auto-Generate Conflict-Free Timetable")
        print("4. Edit a Scheduled Entry (Validated)")
        print("5. Manage Courses (List / Add / Remove)")
        print("6. Manage Instructors (List / Add)")
        print("7. Manage Classrooms (List / Add)")
        print("8. Manage Time Slots (List / Add custom slot)")
        print("9. Save & Export (JSON, CSV, Printable HTML/PDF)")
        print("10. AI Timetable Assistant (Gemini + Validator)")
        print("11. Reload Official Fall 2026 Timetable")
        print("0. Exit")

        choice = input("\nSelect an option: ").strip()

        if choice == "1":
            print("\n" + dataset.format_text_table(active_days_only=True))
            print_validation(dataset)

        elif choice == "2":
            print_validation(dataset)

        elif choice == "3":
            gen = generate_timetable(dataset)
            dataset.entries = gen.entries
            print(f"\nGenerated {len(gen.entries)} session(s) in {gen.iterations} solver step(s).")
            if gen.unscheduled:
                print("Unscheduled sessions:")
                for item in gen.unscheduled:
                    print(f"  - {item}")
            print_validation(dataset)

        elif choice == "4":
            c_map, r_map, t_map = dataset.course_map(), dataset.room_map(), dataset.slot_map()
            for idx, e in enumerate(dataset.entries, 1):
                c = c_map.get(e.course_id)
                r = r_map.get(e.classroom_id)
                t = t_map.get(e.slot_id)
                print(
                    f"  {idx:2d}. {e.id} | {e.day} {t.label if t else e.slot_id} "
                    f"| {c.code if c else e.course_id} | {r.room_number if r else e.classroom_id}"
                )
            raw_idx = input("Entry number to edit (blank to cancel): ").strip()
            if not raw_idx.isdigit() or not (1 <= int(raw_idx) <= len(dataset.entries)):
                continue
            target = dataset.entries[int(raw_idx) - 1]
            new_day = input(f"Day [{target.day}]: ").strip() or target.day
            print("Available slots:", ", ".join(f"{s.id} ({s.label})" for s in dataset.sorted_slots()))
            new_slot = input(f"Slot ID [{target.slot_id}]: ").strip() or target.slot_id
            print("Available rooms:", ", ".join(f"{r.id} ({r.room_number})" for r in dataset.classrooms))
            new_room = input(f"Room ID [{target.classroom_id}]: ").strip() or target.classroom_id

            candidate = TimetableEntry(
                id=target.id,
                course_id=target.course_id,
                session_number=target.session_number,
                instructor_id=target.instructor_id,
                classroom_id=new_room,
                section_id=target.section_id,
                day=new_day,
                slot_id=new_slot,
            )
            valid, conflicts, updated = validate_proposed_edit(candidate, dataset.entries, dataset)
            if not valid:
                print("\n[REJECTED] Invalid edit blocked:")
                for c in conflicts:
                    print(f"  - [{c.label}] {c.message}")
            else:
                dataset.entries = updated
                print("\n[APPLIED] Edit validated with 0 conflicts.")

        elif choice == "5":
            for c in dataset.courses:
                print(f"  - {c.code}: {c.title} ({c.weekly_sessions}h/wk, {'Lab' if c.requires_lab else 'Lecture'})")
            sub = input("Action: (a)dd / (d)elete / (b)ack: ").strip().lower()
            if sub == "a":
                code = input("Course code: ").strip()
                title = input("Course title: ").strip()
                sessions = int(input("Weekly sessions [2]: ").strip() or "2")
                req_lab = input("Requires lab? (y/n) [n]: ").strip().lower() == "y"
                if code and title and dataset.instructors and dataset.sections:
                    dataset.courses.append(
                        Course(
                            id=f"crs-{code.lower().replace(' ', '-')}",
                            code=code,
                            title=title,
                            credit_hours=sessions,
                            weekly_sessions=sessions,
                            instructor_id=dataset.instructors[0].id,
                            section_id=dataset.sections[0].id,
                            requires_lab=req_lab,
                        )
                    )
                    print("Course added.")
            elif sub == "d":
                code = input("Course code to remove: ").strip()
                removed = [c.id for c in dataset.courses if c.code.lower() == code.lower()]
                dataset.courses = [c for c in dataset.courses if c.id not in removed]
                dataset.entries = [e for e in dataset.entries if e.course_id not in removed]
                print(f"Removed {len(removed)} course(s).")

        elif choice == "6":
            for inst in dataset.instructors:
                print(f"  - {inst.id}: {inst.name} ({len(inst.availability)} free slots)")
            if input("Add instructor? (y/n): ").strip().lower() == "y":
                iid = input("Instructor ID: ").strip()
                name = input("Full name: ").strip()
                if iid and name:
                    avail = [f"{d}::{s.id}" for d in dataset.days for s in dataset.time_slots]
                    dataset.instructors.append(Instructor(id=iid, name=name, availability=avail))
                    print("Instructor registered.")

        elif choice == "7":
            for room in dataset.classrooms:
                print(f"  - {room.id}: {room.room_number} ({room.room_type}, capacity {room.capacity})")
            if input("Add classroom? (y/n): ").strip().lower() == "y":
                rid = input("Room ID: ").strip()
                num = input("Room number: ").strip()
                cap = int(input("Capacity [40]: ").strip() or "40")
                rtype = input("Type (lecture/lab) [lecture]: ").strip().lower() or "lecture"
                if rid and num and rtype in ("lecture", "lab"):
                    dataset.classrooms.append(Classroom(id=rid, room_number=num, capacity=cap, room_type=rtype))
                    print("Classroom added.")

        elif choice == "8":
            print("Active days:", ", ".join(dataset.days))
            for s in dataset.sorted_slots():
                print(f"  - {s.id}: {s.label} ({s.start_time}–{s.end_time})")
            if input("Add custom time slot? (y/n): ").strip().lower() == "y":
                start = input("Start HH:MM (24h, e.g. 17:30): ").strip()
                end = input("End HH:MM (24h, e.g. 18:25): ").strip()
                slot_id = f"slot-{start.replace(':', '')}-{end.replace(':', '')}"
                new_slot = TimeSlot(id=slot_id, label=format_range_12h(start, end), start_time=start, end_time=end)
                dataset.time_slots.append(new_slot)
                for inst in dataset.instructors:
                    for d in dataset.days:
                        inst.set_availability(d, slot_id, True)
                print(f"Added slot {new_slot.label}.")

        elif choice == "9":
            if not validate_timetable(dataset.entries, dataset).valid:
                print("Warning: Current schedule has conflicts; exporting for review only.")
            json_out = dataset.save_json(EXPORT_DIR / "timetable.json")
            csv_out = dataset.export_csv(EXPORT_DIR / "timetable.csv")
            html_out = dataset.export_printable_html(EXPORT_DIR / "timetable_printable.html")
            print(f"Saved:\n  - {json_out}\n  - {csv_out}\n  - {html_out} (open in browser to print/save PDF)")

        elif choice == "10":
            prompt = input("Describe your scheduling request: ").strip()
            if not prompt:
                continue
            try:
                result = propose_change_with_gemini(prompt, dataset)
                print(f"\nAI Summary: {result['summary']}")
                reviewed = result["reviewed_changes"]
                for idx, item in enumerate(reviewed, 1):
                    status = "VALID" if item.valid else "BLOCKED"
                    print(
                        f"  {idx}. [{status}] {item.course_code} -> {item.proposed_entry.day} "
                        f"{item.proposed_entry.slot_id} ({item.proposed_entry.classroom_id}) | {item.reason}"
                    )
                    for c in item.conflicts:
                        print(f"       Conflict: {c.message}")
                if any(r.valid for r in reviewed) and input("Apply all VALID AI changes? (y/n): ").strip().lower() == "y":
                    for item in reviewed:
                        if item.valid:
                            ok, _conf, updated = validate_proposed_edit(item.proposed_entry, dataset.entries, dataset)
                            if ok:
                                dataset.entries = updated
                    print("Applied validated AI changes.")
            except RuntimeError as exc:
                print(f"\n[AI Error] {exc}")

        elif choice == "11":
            dataset = TimetableDataset.load_json(DATA_PATH)
            print("Reloaded official Fall 2026 Semester VI BS SE-A timetable.")

        elif choice == "0":
            print("Goodbye.")
            break
        else:
            print("Invalid option. Please choose 0–11.")


if __name__ == "__main__":
    run_cli()
