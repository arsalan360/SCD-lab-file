# Software Design Document — Smart University Timetable Generator

## 1. Use Case Diagram

```mermaid
flowchart LR
    Coordinator([Academic Coordinator])
    AI([Gemini AI Service])

    Coordinator --> UC1((Manage Courses))
    Coordinator --> UC2((Manage Instructors))
    Coordinator --> UC3((Manage Classrooms))
    Coordinator --> UC4((Configure Slots))
    Coordinator --> UC5((Generate Timetable))
    Coordinator --> UC6((View Timetable))
    Coordinator --> UC7((Edit & Validate Entry))
    Coordinator --> UC8((Save / Export CSV & HTML))
    Coordinator --> UC9((Request AI Suggestion))
    UC9 -.-> AI
    UC9 --> UC7
```

## 2. Class Diagram

```mermaid
classDiagram
    class Course {
        +str id
        +str code
        +str title
        +int credit_hours
        +int weekly_sessions
        +str instructor_id
        +str section_id
        +bool requires_lab
        +str section_code
    }
    class Instructor {
        +str id
        +str name
        +str email
        +List~str~ availability
        +is_available(day, slot_id) bool
        +set_availability(day, slot_id, bool)
    }
    class Classroom {
        +str id
        +str room_number
        +int capacity
        +str room_type
        +can_host(section_size, requires_lab) bool
    }
    class StudentSection {
        +str id
        +str name
        +int size
        +str department
    }
    class TimeSlot {
        +str id
        +str label
        +str start_time
        +str end_time
        +overlaps(other) bool
    }
    class TimetableEntry {
        +str id
        +str course_id
        +int session_number
        +str instructor_id
        +str classroom_id
        +str section_id
        +str day
        +str slot_id
    }
    class TimetableDataset {
        +List~str~ days
        +List~TimeSlot~ time_slots
        +List~Course~ courses
        +List~Instructor~ instructors
        +List~Classroom~ classrooms
        +List~StudentSection~ sections
        +List~TimetableEntry~ entries
        +load_json(path)
        +save_json(path)
        +export_csv(path)
        +export_printable_html(path)
    }

    TimetableDataset "1" *-- "*" Course
    TimetableDataset "1" *-- "*" Instructor
    TimetableDataset "1" *-- "*" Classroom
    TimetableDataset "1" *-- "*" StudentSection
    TimetableDataset "1" *-- "*" TimeSlot
    TimetableDataset "1" *-- "*" TimetableEntry
```

## 3. Data Design
- Stored in JSON (`data/sample_data.json`) with normalized IDs linking `entries` to `courses`, `instructors`, `classrooms`, `sections`, and `time_slots`.
- Time intervals store 24-hour `HH:MM` strings (`"13:30"`, `"17:25"`) for exact overlap arithmetic while exposing 12-hour university labels (`"01:30 – 02:25"`, `"04:30 – 05:25"`) for display and exports.

## 4. Application Flowchart

```mermaid
flowchart TD
    A[Load data/sample_data.json] --> B{User Action}
    B -->|Generate| C[Backtracking Solver MRV]
    B -->|Manual Edit| D[Propose TimetableEntry]
    B -->|AI Assistant| E[Gemini REST Proposal]
    C --> F[Constraint Validator]
    D --> F
    E --> F
    F --> G{0 Conflicts?}
    G -->|No| H[Reject & Report Conflict Reasons]
    G -->|Yes| I[Accept & Update Timetable]
    I --> J[Save JSON / Export CSV / Printable HTML]
```
