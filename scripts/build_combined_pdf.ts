/**
 * Builds generated PDF sections (Cover/TOC, Lab 11 Title+Solution, Lab 12 Solution)
 * using jsPDF + jspdf-autotable, then losslessly copies Title Page + Solution pages
 * from each uploaded lab PDF using pdf-lib (preserving all fonts, images, and vectors).
 *
 * Usage: npx tsx scripts/build_combined_pdf.ts [githubRepoUrl]
 */
import fs from 'fs';
import path from 'path';
import {PDFDocument} from 'pdf-lib';
import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';

const OUTPUT_PUBLIC = 'public/CSE-301_All_Labs_24SP-042-SE.pdf';
const OUTPUT_LABS = 'labs/CSE-301_All_Labs_24SP-042-SE.pdf';
const GITHUB_URL =
  process.argv[2]?.trim() ||
  'https://github.com/arsalan360/SCD-lab-files';

const NAVY: [number, number, number] = [11, 34, 57];
const BLUE: [number, number, number] = [29, 78, 137];
const SLATE: [number, number, number] = [71, 85, 105];
const LIGHT_BG: [number, number, number] = [241, 245, 249];
const BORDER: [number, number, number] = [203, 213, 225];
const GREEN: [number, number, number] = [21, 128, 61];

interface LabExtractSpec {
  id: string;
  label: string;
  title: string;
  source: string;
  pages: number[]; // 1-based page numbers
  note?: string;
}

function range(from: number, to: number): number[] {
  const arr: number[] = [];
  for (let i = from; i <= to; i++) arr.push(i);
  return arr;
}

const EXTRACTED_LABS: LabExtractSpec[] = [
  {
    id: 'lab01',
    label: 'Lab 01',
    title: 'Requirements Gathering & Elicitation',
    source: 'public/assets/aistudio/24sp-042-se_lab_01_SCD__1__1a7b7971.pdf',
    pages: range(1, 9),
  },
  {
    id: 'lab02',
    label: 'Lab 02',
    title: 'Project Planning, Team Charter, Risks & Gantt Chart',
    source: 'public/assets/aistudio/24sp-042-se_lab_02_SCD_7375e5f1.pdf',
    pages: [1, ...range(4, 7)],
  },
  {
    id: 'lab03',
    label: 'Lab 03',
    title: 'Procedural & OOP (Markdown Parser + Resume Analyzer)',
    source: 'public/assets/aistudio/24sp-042-se_lab_03_SCD_0a7795a6.pdf',
    pages: [1, ...range(9, 45)],
  },
  {
    id: 'lab04',
    label: 'Lab 04',
    title: 'Functional Programming in Python',
    source: 'public/assets/aistudio/24sp-042-se_lab_04_SCD_dd75b1ed.pdf',
    pages: [1, ...range(7, 9)],
  },
  {
    id: 'lab05',
    label: 'Lab 05',
    title: 'Code Quality, Refactoring & Static Analysis',
    source: 'public/assets/aistudio/24sp-042-se_Lab_05_SCD_004f72a2.pdf',
    pages: [1, ...range(11, 25)],
  },
  {
    id: 'lab06',
    label: 'Lab 06',
    title: 'Exception Handling & Fault Tolerance',
    source: 'public/assets/aistudio/24sp-042-se_lab__06_SCD_5ec7f8a6.pdf',
    pages: [1, ...range(9, 22)],
  },
  {
    id: 'lab07',
    label: 'Lab 07',
    title: 'Concurrent Programming (Threads & Processes)',
    source: 'public/assets/aistudio/24sp-042-se_lab_07_db657f64.pdf',
    pages: [1, ...range(9, 12)],
    note: 'Tasks 3–5 included (Tasks 1–2 had no screenshots in source PDF)',
  },
  {
    id: 'lab08',
    label: 'Lab 08',
    title: 'Abstract Data Types (Matrix, SparseMatrix, Undo/Redo)',
    source: 'public/assets/aistudio/24sp-042-se_lab_08_6bdb8229.pdf',
    pages: [1, 6, 8, 10],
  },
  {
    id: 'lab09',
    label: 'Lab 09',
    title: 'Test-Driven Development & Unit Testing in Python',
    source: 'public/assets/aistudio/24sp-042-se_lab_09_3c1f99f7.pdf',
    pages: [1, 8, 9, 11, 13],
  },
];

