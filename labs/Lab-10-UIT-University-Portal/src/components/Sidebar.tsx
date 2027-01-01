import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Fingerprint,
  GraduationCap,
  Calendar,
  CreditCard,
  IdCard,
  FileText,
  Sparkles,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { StudentProfile } from '../types/portal';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  student: StudentProfile;
  onOpenExamPass: () => void;
  onOpenCyberId: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  student,
  onOpenExamPass,
  onOpenCyberId,
}) => {
  const menuItems = [
    { id: 'overview', label: 'Command Hub', icon: LayoutDashboard, badge: 'Live' },
    { id: 'courses', label: 'Courses & LMS', icon: BookOpen, badge: '7 Enrolled' },
    { id: 'attendance', label: 'Biometric Attendance', icon: Fingerprint, badge: `${student.overallAttendance}%` },
    { id: 'grades', label: 'Grades & Transcript', icon: GraduationCap, badge: `CGPA ${student.cgpa}` },
    { id: 'timetable', label: 'Semester Timetable', icon: Calendar, badge: 'Fall 2026' },
    { id: 'fees', label: 'Fee Ledger & Challan', icon: CreditCard, badge: 'Cleared' },
    { id: 'services', label: 'Academic Services', icon: FileText, badge: '3 Active' },
  ];

  return (
    <aside className="w-64 shrink-0 hidden md:flex flex-col justify-between min-h-[calc(100vh-57px)] bg-white border-r border-slate-200 p-4">
      {/* Top Section: Student Bio & Navigation Links */}
      <div className="space-y-6">
        {/* Student Mini Profile Card */}
        <div
          onClick={onOpenCyberId}
          className="group cursor-pointer p-3 rounded-xl bg-slate-50/80 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-all shadow-2xs"
        >
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-white">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-700 transition-colors">
                {student.name}
              </p>
              <p className="text-[11px] font-mono text-blue-700 font-semibold truncate">{student.rollNo}</p>
              <p className="text-[10px] text-slate-500 truncate">Sem {student.currentSemester} · BS SE (Sec A)</p>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-semibold tracking-wider text-slate-400 uppercase font-mono">
            Portal Navigation
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full cursor-pointer flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-blue-50 text-[#002b66] font-bold border border-blue-200 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-blue-700' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
                <span
                  className={`text-[10px] font-mono shrink-0 px-2 py-0.5 rounded ${
                    isActive
                      ? 'bg-blue-200/60 text-blue-900 font-semibold'
                      : 'text-slate-500 bg-slate-100 group-hover:text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Passes */}
        <div className="space-y-2 pt-2 border-t border-slate-200">
          <p className="px-3 text-[10px] font-semibold tracking-wider text-slate-400 uppercase font-mono">
            Official Passes
          </p>
          <button
            onClick={onOpenExamPass}
            className="w-full cursor-pointer flex items-center justify-between px-3 py-2 rounded-lg bg-amber-50/80 hover:bg-amber-100/80 border border-amber-200 text-amber-900 text-xs font-medium transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Exam Admit Pass</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-amber-600/60" />
          </button>

          <button
            onClick={onOpenCyberId}
            className="w-full cursor-pointer flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium transition-colors"
          >
            <div className="flex items-center gap-2">
              <IdCard className="w-3.5 h-3.5 text-blue-600" />
              <span>Digital Student ID</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Footer Credentials */}
      <div className="pt-4 border-t border-slate-200 space-y-1.5 text-xs text-slate-500">
        <div className="flex items-center gap-2 text-emerald-700 font-medium text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>HEC & NCEAC Chartered</span>
        </div>
        <p className="text-[10px] text-slate-400 font-mono">
          UIT University · Karachi, Pakistan
        </p>
      </div>
    </aside>
  );
};
