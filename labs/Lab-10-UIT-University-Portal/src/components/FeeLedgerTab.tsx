import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Printer,
  Download,
  QrCode,
  ShieldCheck,
  Receipt,
  Building,
  Sparkles,
} from 'lucide-react';
import { FeeChallan, StudentProfile } from '../types/portal';
import { UitLogo } from './UitLogo';

interface FeeLedgerTabProps {
  challan: FeeChallan;
  student: StudentProfile;
}

export const FeeLedgerTab: React.FC<FeeLedgerTabProps> = ({ challan, student }) => {
  const [showVoucherPrint, setShowVoucherPrint] = useState<boolean>(false);
  const [paidStatus, setPaidStatus] = useState<boolean>(challan.status === 'Paid');
  const [paymentSuccessMessage, setPaymentSuccessMessage] = useState<string | null>(null);

  const handleSimulatePayment = () => {
    setPaidStatus(true);
    setPaymentSuccessMessage(
      'Transaction settled via 1Link Digital Banking. Receipt reference #UIT-2026-FEE-8941 generated.'
    );
    setTimeout(() => {
      setPaymentSuccessMessage(null);
    }, 4000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
            <span>UIT UNIVERSITY TREASURY & ACCOUNTS</span>
            <span aria-hidden="true">·</span>
            <span>SEMESTER FEE VOUCHER</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Fee Ledger & Bank Challan
          </h1>
          <p className="text-xs text-slate-500">
            Tuition fee clearance, online bank portal integration, and official 3-copy challan generator
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVoucherPrint(true)}
            className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold shadow-xs transition-all flex items-center gap-2"
          >
            <Printer className="w-3.5 h-3.5 text-amber-400" />
            <span>Generate Official Fee Challan</span>
          </button>
        </div>
      </div>

      {paymentSuccessMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{paymentSuccessMessage}</span>
          </div>
          <button
            onClick={() => setPaymentSuccessMessage(null)}
            className="cursor-pointer text-emerald-700 font-mono text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Primary Financial Status Grid in Light Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Semester Balance Due</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span
              className={`text-3xl font-display font-extrabold font-mono ${
                paidStatus ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              PKR {paidStatus ? '0' : challan.totalAmount.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400">PKR</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            {paidStatus ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero Outstanding Balance · Fully Cleared</span>
              </span>
            ) : (
              <span className="text-amber-700 font-medium">Due before {challan.dueDate}</span>
            )}
          </div>
        </div>

        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Active Challan Number</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-slate-900 truncate">
              {challan.challanNo}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">
            Issued on {challan.issueDate} · Term: {challan.semester}
          </p>
        </div>

        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Clearance Hash & Gateway</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xs font-mono text-blue-700 font-bold truncate">
              1LINK-UITU-2026-FEE-PAID
            </span>
          </div>
          <p className="text-[11px] text-emerald-700 mt-1 font-semibold">
            Examination hall permit automatically verified
          </p>
        </div>
      </div>

      {/* Itemized Tuition Schedule in Light Theme */}
      <div className="rounded-xl cyber-card overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-700" />
            <h2 className="text-sm font-bold text-slate-900 font-display">
              Itemized Fee Schedule · {challan.semester}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 font-semibold">
            Candidate: {student.rollNo}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {challan.breakdown.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:px-6 flex items-center justify-between text-xs hover:bg-slate-50 transition-colors"
            >
              <span className="text-slate-700 font-medium">{item.title}</span>
              <span className="font-mono text-slate-900 font-bold">
                PKR {item.amount.toLocaleString()}
              </span>
            </div>
          ))}

          <div className="p-4 sm:px-6 bg-slate-50 flex items-center justify-between text-sm font-bold">
            <span className="text-slate-900">Total Semester Dues</span>
            <span className="text-[#002b66] font-mono text-base font-extrabold">
              PKR {challan.totalAmount.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="p-4 sm:px-6 bg-slate-100/60 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-600 space-y-0.5">
            <p>Settlement Method: {challan.paymentMethod}</p>
            <p className="text-[11px] text-slate-500 font-medium">
              Challan cleared on: {challan.paidDate || 'Paid'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!paidStatus ? (
              <button
                onClick={handleSimulatePayment}
                className="cursor-pointer px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Pay via Online 1Link</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-800 font-mono font-bold bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-lg">
                  ✓ Fee Voucher Paid & Verified
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Official 3-Copy Bank Challan Modal / Printable Preview */}
      {showVoucherPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-slate-900 p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <UitLogo size="md" showText={false} />
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#002b66]">
                    UIT UNIVERSITY KARACHI · OFFICIAL FEE CHALLAN
                  </h2>
                  <p className="text-xs text-slate-500 font-mono">
                    Usman Institute of Technology · Treasury & Accounts Division · Challan #{challan.challanNo}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white text-xs font-semibold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-amber-400" />
                  <span>Print Challan Slip</span>
                </button>
                <button
                  onClick={() => setShowVoucherPrint(false)}
                  className="cursor-pointer px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </div>

            {/* 3-Part Traditional Pakistani Bank Voucher Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['STUDENT COPY', 'BANK / 1LINK COPY', 'UNIVERSITY ACCOUNTS COPY'].map((copyTitle, cIdx) => (
                <div
                  key={cIdx}
                  className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-xs space-y-3 bg-slate-50 relative"
                >
                  {/* Paid Stamp Watermark */}
                  <div className="absolute right-3 top-3 border-2 border-emerald-600 text-emerald-700 font-black text-[11px] px-2 py-0.5 rounded rotate-12 uppercase">
                    PAID / VERIFIED
                  </div>

                  <div className="text-center border-b pb-2">
                    <p className="font-extrabold text-[#002b66]">UIT UNIVERSITY</p>
                    <p className="text-[10px] text-slate-600 font-mono font-bold">{copyTitle}</p>
                    <p className="text-[10px] text-slate-700 font-semibold">{challan.semester}</p>
                  </div>

                  <div className="space-y-1 font-mono text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Challan No:</span>
                      <span className="font-bold">{challan.challanNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Roll No:</span>
                      <span className="font-bold">{student.rollNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Name:</span>
                      <span className="font-bold truncate max-w-[120px]">{student.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Due Date:</span>
                      <span>{challan.dueDate}</span>
                    </div>
                  </div>

                  <div className="border-t pt-2 space-y-1 text-[10px]">
                    {challan.breakdown.map((b, i) => (
                      <div key={i} className="flex justify-between text-slate-600">
                        <span className="truncate pr-1">{b.title}</span>
                        <span className="font-mono">{b.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-slate-400 pt-2 flex justify-between font-bold text-xs">
                    <span>TOTAL AMOUNT:</span>
                    <span className="font-mono text-emerald-800 font-bold">
                      PKR {challan.totalAmount.toLocaleString()}
                    </span>
                  </div>

                  <div className="pt-3 border-t text-center space-y-1">
                    <div className="w-16 h-16 mx-auto border border-slate-300 p-1 bg-white rounded">
                      <QrCode className="w-full h-full text-slate-800" />
                    </div>
                    <p className="text-[9px] text-slate-500 font-mono">
                      Ref: 0x98b42f...uitu-fee
                    </p>
                    <p className="text-[9px] text-slate-500 font-semibold">
                      Authorized Bank Cashier Stamp
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
