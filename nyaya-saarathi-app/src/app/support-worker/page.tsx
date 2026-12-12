"use client";
import React from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, ExternalLink, PhoneCall, Building } from 'lucide-react';
import { useCaseStore } from '@/store/CaseContext';

export default function SupportWorkerPage() {
  const { pathway } = useCaseStore();

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#22c55e] to-[#16a34a] text-white shadow-lg mb-6 mx-auto">
          <Shield className="w-8 h-8" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-3">
          Your preparation is complete.
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-xl mx-auto">
          Nyaya Saarathi has organized your information. The next step is to connect with verified human support using your prepared package.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="glass rounded-2xl p-6 animate-fade-in-up delay-100 bg-[#f8faff] border-[#bfdbfe]">
          <h3 className="font-bold text-[#1d4ed8] mb-4 text-[16px] flex items-center gap-2">
            <Building className="w-5 h-5" /> Official Support Route
          </h3>
          <p className="text-[13px] text-[#475569] mb-4 leading-relaxed">
            Based on the <strong>{pathway.name}</strong> pathway, here are the verified official resources to take your package to.
          </p>
          
          <div className="space-y-3">
            <a href="#" className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#3b82f6] hover:shadow-sm transition-all group">
              <div>
                <p className="font-semibold text-[#0f172a] text-[14px]">State Legal Services Authority</p>
                <p className="text-[12px] text-[#64748b]">Find your local DLSA office</p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#94a3b8] group-hover:text-[#3b82f6]" />
            </a>
            
            <a href="tel:15100" className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#e2e8f0] hover:border-[#16a34a] hover:shadow-sm transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-[#16a34a]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0f172a] text-[14px]">NALSA National Helpline</p>
                  <p className="text-[12px] text-[#64748b]">Call 15100 (Toll-Free)</p>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 animate-fade-in-up delay-200">
          <h3 className="font-bold text-[#0f172a] mb-4 text-[16px]">What to do next</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#eff6ff] text-[#2563eb] text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</div>
              <p className="text-[13px] text-[#475569] leading-relaxed">Print or download your Preparation Package from the previous step.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#eff6ff] text-[#2563eb] text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</div>
              <p className="text-[13px] text-[#475569] leading-relaxed">Present the <strong>Case Summary</strong> to the legal aid officer to quickly explain your situation.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#eff6ff] text-[#2563eb] text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</div>
              <p className="text-[13px] text-[#475569] leading-relaxed">Show them the <strong>Items Requiring Clarification</strong> section so they know exactly what needs further human review.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex justify-center animate-fade-in-up delay-300">
        <Link href="/lawyers">
          <button className="btn-primary px-8 py-3.5 rounded-xl font-semibold text-[14px] inline-flex items-center gap-2">
            Proceed to Lawyer Match <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}