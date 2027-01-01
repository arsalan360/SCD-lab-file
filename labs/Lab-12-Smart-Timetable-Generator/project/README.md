# Smart University Timetable Generator (Python — CSE-301 Lab #12)

**Course:** CSE-301 Software Construction and Development — Fall 2026  
**Institution:** UIT University, Department of Computer Science  
**Loaded Schedule:** Semester VI — Bachelor Of Science Software Engineering (4YR) — Section A (`BS SE-A`)

Pure Python 3.11+ implementation following the exact Lab #12 project structure (`src/`, `tests/`, `docs/`, `data/`) using only the Python standard library (zero `pip install` dependencies required).

## Features
- **FR-01 – FR-04:** Manage courses, instructors (with availability matrix), classrooms/labs, sections, working days, and time slots.
- **FR-05:** Backtracking constraint-satisfaction timetable generator (`src/scheduler.py`).
- **FR-06:** Readable timetable display with exact 12-hour university timings (`08:30 – 09:25` through `04:30 – 05:25`) and merged consecutive lab/lecture blocks (`02:30 – 05:25` CS LAB, `08:30 – 11:25`, etc.).
- **FR-07 – FR-08:** Validated manual editing and full conflict checking (instructor/room/section overlaps, instructor availability, room capacity, room type, and partial interval overlaps).
- **FR-09:** Save/load JSON, export CSV, and export printable HTML (open in browser to print or save as PDF).
- **AI Enhancement:** `src/ai_assistant.py` calls the Gemini Interactions API via stdlib `urllib` using `GEMINI_API_KEY`, and passes every proposal through `validate_proposed_edit()` before approval.

## Setup & Execution

```bash
cd Smart-Timetable-Generator

# Run the interactive CLI
python3 -m src.main

# Run all unittest test cases
python3 -m unittest discover -s tests -v
```

### Optional AI Configuration
To enable live Gemini requests in menu option `10`:
```bash
export GEMINI_API_KEY="your-gemini-api-key"
python3 -m src.main
```

## AI Validation Note
AI suggestions are never trusted blindly. Every structured edit proposed by `propose_change_with_gemini()` is checked locally by `review_ai_change()` → `validate_proposed_edit()`. Conflicting proposals are flagged `[BLOCKED]` and rejected automatically.

## Folder Structure
```text
Smart-Timetable-Generator/
├── README.md
├── src/
│   ├── __init__.py
│   ├── main.py
│   ├── course.py
│   ├── instructor.py
│   ├── classroom.py
│   ├── timetable.py
│   ├── scheduler.py
│   └── ai_assistant.py
├── tests/
│   ├── __init__.py
│   ├── test_scheduler.py
│   └── test_timetable.py
├── docs/
│   ├── requirements.md
│   └── design.md
└── data/
    └── sample_data.json
```
