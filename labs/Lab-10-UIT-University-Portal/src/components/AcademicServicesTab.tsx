import React, { useState } from 'react';
import {
  FileText,
  FileCheck,
  PlusCircle,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
} from 'lucide-react';
import { AcademicRequest } from '../types/portal';

interface AcademicServicesTabProps {
  requests: AcademicRequest[];
}

export const AcademicServicesTab: React.FC<AcademicServicesTabProps> = ({ requests }) => {
  const [requestList, setRequestList] = useState<AcademicRequest[]>(requests);
  const [showNewModal, setShowNewModal] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<string>('Official Bonafide Student Certificate');
  const [purpose, setPurpose] = useState<string>('Embassy / Higher Education Internship Application');
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: AcademicRequest = {
      id: `REQ-2026-${Math.floor(100 + Math.random() * 900)}`,
      type: selectedType,
      submittedDate: 'Today',
      status: 'Completed',
      processingTime: 'Instant (Registrar Verified)',
      purpose,
      deliveryMethod: 'Digital Cryptographic Download',
      trackingHash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`,
    };

    setRequestList([newReq, ...requestList]);
    setSuccessNotice(`Request ${newReq.id} generated and certified by Registrar desk.`);
    setShowNewModal(false);
    setTimeout(() => {
      setSuccessNotice(null);
    }, 4500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
            <span>UIT UNIVERSITY REGISTRAR DESK</span>
            <span aria-hidden="true">·</span>
            <span>STUDENT E-SERVICES</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Academic Services & Digital Petitions
          </h1>
          <p className="text-xs text-slate-500">
            Document issuances, verified transcript attestation, and laboratory night pass requests
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-semibold text-xs shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4 text-amber-400" />
          <span>New Academic Request</span>
        </button>
      </div>

      {successNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{successNotice}</span>
          </div>
          <button
            onClick={() => setSuccessNotice(null)}
            className="cursor-pointer text-emerald-700 font-mono text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Quick Services Overview Cards in Light Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Digital Processing Speed</span>
          <p className="text-xl font-bold font-display text-emerald-700 mt-1">Instant Delivery</p>
          <p className="text-[11px] text-slate-500 mt-1">
            Student bonafide letters certified immediately with verification QR
          </p>
        </div>
        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Official Attestation</span>
          <p className="text-xl font-bold font-display text-blue-800 mt-1">HEC / PEC Format</p>
          <p className="text-[11px] text-slate-500 mt-1">
            Direct cryptographic QR code seal recognized by government bodies
          </p>
        </div>
        <div className="p-5 rounded-xl cyber-card">
          <span className="text-xs text-slate-500 font-medium">Petitions on Record</span>
          <p className="text-xl font-bold font-display text-slate-900 mt-1 tabular-nums">
            {requestList.length} Active Records
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Permanent archive of all applications and approvals
          </p>
        </div>
      </div>

      {/* Active Requests List in Light Theme */}
      <div className="rounded-xl cyber-card overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 font-display">
            Filed Petitions & Attested Certificates
          </h2>
          <span className="text-xs text-slate-500 font-mono font-semibold">Online Registry</span>
        </div>

        <div className="divide-y divide-slate-100">
          {requestList.map((req) => (
            <div
              key={req.id}
              className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-blue-800 font-bold text-xs">{req.id}</span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      req.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : req.status === 'In Review'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">{req.type}</h3>
                <p className="text-xs text-slate-600">Purpose: {req.purpose}</p>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-mono pt-1">
                  <span>Submitted: {req.submittedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>Turnaround: {req.processingTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Ref: {req.trackingHash}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {req.status === 'Completed' && (
                  <button
                    onClick={() =>
                      alert(
                        `Downloading official signed document: "${req.type}" [${req.id}]. Verification QR seal embedded.`
                      )
                    }
                    className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-600" />
                    <span>Download PDF</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Request Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Create New Academic Service Petition
              </h3>
              <button
                onClick={() => setShowNewModal(false)}
                className="cursor-pointer text-slate-400 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Document / Service Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-blue-600"
                >
                  <option value="Official Bonafide Student Certificate">
                    Official Bonafide Student Certificate
                  </option>
                  <option value="Official Academic Transcript Attestation (HEC/PEC)">
                    Official Academic Transcript Attestation (HEC/PEC)
                  </option>
                  <option value="Computing Center (CL-II) & CS Lab Extended Night Access Pass">
                    Computing Center (CL-II) & CS Lab Extended Night Access Pass
                  </option>
                  <option value="Midterm Make-up Examination Permission">
                    Midterm Make-up Examination Permission
                  </option>
                  <option value="Course Add / Drop Petition">Course Add / Drop Petition</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Declared Purpose / Recipient Organization</label>
                <input
                  type="text"
                  required
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Issuance Delivery</label>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 font-mono text-[11px]">
                  Digital PDF with Registrar QR Hash Verification
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="cursor-pointer px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer px-4 py-2 rounded-lg bg-[#002b66] hover:bg-[#001f4d] text-white font-bold transition-all shadow-xs"
                >
                  Issue Immediately
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
