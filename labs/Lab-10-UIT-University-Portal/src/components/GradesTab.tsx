import React, { useState } from 'react';
import {
  Award,
  TrendingUp,
  Download,
  Printer,
  Sliders,
  CheckCircle2,
  Sparkles,
  QrCode,
  FileCheck,
  ChevronDown,
} from 'lucide-react';
import { SemesterTranscript, StudentProfile } from '../types/portal';
import { UitLogo } from './UitLogo';

interface GradesTabProps {
  student: StudentProfile;
  transcripts: SemesterTranscript[];
}

export const GradesTab: React.FC<GradesTabProps> = ({ student, transcripts }) => {
  const [selectedSemester, setSelectedSemester] = useState<number>(6);
  const [showSimulator, setShowSimulator] = useState<boolean>(false);
  const [showPrintableTranscript, setShowPrintableTranscript] = useState<boolean>(false);

  // Target GPA Simulator state for semester 6 courses
  const currentSemesterData = transcripts.find((t) => t.semester === 6) || transcripts[5];
  const [simulatedGrades, setSimulatedGrades] = useState<Record<string, number>>({
    'CNS-302': 4.0,
    'CSC-302': 4.0,
    'CSC-315': 4.0,
    'CSE-301': 4.0,
    'CSE-301 (P)': 4.0,
    'CSE-304': 4.0,
    'MSC-203': 3.5,
  });

  // Calculate simulated SGPA and CGPA
  const currentCourses = currentSemesterData.courses;
  const totalSemCredits = currentCourses.reduce((acc, c) => acc + c.credits, 0);
  const totalSemPoints = currentCourses.reduce(
    (acc, c) => acc + (simulatedGrades[c.code] ?? 4.0) * c.credits,
    0
  );
  const simulatedSGPA = totalSemPoints / totalSemCredits;

  // Previous 5 semesters total credits and points
  const prevTranscripts = transcripts.filter((t) => t.semester < 6);
  const prevTotalCredits = prevTranscripts.reduce(
    (acc, t) => acc + t.courses.reduce((cAcc, c) => cAcc + c.credits, 0),
    0
  );
  const prevTotalPoints = prevTranscripts.reduce(
    (acc, t) => acc + t.courses.reduce((cAcc, c) => cAcc + c.points * c.credits, 0),
    0
  );
  const simulatedCGPA = (prevTotalPoints + totalSemPoints) / (prevTotalCredits + totalSemCredits);

  const activeTranscript =
    transcripts.find((t) => t.semester === selectedSemester) || transcripts[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
            <span>UIT UNIVERSITY EXAMINATIONS</span>
            <span aria-hidden="true">·</span>
            <span>OFFICIAL TRANSCRIPT & GRADES</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Grades & Academic Transcript
          </h1>
          <p className="text-xs text-slate-500">
            Semester progression, GPA forecasting simulator, and official verifiable transcript records
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSimulator(!showSimulator)}
            className={`cursor-pointer px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-2xs ${
              showSimulator
                ? 'bg-[#002b66] text-white border-[#002b66]'
                : 'bg-white text-blue-800 border-blue-200 hover:bg-blue-50'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Target GPA Simulator</span>
          </button>

          <button
            onClick={() => setShowPrintableTranscript(true)}
            className="cursor-pointer px-3.5 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold shadow-xs transition-all flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-amber-400" />
            <span>Official Printable Transcript</span>
          </button>
        </div>
      </div>

      {/* Simulator Drawer (if enabled) in Light Theme */}
      {showSimulator && (
        <div className="p-5 rounded-xl bg-gradient-to-r from-blue-50 via-white to-indigo-50 border border-blue-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Semester VI Target GPA & Graduation Honors Predictor
              </h3>
            </div>
            <span className="text-[11px] font-mono text-blue-800 font-bold">
              Interactive What-If Calculator
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {currentCourses.map((c) => (
              <div key={c.code} className="p-3 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-mono font-bold text-slate-900 truncate">{c.code}</span>
                  <span className="font-mono text-blue-700 font-bold">
                    GP: {(simulatedGrades[c.code] ?? 4.0).toFixed(1)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate mb-2">{c.title}</p>
                <select
                  value={simulatedGrades[c.code] ?? 4.0}
                  onChange={(e) =>
                    setSimulatedGrades({
                      ...simulatedGrades,
                      [c.code]: parseFloat(e.target.value),
                    })
                  }
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded px-2 py-1 text-slate-800 font-medium focus:outline-none focus:border-blue-600"
                >
                  <option value={4.0}>A+ / A (4.0 - Exceptional)</option>
                  <option value={3.7}>A- (3.7 - Excellent)</option>
                  <option value={3.5}>B+ (3.5 - High Pass)</option>
                  <option value={3.0}>B (3.0 - Standard)</option>
                  <option value={2.5}>C+ (2.5 - Average)</option>
                  <option value={2.0}>C (2.0 - Pass)</option>
                </select>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg bg-white border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs">
            <div>
              <span className="text-slate-500 font-mono font-semibold">PROJECTED GPA ESTIMATE</span>
              <div className="flex items-baseline gap-4 mt-1">
                <div>
                  <span className="text-slate-500 text-[11px]">Simulated Term SGPA: </span>
                  <strong className="text-blue-700 text-lg font-mono font-bold tabular-nums">
                    {simulatedSGPA.toFixed(2)}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 text-[11px]">Cumulative CGPA: </span>
                  <strong className="text-emerald-700 text-lg font-mono font-bold tabular-nums">
                    {simulatedCGPA.toFixed(2)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-slate-500">Graduation Honors Category:</span>
              <p className="font-display font-bold text-amber-600 text-sm">
                {simulatedCGPA >= 3.8
                  ? "Dean's High Honors (Gold Medalist Track)"
                  : simulatedCGPA >= 3.5
                  ? 'High Academic Standing (Silver Medal)'
                  : 'First Division Academic Standing'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Top Level Summary Cards in Light Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Cumulative GPA (CGPA)</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-display font-extrabold text-slate-900 tabular-nums">
              {student.cgpa.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400 font-mono">/ 4.00</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Top 2% of SE Cohort
          </span>
        </div>

        <div className="p-4 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Latest Term SGPA</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-display font-extrabold text-blue-700 tabular-nums">
              {student.sgpa.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400 font-mono">/ 4.00</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Semester VI In-Progress</span>
        </div>

        <div className="p-4 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Credit Hours Completed</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-display font-extrabold text-slate-900 tabular-nums">
              {student.creditsEarned}
            </span>
            <span className="text-xs text-slate-400 font-mono">/ {student.totalCredits}</span>
          </div>
          <span className="text-[11px] text-blue-700 font-medium">40 Cr to graduation</span>
        </div>

        <div className="p-4 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Academic Standing</span>
          <div className="flex items-center gap-1.5 mt-1">
            <Award className="w-5 h-5 text-amber-500 shrink-0" />
            <span className="text-sm font-bold text-slate-900">{student.academicStanding}</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium">Consistent Dean's List ✓</span>
        </div>
      </div>

      {/* Semester Tab Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {transcripts.map((t) => (
          <button
            key={t.semester}
            onClick={() => setSelectedSemester(t.semester)}
            className={`cursor-pointer px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shadow-2xs ${
              selectedSemester === t.semester
                ? 'bg-[#002b66] text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            Semester {t.semester} {t.semester === 6 ? '(Current)' : ''}
          </button>
        ))}
      </div>

      {/* Selected Semester Course Roster Table */}
      <div className="rounded-xl cyber-card overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900 font-display">
              Semester {activeTranscript.semester} Record · {activeTranscript.term}
            </h2>
            <p className="text-xs text-slate-500">
              Total Credits: {activeTranscript.credits} Cr Hrs · Semester GPA: {activeTranscript.sgpa.toFixed(2)}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-500">Term SGPA: </span>
              <strong className="text-blue-700">{activeTranscript.sgpa.toFixed(2)}</strong>
            </div>
            <div>
              <span className="text-slate-500">Cumulative CGPA: </span>
              <strong className="text-emerald-700">{activeTranscript.cgpa.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-mono text-[11px]">
                <th className="py-3 px-4">Course Code</th>
                <th className="py-3 px-4">Course Title</th>
                <th className="py-3 px-4 text-center">Credit Hours</th>
                <th className="py-3 px-4 text-center">Score %</th>
                <th className="py-3 px-4 text-center">Grade Letter</th>
                <th className="py-3 px-4 text-right">Grade Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {activeTranscript.courses.map((c) => (
                <tr key={c.code} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-blue-700">
                    {c.code}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{c.title}</td>
                  <td className="py-3 px-4 text-center font-mono tabular-nums font-semibold">{c.credits}</td>
                  <td className="py-3 px-4 text-center font-mono tabular-nums text-slate-600">
                    {c.percentage}%
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                        c.grade.startsWith('A')
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : c.grade.startsWith('B')
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {c.grade}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                    {c.points.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Printable Transcript Modal */}
      {showPrintableTranscript && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-slate-900 p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <UitLogo size="md" showText={false} />
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#002b66]">
                    UIT UNIVERSITY KARACHI
                  </h2>
                  <p className="text-xs text-slate-500 font-mono">
                    Usman Institute of Technology · Examinations & Academic Records Division
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-amber-400" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={() => setShowPrintableTranscript(false)}
                  className="cursor-pointer px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Official Student Bio Box */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-mono font-semibold">Student Name</span>
                <p className="font-bold text-slate-900 text-sm">{student.name}</p>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-mono font-semibold">Roll & Reg Number</span>
                <p className="font-mono font-bold text-blue-800">{student.rollNo}</p>
                <p className="font-mono text-[10px] text-slate-500">{student.regNo}</p>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-mono font-semibold">Degree & Section</span>
                <p className="font-semibold text-slate-900">{student.degree}</p>
                <p className="text-[10px] text-slate-500">Section A (4-Year Program)</p>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-mono font-semibold">Cumulative CGPA</span>
                <p className="text-lg font-bold font-mono text-emerald-700">{student.cgpa.toFixed(2)} / 4.00</p>
              </div>
            </div>

            {/* All Semesters Breakdown Table */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-700 border-b pb-1">
                Cumulative Course Breakdown (Semesters 1 through 6)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {transcripts.map((t) => (
                  <div key={t.semester} className="border border-slate-200 rounded-lg p-3 text-xs bg-slate-50/50">
                    <div className="flex justify-between font-bold text-slate-800 border-b pb-1 mb-2">
                      <span>Semester {t.semester} ({t.term})</span>
                      <span className="font-mono text-blue-700 font-bold">SGPA: {t.sgpa.toFixed(2)}</span>
                    </div>
                    <div className="space-y-1">
                      {t.courses.map((c) => (
                        <div key={c.code} className="flex justify-between text-[11px] text-slate-700">
                          <span className="truncate pr-2"><strong className="font-mono text-slate-900">{c.code}</strong> {c.title}</span>
                          <span className="font-mono font-bold shrink-0">{c.grade} ({c.credits} Cr)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification Footer */}
            <div className="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-slate-300 rounded flex items-center justify-center p-1 bg-white">
                  <QrCode className="w-full h-full text-slate-800" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-slate-700">
                    TRANSCRIPT-HASH: 0x892a4f...uitu-karachi
                  </p>
                  <p className="text-[10px]">
                    Certified by Controller of Examinations, UIT University Karachi.
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-900">DR. FARHAN SIDDIQUI</p>
                <p className="text-[10px] text-slate-500">Registrar & Controller of Examinations</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
