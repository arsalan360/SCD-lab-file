import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  CheckCircle2,
  Clock,
  FileText,
  Upload,
  User,
  MapPin,
  Calendar,
  X,
  Sparkles,
  ExternalLink,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { CourseModule } from '../types/portal';

interface CoursesTabProps {
  courses: CourseModule[];
  selectedCourse: CourseModule | null;
  setSelectedCourse: (course: CourseModule | null) => void;
}

export const CoursesTab: React.FC<CoursesTabProps> = ({
  courses,
  selectedCourse,
  setSelectedCourse,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [submittingAssignmentId, setSubmittingAssignmentId] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);
  const [simulatedFileName, setSimulatedFileName] = useState<string>('assignment_solution_v1.zip');
  const [comLinkMessage, setComLinkMessage] = useState<string>('');
  const [comLinkSent, setComLinkSent] = useState<boolean>(false);

  // Filter courses
  const filteredCourses = courses.filter((c) => {
    const matchesCategory =
      filterCategory === 'all' || c.category.toLowerCase() === filterCategory.toLowerCase();
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSimulateSubmit = (asgId: string) => {
    setSubmissionSuccess(`Assignment submitted successfully to course portal. Verification hash: 0x${Math.random().toString(16).slice(2, 10)}`);
    setSubmittingAssignmentId(null);
    setTimeout(() => {
      setSubmissionSuccess(null);
    }, 4000);
  };

  const handleSendComLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comLinkMessage.trim()) return;
    setComLinkSent(true);
    setComLinkMessage('');
    setTimeout(() => {
      setComLinkSent(false);
    }, 3500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight">
            Academic Modules & Courses
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Semester VI · Bachelor Of Science Software Engineering (4YR) - Section A · 18 Total Credit Hours
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search code, title, instructor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 w-48 sm:w-60 shadow-2xs"
            />
          </div>

          {/* Category Tabs (Segmented Control) */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 border border-slate-300/80 rounded-lg">
            {['all', 'core', 'lab', 'general'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`cursor-pointer px-2.5 py-1 text-xs font-semibold rounded-md transition-colors capitalize ${
                  filterCategory === cat
                    ? 'bg-white text-[#002b66] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {submissionSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{submissionSuccess}</span>
          </div>
          <button
            onClick={() => setSubmissionSuccess(null)}
            className="cursor-pointer text-emerald-700 hover:text-emerald-900 font-mono text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            onClick={() => setSelectedCourse(course)}
            className="cursor-pointer p-5 rounded-xl cyber-card hover:cyber-card-active transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-mono font-bold text-blue-700">{course.code}</span>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-medium">
                  {course.category} · {course.credits} Cr
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                {course.title}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate font-medium">{course.instructor}</span>
              </div>

              <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{course.venue}</span>
              </div>

              {/* Attendance Progress Meter */}
              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Attendance</span>
                  <span
                    className={`font-mono font-bold ${
                      course.attendancePct >= 85
                        ? 'text-emerald-700'
                        : course.attendancePct >= 75
                        ? 'text-amber-700'
                        : 'text-red-700'
                    }`}
                  >
                    {course.attendancePct}% ({course.attendedLectures}/{course.totalLectures})
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      course.attendancePct >= 85
                        ? 'bg-emerald-500'
                        : course.attendancePct >= 75
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${course.attendancePct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Grade Projection:{' '}
                <strong className="text-slate-900 font-mono font-bold">{course.currentGradeLetter}</strong>
              </span>
              <span className="text-blue-700 font-semibold group-hover:underline">
                Course Syllabus →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Course Deep Inspection Modal / Drawer in Light Theme */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xl space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
                  <span>{selectedCourse.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCourse.category} MODULE</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCourse.credits} CREDIT HOURS</span>
                </div>
                <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 mt-1">
                  {selectedCourse.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Faculty: {selectedCourse.instructor} · {selectedCourse.instructorTitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                className="cursor-pointer p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Attendance</span>
                <p className="text-base font-bold text-emerald-700 font-mono">
                  {selectedCourse.attendancePct}%
                </p>
                <span className="text-[10px] text-slate-500 font-medium">
                  {selectedCourse.attendedLectures}/{selectedCourse.totalLectures} lectures
                </span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Midterm Score</span>
                <p className="text-base font-bold text-blue-700 font-mono">
                  {selectedCourse.midtermScore || 'N/A'}/100
                </p>
                <span className="text-[10px] text-slate-500 font-medium">Weighted at 30%</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Projected Grade</span>
                <p className="text-base font-bold text-slate-900 font-mono">
                  {selectedCourse.currentGradeLetter} ({selectedCourse.currentGradePct}%)
                </p>
                <span className="text-[10px] text-slate-500 font-medium">Grade Point: 4.0</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Venue & Slot</span>
                <p className="text-xs font-bold text-slate-800 mt-1 truncate">
                  {selectedCourse.venue}
                </p>
                <span className="text-[10px] text-blue-700 font-mono font-medium truncate block">{selectedCourse.scheduleTime}</span>
              </div>
            </div>

            {/* Syllabus Roadmap */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                Syllabus & Lecture Delivery Roadmap
              </h3>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {selectedCourse.syllabus.map((s) => (
                  <div
                    key={s.week}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-xs hover:bg-slate-100/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-blue-700 font-bold shrink-0">
                        W{s.week}
                      </span>
                      <span
                        className={
                          s.completed ? 'text-slate-800 font-medium' : 'text-slate-500'
                        }
                      >
                        {s.topic}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {s.completed ? (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Delivered</span>
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium">Upcoming</span>
                      )}
                      {s.hasRecording && (
                        <button
                          onClick={() =>
                            alert(
                              `Opening recorded lecture materials and notes for: "${s.topic}"`
                            )
                          }
                          className="cursor-pointer px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-semibold text-[10px] hover:bg-blue-100"
                        >
                          View Notes
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assignments & Lab Deliverables */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                Assignments & Practical Work
              </h3>
              <div className="space-y-2">
                {selectedCourse.assignments.map((asg) => (
                  <div
                    key={asg.id}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{asg.title}</p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span>Due: {asg.dueDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>Weight: {asg.weightPct}% of final evaluation</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {asg.status === 'Graded' && (
                        <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          Score: {asg.score}
                        </span>
                      )}
                      {asg.status === 'Submitted' && (
                        <span className="text-xs font-mono text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded font-medium">
                          Submitted
                        </span>
                      )}
                      {asg.status === 'Pending' && (
                        <button
                          onClick={() => setSubmittingAssignmentId(asg.id)}
                          className="cursor-pointer px-3 py-1.5 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-2xs"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Submit Work</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty Com-Link Form */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                  <span>Send Academic Query: {selectedCourse.instructor}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Office: Department of SE</span>
              </div>

              {comLinkSent ? (
                <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Message sent to faculty inbox. Responses will notify via portal.</span>
                </div>
              ) : (
                <form onSubmit={handleSendComLink} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask regarding lecture concept, assignment deadline, or consultation..."
                    value={comLinkMessage}
                    onChange={(e) => setComLinkMessage(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    Send
                  </button>
                </form>
              )}
            </div>

            {/* Assignment Submit Modal Simulator */}
            {submittingAssignmentId && (
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-900 font-mono">
                    Upload Lab / Assignment Solution
                  </span>
                  <button
                    onClick={() => setSubmittingAssignmentId(null)}
                    className="text-xs text-slate-500 hover:text-slate-900 font-medium"
                  >
                    Cancel
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={simulatedFileName}
                    onChange={(e) => setSimulatedFileName(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 font-mono"
                  />
                  <button
                    onClick={() => handleSimulateSubmit(submittingAssignmentId)}
                    className="cursor-pointer px-4 py-1.5 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-bold transition-all shadow-xs"
                  >
                    Submit & Verify
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Accepted formats: .zip, .pdf, .tar.gz, .py, .java, .cpp. Plagiarism engine will check against class submissions.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
