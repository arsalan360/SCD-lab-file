# CSE-301 — Software Construction and Development (Fall 2026)

**Institution:** UIT University, Department of Computer Science  
**Student Name:** M. Arsalan Usmani  
**Student ID:** 24SP-042-SE  
**Program:** BS Software Engineering — Semester VI, Section A  
**All Labs Repository:** [https://github.com/arsalan360/SCD-lab-file](https://github.com/arsalan360/SCD-lab-file)  
**Lab 10 Repository:** [https://github.com/arsalan360/lab-10-Uit-University-Portal](https://github.com/arsalan360/lab-10-Uit-University-Portal)  
**Project Repository:** [https://github.com/arsalan360/google-drive-ai-enhanced](https://github.com/arsalan360/google-drive-ai-enhanced)

---

## Overview

This repository stores the complete **CSE-301 Software Construction and Development** lab portfolio (Fall 2026): individual labs 01–12, the single combined submission PDF (title page followed by each lab's solution), the cloned **Lab 10 UIT University Student Portal**, the **Google Drive AI Enhanced** project reference, and the **Lab #12 Smart University Timetable Generator** (pure Python 3 + optional web preview).

---

## Labs Included

| Lab | Topic / Objective | Contents |
| --- | --- | --- |
| **Lab 01** | Requirements Gathering & Elicitation | AI Inventory Management System SRS, UI mockups, user testing & sign-offs (`labs/Lab-01/`) |
| **Lab 02** | Project Planning & Analysis | Progress Report, Team Charter, Risk Tracking Document & Gantt Chart (`labs/Lab-02/`) |
| **Lab 03** | Procedural & OOP Paradigms | Character-level Markdown Header Parser & Resume Analyzer / Job Matcher (`labs/Lab-03/`) |
| **Lab 04** | Functional Programming in Python | Higher-order functions, `map`/`filter`/`reduce`, and recursive `flatten_list` (`labs/Lab-04/`) |
| **Lab 05** | Code Quality, Refactoring & Static Analysis | Before/after refactoring reports using `flake8`, `pylint`, `mypy`, and `bandit` (`labs/Lab-05/`) |
| **Lab 06** | Exception Handling & Fault Tolerance | Safe input, safe math library, fault-tolerant `safe_fetch`, checkpoint recovery & static analysis (`labs/Lab-06/`) |
| **Lab 07** | Concurrent Programming | Thread pause, process creation, thread vs process comparison, shared memory counter — Tasks 3–5 (`labs/Lab-07/`) |
| **Lab 08** | Abstract Data Types (ADTs) | Matrix ADT, SparseMatrix ADT, and Two-Stack Undo/Redo Editor (`labs/Lab-08/`) |
| **Lab 09** | Test-Driven Development & Unit Testing | Temperature Converter, String Utilities, `BankAccount`, and `ShoppingCart` with `unittest` (`labs/Lab-09/`) |
| **Lab 10** | UIT University Student Portal | Cloned `lab-10-Uit-University-Portal` (UIT University 2050 Student Nexus, React + TypeScript) (`labs/Lab-10-UIT-University-Portal/`) |
| **Lab 11** | Using GitHub | Repository creation, cloning, branching, commits, pull requests, merging, and repo links (`labs/Lab-11-GitHub/`) |
| **Lab 12** | Smart University Timetable Generator | Pure Python 3.11+ timetable app, design docs, Fall 2026 dataset, AI validation & 13/13 unit tests (`Smart-Timetable-Generator/`) |

---

## Combined Submission PDF

- **File:** `labs/CSE-301_All_Labs_24SP-042-SE.pdf` (108 pages)
- **Format:** Starts directly with **Lab 01 Title Page** (no extra cover page). Missing **Student Name (`M. Arsalan Usmani`)** and **Student ID (`24SP-042-SE`)** fields are filled on **Lab 07** and **Lab 09** title pages. Includes **Lab 10** (UIT University Student Portal), **Lab 11** (Using GitHub with `SCD-lab-file`, Lab 10, and project links), and **Lab 12** (Smart University Timetable Generator, with the mislabeled extra title page removed). All generated pages match the official **UIT University Word lab template**.

---

## Repository Structure

```text
SCD-lab-file/
├── README.md                                   # Complete lab portfolio overview
├── project/
│   └── google-drive-ai-enhanced/
│       ├── Project_Report_Google_Drive_Replica.pdf  # 11-page CSE-301 Project Report
│       └── README.md                           # Link & clone note for Google Drive AI Enhanced project
├── Smart-Timetable-Generator/                  # Lab 12 Python solution (stdlib only, 13/13 unittest OK)
│   ├── README.md
│   ├── src/                                    # course, instructor, classroom, timetable, scheduler, ai_assistant, main
│   ├── tests/                                  # test_scheduler.py, test_timetable.py
│   ├── docs/                                   # requirements.md, design.md (Mermaid diagrams)
│   └── data/sample_data.json                   # Official Fall 2026 Semester VI BS SE-A schedule
├── labs/
│   ├── CSE-301_All_Labs_24SP-042-SE.pdf        # Single combined PDF (Title Page + Solution per lab)
│   ├── Lab-01/Lab_01_24SP-042-SE.pdf
│   ├── Lab-02/Lab_02_24SP-042-SE.pdf
│   ├── Lab-03/Lab_03_24SP-042-SE.pdf
│   ├── Lab-04/Lab_04_24SP-042-SE.pdf
│   ├── Lab-05/Lab_05_24SP-042-SE.pdf
│   ├── Lab-06/Lab_06_24SP-042-SE.pdf
│   ├── Lab-07/Lab_07_24SP-042-SE.pdf
│   ├── Lab-08/Lab_08_24SP-042-SE.pdf
│   ├── Lab-09/Lab_09_24SP-042-SE.pdf
│   ├── Lab-10-UIT-University-Portal/           # Cloned Lab 10 React + Vite project
│   ├── Lab-11-GitHub/
│   │   ├── Lab_11_GitHub_Manual.pdf
│   │   └── README.md
│   └── Lab-12-Smart-Timetable-Generator/
│       ├── Lab_12_Specification.pdf
│       └── project/                            # Copy of Smart-Timetable-Generator Python project
└── src/                                        # Optional interactive React + Express web preview (Lab 12)
```

---

## Setup & Execution Instructions

### Lab 12 — Python Smart University Timetable Generator
```bash
cd Smart-Timetable-Generator
python3 -m src.main                        # Interactive CLI
python3 -m unittest discover -s tests -v   # Run all 13 unittest cases
```
Optional AI configuration for menu option `10`:
```bash
export GEMINI_API_KEY="your-gemini-api-key"
python3 -m src.main
```

### Lab 10 — UIT University Student Portal
```bash
cd labs/Lab-10-UIT-University-Portal
npm install
npm run dev
```

### Git & GitHub Workflow (Lab 11)
```bash
git clone https://github.com/arsalan360/SCD-lab-file.git
cd SCD-lab-file
git checkout -b add-all-labs
git add .
git commit -m "Add CSE-301 Labs 01-12, combined PDF, and project folder"
git push --set-upstream origin add-all-labs
```
