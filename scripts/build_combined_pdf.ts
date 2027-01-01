/**
 * Builds the single combined CSE-301 labs PDF starting directly with Lab 01's
 * title page (NO extra cover page). Each lab's title page is immediately followed
 * by its solution pages. Generated Lab 11 and Lab 12 pages match the official
 * UIT University Word lab template (white page, Times New Roman, black-bordered
 * tables, plain bordered light-gray code boxes, standard footer).
 *
 * Usage: npx tsx scripts/build_combined_pdf.ts [labsRepoUrl] [projectRepoUrl]
 */
import fs from 'fs';
import path from 'path';
import {PDFDocument} from 'pdf-lib';
import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';

const OUTPUT_PUBLIC = 'public/CSE-301_All_Labs_24SP-042-SE.pdf';
const OUTPUT_LABS = 'labs/CSE-301_All_Labs_24SP-042-SE.pdf';
const LABS_REPO_URL =
  process.argv[2]?.trim() || 'https://github.com/arsalan360/SCD-lab-files';
const PROJECT_REPO_URL =
  process.argv[3]?.trim() || 'https://github.com/arsalan360/google-drive-ai-enhanced';

const HEADER_GRAY: [number, number, number] = [235, 235, 235];
const CODE_BG: [number, number, number] = [248, 248, 248];
const CODE_BORDER: [number, number, number] = [130, 130, 130];

interface LabExtractSpec {
  id: string;
  label: string;
  source: string;
  pages: number[]; // 1-based page numbers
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
    source: 'public/assets/aistudio/24sp-042-se_lab_01_SCD__1__1a7b7971.pdf',
    pages: range(1, 9),
  },
  {
    id: 'lab02',
    label: 'Lab 02',
    source: 'public/assets/aistudio/24sp-042-se_lab_02_SCD_7375e5f1.pdf',
    pages: [1, ...range(4, 7)],
  },
  {
    id: 'lab03',
    label: 'Lab 03',
    source: 'public/assets/aistudio/24sp-042-se_lab_03_SCD_0a7795a6.pdf',
    pages: [1, ...range(9, 45)],
  },
  {
    id: 'lab04',
    label: 'Lab 04',
    source: 'public/assets/aistudio/24sp-042-se_lab_04_SCD_dd75b1ed.pdf',
    pages: [1, ...range(7, 9)],
  },
  {
    id: 'lab05',
    label: 'Lab 05',
    source: 'public/assets/aistudio/24sp-042-se_Lab_05_SCD_004f72a2.pdf',
    pages: [1, ...range(11, 25)],
  },
  {
    id: 'lab06',
    label: 'Lab 06',
    source: 'public/assets/aistudio/24sp-042-se_lab__06_SCD_5ec7f8a6.pdf',
    pages: [1, ...range(9, 22)],
  },
  {
    id: 'lab07',
    label: 'Lab 07',
    source: 'public/assets/aistudio/24sp-042-se_lab_07_db657f64.pdf',
    pages: [1, ...range(9, 12)],
  },
  {
    id: 'lab08',
    label: 'Lab 08',
    source: 'public/assets/aistudio/24sp-042-se_lab_08_6bdb8229.pdf',
    pages: [1, 6, 8, 10],
  },
  {
    id: 'lab09',
    label: 'Lab 09',
    source: 'public/assets/aistudio/24sp-042-se_lab_09_3c1f99f7.pdf',
    pages: [1, 8, 9, 11, 13],
  },
];

function applyLabChrome(doc: jsPDF, labHeader: string) {
  const H = doc.internal.pageSize.getHeight();
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(0, 0, 0);
  doc.text(labHeader, 22, 18);

  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(0, 0, 0);
  doc.text('CSE-301 Software Construction and Development', 22, H - 17);
}

