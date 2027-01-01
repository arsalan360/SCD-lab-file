# CSE-301 — Software Construction and Development (Fall 2026)

**Institution:** UIT University, Department of Computer Science  
**Student Name:** M. Arsalan Usmani  
**Student ID:** 24SP-042-SE  
**Program:** BS Software Engineering — Semester VI, Section A  
**Labs Repository:** [https://github.com/arsalan360/SCD-lab-files](https://github.com/arsalan360/SCD-lab-files)  
**Project Repository:** [https://github.com/arsalan360/google-drive-ai-enhanced](https://github.com/arsalan360/google-drive-ai-enhanced)

---

## Overview

This repository contains the complete **CSE-301 Software Construction and Development** lab portfolio (Fall 2026), including individual lab manuals and solutions, a single combined submission PDF (each lab's title page immediately followed by its solution), the **Google Drive AI Enhanced** project reference, and the **Lab #12 Smart University Timetable Generator** implementation (pure Python 3 + optional interactive web preview).

*(Note: Lab 10 was not included in the uploaded lab files.)*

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
| **Lab 11** | Using GitHub | Repository creation, cloning, branching, commits, pull requests, merging, and repo links (`labs/Lab-11-GitHub/`) |
| **Lab 12** | Smart University Timetable Generator | Pure Python 3.11+ timetable app, design docs, Fall 2026 dataset, AI validation & 13/13 unit tests (`Smart-Timetable-Generator/`) |

---

## Combined Submission PDF

- **File:** `labs/CSE-301_All_Labs_24SP-042-SE.pdf` (107 pages)
- **Format:** Starts directly with **Lab 01 Title Page** — no extra cover page. Each lab's original title page is followed immediately by its solution pages. Generated **Lab 11** and **Lab 12** pages follow the exact **UIT University Word lab template** (white background, Times New Roman, black-bordered tables, plain light-gray code boxes, and `CSE-301 Software Construction and Development` footer).

---

## Repository Structure

```text
SCD-lab-files/
├── README.md                                   # Complete lab portfolio overview
├── project/
│   └── google-drive-ai-enhanced/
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

### 1. Lab 12 — Python Smart University Timetable Generator (Recommended)
Pure Python 3.11+ using only the standard library (no `pip install` required):

```bash
cd Smart-Timetable-Generator

# Run the interactive CLI
python3 -m src.main

# Run all 13 unittest test cases
python3 -m unittest discover -s tests -v
```

To enable live Gemini AI edit proposals in menu option `10`:
```bash
export GEMINI_API_KEY="your-gemini-api-key"
python3 -m src.main
```

### 2. Optional Lab 12 Web Preview (Node.js)
```bash
npm install
npm run dev
```

---

## AI Feature & Validation Note (Lab 12)

- **AI Layer (`src/ai_assistant.py`):** Sends natural-language edit requests (e.g., *"Move CSE-301 to Thursday morning"*) and live dataset context to the Gemini Interactions API using the `GEMINI_API_KEY` environment variable (no secrets hardcoded).
- **Deterministic Validation Rule:** AI suggestions are never applied blindly. Every proposed edit passes through `review_ai_change()` → `validate_proposed_edit()`, checking instructor/room/section overlaps, partial interval overlaps, instructor availability, room capacity, and room type. Conflicting proposals are automatically flagged `[BLOCKED]` and rejected; valid proposals require user confirmation.

---

## Git & GitHub Workflow (Lab 11)

```bash
git clone https://github.com/arsalan360/SCD-lab-files.git
cd SCD-lab-files
git checkout -b add-all-labs
git add .
git commit -m "Add CSE-301 Labs 01-12, combined PDF, and project folder"
git push --set-upstream origin add-all-labs
```

Open a Pull Request on GitHub (`base: main` ← `compare: add-all-labs`), merge it, then run `git checkout main && git pull origin main`.
