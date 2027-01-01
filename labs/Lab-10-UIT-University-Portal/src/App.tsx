/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  mockStudentProfile,
  mockCourses,
  mockAttendanceRecords,
  mockTranscripts,
  mockTimetable,
  mockFeeChallan,
  mockAcademicRequests,
} from './data/mockStudentData';
import { CourseModule } from './types/portal';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OverviewTab } from './components/OverviewTab';
import { CoursesTab } from './components/CoursesTab';
import { AttendanceTab } from './components/AttendanceTab';
import { GradesTab } from './components/GradesTab';
import { TimetableTab } from './components/TimetableTab';
import { FeeLedgerTab } from './components/FeeLedgerTab';
import { AcademicServicesTab } from './components/AcademicServicesTab';
import { CyberIdModal } from './components/CyberIdModal';
import { ExamPassModal } from './components/ExamPassModal';
import { LegacyComparisonModal } from './components/LegacyComparisonModal';
import {
  LayoutDashboard,
  BookOpen,
  Fingerprint,
  GraduationCap,
  Calendar,
  CreditCard,
  FileText,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedCourse, setSelectedCourse] = useState<CourseModule | null>(null);
  const [isCyberIdOpen, setIsCyberIdOpen] = useState<boolean>(false);
  const [isExamPassOpen, setIsExamPassOpen] = useState<boolean>(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);

  const mobileNavItems = [
    { id: 'overview', label: 'Hub', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'attendance', label: 'Attend', icon: Fingerprint },
    { id: 'grades', label: 'Grades', icon: GraduationCap },
    { id: 'timetable', label: 'Schedule', icon: Calendar },
    { id: 'fees', label: 'Fees', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600/20 selection:text-blue-900">
      {/* Top Bar Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCyberId={() => setIsCyberIdOpen(true)}
        onOpenComparison={() => setIsComparisonOpen(true)}
        studentName={mockStudentProfile.name}
        rollNo={mockStudentProfile.rollNo}
        avatarUrl={mockStudentProfile.avatarUrl}
      />

      {/* Main Layout Area */}
      <div className="flex-1 flex max-w-[1720px] w-full mx-auto">
        {/* Desktop Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          student={mockStudentProfile}
          onOpenExamPass={() => setIsExamPassOpen(true)}
          onOpenCyberId={() => setIsCyberIdOpen(true)}
        />

        {/* Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto pb-24 md:pb-8">
          {activeTab === 'overview' && (
            <OverviewTab
              student={mockStudentProfile}
              courses={mockCourses}
              timetable={mockTimetable}
              setActiveTab={setActiveTab}
              onOpenExamPass={() => setIsExamPassOpen(true)}
              onOpenCyberId={() => setIsCyberIdOpen(true)}
              onSelectCourse={(course) => {
                setSelectedCourse(course);
                setActiveTab('courses');
              }}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesTab
              courses={mockCourses}
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceTab
              overallAttendance={mockStudentProfile.overallAttendance}
              courses={mockCourses}
              records={mockAttendanceRecords}
            />
          )}

          {activeTab === 'grades' && (
            <GradesTab
              student={mockStudentProfile}
              transcripts={mockTranscripts}
            />
          )}

          {activeTab === 'timetable' && (
            <TimetableTab timetable={mockTimetable} />
          )}

          {activeTab === 'fees' && (
            <FeeLedgerTab
              challan={mockFeeChallan}
              student={mockStudentProfile}
            />
          )}

          {activeTab === 'services' && (
            <AcademicServicesTab requests={mockAcademicRequests} />
          )}
        </main>
      </div>

      {/* Mobile Sticky Bottom Navigation (<15% screen height) in Light Theme */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-md">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`cursor-pointer flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
                isActive ? 'text-[#002b66] font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-[#002b66]' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Interactive Modals */}
      <CyberIdModal
        student={mockStudentProfile}
        isOpen={isCyberIdOpen}
        onClose={() => setIsCyberIdOpen(false)}
      />

      <ExamPassModal
        student={mockStudentProfile}
        courses={mockCourses}
        isOpen={isExamPassOpen}
        onClose={() => setIsExamPassOpen(false)}
      />

      <LegacyComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
      />
    </div>
  );
}