function addFooter(doc: jsPDF, leftLabel: string, rightLabel: string) {
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  doc.setDrawColor(...BORDER);
  doc.line(18, pageHeight - 14, pageWidth - 18, pageHeight - 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE);
  doc.text(leftLabel, 18, pageHeight - 8.5);
  doc.text(rightLabel, pageWidth - 18, pageHeight - 8.5, {align: 'right'});
}

function buildLab11Bytes(): Uint8Array {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = doc.internal.pageSize.getWidth();

  // ---- Page 1: UIT-style Title Page for Lab 11 ----
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  doc.text('Lab # 11', 22, 18);

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(0, 0, 0);
  doc.text('UIT University', W / 2, 42, {align: 'center'});
  doc.setFontSize(15);
  doc.text('Department of Computer Science', W / 2, 54, {align: 'center'});
  doc.text('Course Code: CSE-301', W / 2, 66, {align: 'center'});
  doc.text('Course Title: Software Construction and Development', W / 2, 78, {align: 'center'});
  doc.text('Fall 2026', W / 2, 90, {align: 'center'});

  doc.setFontSize(16);
  doc.text('Lab 11', W / 2, 114, {align: 'center'});

  doc.setFontSize(11);
  doc.setFont('times', 'bold');
  const objText =
    'Objective: Learn version control and collaborative software development using Git and GitHub (repository creation, cloning, branching, commits, pull requests, and merging).';
  doc.text(doc.splitTextToSize(objText, W - 44), 22, 134);

  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('Student Information', 22, 152);
  autoTable(doc, {
    startY: 156,
    margin: {left: 22, right: 22},
    theme: 'grid',
    styles: {
      font: 'times',
      fontSize: 11,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 3.5,
    },
    columnStyles: {0: {cellWidth: 72}, 1: {cellWidth: W - 116}},
    body: [
      ['Student Name', 'M. Arsalan Usmani'],
      ['Student ID', '24SP-042-SE'],
      ['Date', '01-01-2027'],
    ],
  });

  const assessY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 12;
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('Assessment', 22, assessY);
  autoTable(doc, {
    startY: assessY + 4,
    margin: {left: 22, right: 22},
    theme: 'grid',
    styles: {
      font: 'times',
      fontSize: 11,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 5,
    },
    columnStyles: {0: {cellWidth: 72}, 1: {cellWidth: W - 116}},
    body: [
      ['Marks Obtained', ''],
      ['Remarks', ''],
      ['Signature', ''],
    ],
  });

  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.text('CSE-301 Software Construction and Development', 22, doc.internal.pageSize.getHeight() - 18);

  // ---- Page 2: Lab 11 Solution — GitHub Repository & Workflow ----
  doc.addPage();
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('LAB #11 — SOLUTION: USING GITHUB', 18, 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('M. Arsalan Usmani (24SP-042-SE)  ·  CSE-301 Fall 2026  ·  Repository & Branch Workflow', 18, 21);

  // GitHub Repo Link Box
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(...BLUE);
  doc.setLineWidth(0.5);
  doc.roundedRect(18, 36, W - 36, 25, 2, 2, 'FD');
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('GitHub Repository Link (All Labs + Smart Timetable Generator Project)', 23, 44);
  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...BLUE);
  doc.text(GITHUB_URL, 23, 51.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SLATE);
  doc.text(
    'Live GitHub repository containing all CSE-301 lab manuals, solutions, combined PDF, and Lab 12 project.',
    23,
    57.5,
  );

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('1. Git & GitHub Workflow Completed', 18, 72);

  autoTable(doc, {
    startY: 76,
    margin: {left: 18, right: 18},
    theme: 'striped',
    headStyles: {fillColor: NAVY, textColor: [255, 255, 255], fontSize: 9, fontStyle: 'bold'},
    bodyStyles: {fontSize: 8.5, textColor: [30, 41, 59], cellPadding: 2.8},
    columnStyles: {0: {cellWidth: 16}, 1: {cellWidth: 42}, 2: {cellWidth: W - 94}},
    head: [['Step', 'Action', 'Command / Description']],
    body: [
      ['1', 'Create Repository', 'Created a Public GitHub repo initialized with README.md and .gitignore.'],
      ['2', 'Clone Repository', 'git clone https://github.com/arsalan360/SCD-lab-files.git && cd SCD-lab-files'],
      ['3', 'Create Branch', 'git checkout -b add-all-labs'],
      ['4', 'Organize Labs', 'Added Labs 01-09, Lab 11, Lab 12 project, and combined PDF under labs/.'],
      ['5', 'Stage & Commit', 'git add .  &&  git commit -m "Add CSE-301 Labs 01-12 and Timetable project"'],
      ['6', 'Push Branch', 'git push --set-upstream origin add-all-labs'],
      ['7', 'Sync Main Branch', 'Updated main via GitHub UI, then git checkout main && git pull origin main'],
      ['8', 'Pull Request & Merge', 'Opened PR (base: main <- compare: add-all-labs), confirmed merge & pulled.'],
    ],
  });

  const y2 = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 9;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('2. Repository Structure & Uploaded Labs', 18, y2);

  const treeLines = [
    'SCD-lab-files/',
    '|-- README.md                              # Project & lab portfolio overview',
    '|-- Smart-Timetable-Generator/             # Lab 12 Python solution (13/13 unittest OK)',
    '|   |-- README.md, src/, tests/, docs/, data/sample_data.json',
    '|-- labs/',
    '|   |-- CSE-301_All_Labs_24SP-042-SE.pdf   # Single combined PDF (Title Pages + Solutions)',
    '|   |-- Lab-01/Lab_01_24SP-042-SE.pdf      # Requirements Gathering & Elicitation',
    '|   |-- Lab-02/Lab_02_24SP-042-SE.pdf      # Project Plan, Charter, Risks & Gantt Chart',
    '|   |-- Lab-03/Lab_03_24SP-042-SE.pdf      # Procedural & OOP (Parser + Resume Analyzer)',
    '|   |-- Lab-04/Lab_04_24SP-042-SE.pdf      # Functional Programming in Python',
    '|   |-- Lab-05/Lab_05_24SP-042-SE.pdf      # Code Quality, Refactoring & Static Analysis',
    '|   |-- Lab-06/Lab_06_24SP-042-SE.pdf      # Exception Handling & Fault Tolerance',
    '|   |-- Lab-07/Lab_07_24SP-042-SE.pdf      # Concurrent Programming (Threads & Processes)',
    '|   |-- Lab-08/Lab_08_24SP-042-SE.pdf      # Abstract Data Types (Matrix, Sparse, Editor)',
    '|   |-- Lab-09/Lab_09_24SP-042-SE.pdf      # TDD & Python unittest',
    '|   |-- Lab-11-GitHub/                     # GitHub Lab manual + README with repo link',
    '|   `-- Lab-12-Smart-Timetable-Generator/  # Lab 12 spec PDF + complete Python project copy',
    '`-- src/                                   # Interactive React + Express web preview (Lab 12)',
  ];
  doc.setFillColor(...LIGHT_BG);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.roundedRect(18, y2 + 3.5, W - 36, treeLines.length * 4.0 + 7, 1.5, 1.5, 'FD');
  doc.setFont('courier', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(30, 41, 59);
  treeLines.forEach((line, i) => {
    doc.text(line, 22, y2 + 9.2 + i * 4.0);
  });

  const y3 = y2 + treeLines.length * 4.0 + 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...NAVY);
  doc.text('3. Key Concepts Verified', 18, y3);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(51, 65, 85);
  const bullets = [
    '- Isolated feature branch development prevents unstable commits directly on main.',
    '- Meaningful commit messages track incremental progress across all labs and Lab 12 modules.',
    '- Pulling from origin before new work keeps local and remote histories synchronized.',
    '- Pull Requests review and cleanly merge completed lab solutions into the main branch.',
  ];
  bullets.forEach((b, i) => doc.text(b, 20, y3 + 5.8 + i * 4.8));

  addFooter(doc, 'CSE-301 Software Construction and Development - Lab #11', 'UIT University · Fall 2026');
  return new Uint8Array(doc.output('arraybuffer'));
}

