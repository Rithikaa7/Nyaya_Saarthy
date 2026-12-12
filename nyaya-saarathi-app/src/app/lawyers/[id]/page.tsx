"use client";
import React, { useState } from 'react';
import { MOCK_LAWYERS, addRequest } from '@/data/mockLawyers';
import { ShieldCheck, MapPin, Briefcase, Languages, Clock, Calendar, CheckCircle2, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const generateRequestId = () => `REQ-${Math.floor(Math.random() * 10000)}`;

export default function LawyerProfilePage({ params }: { params: { id: string } }) {
  const lawyer = MOCK_LAWYERS.find(l => l.id === params.id);
  const [requested, setRequested] = useState(false);

  if (!lawyer) return <div className="p-10 text-center">Lawyer not found</div>;

  const handleRequest = () => {
    addRequest({
      id: generateRequestId(),
      lawyerId: lawyer.id,
      caseId: 'demo-case',
      status: 'Pending',
      timestamp: new Date().toISOString(),
    });
    setRequested(true);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <Link href="/lawyers" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#64748b] hover:text-[#0f172a] mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Search
      </Link>

      <div className="glass rounded-3xl p-8 md:p-10 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
          <ShieldCheck className="w-48 h-48" />
        </div>

        <div className="flex flex-col md:flex-row gap-8 relative z-10">
          <div className="shrink-0 text-center">
            <img src={lawyer.avatarUrl} alt={lawyer.name} className="w-32 h-32 rounded-full border-4 border-[#f8faff] shadow-lg mb-4 mx-auto object-cover" />
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#f1f5f9] text-[#475569]">
              {lawyer.verified ? <ShieldCheck className="w-4 h-4 text-[#16a34a]" /> : null}
              {lawyer.verified ? 'Verified Profile' : 'Unverified'}
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-black text-[#0f172a] mb-1">{lawyer.name}</h1>
            <p className="text-[15px] font-semibold text-[#2563eb] mb-6">{lawyer.type}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-[13px] text-[#475569] mb-8">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#94a3b8]" /> {lawyer.jurisdiction}
              </div>
              <div className="flex items-center gap-3">
                <Languages className="w-4 h-4 text-[#94a3b8]" /> {lawyer.languages.join(', ')}
              </div>
              <div className="flex items-start gap-3 md:col-span-2">
                <Briefcase className="w-4 h-4 text-[#94a3b8] mt-0.5" /> 
                <div className="flex flex-wrap gap-2">
                  {lawyer.practiceAreas.map(pa => (
                    <span key={pa} className="bg-[#f1f5f9] px-2.5 py-1 rounded-full text-[11px] font-medium text-[#334155]">{pa}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#f8faff] border border-[#e2e8f0] mb-8">
              <h3 className="font-bold text-[#0f172a] text-[14px] mb-2">About this professional</h3>
              <p className="text-[13px] leading-relaxed text-[#475569]">{lawyer.description}</p>
              <div className="mt-4 pt-4 border-t border-[#e2e8f0] flex items-center gap-2 text-[11px] text-[#64748b]">
                <Clock className="w-3.5 h-3.5" /> Source: {lawyer.sourceInfo}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!requested ? (
                <button onClick={handleRequest} className="btn-primary px-8 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2 text-[14px] shadow-md hover:shadow-lg">
                  <Calendar className="w-4 h-4" /> Request Appointment
                </button>
              ) : (
                <button disabled className="bg-[#dcfce7] border border-[#16a34a] text-[#16a34a] px-8 py-3.5 rounded-xl font-bold inline-flex items-center gap-2 text-[14px]">
                  <CheckCircle2 className="w-5 h-5" /> Request Submitted
                </button>
              )}
              {requested && (
                <Link href="/requests" className="text-[13px] font-semibold text-[#2563eb] hover:underline">
                  Track Request Status &rarr;
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
