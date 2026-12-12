"use client";
import React, { useState } from 'react';
import { MOCK_LAWYERS, getRequests, LawyerRequest } from '@/data/mockLawyers';
import { ShieldCheck, RefreshCcw } from 'lucide-react';

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState<LawyerRequest[]>(() => [...getRequests()]);

  const updateStatus = (id: string, newStatus: LawyerRequest['status']) => {
    const req = requests.find(r => r.id === id);
    if (req) {
      req.status = newStatus;
      setRequests([...requests]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#0f172a] mb-2 flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-[#2563eb]" /> Admin & Lawyer Portal
        </h1>
        <p className="text-[#475569] text-[15px]">Simulate accepting or rejecting incoming consultation requests.</p>
      </div>

      <div className="glass rounded-2xl p-6 bg-white overflow-hidden shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-[#0f172a] text-[18px]">Incoming User Requests</h2>
          <button onClick={() => setRequests([...getRequests()])} className="text-[#64748b] hover:text-[#0f172a] flex items-center gap-2 text-[12px] font-semibold">
            <RefreshCcw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        {requests.length === 0 ? (
          <div className="py-10 text-center text-[#94a3b8] font-medium text-[14px]">No requests in the system.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-[#e2e8f0] text-[#64748b] font-bold uppercase tracking-wider text-[11px]">
                  <th className="pb-3 px-2">Req ID</th>
                  <th className="pb-3 px-2">Requested Lawyer</th>
                  <th className="pb-3 px-2">Current Status</th>
                  <th className="pb-3 px-2">Simulate Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {requests.map(req => {
                  const lawyer = MOCK_LAWYERS.find(l => l.id === req.lawyerId);
                  return (
                    <tr key={req.id} className="hover:bg-[#f8faff] transition-colors">
                      <td className="py-4 px-2 font-mono text-[#475569]">{req.id}</td>
                      <td className="py-4 px-2 font-semibold text-[#0f172a]">{lawyer?.name}</td>
                      <td className="py-4 px-2">
                        <span className={`px-2.5 py-1 rounded-md font-bold text-[11px] ${
                          req.status === 'Pending' ? 'bg-[#fffbeb] text-[#d97706]' :
                          req.status === 'Accepted' ? 'bg-[#eff6ff] text-[#2563eb]' :
                          req.status === 'Rejected' ? 'bg-[#fef2f2] text-[#dc2626]' :
                          'bg-[#dcfce7] text-[#16a34a]'
                        }`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-4 px-2">
                        <select
                          className="input-base p-1.5 rounded-lg text-[12px] bg-white border border-[#cbd5e1]"
                          value={req.status}
                          onChange={(e) => updateStatus(req.id, e.target.value as LawyerRequest['status'])}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Accepted">Accept Request</option>
                          <option value="Appointment Confirmed">Confirm Appt</option>
                          <option value="Rejected">Reject</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}