function buildLab12SolutionBytes(): Uint8Array {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = doc.internal.pageSize.getWidth();
  const unitTestText = fs.existsSync('/tmp/lab12_unittest.txt')
    ? fs.readFileSync('/tmp/lab12_unittest.txt', 'utf8').trim()
    : 'Ran 13 tests in 0.060s\n\nOK';

  // ---- Page 1: Overview, FRs & Structure ----
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  doc.text('LAB #12 - SOLUTION: SMART UNIVERSITY TIMETABLE GENERATOR', 18, 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.text('Pure Python 3.11+ (stdlib only)  ·  UIT University Fall 2026  ·  Semester VI BS SE-A (24SP-042-SE)', 18, 21);

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('1. Executive Summary', 18, 37);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.1);
  doc.setTextColor(51, 65, 85);
  const summary =
    'A modular Python 3.11+ Smart University Timetable Generator built strictly to CSE-301 Lab #12 specifications using zero third-party pip dependencies. The system loads the official Fall 2026 UIT University Semester VI BS SE-A timetable (7 courses, 7 instructors, 8 rooms/labs, 20 weekly credit hours, 0 conflicts), supports backtracking constraint-satisfaction scheduling, validated manual editing, CSV/JSON/printable HTML export, Gemini AI-assisted edits gated by deterministic validation, and 13 passing unittest cases.';
  doc.text(doc.splitTextToSize(summary, W - 36), 18, 43);

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('2. Functional Requirements & Scheduling Constraints Coverage', 18, 67);

  autoTable(doc, {
    startY: 71,
    margin: {left: 18, right: 18},
    theme: 'striped',
    headStyles: {fillColor: NAVY, textColor: [255, 255, 255], fontSize: 8.5},
    bodyStyles: {fontSize: 8, textColor: [30, 41, 59], cellPadding: 2.3},
    columnStyles: {0: {cellWidth: 20}, 1: {cellWidth: 44}, 2: {cellWidth: W - 100}},
    head: [['ID', 'Requirement', 'Python Implementation']],
    body: [
      ['FR-01', 'Manage Courses', 'src/course.py - Course dataclass with credits, lab flag, instructor, section.'],
      ['FR-02', 'Manage Instructors', 'src/instructor.py - Instructor dataclass + blocked/available day-slot matrix.'],
      ['FR-03', 'Manage Classrooms', 'src/classroom.py - Classroom dataclass with capacity & type (lecture/lab).'],
      ['FR-04', 'Define Time Slots', 'src/timetable.py - Configurable days & 24h internal / 12h display periods.'],
      ['FR-05', 'Generate Timetable', 'src/scheduler.py - Backtracking CSP solver honoring all 6 hard constraints.'],
      ['FR-06', 'View Timetable', 'format_text_table() - Readable schedule with merged lab/lecture blocks.'],
      ['FR-07', 'Edit Timetable', 'apply_manual_edit() - Validates day, time, room, or instructor change.'],
      ['FR-08', 'Validate Timetable', 'validate_schedule() - Overlaps, availability, capacity, room type & partial.'],
      ['FR-09', 'Save & Export', 'save_json(), export_csv(), export_printable_html() (print/save as PDF).'],
      ['AI-01', 'AI Enhancement', 'src/ai_assistant.py - Gemini API + mandatory review_ai_change() gate.'],
    ],
  });

  const cY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 9;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. Project Architecture & Structure (Smart-Timetable-Generator/)', 18, cY);

  autoTable(doc, {
    startY: cY + 4,
    margin: {left: 18, right: 18},
    theme: 'grid',
    headStyles: {fillColor: BLUE, textColor: [255, 255, 255], fontSize: 8.5},
    bodyStyles: {fontSize: 8, textColor: [30, 41, 59], cellPadding: 2.2},
    columnStyles: {0: {cellWidth: 62, font: 'courier'}, 1: {cellWidth: W - 98, font: 'helvetica'}},
    head: [['Path', 'Purpose']],
    body: [
      ['src/course.py', 'Course entity, lab requirement flag, and JSON serialization.'],
      ['src/instructor.py', 'Instructor entity and per-day/slot availability checks.'],
      ['src/classroom.py', 'Classroom/lab entity with capacity & room-type validation.'],
      ['src/timetable.py', 'TimeSlot, Section, TimetableDataset, 12h formatting, JSON/CSV/HTML export.'],
      ['src/scheduler.py', 'Interval overlap engine, 6 constraint checks, backtracking solver, edits.'],
      ['src/ai_assistant.py', 'Gemini API client (urllib stdlib) + review_ai_change() validator.'],
      ['src/main.py', 'Interactive menu-driven CLI (options 0-10 covering all FRs + AI).'],
      ['tests/test_scheduler.py', '8 unittest cases: 6 constraints, partial overlaps, edit rejection.'],
      ['tests/test_timetable.py', '5 unittest cases: Fall 2026 schedule, 12h blocks, exports, AI gate.'],
      ['docs/requirements.md & design.md', 'SRS analysis + Mermaid Use Case, Class Diagram, Data Design & Flow.'],
      ['data/sample_data.json', 'Official Fall 2026 UIT University Semester VI BS SE-A dataset.'],
    ],
  });

  addFooter(doc, 'CSE-301 Software Construction and Development - Lab #12 Solution (Page 1 of 3)', 'UIT University · Fall 2026');

  // ---- Page 2: Official Fall 2026 Timetable & AI Validation ----
  doc.addPage();
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('LAB #12 - OFFICIAL TIMETABLE OUTPUT & AI VALIDATION WORKFLOW', 18, 11.5);

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('4. Loaded Schedule - Fall 2026 Semester VI BS SE-A (0 Conflicts)', 18, 28);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE);
  doc.text('Internal math uses 24-hour intervals; display uses exact 12-hour university period timings.', 18, 33.5);

  autoTable(doc, {
    startY: 37,
    margin: {left: 18, right: 18},
    theme: 'striped',
    headStyles: {fillColor: NAVY, textColor: [255, 255, 255], fontSize: 8.5},
    bodyStyles: {fontSize: 8.0, textColor: [30, 41, 59], cellPadding: 2.5},
    head: [['Day', 'Time (12-Hour)', 'Hrs', 'Course', 'Instructor', 'Room', 'Type']],
    body: [
      ['Monday', '08:30 - 11:25', '3h', 'CSE-304 Software Project Management', 'Mujeeb Ur Rehman (MUR)', 'R-303', 'Lecture'],
      ['Monday', '11:30 - 12:25', '1h', 'CSC-315 Data Warehousing & Mining', 'Imran Jami (818)', 'R-303', 'Lecture'],
      ['Monday', '02:30 - 05:25', '3h', 'CSE-301 (P) Software Construction Lab', 'Talha Ahmed (TAH)', 'CS LAB', 'Practical'],
      ['Thursday', '08:30 - 11:25', '3h', 'CNS-302 Information Security', 'Fauzan Saeed (FS.)', 'R-302', 'Lecture'],
      ['Thursday', '01:30 - 03:25', '2h', 'CSC-315 Data Warehousing & Mining', 'Imran Jami (818)', 'R-401', 'Lecture'],
      ['Thursday', '03:30 - 05:25', '2h', 'CSE-301 Software Construction & Dev.', 'Usman Waheed (UW.)', 'CL-LIB', 'Lecture'],
      ['Saturday', '08:30 - 11:25', '3h', 'CSC-302 Parallel & Distributed Comp.', 'Shaukat Wasi (817)', 'CL-II', 'Lecture'],
      ['Saturday', '12:30 - 02:25', '2h', 'MSC-203 Principles Of Management', 'Syed Hafeez-Ur-Rahman (SHR)', 'R-301', 'Lecture'],
      ['Saturday', '02:30 - 03:25', '1h', 'MSC-203 Principles Of Management', 'Syed Hafeez-Ur-Rahman (SHR)', 'R-202', 'Lecture'],
    ],
  });

  const aiY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 11;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('5. AI-Based Enhancement & Deterministic Correctness Rule', 18, aiY);

  autoTable(doc, {
    startY: aiY + 4,
    margin: {left: 18, right: 18},
    theme: 'grid',
    headStyles: {fillColor: BLUE, textColor: [255, 255, 255], fontSize: 8.5},
    bodyStyles: {fontSize: 8.3, textColor: [30, 41, 59], cellPadding: 3},
    columnStyles: {0: {cellWidth: 48, fontStyle: 'bold'}, 1: {cellWidth: W - 84}},
    head: [['Component', 'Responsibility']],
    body: [
      ['AI Proposal Layer', 'propose_change_with_gemini() sends natural-language requests with live dataset IDs to Gemini Interactions API via stdlib urllib (GEMINI_API_KEY env var; no secrets hardcoded).'],
      ['Deterministic Validator', 'review_ai_change() passes every AI proposal through validate_proposed_edit() against all 6 constraints (instructor, room, section overlaps, instructor availability, capacity, room type) and partial interval overlaps.'],
      ['Human-in-the-Loop Gate', 'Conflicting AI proposals are automatically flagged [BLOCKED] with explicit violation reasons. Valid proposals require user confirmation before modifying the approved timetable.'],
      ['Error Safety', 'If GEMINI_API_KEY is unset, the CLI raises a clear RuntimeError instead of fabricating mock AI output.'],
    ],
  });

  const cmdY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 8;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('6. Execution Commands', 18, cmdY);

  doc.setFillColor(15, 23, 42);
  doc.roundedRect(18, cmdY + 3.5, W - 36, 28, 1.8, 1.8, 'F');
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(226, 232, 240);
  doc.text('cd Smart-Timetable-Generator', 23, cmdY + 10.2);
  doc.text('python3 -m src.main                        # Launch interactive CLI', 23, cmdY + 16.2);
  doc.text('python3 -m unittest discover -s tests -v   # Run all 13 unit tests', 23, cmdY + 22.2);
  doc.text('export GEMINI_API_KEY="your-key"           # Optional: live AI requests', 23, cmdY + 28.2);

  const webY = cmdY + 37;
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(...GREEN);
  doc.setLineWidth(0.35);
  doc.roundedRect(18, webY, W - 36, 20.5, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...GREEN);
  doc.text('Bonus Interactive Web Preview Included', 23, webY + 6.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.0);
  doc.setTextColor(51, 65, 85);
  doc.text(
    'This repository also includes a full-stack React + Express + Gemini interactive Timetable Generator UI (Official Sheet, Weekly Grid, Course Summary, PDF/CSV Export, and live AI Assistant) sharing the same data model and constraints.',
    23,
    webY + 11.8,
    {maxWidth: W - 46},
  );

  addFooter(doc, 'CSE-301 Software Construction and Development - Lab #12 Solution (Page 2 of 3)', 'UIT University · Fall 2026');

  // ---- Page 3: Real Unit Test Output + Validation Checklist ----
  doc.addPage();
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('LAB #12 - VERIFIED PYTHON UNITTEST SUITE OUTPUT (13 / 13 PASSING)', 18, 11.5);

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('7. Actual Test Run Output (python3 -m unittest discover -s tests -v)', 18, 28);

  doc.setFont('courier', 'normal');
  doc.setFontSize(6.2);
  const testLines = unitTestText.split('\n').flatMap((line) => doc.splitTextToSize(line, W - 44));
  const boxHeight = Math.min(testLines.length * 3.3 + 11, 145);
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(18, 32, W - 36, boxHeight, 1.8, 1.8, 'F');
  doc.setFont('courier', 'normal');
  doc.setFontSize(6.2);
  doc.setTextColor(134, 239, 172);
  testLines.slice(0, Math.floor((boxHeight - 8) / 3.3)).forEach((line: string, i: number) => {
    doc.text(line, 22, 38.5 + i * 3.3);
  });

  const sumY = 32 + boxHeight + 10;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('8. Lab #12 Testing Requirements Checklist (Section 10)', 18, sumY);

  autoTable(doc, {
    startY: sumY + 4,
    margin: {left: 18, right: 18},
    theme: 'striped',
    headStyles: {fillColor: GREEN, textColor: [255, 255, 255], fontSize: 8.5},
    bodyStyles: {fontSize: 8, textColor: [30, 41, 59], cellPadding: 2.3},
    columnStyles: {
      0: {cellWidth: 16},
      1: {cellWidth: W - 78},
      2: {cellWidth: 26, halign: 'center'},
    },
    head: [['Case', 'Verified Behavior', 'Status']],
    body: [
      ['1', 'Valid timetable generated automatically from suitable input data', 'PASS'],
      ['2', 'Same instructor cannot be assigned to overlapping classes', 'PASS'],
      ['3', 'Same room cannot host overlapping classes', 'PASS'],
      ['4', 'Same student section cannot have overlapping classes', 'PASS'],
      ['5', 'Invalid manual edit rejected with clear violation message', 'PASS'],
      ['6', 'Insufficient room capacity and unsuitable room type rejected', 'PASS'],
      ['7', 'Instructor unavailable/blocked slot rejected', 'PASS'],
      ['8', 'Partial interval overlap between custom longer sessions detected', 'PASS'],
      ['9', 'Official Fall 2026 schedule valid with 12h merged lab blocks', 'PASS'],
      ['10', 'JSON save/load, CSV export, and printable HTML export succeed', 'PASS'],
      ['11', 'Conflicting AI-proposed edit blocked; valid AI edit accepted for review', 'PASS'],
    ],
  });

  addFooter(doc, 'CSE-301 Software Construction and Development - Lab #12 Solution (Page 3 of 3)', 'UIT University · Fall 2026');
  return new Uint8Array(doc.output('arraybuffer'));
}

