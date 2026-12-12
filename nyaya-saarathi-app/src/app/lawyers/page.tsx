"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Briefcase, Filter, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';
import { MOCK_LAWYERS, Lawyer } from '@/data/mockLawyers';

export default function LawyerDiscoveryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  
  // Simulated matches based on current complaint (Unpaid Wages)
  const isMatch = (lawyer: Lawyer) => lawyer.practiceAreas.includes('Unpaid Wages') || lawyer.practiceAreas.includes('Labour Law');

  const filteredLawyers = MOCK_LAWYERS.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.practiceAreas.some(pa => pa.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'All' || l.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <BookOpen className="w-3 h-3" /> Lawyer Discovery
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Find Legal Assistance
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-2xl">
          Based on your Unpaid Wages complaint, we have highlighted lawyers and legal-aid panels experienced in Labour Law.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8 animate-fade-in-up delay-100">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
          <input
            type="text"
            placeholder="Search by name or practice area..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#cbd5e1] focus:ring-2 focus:ring-[#3b82f6] outline-none text-[14px]"
          />
        </div>
        <div className="flex gap-2 items-center shrink-0">
          <Filter className="w-4 h-4 text-[#64748b] mr-2" />
          {['All', 'Legal-Aid Panel', 'Private Advocate'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-colors ${
                selectedType === type ? 'bg-[#1e293b] text-white' : 'bg-white border border-[#cbd5e1] text-[#475569] hover:bg-[#f8faff]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up delay-200">
        {filteredLawyers.map(lawyer => (
          <div key={lawyer.id} className={`glass rounded-2xl p-6 transition-all hover:shadow-lg relative overflow-hidden bg-white ${isMatch(lawyer) ? 'border-[#bfdbfe] ring-1 ring-[#bfdbfe]' : 'border-[#e2e8f0]'}`}>
            {isMatch(lawyer) && (
              <div className="absolute top-0 right-0 bg-[#eff6ff] text-[#2563eb] text-[10px] font-bold px-3 py-1 rounded-bl-lg border-b border-l border-[#bfdbfe]">
                Best Match
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-4">
              <img src={lawyer.avatarUrl} alt={lawyer.name} className="w-14 h-14 rounded-full border-2 border-[#f1f5f9] object-cover" />
              <div>
                <h3 className="font-bold text-[#0f172a] text-[16px]">{lawyer.name}</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[#64748b]">
                  {lawyer.verified ? <ShieldCheck className="w-3.5 h-3.5 text-[#16a34a]" /> : <AlertTriangle className="w-3.5 h-3.5 text-[#f59e0b]" />}
                  <span className={lawyer.verified ? 'text-[#16a34a] font-medium' : 'text-[#f59e0b] font-medium'}>
                    {lawyer.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <Briefcase className="w-4 h-4 text-[#94a3b8] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-1">
                  {lawyer.practiceAreas.map(pa => (
                    <span key={pa} className={`text-[10px] px-2 py-0.5 rounded-full ${isMatch(lawyer) && (pa === 'Labour Law' || pa === 'Unpaid Wages') ? 'bg-[#dbeafe] text-[#1d4ed8] font-bold' : 'bg-[#f1f5f9] text-[#475569]'}`}>
                      {pa}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                <MapPin className="w-4 h-4 shrink-0" />
                {lawyer.jurisdiction}
              </div>
            </div>

            {isMatch(lawyer) && (
              <div className="mb-4 p-3 rounded-lg bg-[#f8faff] text-[11px] text-[#334155] border border-[#e2e8f0] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3b82f6] shrink-0" />
                Matched because this profile specializes in recovering unpaid dues.
              </div>
            )}

            <Link href={`/lawyers/${lawyer.id}`}>
              <button className="w-full btn-secondary py-2.5 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 hover:border-[#3b82f6] hover:bg-[#eff6ff]">
                View Profile <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        ))}

        {filteredLawyers.length === 0 && (
          <div className="col-span-full py-12 text-center text-[#64748b]">
            <p className="text-[15px] font-medium mb-1">No matching lawyers found.</p>
            <p className="text-[13px]">Try adjusting your search filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
