import React, { useState } from 'react';
import {
  X,
  QrCode,
  ShieldCheck,
  RotateCw,
  Printer,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { StudentProfile } from '../types/portal';
import { UitLogo } from './UitLogo';

interface CyberIdModalProps {
  student: StudentProfile;
  isOpen: boolean;
  onClose: () => void;
}

export const CyberIdModal: React.FC<CyberIdModalProps> = ({ student, isOpen, onClose }) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg space-y-4">
        {/* Top Controls */}
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="font-display font-bold text-sm tracking-wide">
              UIT UNIVERSITY · OFFICIAL DIGITAL STUDENT ID
            </span>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Smart Card */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="cursor-pointer relative w-full h-[320px] sm:h-[340px] rounded-2xl select-none transition-all duration-500 shadow-2xl"
        >
          {/* FRONT SIDE */}
          {!isFlipped ? (
            <div className="w-full h-full rounded-2xl p-6 bg-gradient-to-br from-[#002b66] via-[#001f4d] to-[#001433] border-2 border-amber-400/50 relative overflow-hidden flex flex-col justify-between shadow-2xl text-white">
              {/* Gold Holographic Sweep Stripe */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -skew-x-12 pointer-events-none animate-pulse-glow" />

              {/* Card Header */}
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <UitLogo size="sm" showText={false} />
                  <div>
                    <h2 className="text-sm font-display font-black text-white tracking-wider">
                      UIT UNIVERSITY
                    </h2>
                    <p className="text-[10px] text-amber-300 font-mono tracking-widest uppercase">
                      Usman Institute of Technology
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-right">
                  <Wifi className="w-4 h-4 text-amber-400 rotate-90" />
                  <span className="text-[10px] font-mono text-amber-300 bg-black/40 border border-amber-400/40 px-2 py-0.5 rounded font-bold">
                    SMART NFC
                  </span>
                </div>
              </div>

              {/* Card Body: Avatar and Details */}
              <div className="flex items-center gap-4 relative z-10 my-auto">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border-2 border-amber-400 shadow-lg shrink-0 bg-slate-900">
                  <img
                    src={student.avatarUrl}
                    alt={student.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-[#002b66]/90 text-center py-0.5 text-[9px] font-mono text-amber-300 font-bold">
                    BIOMETRIC VERIFIED
                  </div>
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <span className="text-[10px] uppercase font-mono text-amber-300 tracking-wider font-semibold">
                    Student Candidate
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white truncate font-display">
                    {student.name}
                  </h3>
                  <div className="space-y-0.5 text-xs font-mono">
                    <p className="text-white font-bold">Roll: {student.rollNo}</p>
                    <p className="text-slate-300 text-[11px] truncate">{student.degree}</p>
                    <p className="text-amber-200/90 text-[10px] truncate">{student.batch}</p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-mono text-slate-300 relative z-10">
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase">Blood Group</span>
                  <span className="text-white font-bold">{student.bloodGroup}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase">Validity</span>
                  <span className="text-amber-300 font-bold">Graduating 2028</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase">Status</span>
                  <span className="text-emerald-400 font-bold">Active / Regular</span>
                </div>
                <div className="w-8 h-8 bg-white p-0.5 rounded shrink-0">
                  <QrCode className="w-full h-full text-slate-950" />
                </div>
              </div>
            </div>
          ) : (
            /* BACK SIDE */
            <div className="w-full h-full rounded-2xl p-6 bg-gradient-to-br from-slate-900 via-[#001f4d] to-slate-900 border-2 border-slate-400 relative overflow-hidden flex flex-col justify-between shadow-2xl text-white">
              {/* Magnetic Strip */}
              <div className="h-9 -mx-6 -mt-6 bg-black border-b border-slate-700" />

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>RFID: {student.rfidToken}</span>
                  <span className="text-amber-400 font-bold">UITU CARD SYSTEM</span>
                </div>

                <div className="p-2.5 rounded bg-black/40 border border-slate-700 font-mono text-[10px] text-slate-300 space-y-1">
                  <p>REGISTRATION NO: {student.regNo}</p>
                  <p>CAMPUS CLEARANCE: Software Engineering Labs, Computing Center CL-II & Library</p>
                  <p>TRANSPORT PASS: Karachi University Route Bus & Campus Shuttle</p>
                </div>

                <p className="text-[10px] text-slate-400 leading-relaxed">
                  This card is non-transferable and remains the property of UIT University, Karachi.
                  If found, please return to Student Affairs, Abul Hasan Isphahani Road, Gulshan-e-Iqbal, Karachi.
                  Emergency Helpline: +92 21 34978274-5
                </p>
              </div>

              <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>HEC / PEC Chartered</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">Click to flip front</span>
              </div>
            </div>
          )}
        </div>

        {/* Card Action Controls */}
        <div className="flex items-center justify-between gap-3 text-xs">
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-900 font-semibold transition-colors flex items-center gap-2 shadow-sm"
          >
            <RotateCw className="w-3.5 h-3.5 text-blue-700" />
            <span>Flip to {isFlipped ? 'Front' : 'Back'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-bold transition-all flex items-center gap-2 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5 text-amber-400" />
            <span>Print Student ID</span>
          </button>
        </div>
      </div>
    </div>
  );
};
