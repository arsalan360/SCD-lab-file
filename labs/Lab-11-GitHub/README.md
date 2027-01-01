# Lab 11 — Using GitHub (CSE-301 Software Construction and Development)

**Student Name:** M. Arsalan Usmani  
**Student ID:** 24SP-042-SE  
**Course:** CSE-301 — Software Construction and Development (Fall 2026)  
**Institution:** UIT University, Department of Computer Science

---

## GitHub Repository Links

- **All Lab Files Repository:** [https://github.com/arsalan360/SCD-lab-file](https://github.com/arsalan360/SCD-lab-file)
- **Lab 10 Repository (UIT University Portal):** [https://github.com/arsalan360/lab-10-Uit-University-Portal](https://github.com/arsalan360/lab-10-Uit-University-Portal)
- **Project Repository (Google Drive AI Enhanced):** [https://github.com/arsalan360/google-drive-ai-enhanced](https://github.com/arsalan360/google-drive-ai-enhanced)

---

## Repository Contents

```text
SCD-lab-file/
├── README.md                              # Complete lab portfolio overview
├── project/
│   └── google-drive-ai-enhanced/
│       └── README.md                      # Link & clone guide for Google Drive AI Enhanced project
├── Smart-Timetable-Generator/             # Lab 12 Python solution (stdlib only, 13 unittest cases)
├── labs/
│   ├── CSE-301_All_Labs_24SP-042-SE.pdf   # Single combined PDF (Title Page + Solution per lab)
│   ├── Lab-01/Lab_01_24SP-042-SE.pdf      # Requirements Gathering & Elicitation
│   ├── Lab-02/Lab_02_24SP-042-SE.pdf      # Project Planning, Charter, Risks & Gantt Chart
│   ├── Lab-03/Lab_03_24SP-042-SE.pdf      # Procedural & OOP (Markdown Parser + Resume Analyzer)
│   ├── Lab-04/Lab_04_24SP-042-SE.pdf      # Functional Programming in Python
│   ├── Lab-05/Lab_05_24SP-042-SE.pdf      # Code Quality, Refactoring & Static Analysis
│   ├── Lab-06/Lab_06_24SP-042-SE.pdf      # Exception Handling & Fault Tolerance
│   ├── Lab-07/Lab_07_24SP-042-SE.pdf      # Concurrent Programming (Threads & Processes)
│   ├── Lab-08/Lab_08_24SP-042-SE.pdf      # Abstract Data Types (Matrix, SparseMatrix, Undo/Redo)
│   ├── Lab-09/Lab_09_24SP-042-SE.pdf      # Test-Driven Development & Python unittest
│   ├── Lab-10-UIT-University-Portal/      # Cloned Lab 10 UIT University Student Portal app
│   ├── Lab-11-GitHub/
│   │   ├── Lab_11_GitHub_Manual.pdf       # Original GitHub lab manual
│   │   └── README.md                      # This GitHub lab summary & repository links
│   └── Lab-12-Smart-Timetable-Generator/
│       ├── Lab_12_Specification.pdf       # Original Lab #12 specification PDF
│       └── project/                       # Complete Python project copy
└── src/                                   # Optional React + Express web preview of Lab 12
```

---

## Git & GitHub Workflow Steps (Per Lab 11 Manual)

1. **Clone Repository Locally:**
   ```bash
   git clone https://github.com/arsalan360/SCD-lab-file.git
   cd SCD-lab-file
   ```
2. **Create a Feature Branch:**
   ```bash
   git checkout -b add-all-labs
   ```
3. **Stage, Commit, and Push Lab Files:**
   ```bash
   git add .
   git commit -m "Add CSE-301 Labs 01-12, combined PDF, and project folder"
   git push --set-upstream origin add-all-labs
   ```
4. **Sync `main` Branch:** Create or update files on GitHub `main`, then switch and pull:
   ```bash
   git checkout main
   git pull origin main
   ```
5. **Merge via Pull Request:** Open **Pull requests → New pull request**, set `base: main` and `compare: add-all-labs`, click **Create pull request**, then **Merge pull request → Confirm merge**, and run `git pull origin main`.
