"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, HelpCircle, CheckCircle2, MessageSquare, Save } from 'lucide-react';

export default function ClarifyPage() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [otherText, setOtherText] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (selectedAnswer) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#fffbeb] text-[#b45309] border border-[#fde68a] mb-4">
          <HelpCircle className="w-3 h-3" /> Step 7 of 10 — Clarification Loop
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Resolve Discrepancies
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-2xl">
          We found conflicting information across your sources. Please clarify to ensure your preparation package is accurate.
        </p>
      </div>

      <div className="glass rounded-2xl overflow-hidden animate-fade-in-up delay-100 mb-8">
        <div className="px-6 py-4 bg-[#f8faff] border-b border-[#e2e8f0] flex justify-between items-center">
          <h2 className="font-bold text-[#0f172a] text-[15px]">Question 1 of 2: Employment Start Date</h2>
          <span className="text-[11px] font-semibold bg-white border border-[#e2e8f0] px-2 py-1 rounded-md text-[#64748b]">
            High Priority
          </span>
        </div>

        <div className="p-6">
          <p className="text-[14px] text-[#475569] mb-5">
            When did you actually start working? Your sources show two different dates:
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl border border-[#bfdbfe] bg-[#eff6ff]">
              <p className="text-[11px] font-bold text-[#3b82f6] uppercase tracking-wider mb-1">Your Statement</p>
              <p className="text-lg font-black text-[#0f172a]">January 2026</p>
            </div>
            <div className="p-4 rounded-xl border border-[#e2e8f0] bg-white">
              <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-1">Employment Letter</p>
              <p className="text-lg font-black text-[#0f172a]">1 February 2026</p>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <label className={`block w-full p-4 rounded-xl border cursor-pointer transition-all ${
              selectedAnswer === 'jan' ? 'bg-[#eff6ff] border-[#2563eb] ring-1 ring-[#2563eb]' : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
            }`}>
              <div className="flex items-center gap-3">
                <input type="radio" name="start_date" className="text-[#2563eb] focus:ring-[#2563eb]" onChange={() => setSelectedAnswer('jan')} />
                <span className="text-[14px] font-medium text-[#0f172a]">January 2026, as I originally reported.</span>
              </div>
            </label>
            <label className={`block w-full p-4 rounded-xl border cursor-pointer transition-all ${
              selectedAnswer === 'feb' ? 'bg-[#eff6ff] border-[#2563eb] ring-1 ring-[#2563eb]' : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
            }`}>
              <div className="flex items-center gap-3">
                <input type="radio" name="start_date" className="text-[#2563eb] focus:ring-[#2563eb]" onChange={() => setSelectedAnswer('feb')} />
                <span className="text-[14px] font-medium text-[#0f172a]">1 February 2026, as written in the letter.</span>
              </div>
            </label>
            <label className={`block w-full p-4 rounded-xl border cursor-pointer transition-all ${
              selectedAnswer === 'unsure' ? 'bg-[#eff6ff] border-[#2563eb] ring-1 ring-[#2563eb]' : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
            }`}>
              <div className="flex items-center gap-3">
                <input type="radio" name="start_date" className="text-[#2563eb] focus:ring-[#2563eb]" onChange={() => setSelectedAnswer('unsure')} />
                <span className="text-[14px] font-medium text-[#0f172a]">I&apos;m not sure / I need to check.</span>
              </div>
            </label>
            <label className={`block w-full p-4 rounded-xl border cursor-pointer transition-all ${
              selectedAnswer === 'other' ? 'bg-[#eff6ff] border-[#2563eb] ring-1 ring-[#2563eb]' : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
            }`}>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <input type="radio" name="start_date" className="text-[#2563eb] focus:ring-[#2563eb]" onChange={() => setSelectedAnswer('other')} />
                  <span className="text-[14px] font-medium text-[#0f172a]">Other (please specify)</span>
                </div>
                {selectedAnswer === 'other' && (
                  <input
                    type="text"
                    value={otherText}
                    onChange={(e) => setOtherText(e.target.value)}
                    placeholder="Enter the correct date or details..."
                    className="ml-7 p-2.5 rounded-lg border border-[#bfdbfe] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-[13px] bg-white w-[calc(100%-1.75rem)]"
                    autoFocus
                  />
                )}
              </div>
            </label>
            <label className={`block w-full p-4 rounded-xl border cursor-pointer transition-all ${
              selectedAnswer === 'help' ? 'bg-[#eff6ff] border-[#2563eb] ring-1 ring-[#2563eb]' : 'bg-white border-[#e2e8f0] hover:border-[#bfdbfe]'
            }`}>
              <div className="flex items-center gap-3">
                <input type="radio" name="start_date" className="text-[#2563eb] focus:ring-[#2563eb]" onChange={() => setSelectedAnswer('help')} />
                <span className="text-[14px] font-medium text-[#0f172a]">I need human help to answer this question.</span>
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0]">
            <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
              <MessageSquare className="w-4 h-4" /> Your answer will be preserved as a new fact.
            </div>
            <div className="flex gap-3">
              {saved && <span className="flex items-center gap-1.5 text-sm font-semibold text-[#16a34a] mr-2"><CheckCircle2 className="w-4 h-4" /> Saved</span>}
              <button onClick={handleSave} disabled={!selectedAnswer} className="btn-secondary px-5 py-2 rounded-lg text-[13px] font-semibold disabled:opacity-50">
                <Save className="w-4 h-4 inline mr-1.5" /> Record Answer
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end animate-fade-in-up delay-200">
        <Link href="/dashboard">
          <button className="btn-primary px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 text-[14px]">
            Return to Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}
