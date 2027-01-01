import React from 'react';
import {
  Award,
  Fingerprint,
  BookOpen,
  CreditCard,
  Clock,
  MapPin,
  Calendar,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  FileCheck2,
  ExternalLink,
} from 'lucide-react';
import { StudentProfile, CourseModule, TimetableSlot } from '../types/portal';

interface OverviewTabProps {
  student: StudentProfile;
  courses: CourseModule[];
  timetable: TimetableSlot[];
  setActiveTab: (tab: string) => void;
  onOpenExamPass: () => void;
  onOpenCyberId: () => void;
  onSelectCourse: (course: CourseModule) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  student,
  courses,
  timetable,
  setActiveTab,
  onOpenExamPass,
  onOpenCyberId,
  onSelectCourse,
}) => {
  // Find next class from timetable
  const nextClass = timetable[0]; // CSE-304 Software Project Management

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero Visual Banner: High-Tech Campus Visual */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-md bg-white">
        <div className="h-56 sm:h-64 w-full relative">
          <img
            src="/src/assets/images/uit_campus_2050_hero_1792951819665.jpg"
            alt="UIT University Campus Architecture"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Light-gradient scrim for clean legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent" />
        </div>

        {/* Hero Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 text-white">
            <div className="flex items-center gap-2 text-xs text-amber-300 font-mono tracking-wider font-semibold">
              <span>UIT UNIVERSITY KARACHI</span>
              <span aria-hidden="true">·</span>
              <span>STUDENT PORTAL</span>
              <span aria-hidden="true">·</span>
              <span>SEMESTER VI (FALL 2026)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              Welcome, {student.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
              {student.degree} · <span className="text-blue-300 font-semibold">{student.batch}</span> · Roll No: <span className="font-mono text-amber-300 font-semibold">{student.rollNo}</span>
            </p>
          </div>

          {/* Quick Hero Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCyberId}
              className="cursor-pointer px-4 py-2 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-md transition-all flex items-center gap-1.5 active:scale-95"
            >
              <span>Digital Smart ID</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-blue-700" />
            </button>
            <button
              onClick={onOpenExamPass}
              className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Exam Admit Slip</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column Metric Strip (High-density telemetry tabular stats in Light Theme) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: CGPA */}
        <div
          onClick={() => setActiveTab('grades')}
          className="cursor-pointer p-4 rounded-xl cyber-card hover:cyber-card-active transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1.5">
            <span className="font-medium">Cumulative GPA</span>
            <Award className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tabular-nums">
              {student.cgpa.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400 font-mono">/ 4.00</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-emerald-700 font-medium">
            <span>SGPA: {student.sgpa.toFixed(2)}</span>
            <span className="text-blue-700 font-semibold group-hover:underline">Transcript →</span>
          </div>
        </div>

        {/* Metric 2: Biometric Attendance */}
        <div
          onClick={() => setActiveTab('attendance')}
          className="cursor-pointer p-4 rounded-xl cyber-card hover:cyber-card-active transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1.5">
            <span className="font-medium">Attendance Rate</span>
            <Fingerprint className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tabular-nums">
              {student.overallAttendance}%
            </span>
            <span className="text-xs text-emerald-700 font-mono font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              Eligible
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Req: ≥ 75.0% HEC</span>
            <span className="text-blue-700 font-medium">+6 Safe Buffer</span>
          </div>
        </div>

        {/* Metric 3: Credits Earned */}
        <div
          onClick={() => setActiveTab('courses')}
          className="cursor-pointer p-4 rounded-xl cyber-card hover:cyber-card-active transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1.5">
            <span className="font-medium">Completed Credits</span>
            <BookOpen className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tabular-nums">
              {student.creditsEarned}
            </span>
            <span className="text-xs text-slate-500 font-mono">/ {student.totalCredits} Cr</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Progress: 70.5%</span>
            <span className="text-indigo-700 font-medium">7 Courses Active</span>
          </div>
        </div>

        {/* Metric 4: Fee Ledger Clearance */}
        <div
          onClick={() => setActiveTab('fees')}
          className="cursor-pointer p-4 rounded-xl cyber-card hover:cyber-card-active transition-all group"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1.5">
            <span className="font-medium">Tuition & Fee Status</span>
            <CreditCard className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-700 font-mono">
              PKR 0
            </span>
            <span className="text-xs text-slate-500 font-mono">Dues</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Fall 2026 Cleared</span>
            <span className="text-emerald-700 font-semibold">Challan Paid ✓</span>
          </div>
        </div>
      </div>

      {/* Main Split: Next Class + Priority Directives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Cols: Live Class Stream & Enrolled Matrix */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Lecture Spotlight */}
          <div className="p-5 rounded-xl bg-white border border-blue-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-semibold">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>UPCOMING SESSION TODAY</span>
                <span aria-hidden="true">·</span>
                <span>{nextClass.startTime} - {nextClass.endTime} PKT</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                Gate Scanner Active
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {nextClass.courseCode}: {nextClass.courseTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    <span className="font-semibold text-slate-800">{nextClass.room}</span>
                    <span className="text-slate-500 font-mono">({nextClass.building})</span>
                  </div>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>Faculty: <strong className="text-slate-800">{nextClass.instructor}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setActiveTab('timetable')}
                  className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold shadow-xs transition-all"
                >
                  View Timetable
                </button>
              </div>
            </div>
          </div>

          {/* Enrolled Courses Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-display font-bold text-slate-900">
                  Registered Semester Courses
                </h2>
                <p className="text-xs text-slate-500">
                  Semester VI · Software Engineering Section A (Fall 2026)
                </p>
              </div>
              <button
                onClick={() => setActiveTab('courses')}
                className="cursor-pointer text-xs text-blue-700 hover:text-blue-900 font-semibold transition-colors"
              >
                View LMS Modules ({courses.length}) →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {courses.slice(0, 4).map((c) => (
                <div
                  key={c.id}
                  onClick={() => onSelectCourse(c)}
                  className="cursor-pointer p-4 rounded-xl bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-blue-400 transition-all group shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono font-bold text-blue-700">
                        {c.code}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 mt-0.5 group-hover:text-blue-800 transition-colors line-clamp-1">
                        {c.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 font-medium">{c.instructor}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 font-mono bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                      {c.currentGradeLetter}
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Attendance: <strong className="text-slate-800 font-mono">{c.attendancePct}%</strong></span>
                    <span className="text-blue-700 font-semibold group-hover:translate-x-0.5 transition-transform">
                      {c.credits} Cr Hrs →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Academic Notices & Biometric Gate status */}
        <div className="space-y-6">
          {/* Official Notices */}
          <div className="p-5 rounded-xl cyber-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                Registrar Notices
              </h3>
              <span className="text-[10px] text-blue-700 font-semibold font-mono bg-blue-50 px-1.5 py-0.5 rounded">
                Official
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-900">Midterm Examination Schedule</span>
                  <span className="text-[10px] text-amber-700 font-mono font-bold">Starts Nov 10</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Admit cards available for download. Ensure biometric verification at terminal.
                </p>
                <button
                  onClick={onOpenExamPass}
                  className="cursor-pointer text-[11px] text-blue-700 hover:underline pt-1 inline-block font-semibold"
                >
                  Download Admit Slip →
                </button>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-900">CL-II Computing Cluster</span>
                  <span className="text-[10px] text-emerald-700 font-mono font-bold">Allocated</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  High-performance computing access granted for CSC-302 Parallel GPU assignments.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-900">CS Lab Equipment Update</span>
                  <span className="text-[10px] text-slate-500 font-mono">CSE-301 (P)</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Monday practical sessions require containerized environment setups.
                </p>
              </div>
            </div>
          </div>

          {/* Biometric Gateway Status Widget */}
          <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Smart Gateway Identity</span>
              <span className="text-emerald-700 font-mono text-[11px] font-bold">Verified (100%)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                <Fingerprint className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900">Biometric & RFID Cleared</p>
                <p className="text-[11px] text-slate-500">Classroom turnstiles grant auto-entry</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('attendance')}
              className="cursor-pointer w-full py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
            >
              View Attendance Records
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