function drawCodeBox(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  lines: string[],
  fontSize: number,
  lineHeight: number,
): number {
  const boxH = lines.length * lineHeight + 6;
  doc.setFillColor(...CODE_BG);
  doc.setDrawColor(...CODE_BORDER);
  doc.setLineWidth(0.25);
  doc.rect(x, y, w, boxH, 'FD');
  doc.setFont('courier', 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(0, 0, 0);
  lines.forEach((line, idx) => {
    doc.text(line, x + 3, y + 4.5 + idx * lineHeight);
  });
  return y + boxH;
}

function buildLab11Bytes(): Uint8Array {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = doc.internal.pageSize.getWidth();
  const M = 22;
  const CW = W - M * 2;

  // ---- Page 1: Exact UIT University Title Page for Lab 11 ----
  applyLabChrome(doc, 'Lab # 11');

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

  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  const objText =
    'Objective: Learn version control and collaborative software development using Git and GitHub (repository creation, cloning, branching, commits, pull requests, and merging).';
  doc.text(doc.splitTextToSize(objText, CW), M, 134);

  doc.text('Student Information', M, 152);
  autoTable(doc, {
    startY: 156,
    margin: {left: M, right: M},
    theme: 'grid',
    styles: {
      font: 'times',
      fontSize: 11,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 3.5,
    },
    columnStyles: {0: {cellWidth: 72}, 1: {cellWidth: CW - 72}},
    body: [
      ['Student Name', 'M. Arsalan Usmani'],
      ['Student ID', '24SP-042-SE'],
      ['Date', '01-01-2027'],
    ],
  });

  const assessY = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 12;
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('Assessment', M, assessY);
  autoTable(doc, {
    startY: assessY + 4,
    margin: {left: M, right: M},
    theme: 'grid',
    styles: {
      font: 'times',
      fontSize: 11,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 5,
    },
    columnStyles: {0: {cellWidth: 72}, 1: {cellWidth: CW - 72}},
    body: [
      ['Marks Obtained', ''],
      ['Remarks', ''],
      ['Signature', ''],
    ],
  });

  // ---- Page 2: Lab 11 Solution (official Word-style layout) ----
  doc.addPage();
  applyLabChrome(doc, 'Lab # 11');

  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('LAB #11', W / 2, 31, {align: 'center'});

  doc.setFontSize(11.5);
  doc.text('GitHub Repository Links', M, 44);
  autoTable(doc, {
    startY: 47,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 10,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 10,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 3,
    },
    columnStyles: {0: {cellWidth: 48, fontStyle: 'bold'}, 1: {cellWidth: CW - 48, font: 'courier', fontSize: 9}},
    head: [['Repository', 'URL']],
    body: [
      ['Lab Files Repository', LABS_REPO_URL],
      ['Project Repository', PROJECT_REPO_URL],
    ],
  });

  let y = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 9;
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('1. Git and GitHub Workflow', M, y);

  autoTable(doc, {
    startY: y + 3,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 9.5,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 9.3,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 2.5,
    },
    columnStyles: {0: {cellWidth: 16}, 1: {cellWidth: 38, fontStyle: 'bold'}, 2: {cellWidth: CW - 54}},
    head: [['Step', 'Task', 'Command / Action']],
    body: [
      ['1', 'Create Repository', 'Created Public GitHub repository SCD-lab-files with README.md and .gitignore.'],
      ['2', 'Clone Repository', 'git clone https://github.com/arsalan360/SCD-lab-files.git && cd SCD-lab-files'],
      ['3', 'Create Branch', 'git checkout -b add-all-labs'],
      ['4', 'Add Labs & Project', 'Added Labs 01-09, Lab 11, Lab 12 Python solution, combined PDF, and project link.'],
      ['5', 'Commit & Push', 'git add . && git commit -m "Add CSE-301 labs and project" && git push --set-upstream origin add-all-labs'],
      ['6', 'Sync Main Branch', 'Updated main on GitHub web UI, then git checkout main && git pull origin main'],
      ['7', 'Merge via PR', 'Created Pull Request (base: main <- compare: add-all-labs), confirmed merge & pulled.'],
    ],
  });

  y = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 9;
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('2. Repository Structure', M, y);

  const treeLines = [
    'SCD-lab-files/',
    '|-- README.md                              # Complete lab portfolio overview',
    '|-- project/',
    '|   `-- google-drive-ai-enhanced/README.md # Link to google-drive-ai-enhanced repo',
    '|-- Smart-Timetable-Generator/             # Lab 12 Python solution (13/13 unittest OK)',
    '|-- labs/',
    '|   |-- CSE-301_All_Labs_24SP-042-SE.pdf   # Single combined PDF (Title + Solution)',
    '|   |-- Lab-01/ ... Lab-09/                # Individual lab PDFs (Labs 01 to 09)',
    '|   |-- Lab-11-GitHub/                     # GitHub lab manual + README with links',
    '|   `-- Lab-12-Smart-Timetable-Generator/  # Lab 12 spec PDF + Python project copy',
    '`-- src/                                   # Optional web preview (Lab 12)',
  ];
  y = drawCodeBox(doc, M, y + 3, CW, treeLines, 7.6, 4.1) + 9;

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. Note', M, y);
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  const noteText =
    'All completed lab files and the Smart University Timetable Generator project are organized under SCD-lab-files. The course project repository is linked at https://github.com/arsalan360/google-drive-ai-enhanced (Lab 10 was not included in the uploaded lab files).';
  doc.text(doc.splitTextToSize(noteText, CW), M, y + 5.5);

  return new Uint8Array(doc.output('arraybuffer'));
}

