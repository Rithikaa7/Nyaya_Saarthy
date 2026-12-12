"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MOCK_LAWYERS, getRequests, LawyerRequest } from '@/data/mockLawyers';
import { Calendar, Clock, CheckCircle, XCircle, ChevronRight, User } from 'lucide-react';

export default function RequestTrackingPage() {
  const [requests, setRequests] = useState<LawyerRequest[]>([]);

  useEffect(() => {
    // Poll for updates in demo mode
    const interval = setInterval(() => {
      setRequests([...getRequests()]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (requests.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <Calendar className="w-16 h-16 text-[#cbd5e1] mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-[#0f172a] mb-2">No Requests Found</h2>
        <p className="text-[#64748b] mb-6">You haven&apos;t requested any lawyer consultations yet.</p>
        <Link href="/lawyers" className="btn-primary px-6 py-2.5 rounded-xl font-semibold text-[14px]">
          Find a Lawyer
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <Calendar className="w-3 h-3" /> Track Appointments
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Consultation Requests
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed">
          Track the status of your lawyer appointments and share your preparation package.
        </p>
      </div>

      <div className="space-y-4 animate-fade-in-up delay-100">
        {requests.map(req => {
          const lawyer = MOCK_LAWYERS.find(l => l.id === req.lawyerId);
          if (!lawyer) return null;

          const statusColors = {
            'Pending': 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]',
            'Accepted': 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]',
            'Rejected': 'bg-[#fef2f2] text-[#dc2626] border-[#fecaca]',
            'Appointment Confirmed': 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]'
          };

          const StatusIcon = {
            'Pending': Clock,
            'Accepted': CheckCircle,
            'Rejected': XCircle,
            'Appointment Confirmed': Calendar
          }[req.status];

          return (
            <div key={req.id} className="glass rounded-2xl p-6 bg-white border border-[#e2e8f0] flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-md">
              <div className="flex items-center gap-4">
                <img src={lawyer.avatarUrl} alt="" className="w-12 h-12 rounded-full border border-[#cbd5e1]" />
                <div>
                  <h3 className="font-bold text-[#0f172a] text-[16px]">{lawyer.name}</h3>
                  <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                    <User className="w-3.5 h-3.5" /> {lawyer.type} &middot; Req ID: {req.id}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 flex-1 border-t md:border-none border-[#e2e8f0] pt-4 md:pt-0">
                <div className={`px-4 py-1.5 rounded-full text-[12px] font-bold border flex items-center gap-2 ${statusColors[req.status]}`}>
                  <StatusIcon className="w-3.5 h-3.5" /> {req.status}
                </div>
                <Link href={`/lawyers/${lawyer.id}`}>
                  <button className="w-8 h-8 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] flex items-center justify-center transition-colors">
                    <ChevronRight className="w-4 h-4 text-[#475569]" />
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