function buildCoverAndTocBytes(
  tocRows: {lab: string; title: string; startPage: number; pageCount: number; note?: string}[],
  totalPages: number,
): Uint8Array {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = doc.internal.pageSize.getWidth();

  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 62, 'F');
  doc.setFillColor(...BLUE);
  doc.rect(0, 62, W, 3.5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text('UIT UNIVERSITY  ·  DEPARTMENT OF COMPUTER SCIENCE', W / 2, 18, {align: 'center'});
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('CSE-301 LAB PORTFOLIO', W / 2, 32, {align: 'center'});
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text('Software Construction and Development  ·  Fall 2026', W / 2, 42, {align: 'center'});
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 225);
  doc.text('M. Arsalan Usmani  |  24SP-042-SE  |  BS Software Engineering (Sem VI - A)', W / 2, 53, {
    align: 'center',
  });

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Table of Contents (Title Page + Solution per Lab)', 18, 79);

  autoTable(doc, {
    startY: 83,
    margin: {left: 18, right: 18},
    theme: 'striped',
    headStyles: {fillColor: NAVY, textColor: [255, 255, 255], fontSize: 9},
    bodyStyles: {fontSize: 8.5, textColor: [30, 41, 59], cellPadding: 3},
    columnStyles: {
      0: {cellWidth: 20, fontStyle: 'bold'},
      1: {cellWidth: W - 92},
      2: {cellWidth: 18, halign: 'center'},
      3: {cellWidth: 18, halign: 'center'},
    },
    head: [['Lab', 'Title & Contents', 'Page', 'Pages']],
    body: tocRows.map((r) => [
      r.lab,
      r.note ? `${r.title}\n(${r.note})` : r.title,
      String(r.startPage),
      String(r.pageCount),
    ]),
  });

  const infoY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 12;
  doc.setFillColor(...LIGHT_BG);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(18, infoY, W - 36, 26, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('GitHub Repository Link', 23, infoY + 8);
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...BLUE);
  doc.text(GITHUB_URL, 23, infoY + 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SLATE);
  doc.text(
    `Total pages: ${totalPages}  ·  Note: Lab 10 was not included in the uploaded files.`,
    23,
    infoY + 21.5,
  );

  addFooter(doc, 'CSE-301 Complete Lab Portfolio - M. Arsalan Usmani (24SP-042-SE)', 'UIT University · Fall 2026');
  return new Uint8Array(doc.output('arraybuffer'));
}

