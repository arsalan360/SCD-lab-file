import React from 'react';
import { Sparkles, QrCode, Clock, ShieldCheck } from 'lucide-react';
import { UitLogo } from './UitLogo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCyberId: () => void;
  onOpenComparison: () => void;
  studentName: string;
  rollNo: string;
  avatarUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCyberId,
  onOpenComparison,
  studentName,
  rollNo,
  avatarUrl = '/assets/aistudio/My_pic_7c6c32aa.jpeg',
}) => {
  const [time, setTime] = React.useState('');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'grades', label: 'Grades' },
    { id: 'timetable', label: 'Timetable' },
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 py-3 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      {/* Zone 1: Single text element wordmark with official UIT University Logo */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setActiveTab('overview')}
          className="cursor-pointer focus:outline-none flex items-center"
        >
          <UitLogo size="md" showText={true} />
        </button>
      </div>

      {/* Zone 2: 4–5 clean single-line text navigation links */}
      <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-600">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === link.id
                ? 'text-[#002b66] font-bold border-b-2 border-[#002b66]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Zone 3: 1 primary action & user profile badge */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Campus live clock */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-blue-600" />
          <span className="tabular-nums font-semibold">{time || '11:30:00'}</span>
          <span className="text-[10px] text-slate-500 font-sans">PKT</span>
        </div>

        {/* 2005 vs 2050 Generational Leap Mode */}
        <button
          onClick={onOpenComparison}
          className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-semibold text-blue-800 transition-all shadow-2xs"
          title="Compare Legacy eDU-Board vs 2050 Modern Portal"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span className="hidden sm:inline whitespace-nowrap">2005 vs 2050</span>
        </button>

        {/* Primary Action: Cyber Smart ID */}
        <button
          onClick={onOpenCyberId}
          className="cursor-pointer flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold shadow-sm transition-all whitespace-nowrap shrink-0 active:scale-95"
        >
          <QrCode className="w-3.5 h-3.5 text-amber-400" />
          <span>Smart ID</span>
        </button>

        {/* Student Mini Avatar */}
        <div
          onClick={onOpenCyberId}
          className="cursor-pointer hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200"
          title={`${studentName} (${rollNo})`}
        >
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-900 max-w-[130px] truncate">{studentName}</p>
            <p className="text-[10px] font-mono text-blue-700 font-medium">{rollNo}</p>
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-300 bg-slate-100 shadow-xs">
            <img
              src={avatarUrl}
              alt={studentName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
