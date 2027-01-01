import React, { useState } from 'react';
import {
  Fingerprint,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Calendar,
  Filter,
  FilePlus,
  X,
  Search,
} from 'lucide-react';
import { CourseModule, AttendanceRecord } from '../types/portal';

interface AttendanceTabProps {
  overallAttendance: number;
  courses: CourseModule[];
  records: AttendanceRecord[];
}

export const AttendanceTab: React.FC<AttendanceTabProps> = ({
  overallAttendance,
  courses,
  records,
}) => {
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Present' | 'Absent'>('all');
  const [showAppealModal, setShowAppealModal] = useState<boolean>(false);
  const [appealCourse, setAppealCourse] = useState<string>(courses[0]?.code || 'CSE-304');
  const [appealReason, setAppealReason] = useState<string>('Medical Illness & Doctor Prescription');
  const [appealSubmitted, setAppealSubmitted] = useState<string | null>(null);

  // Filter records
  const filteredRecords = records.filter((r) => {
    const matchCourse =
      selectedCourseFilter === 'all' || r.courseCode === selectedCourseFilter;
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchCourse && matchStatus;
  });

  const handleAppealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppealSubmitted(
      `Appeal submitted for ${appealCourse}. Registrar review token generated: #APP-${Math.floor(
        1000 + Math.random() * 9000
      )}. Status updated to In Review.`
    );
    setShowAppealModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
            <span>HEC & UIT UNIVERSITY REGULATION</span>
            <span aria-hidden="true">·</span>
            <span>MANDATORY 75.0% THRESHOLD</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Biometric Attendance Matrix
          </h1>
          <p className="text-xs text-slate-500">
            Real-time biometric turnstile logs and safe attendance buffer calculation for Semester VI
          </p>
        </div>

        <button
          onClick={() => setShowAppealModal(true)}
          className="cursor-pointer px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold transition-colors flex items-center gap-2 self-start sm:self-auto shadow-2xs"
        >
          <FilePlus className="w-3.5 h-3.5 text-blue-600" />
          <span>Submit Absence Appeal</span>
        </button>
      </div>

      {appealSubmitted && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{appealSubmitted}</span>
          </div>
          <button
            onClick={() => setAppealSubmitted(null)}
            className="cursor-pointer text-emerald-700 hover:text-emerald-900 font-mono text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Overview Metric Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Overall Percentage */}
        <div className="p-5 rounded-xl cyber-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Aggregate Attendance</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-display font-extrabold text-slate-900 tabular-nums">
                {overallAttendance}%
              </span>
              <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                HEC Compliant
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 font-medium">
              Required: 75.0% · Delta: +16.4% comfortable cushion
            </p>
          </div>
          <div className="w-14 h-14 rounded-full bg-blue-50 border-2 border-blue-600 flex items-center justify-center text-blue-700">
            <Fingerprint className="w-7 h-7 text-blue-600" />
          </div>
        </div>

        {/* Examination Clearance */}
        <div className="p-5 rounded-xl cyber-card flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-medium">Exam Admit Clearance Status</span>
            <div className="flex items-center gap-2 mt-1">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span className="text-lg font-bold text-slate-900">Full Clearance</span>
            </div>
            <p className="text-[11px] text-emerald-700 mt-1 font-medium">
              Admit slips unlocked for all 7 registered course modules
            </p>
          </div>
          <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
            Verified
          </span>
        </div>

        {/* Absence Buffer Calculator */}
        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Safe Absence Allowance</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-display font-extrabold text-blue-700 tabular-nums">
              +6
            </span>
            <span className="text-xs text-slate-600 font-medium">Lectures remaining</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Permissible absences before falling below the 75% boundary
          </p>
        </div>
      </div>

      {/* Subject-by-Subject Attendance Table */}
      <div className="rounded-xl cyber-card overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900 font-display">
              Course-Wise Attendance & Buffer Analysis
            </h2>
            <p className="text-xs text-slate-500">
              Department of Software Engineering · Fall 2026
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono font-semibold">Semester VI (A)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-mono text-[11px]">
                <th className="py-3 px-4">Course Code & Title</th>
                <th className="py-3 px-4">Faculty</th>
                <th className="py-3 px-4 text-center">Attended / Total</th>
                <th className="py-3 px-4">Presence Rate</th>
                <th className="py-3 px-4">Safe Absence Buffer</th>
                <th className="py-3 px-4 text-right">Eligibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {courses.map((c) => {
                const buffer = Math.max(0, Math.floor(c.attendedLectures / 0.75 - c.totalLectures));
                const isSafe = c.attendancePct >= 75;

                return (
                  <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{c.code}</div>
                      <div className="text-[11px] text-slate-500">{c.title}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">
                      {c.instructor}
                    </td>
                    <td className="py-3 px-4 text-center font-mono tabular-nums font-semibold">
                      {c.attendedLectures} / {c.totalLectures}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            c.attendancePct >= 85
                              ? 'text-emerald-700'
                              : c.attendancePct >= 75
                              ? 'text-amber-700'
                              : 'text-red-700'
                          }`}
                        >
                          {c.attendancePct}%
                        </span>
                        <div className="w-20 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              c.attendancePct >= 85
                                ? 'bg-emerald-500'
                                : c.attendancePct >= 75
                                ? 'bg-amber-500'
                                : 'bg-red-500'
                            }`}
                            style={{ width: `${c.attendancePct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-blue-700 font-semibold">
                      {buffer > 0 ? `Can miss ${buffer} class${buffer > 1 ? 'es' : ''}` : 'No buffer remaining'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {isSafe ? (
                        <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Eligible ✓
                        </span>
                      ) : (
                        <span className="text-[11px] text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
                          Shortage ⚠️
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Biometric Gate Scan History */}
      <div className="rounded-xl cyber-card overflow-hidden space-y-4 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 font-display">
              Smart Turnstile Entry Logs
            </h2>
            <p className="text-[11px] text-slate-500">
              Verified classroom & laboratory scanner checkpoints for Muhammad Arsalan Usmani
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter by course */}
            <select
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="px-2.5 py-1 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-blue-600 shadow-2xs"
            >
              <option value="all">All Courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            {/* Filter by status */}
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 border border-slate-200 rounded-lg">
              {(['all', 'Present', 'Absent'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`cursor-pointer px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                    statusFilter === st
                      ? 'bg-white text-blue-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    rec.status === 'Present'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {rec.status === 'Present' ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{rec.courseCode}</span>
                    <span className="text-slate-600 font-medium">{rec.courseTitle}</span>
                    <span className="text-[10px] font-mono text-blue-800 bg-blue-100/70 px-1.5 py-0.5 rounded font-semibold">
                      {rec.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">Topic: {rec.lectureTopic}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Terminal: {rec.terminal}</p>
                </div>
              </div>

              <div className="flex sm:items-center gap-4 text-right shrink-0 font-mono text-[11px] text-slate-600">
                <div>
                  <div className="text-slate-900 font-bold">{rec.date}</div>
                  <div className="text-[10px] text-slate-500">{rec.time}</div>
                </div>
                <div className="min-w-[80px]">
                  <span
                    className={`font-semibold ${
                      rec.status === 'Present' ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {rec.status === 'Present'
                      ? `${rec.biometricConfidence}% Conf`
                      : 'No Scan Record'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Appeal Submission Modal */}
      {showAppealModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Submit Absence Excuse & Medical Leave Slip
              </h3>
              <button
                onClick={() => setShowAppealModal(false)}
                className="cursor-pointer text-slate-400 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAppealSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Select Course</label>
                <select
                  value={appealCourse}
                  onChange={(e) => setAppealCourse(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.code}>
                      {c.code} - {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Reason for Absence</label>
                <select
                  value={appealReason}
                  onChange={(e) => setAppealReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value="Medical Illness & Doctor Prescription">
                    Medical Illness & Doctor Prescription
                  </option>
                  <option value="Official University Sports / Event Representation">
                    Official University Sports / Event Representation
                  </option>
                  <option value="Biometric Scanner Checkpoint Error">
                    Biometric Scanner Checkpoint Error
                  </option>
                  <option value="Emergency Family Leave">
                    Emergency Family Leave
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Attach Supporting Medical / Leave Ref Number</label>
                <input
                  type="text"
                  placeholder="e.g. MED-UITU-2026-9042"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 font-mono focus:outline-none focus:border-blue-600"
                  defaultValue="MED-AKUH-2026-891"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAppealModal(false)}
                  className="cursor-pointer px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-bold transition-all shadow-xs"
                >
                  Submit to Registrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
