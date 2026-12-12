"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileCheck, Download, Printer, Share2 } from 'lucide-react';

export default function ReviewPage() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <FileCheck className="w-3 h-3" /> Step 9 of 10 — Review & Export
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Review Preparation Package
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-2xl">
          Review the factual summary and select which documents to include in your final export bundle.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6 animate-fade-in-up delay-100">
          <div className="glass rounded-2xl p-8 bg-white">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#e2e8f0]">
              <h2 className="text-xl font-bold text-[#0f172a]">Case Preparation Summary</h2>
              <span className="bg-[#fffbeb] border border-[#fde68a] text-[#b45309] text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                Draft
              </span>
            </div>

            <div className="space-y-6 text-[14px] text-[#334155] leading-relaxed">
              <div>
                <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">User&apos;s Account</h3>
                <p>Arun reports that he began working in January 2026 and earns ₹15,000 per month. He believes he has not received all the wages due to him.</p>
              </div>

              <div>
                <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">Information Found in Documents</h3>
                <ul className="list-disc pl-5 space-y-1.5 marker:text-[#cbd5e1]">
                  <li>The employment letter states a start date of 1 February 2026 and a monthly salary of ₹15,000.</li>
                  <li>The supplied bank statement shows a February salary credit.</li>
                  <li>The supplied employer message refers to a March salary payment promised by 10 April.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">Items Requiring Clarification</h3>
                <div className="bg-[#fffbeb] border-l-2 border-[#f59e0b] p-3 rounded-r-lg">
                  <ul className="list-disc pl-4 space-y-1.5 marker:text-[#f59e0b] text-[13px] text-[#92400e]">
                    <li>Confirm the actual employment start date and explain the difference between the account and the employment letter.</li>
                    <li>Review which wage payments were received and for which periods.</li>
                    <li>Confirm whether the employer&apos;s promised payment was subsequently made.</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-[#e2e8f0]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 w-4 h-4 rounded border-[#cbd5e1] text-[#2563eb] focus:ring-[#2563eb]" onChange={(e) => setApproved(e.target.checked)} />
                <span className="text-[13px] font-medium text-[#0f172a]">I approve this summary and confirm it accurately reflects the documents provided.</span>
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4 animate-fade-in-up delay-200">
          <div className="glass rounded-xl p-5">
            <h3 className="font-bold text-[#0f172a] mb-3 text-[14px]">Export Options</h3>
            <div className="space-y-2">
              <button disabled={!approved} className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${approved ? 'bg-[#eff6ff] border-[#2563eb] text-[#1d4ed8] hover:bg-[#dbeafe]' : 'bg-white border-[#e2e8f0] text-[#94a3b8] opacity-50 cursor-not-allowed'}`}>
                <span className="flex items-center gap-2 text-[13px] font-semibold"><Download className="w-4 h-4" /> Download PDF</span>
              </button>
              <button disabled={!approved} className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${approved ? 'bg-white border-[#e2e8f0] text-[#334155] hover:bg-[#f8faff] hover:border-[#bfdbfe]' : 'bg-white border-[#e2e8f0] text-[#94a3b8] opacity-50 cursor-not-allowed'}`}>
                <span className="flex items-center gap-2 text-[13px] font-semibold"><Printer className="w-4 h-4" /> Print Package</span>
              </button>
              <button disabled={!approved} className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${approved ? 'bg-white border-[#e2e8f0] text-[#334155] hover:bg-[#f8faff] hover:border-[#bfdbfe]' : 'bg-white border-[#e2e8f0] text-[#94a3b8] opacity-50 cursor-not-allowed'}`}>
                <span className="flex items-center gap-2 text-[13px] font-semibold"><Share2 className="w-4 h-4" /> Share Securely</span>
              </button>
            </div>
          </div>
          
          <Link href="/support-worker" className="block">
            <button className="w-full btn-primary py-3 rounded-xl font-semibold inline-flex justify-center items-center gap-2 text-[14px]">
              Continue to Handoff <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
