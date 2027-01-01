import React from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { UitLogo } from './UitLogo';

interface LegacyComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LegacyComparisonModal: React.FC<LegacyComparisonModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const comparisonPoints = [
    {
      domain: 'Attendance Tracking',
      legacy: 'Static ASP.NET tables updated irregularly. Students unaware of attendance deficits until final examination detention lists.',
      modern: 'Real-time biometric turnstile logging with automated safe absence buffer (+6 classes safe before 75% cutoff).',
    },
    {
      domain: 'Course Timetable & Roster',
      legacy: 'Static photocopied or printed PDF notices pinned to departmental noticeboards, hard to read on mobile.',
      modern: 'Interactive weekly timetable with day filtering, room locator, and side-by-side Fall 2026 official schedule grid.',
    },
    {
      domain: 'GPA & Grades',
      legacy: 'Plain HTML table without target forecasting or what-if scenario planning.',
      modern: 'Target GPA simulator, honors rank projection, and instant printable official university transcript with QR code.',
    },
    {
      domain: 'Fee Payment & Challans',
      legacy: 'Manual 3-copy paper bank slips requiring visits to Allied Bank or Habib Metropolitan Bank branches.',
      modern: 'Instant 1Link online clearance with downloadable authentic 3-part bank voucher with paid stamp.',
    },
    {
      domain: 'Student Identification & Admit Slip',
      legacy: 'Paper hall tickets requiring manual signatures from accounts and HOD offices.',
      modern: 'Flippable Smart Digital Student ID and verified examination hall ticket with pre-allocated desk slots.',
    },
    {
      domain: 'Aesthetics & Accessibility',
      legacy: 'Dated 2005 grey boxes, non-responsive mobile styling, and clunky session timeouts.',
      modern: 'Crisp light theme with official UIT Navy and Gold branding, responsive layout, and tabular figures.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 text-slate-900">
        {/* Header */}
        <div className="flex items-start justify-between border-b pb-4">
          <div className="flex items-center gap-3">
            <UitLogo size="md" showText={false} />
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PORTAL EVOLUTION COMPARISON</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
                Legacy eDU-Board vs Redesigned Student Portal
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Modernizing the official UIT University academic experience for students and faculty
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="cursor-pointer p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Generational Contrast Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Legacy Card */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500 uppercase font-semibold">Official Legacy Portal</span>
              <span className="text-[11px] font-mono text-red-800 bg-red-100 px-2 py-0.5 rounded font-bold">
                eDU-Board (2000s Era)
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-800">
              Legacy Web Forms Architecture
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Required frequent page postbacks, manual bank deposit slip reconciliation, and offered limited mobile responsiveness.
            </p>
            <div className="p-3 rounded-lg bg-white border border-slate-200 font-mono text-[11px] text-slate-600 space-y-1">
              <p>• ASP.NET form reloads on navigation</p>
              <p>• Manual paper challan verification</p>
              <p>• Basic text tables without attendance buffer</p>
            </div>
          </div>

          {/* Modern Redesigned Card */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#002b66] uppercase font-bold">Modern Redesign</span>
              <span className="text-[11px] font-mono text-blue-900 bg-blue-100 px-2 py-0.5 rounded font-bold">
                UIT Student Portal
              </span>
            </div>
            <h3 className="text-base font-bold text-[#002b66] font-display">
              Fast, Responsive & Intelligent
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Instant client-side reactivity, authentic timetable integration, biometric gate tracking, target GPA simulator, and official 3-copy challan printing.
            </p>
            <div className="p-3 rounded-lg bg-white border border-blue-200 font-mono text-[11px] text-blue-900 space-y-1 font-medium">
              <p>• Seamless tab switching without reloads</p>
              <p>• Safe lecture absence buffer calculator</p>
              <p>• Authentic Fall 2026 timetable matrix</p>
              <p>• Smart digital student ID with 3D flip</p>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-mono text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-1/4">Feature / Domain</th>
                <th className="py-3 px-4 w-3/8 text-slate-600">Legacy eDU-Board</th>
                <th className="py-3 px-4 w-3/8 text-[#002b66] font-bold">New UIT Student Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonPoints.map((pt, i) => (
                <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900 font-display">
                    {pt.domain}
                  </td>
                  <td className="py-3 px-4 text-slate-600 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{pt.legacy}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-800 leading-relaxed font-medium">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                      <span>{pt.modern}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs text-slate-500 font-mono">
          <span>UIT University Karachi · Gulshan-e-Iqbal</span>
          <button
            onClick={onClose}
            className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-bold transition-all shadow-xs"
          >
            Explore Student Portal
          </button>
        </div>
      </div>
    </div>
  );
};