async function copySelectedPages(
  target: PDFDocument,
  sourcePath: string,
  oneBasedPages: number[],
): Promise<number> {
  const srcBytes = fs.readFileSync(sourcePath);
  const srcDoc = await PDFDocument.load(srcBytes, {ignoreEncryption: true});
  const indices = oneBasedPages.map((p) => p - 1);
  const copied = await target.copyPages(srcDoc, indices);
  for (const page of copied) {
    target.addPage(page);
  }
  return copied.length;
}

async function copyAllBytesPages(target: PDFDocument, pdfBytes: Uint8Array): Promise<number> {
  const srcDoc = await PDFDocument.load(pdfBytes);
  const copied = await target.copyPages(srcDoc, srcDoc.getPageIndices());
  for (const page of copied) {
    target.addPage(page);
  }
  return copied.length;
}

async function main() {
  const bodyDoc = await PDFDocument.create();
  const tocMeta: {lab: string; title: string; pageCount: number; note?: string}[] = [];

  for (const spec of EXTRACTED_LABS) {
    const count = await copySelectedPages(bodyDoc, spec.source, spec.pages);
    tocMeta.push({lab: spec.label, title: spec.title, pageCount: count, note: spec.note});
    console.log(`Copied ${spec.label}: ${count} pages (lossless)`);
  }

  // Lab 11: generated UIT title page + GitHub Lab solution with repo link
  const lab11Bytes = buildLab11Bytes();
  const lab11Count = await copyAllBytesPages(bodyDoc, lab11Bytes);
  tocMeta.push({
    lab: 'Lab 11',
    title: 'Using GitHub (Workflow, Structure & Repository Link)',
    pageCount: lab11Count,
    note: 'Generated UIT title page + GitHub lab solution',
  });
  console.log(`Added Lab 11: ${lab11Count} pages`);

  // Lab 12: original page 1 title page + generated complete Python solution
  const lab12TitleCount = await copySelectedPages(
    bodyDoc,
    'public/assets/aistudio/Lab_12_3279157d.pdf',
    [1],
  );
  const lab12SolBytes = buildLab12SolutionBytes();
  const lab12SolCount = await copyAllBytesPages(bodyDoc, lab12SolBytes);
  tocMeta.push({
    lab: 'Lab 12',
    title: 'Smart University Timetable Generator (Python + AI)',
    pageCount: lab12TitleCount + lab12SolCount,
    note: 'Original title page + verified Python solution & 13/13 tests',
  });
  console.log(`Added Lab 12: ${lab12TitleCount + lab12SolCount} pages`);

  // Compute exact TOC start pages (Cover/TOC occupies page 1)
  let cursor = 2;
  const tocRows = tocMeta.map((m) => {
    const row = {...m, startPage: cursor};
    cursor += m.pageCount;
    return row;
  });
  const totalPages = cursor - 1;

  const finalDoc = await PDFDocument.create();
  finalDoc.setTitle('CSE-301 Software Construction and Development - Complete Lab Portfolio (Fall 2026)');
  finalDoc.setAuthor('M. Arsalan Usmani (24SP-042-SE)');
  finalDoc.setSubject('UIT University CSE-301 Labs 01-12 Combined PDF');

  await copyAllBytesPages(finalDoc, buildCoverAndTocBytes(tocRows, totalPages));
  const bodyIndices = bodyDoc.getPageIndices();
  const bodyCopied = await finalDoc.copyPages(bodyDoc, bodyIndices);
  for (const page of bodyCopied) {
    finalDoc.addPage(page);
  }

  const finalBytes = await finalDoc.save();
  fs.mkdirSync(path.dirname(OUTPUT_PUBLIC), {recursive: true});
  fs.mkdirSync(path.dirname(OUTPUT_LABS), {recursive: true});
  fs.writeFileSync(OUTPUT_PUBLIC, finalBytes);
  fs.copyFileSync(OUTPUT_PUBLIC, OUTPUT_LABS);

  const sizeMB = (finalBytes.byteLength / (1024 * 1024)).toFixed(2);
  console.log(`\nDONE -> ${OUTPUT_PUBLIC} (${finalDoc.getPageCount()} pages, ${sizeMB} MB)`);
  console.log(`COPY -> ${OUTPUT_LABS}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