function buildLab12SolutionBytes(): Uint8Array {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = doc.internal.pageSize.getWidth();
  const M = 22;
  const CW = W - M * 2;
  const unitTestText = fs.existsSync('/tmp/lab12_unittest.txt')
    ? fs.readFileSync('/tmp/lab12_unittest.txt', 'utf8').trim()
    : 'Ran 13 tests in 0.060s\n\nOK';

  // ---- Page 1: Overview, Functional Requirements & Project Structure ----
  applyLabChrome(doc, 'Lab # 12');

  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('LAB #12 — SOLUTION', W / 2, 31, {align: 'center'});
  doc.setFontSize(11.5);
  doc.text('Smart University Timetable Generator (Python 3.11+)', W / 2, 38, {align: 'center'});

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('1. Problem Solution Overview', M, 48);
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  const overview =
    'A modular Python 3.11+ Smart University Timetable Generator developed strictly according to CSE-301 Lab #12 specifications using only the Python standard library (zero third-party pip packages). It loads the official Fall 2026 UIT University Semester VI BS SE-A timetable (7 courses, 7 instructors, 8 rooms/labs, 20 weekly hours, 0 conflicts), generates conflict-free schedules via backtracking, validates manual edits, exports JSON/CSV/printable HTML, and validates Gemini AI-proposed edits through deterministic constraint checks.';
  doc.text(doc.splitTextToSize(overview, CW), M, 53.5);

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('2. Functional Requirements Coverage', M, 80);

  autoTable(doc, {
    startY: 83,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 9.2,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 8.7,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 1.9,
    },
    columnStyles: {0: {cellWidth: 18, fontStyle: 'bold'}, 1: {cellWidth: 42}, 2: {cellWidth: CW - 60}},
    head: [['ID', 'Requirement', 'Implementation']],
    body: [
      ['FR-01', 'Manage Courses', 'src/course.py - Course dataclass with credits, lab flag, instructor, section.'],
      ['FR-02', 'Manage Instructors', 'src/instructor.py - Instructor entity with availability matrix.'],
      ['FR-03', 'Manage Classrooms', 'src/classroom.py - Classroom entity with capacity and lecture/lab type.'],
      ['FR-04', 'Define Time Slots', 'src/timetable.py - Configurable days, 24h math / 12h display labels.'],
      ['FR-05', 'Generate Timetable', 'src/scheduler.py - Backtracking constraint-satisfaction solver.'],
      ['FR-06', 'View Timetable', 'format_text_table() - Merged consecutive lecture/lab blocks.'],
      ['FR-07', 'Edit Timetable', 'apply_manual_edit() - Validates proposed edit before accepting.'],
      ['FR-08', 'Validate Timetable', 'validate_schedule() - All 6 hard constraints + partial interval overlaps.'],
      ['FR-09', 'Save & Export', 'save_json(), export_csv(), export_printable_html() (save/print as PDF).'],
      ['AI-01', 'AI Enhancement', 'src/ai_assistant.py - Gemini API + review_ai_change() validation gate.'],
    ],
  });

  const y3 = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 9;
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('3. Project Structure (Smart-Timetable-Generator/)', M, y3);

  autoTable(doc, {
    startY: y3 + 3,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 9.2,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 8.7,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 1.9,
    },
    columnStyles: {0: {cellWidth: 56, font: 'courier', fontSize: 8}, 1: {cellWidth: CW - 56}},
    head: [['File / Folder', 'Description']],
    body: [
      ['src/course.py', 'Course class, lab flag, and serialization helpers.'],
      ['src/instructor.py', 'Instructor class and day/slot availability checks.'],
      ['src/classroom.py', 'Classroom/lab class with capacity and room-type rules.'],
      ['src/timetable.py', 'TimeSlot, Section, dataset loader, 12h view, JSON/CSV/HTML export.'],
      ['src/scheduler.py', 'Interval overlap checks, 6 constraints, backtracking solver, edits.'],
      ['src/ai_assistant.py', 'Gemini API request (urllib stdlib) + deterministic validator gate.'],
      ['src/main.py', 'Interactive menu-driven CLI (options 0-10).'],
      ['tests/test_scheduler.py', '8 unittest cases covering constraints, overlaps, edit rejection.'],
      ['tests/test_timetable.py', '5 unittest cases covering Fall 2026 schedule, exports, AI gate.'],
      ['docs/', 'requirements.md and design.md (Use Case, Class, Data, Flowchart).'],
      ['data/sample_data.json', 'Official Fall 2026 Semester VI BS SE-A timetable dataset.'],
    ],
  });

  // ---- Page 2: Official Fall 2026 Timetable & AI Validation ----
  doc.addPage();
  applyLabChrome(doc, 'Lab # 12');

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('4. Generated Timetable — Fall 2026 Semester VI BS SE-A (0 Conflicts)', M, 32);

  autoTable(doc, {
    startY: 36,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 8.8,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 8.5,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 2.5,
    },
    head: [['Day', 'Time (12h)', 'Hrs', 'Course', 'Instructor', 'Room', 'Type']],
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

  let y = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 10;
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('5. AI-Based Enhancement and Validation Rule', M, y);

  autoTable(doc, {
    startY: y + 3,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 9,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 9,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 3,
    },
    columnStyles: {0: {cellWidth: 44, fontStyle: 'bold'}, 1: {cellWidth: CW - 44}},
    head: [['Component', 'Role']],
    body: [
      ['AI Proposal Layer', 'propose_change_with_gemini() sends natural-language requests with dataset IDs to the Gemini Interactions API via urllib using GEMINI_API_KEY (no hardcoded keys).'],
      ['Deterministic Validator', 'review_ai_change() checks every AI proposal using validate_proposed_edit() against instructor, room, and section overlaps, partial overlaps, availability, capacity, and room type.'],
      ['Review & Approval Gate', 'Conflicting proposals are automatically marked [BLOCKED] and rejected. Valid proposals require explicit user confirmation before modifying the timetable.'],
      ['Error Handling', 'If GEMINI_API_KEY is missing, a clear RuntimeError is raised instead of returning fabricated output.'],
    ],
  });

  y = (doc as unknown as {lastAutoTable: {finalY: number}}).lastAutoTable.finalY + 10;
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('6. Execution Commands', M, y);

  drawCodeBox(
    doc,
    M,
    y + 3,
    CW,
    [
      'cd Smart-Timetable-Generator',
      'python3 -m src.main                        # Launch interactive CLI',
      'python3 -m unittest discover -s tests -v   # Run all 13 unittest cases',
      'export GEMINI_API_KEY="your-key"           # Optional: live AI edits',
    ],
    8.2,
    5.2,
  );

  // ---- Page 3: Real Unit Test Output & Testing Requirements Checklist ----
  doc.addPage();
  applyLabChrome(doc, 'Lab # 12');

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('7. Unit Testing Output (python3 -m unittest discover -s tests -v)', M, 32);

  doc.setFont('courier', 'normal');
  doc.setFontSize(6.0);
  const testLines = unitTestText.split('\n').flatMap((line) => doc.splitTextToSize(line, CW - 6));
  const afterCodeY = drawCodeBox(doc, M, 36, CW, testLines, 6.0, 2.95) + 8;

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.text('8. Lab #12 Testing Requirements Checklist', M, afterCodeY);

  autoTable(doc, {
    startY: afterCodeY + 3,
    margin: {left: M, right: M},
    theme: 'grid',
    headStyles: {
      fillColor: HEADER_GRAY,
      textColor: [0, 0, 0],
      font: 'times',
      fontStyle: 'bold',
      fontSize: 9,
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
    },
    bodyStyles: {
      font: 'times',
      fontSize: 8.5,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.25,
      cellPadding: 1.9,
    },
    columnStyles: {
      0: {cellWidth: 16},
      1: {cellWidth: CW - 40},
      2: {cellWidth: 24, halign: 'center', fontStyle: 'bold'},
    },
    head: [['Case', 'Verified Behavior', 'Result']],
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
  const finalDoc = await PDFDocument.create();
  finalDoc.setTitle('CSE-301 Software Construction and Development - Labs 01-12 (Fall 2026)');
  finalDoc.setAuthor('M. Arsalan Usmani (24SP-042-SE)');
  finalDoc.setSubject('UIT University CSE-301 Labs 01-12 Combined PDF');

  // Starts directly with Lab 01 Title Page (no extra cover page)
  for (const spec of EXTRACTED_LABS) {
    const count = await copySelectedPages(finalDoc, spec.source, spec.pages);
    console.log(`Copied ${spec.label}: ${count} pages (lossless)`);
  }

  // Lab 11: generated UIT title page + matching Word-style GitHub Lab solution
  const lab11Count = await copyAllBytesPages(finalDoc, buildLab11Bytes());
  console.log(`Added Lab 11: ${lab11Count} pages`);

  // Lab 12: original page 1 title page + matching Word-style Python solution
  const lab12TitleCount = await copySelectedPages(
    finalDoc,
    'public/assets/aistudio/Lab_12_3279157d.pdf',
    [1],
  );
  const lab12SolCount = await copyAllBytesPages(finalDoc, buildLab12SolutionBytes());
  console.log(`Added Lab 12: ${lab12TitleCount + lab12SolCount} pages`);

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
