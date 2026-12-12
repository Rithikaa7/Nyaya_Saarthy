"use client";
import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2, AlertCircle, Save, MessageSquare, Lightbulb } from 'lucide-react';
import { useCaseStore } from '@/store/CaseContext';

const CHIPS = ['Unpaid salary', 'Notice received', 'No written contract', 'Employer refuses to respond', 'Wrongful termination', 'Wages withheld'];
const AUTOSAVE_DELAY_MS = 1500;
const ARUN_EXAMPLE = "I started working at the company in January 2026. My monthly salary is ₹15,000. I believe I have not received all my salary. I have my employment letter, bank statement and a message from my employer. I want help organizing the documents before I approach a support service.";

export default function IntakePage() {
  const router = useRouter();
  const { story, setStory, saveStory, caseId, isLoading, apiError, mode } = useCaseStore();
  const [saveStatus, setSaveStatus] = React.useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!caseId && mode === 'live') router.replace('/welcome');
  }, [caseId, mode, router]);

  useEffect(() => {
    if (!caseId || mode === 'demo') return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setSaveStatus('saving');
      await saveStory();
      setSaveStatus(apiError ? 'error' : 'saved');
    }, AUTOSAVE_DELAY_MS);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story]);

  const handleNext = async () => {
    if (caseId && mode === 'live') {
      setSaveStatus('saving');
      await saveStory();
      if (apiError) { setSaveStatus('error'); return; }
      setSaveStatus('saved');
    }
    router.push('/pathway');
  };

  const appendChip = (chip: string) => {
    const base = story.trimEnd();
    setStory(base ? `${base} ${chip}.` : `${chip}.`);
  };

  const charCount = story.trim().length;
  const isReady = charCount > 0;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 md:px-6">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <MessageSquare className="w-3 h-3" /> Step 2 of 10 — Case Intake
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Tell Your Story
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed">
          In your own words — no legal jargon needed. Describe what happened, when, and with whom.
        </p>
      </div>

      {/* Arun example */}
      <div className="mb-6 p-4 rounded-xl border border-[#fde68a] bg-[#fffbeb] flex items-start gap-3 animate-fade-in-up delay-100">
        <Lightbulb className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
        <div>
          <p className="text-[12px] font-semibold text-[#b45309] mb-1">Demo Example — Arun&apos;s Situation</p>
          <p className="text-[12px] text-[#78716c] leading-relaxed">{ARUN_EXAMPLE}</p>
          <button onClick={() => setStory(ARUN_EXAMPLE)} className="mt-2 text-[11px] text-[#2563eb] font-semibold hover:underline">
            Use this example →
          </button>
        </div>
      </div>

      {/* Main card */}
      <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up delay-200">
        <label htmlFor="story-input" className="block text-[13px] font-semibold text-[#475569] uppercase tracking-wider mb-3">
          Your Account
          <span className="ml-2 text-[#94a3b8] font-normal normal-case tracking-normal">(User-reported · not yet verified)</span>
        </label>

        <textarea
          id="story-input"
          value={story}
          onChange={(e) => { setStory(e.target.value); setSaveStatus('idle'); }}
          className="input-base w-full h-52 p-4 rounded-xl resize-none text-[15px] leading-relaxed"
          placeholder="Example: I started working in January 2026. My salary of ₹15,000 was not paid for March through May…"
          aria-label="Your story"
        />

        <div className="flex gap-2 mt-4 flex-wrap">
          <span className="text-[11px] text-[#94a3b8] self-center mr-1">Quick add:</span>
          {CHIPS.map((chip) => (
            <button key={chip} onClick={() => appendChip(chip)}
              className="text-[11px] bg-[#eff6ff] hover:bg-[#dbeafe] text-[#3b82f6] hover:text-[#1d4ed8] px-3 py-1.5 rounded-full transition-all border border-[#bfdbfe]">
              + {chip}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-[11px] text-[#94a3b8]">{charCount} characters</span>
          {saveStatus !== 'idle' && (
            <div role="status" aria-live="polite" className={`flex items-center gap-1.5 text-[11px] ${saveStatus === 'error' ? 'text-red-500' : 'text-[#64748b]'}`}>
              {saveStatus === 'saving' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {saveStatus === 'saved'  && <Save className="w-3.5 h-3.5 text-[#22c55e]" />}
              {saveStatus === 'error'  && <AlertCircle className="w-3.5 h-3.5" />}
              <span>
                {saveStatus === 'saving' && 'Saving…'}
                {saveStatus === 'saved'  && 'Saved'}
                {saveStatus === 'error'  && `Save failed: ${apiError}`}
              </span>
            </div>
          )}
        </div>

        <div className="divider-gradient my-6" />

        <div className="mb-6 p-3 rounded-lg bg-[#eff6ff] border border-[#bfdbfe]">
          <p className="text-[11px] text-[#3b5898] leading-relaxed">
            ℹ️ Your account is saved as <strong className="text-[#0f172a]">user-reported</strong> and will be compared with uploaded documents. Differences will be highlighted, not hidden.
          </p>
        </div>

        <div className="flex justify-end">
          <button id="intake-next-btn" onClick={handleNext} disabled={isLoading || !isReady}
            className={`px-7 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2 text-[15px] transition-all ${
              isLoading || !isReady
                ? 'bg-[#f1f5f9] text-[#94a3b8] cursor-not-allowed border border-[#e2e8f0]'
                : 'btn-primary'
            }`}>
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Next: Choose Pathway
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}