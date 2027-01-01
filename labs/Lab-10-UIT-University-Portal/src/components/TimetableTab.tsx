import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Navigation,
  Download,
  CheckCircle2,
  Table,
  LayoutGrid,
} from 'lucide-react';
import { TimetableSlot } from '../types/portal';

interface TimetableTabProps {
  timetable: TimetableSlot[];
}

export const TimetableTab: React.FC<TimetableTabProps> = ({ timetable }) => {
  // Days present on the user's uploaded timetable: Monday, Thursday, Saturday
  const classDays = ['Monday', 'Thursday', 'Saturday'] as const;
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [viewMode, setViewMode] = useState<'cards' | 'grid'>('cards');
  const [exported, setExported] = useState<boolean>(false);
  const [focusedRoom, setFocusedRoom] = useState<string | null>(null);

  const daySlots = timetable.filter((slot) => slot.day === selectedDay);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => {
      setExported(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
            <span>TIME TABLE: FALL 2026</span>
            <span aria-hidden="true">·</span>
            <span>SEMESTER VI - BS SOFTWARE ENGINEERING (4YR) - A</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Weekly Class Schedule & Venues
          </h1>
          <p className="text-xs text-slate-500">
            Official class distribution across R-303, R-302, R-401, CS LAB, CL-LIB, and CL-II
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg border border-slate-300">
            <button
              onClick={() => setViewMode('cards')}
              className={`cursor-pointer px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
                viewMode === 'cards'
                  ? 'bg-white text-[#002b66] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Card View</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`cursor-pointer px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
                viewMode === 'grid'
                  ? 'bg-white text-[#002b66] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Full Timetable Grid</span>
            </button>
          </div>

          <button
            onClick={handleExport}
            className="cursor-pointer px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            {exported ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Synced!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Export Calendar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Day Selector Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {classDays.map((day) => {
          const count = timetable.filter((t) => t.day === day).length;
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-[#002b66] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
              }`}
            >
              <span>{day}</span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count} {count === 1 ? 'session' : 'sessions'}
              </span>
            </button>
          );
        })}
      </div>

      {viewMode === 'cards' ? (
        /* Timeline Cards View */
        <div className="space-y-4">
          {daySlots.map((slot) => (
            <div
              key={slot.id}
              className="p-5 rounded-xl cyber-card hover:cyber-card-active transition-all group flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                {/* Time badge */}
                <div className="p-3 rounded-lg bg-blue-50/80 border border-blue-200 text-center min-w-[105px] shrink-0">
                  <span className="text-xs font-mono font-bold text-blue-900 block">
                    {slot.startTime}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 block">to</span>
                  <span className="text-xs font-mono font-bold text-blue-800 block">
                    {slot.endTime}
                  </span>
                  <span className="text-[9px] uppercase font-mono text-blue-700/80 mt-1 block font-semibold">
                    PKT (GMT+5)
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-[#002b66]">
                      {slot.courseCode}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${
                        slot.type === 'Lab'
                          ? 'bg-purple-100 text-purple-900 border border-purple-200'
                          : 'bg-blue-100 text-blue-900 border border-blue-200'
                      }`}
                    >
                      {slot.type === 'Lab' ? 'Practical / Lab' : 'Theory Lecture'}
                    </span>
                    {slot.isLiveNow && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 animate-pulse">
                        Active Now
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {slot.courseTitle}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>Faculty: <strong className="text-slate-800">{slot.instructor}</strong></span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-slate-900 font-bold">{slot.room}</span>
                      <span className="text-slate-500 font-mono">({slot.building})</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                <button
                  onClick={() => setFocusedRoom(`${slot.room} · ${slot.building}`)}
                  className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-600" />
                  <span>Floor Directions</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Full Official Timetable Grid View (Matching the uploaded image layout) */
        <div className="rounded-xl cyber-card overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 font-display">
                UIT University · Time Table: Fall 2026
              </h2>
              <p className="text-xs text-slate-500">
                Semester VI - Bachelor Of Science Software Engineering (4YR) - Section A
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-blue-700">Official Roster</span>
          </div>

          <div className="overflow-x-auto p-2">
            <table className="w-full text-center text-xs border border-slate-200">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 font-mono text-[11px] text-slate-700">
                  <th className="py-2.5 px-2 border-r border-slate-200">Days / Period</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">08:30 - 09:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">09:30 - 10:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">10:30 - 11:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">11:30 - 12:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">01:30 - 02:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">02:30 - 03:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">02:30 - 05:25</th>
                  <th className="py-2.5 px-2 border-r border-slate-200">03:30 - 04:25</th>
                  <th className="py-2.5 px-2">04:30 - 05:25</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[11px]">
                {/* MONDAY */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-2 font-bold font-mono bg-slate-50 border-r border-slate-200 text-left">
                    Monday
                  </td>
                  <td colSpan={3} className="p-2 border-r border-slate-200 bg-blue-50/50">
                    <p className="font-bold text-blue-900">Software Project Management (CSE-304)</p>
                    <p className="text-slate-600">Mujeeb Ur Rehman (MuR) · <strong className="text-slate-800">R-303</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-CSE-304-A-8747</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 bg-amber-50/40">
                    <p className="font-bold text-amber-900">Data Warehousing (CSC-315)</p>
                    <p className="text-slate-600">Imran Jami (818) · <strong className="text-slate-800">R-303</strong></p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td className="p-2 border-r border-slate-200 bg-purple-50">
                    <p className="font-bold text-purple-900">Software Construction Practical (CSE-301 (P))</p>
                    <p className="text-slate-600">Talha Ahmed (TAH) · <strong className="text-slate-800">CS LAB</strong></p>
                    <p className="text-[10px] text-purple-700 font-mono">BS SE-CSE-301(P)-A-8752</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td className="p-2 text-slate-400">—</td>
                </tr>

                {/* THURSDAY */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-2 font-bold font-mono bg-slate-50 border-r border-slate-200 text-left">
                    Thursday
                  </td>
                  <td colSpan={3} className="p-2 border-r border-slate-200 bg-emerald-50/50">
                    <p className="font-bold text-emerald-900">Information Security (CNS-302)</p>
                    <p className="text-slate-600">Fauzan Saeed (FS.) · <strong className="text-slate-800">R-302</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-CNS-302-A-8755</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td colSpan={2} className="p-2 border-r border-slate-200 bg-amber-50/40">
                    <p className="font-bold text-amber-900">Data Warehousing & Data Mining (CSC-315)</p>
                    <p className="text-slate-600">Imran Jami (818) · <strong className="text-slate-800">R-401</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-CSC-315-A-8750</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td colSpan={2} className="p-2 bg-indigo-50/50">
                    <p className="font-bold text-indigo-900">Software Construction And Development (CSE-301)</p>
                    <p className="text-slate-600">Usman Waheed (UW.) · <strong className="text-slate-800">CL-LIB</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-CSE-301-A-8759</p>
                  </td>
                </tr>

                {/* SATURDAY */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-2 font-bold font-mono bg-slate-50 border-r border-slate-200 text-left">
                    Saturday
                  </td>
                  <td colSpan={3} className="p-2 border-r border-slate-200 bg-cyan-50/50">
                    <p className="font-bold text-cyan-950">Parallel And Distributed Computing (CSC-302)</p>
                    <p className="text-slate-600">Shaukat Wasi (817) · <strong className="text-slate-800">CL-II</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-CSC-302-A-8760</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td colSpan={2} className="p-2 border-r border-slate-200 bg-rose-50/40">
                    <p className="font-bold text-rose-900">Principles Of Management (MSC-203)</p>
                    <p className="text-slate-600">Syed Hafeez-Ur-Rahman (SHR) · <strong className="text-slate-800">R-301 / R-202</strong></p>
                    <p className="text-[10px] text-slate-400 font-mono">BS SE-MSC-203-A-8763</p>
                  </td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td className="p-2 border-r border-slate-200 text-slate-400">—</td>
                  <td className="p-2 text-slate-400">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Floor Guide Modal */}
      {focusedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  Campus Venue Directions
                </h3>
                <p className="text-xs text-blue-700 font-mono font-bold">{focusedRoom}</p>
              </div>
              <button
                onClick={() => setFocusedRoom(null)}
                className="cursor-pointer text-slate-400 hover:text-slate-900"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center justify-between font-medium">
                <span className="text-slate-600">Classroom Block Access</span>
                <span className="text-emerald-700 font-mono font-bold">Turnstiles Online</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Head to the Main Academic Building. Use Elevator Bank or the Central Stairs to reach the specified floor. Biometric optical turnstiles at classroom entrances grant entry upon scanning your student ID card or facial recognition.
              </p>
            </div>

            <button
              onClick={() => setFocusedRoom(null)}
              className="cursor-pointer w-full py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
