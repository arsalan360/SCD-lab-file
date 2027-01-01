import React from 'react';
import { X, Printer, QrCode, ShieldCheck, AlertCircle } from 'lucide-react';
import { StudentProfile, CourseModule } from '../types/portal';
import { UitLogo } from './UitLogo';

interface ExamPassModalProps {
  student: StudentProfile;
  courses: CourseModule[];
  isOpen: boolean;
  onClose: () => void;
}

export const ExamPassModal: React.FC<ExamPassModalProps> = ({
  student,
  courses,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const examDates = [
    { code: 'CSE-304', date: '10 Nov 2026', time: '09:00 - 12:00 PKT', hall: 'Academic Block R-303' },
    { code: 'CSC-315', date: '12 Nov 2026', time: '09:00 - 12:00 PKT', hall: 'Academic Block R-401' },
    { code: 'CSE-301 (P)', date: '14 Nov 2026', time: '14:00 - 17:00 PKT', hall: 'CS LAB Ground Floor' },
    { code: 'CNS-302', date: '17 Nov 2026', time: '09:00 - 12:00 PKT', hall: 'Academic Block R-302' },
    { code: 'CSE-301', date: '19 Nov 2026', time: '14:00 - 17:00 PKT', hall: 'CL-LIB Central Library' },
    { code: 'CSC-302', date: '21 Nov 2026', time: '09:00 - 12:00 PKT', hall: 'Computing Center CL-II' },
    { code: 'MSC-203', date: '24 Nov 2026', time: '12:30 - 15:30 PKT', hall: 'Academic Block R-301' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <UitLogo size="md" showText={false} />
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#002b66]">
                UIT UNIVERSITY KARACHI
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Controller of Examinations · Fall 2026 Examination Admit Card (Hall Ticket)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>Print Slip</span>
            </button>
            <button
              onClick={onClose}
              className="cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Student Bio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <div className="flex items-center gap-3 sm:col-span-2">
            <div className="w-14 h-14 rounded-lg overflow-hidden border border-slate-300 shrink-0 bg-white">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Candidate Name</span>
              <p className="text-sm font-bold text-slate-900">{student.name}</p>
              <p className="text-[11px] font-mono text-blue-800 font-bold">Roll: {student.rollNo}</p>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Degree & Term</span>
            <p className="font-semibold text-slate-900">BS Software Engineering</p>
            <p className="text-[11px] text-slate-600">Semester VI · Section A</p>
          </div>

          <div>
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Exam Seat Allocation</span>
            <p className="text-base font-bold font-mono text-[#002b66]">DESK SE-42</p>
            <p className="text-[10px] text-emerald-700 font-bold">Biometrically Verified ✓</p>
          </div>
        </div>

        {/* Examination Schedule Table */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase font-mono text-slate-700">
            Registered Examination Schedule & Venue Allocation
          </h3>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 border-b border-slate-200 font-mono text-slate-600 text-[11px]">
                <tr>
                  <th className="py-2.5 px-3">Course Code & Title</th>
                  <th className="py-2.5 px-3">Exam Date</th>
                  <th className="py-2.5 px-3">Session Timing</th>
                  <th className="py-2.5 px-3">Examination Venue</th>
                  <th className="py-2.5 px-3 text-right">Clearance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                {courses.map((c) => {
                  const schedule = examDates.find((e) => e.code === c.code) || {
                    date: '10 Nov 2026',
                    time: '09:00 - 12:00 PKT',
                    hall: 'Academic Block R-303',
                  };
                  return (
                    <tr key={c.code} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold">
                        <span className="font-mono text-blue-800 font-bold">{c.code}</span> · {c.title}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-medium">{schedule.date}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px]">{schedule.time}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px] font-semibold">{schedule.hall}</td>
                      <td className="py-2.5 px-3 text-right text-emerald-700 font-bold font-mono text-[11px]">
                        CLEARED ✓
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Examination Rules */}
        <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>Instructions for Examination Candidates</span>
          </p>
          <ul className="list-disc pl-5 text-[11px] space-y-0.5 text-amber-800 leading-relaxed">
            <li>Candidates must bring this Admit Slip along with their original UIT Student ID Card.</li>
            <li>Turnstiles will authenticate candidate presence 15 minutes before exam commencement.</li>
            <li>Mobile phones, smartwatches, and programmable devices are strictly barred from the exam room.</li>
          </ul>
        </div>

        {/* Footer Seal */}
        <div className="pt-4 border-t flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border border-slate-300 rounded p-1 bg-white">
              <QrCode className="w-full h-full text-slate-800" />
            </div>
            <p className="font-mono text-[10px] text-slate-600">
              SLIP-REF: #UITU-FAL26-24SP-042<br />
              Authorized by Examinations Directorate
            </p>
          </div>

          <div className="text-right">
            <p className="font-bold text-slate-900">DR. FARHAN SIDDIQUI</p>
            <p className="text-[10px] text-slate-500">Controller of Examinations, UIT University</p>
          </div>
        </div>
      </div>
    </div>
  );
};
