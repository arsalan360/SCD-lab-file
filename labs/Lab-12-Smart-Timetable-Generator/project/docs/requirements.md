# Requirements Analysis — Smart University Timetable Generator (CSE-301 Lab #12)

## 1. Actors
- **Academic Coordinator / Scheduler:** Manages courses, instructors, classrooms, sections, and time slots; generates, edits, validates, saves, and exports timetables.
- **Faculty / Student Viewer:** Views weekly schedules with room, faculty, day, and exact 12-hour period timings.
- **AI Scheduling Assistant (External Service):** Proposes structured schedule edits via the Gemini API. Never directly modifies the schedule.

## 2. Functional Requirements
- **FR-01 Manage Courses:** Add, view, update, and remove courses with code, title, credit hours, weekly sessions, instructor, section, and lab requirement.
- **FR-02 Manage Instructors:** Register instructors with ID, name, email, and per-day/slot availability.
- **FR-03 Manage Classrooms & Sections:** Register rooms with room number, capacity, and type (`lecture` or `lab`), and student sections with expected enrollment size.
- **FR-04 Define Scheduling Slots:** Configure working days and daily time intervals with 24-hour storage for math and 12-hour university labels.
- **FR-05 Generate Timetable:** Automatically build a weekly schedule using backtracking constraint satisfaction.
- **FR-06 View Timetable:** Display merged readable blocks per day with course, faculty, room, section, and exact time ranges.
- **FR-07 Edit Timetable:** Modify a class's day, time, room, or instructor; reject invalid edits with descriptive messages.
- **FR-08 Validate Timetable:** Detect and report all constraint violations before approval or export.
- **FR-09 Save and Export:** Persist dataset to JSON and export readable CSV and printable HTML (for PDF saving).

## 3. Scheduling Constraints
1. **Instructor overlap:** No instructor may teach overlapping classes on the same day.
2. **Room overlap:** No classroom may host overlapping sessions on the same day.
3. **Section overlap:** No student section may attend overlapping classes on the same day.
4. **Instructor availability:** Scheduled entries must fall within declared available `day::slot_id` pairs.
5. **Room capacity:** Classroom capacity must be greater than or equal to section size.
6. **Room type:** Lab courses (`requires_lab = True`) must be assigned to rooms with `room_type = "lab"`.
7. **Partial interval overlaps:** Evaluated via `[startA, endA) ∩ [startB, endB) ≠ ∅` (`startA < endB and startB < endA`).

## 4. Assumptions & AI Correctness Rule
- Passing breaks up to 10 minutes (e.g., `09:25` to `09:30`) are merged into continuous visual blocks (`08:30 – 11:25`, `02:30 – 05:25`).
- All AI suggestions must pass `validate_proposed_edit()` / `validate_timetable()` before user confirmation. Invalid AI proposals are blocked automatically.
