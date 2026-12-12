"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Scale, CheckCircle2 } from 'lucide-react';

export default function WelcomePage() {
  const [agreed, setAgreed] = useState(false);
  const [lang, setLang] = useState<'EN' | 'TA'>('EN');

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 md:px-6">
      <div className="flex justify-end mb-8 animate-fade-in-up">
        <div className="bg-white border border-[#e2e8f0] rounded-full p-1 flex shadow-sm">
          <button
            onClick={() => setLang('EN')}
            className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
              lang === 'EN' ? 'bg-[#eff6ff] text-[#2563eb]' : 'text-[#64748b] hover:text-[#0f172a]'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLang('TA')}
            className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
              lang === 'TA' ? 'bg-[#eff6ff] text-[#2563eb]' : 'text-[#64748b] hover:text-[#0f172a]'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      <div className="text-center mb-10 animate-fade-in-up delay-100">
        <div className="w-16 h-16 bg-gradient-to-br from-[#2563eb] to-[#3b82f6] rounded-2xl flex items-center justify-center shadow-[0_4px_20px_rgba(37,99,235,0.3)] mx-auto mb-6">
          <Scale className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] tracking-tight mb-4">
          {lang === 'EN' ? 'Welcome to Nyaya Saarathi' : 'நியாய சாரதிக்கு வரவேற்கிறோம்'}
        </h1>
        <p className="text-[#475569] text-lg max-w-xl mx-auto leading-relaxed">
          {lang === 'EN' 
            ? 'This tool helps you organize your story and documents before you approach legal aid or support services.' 
            : 'சட்ட உதவி அல்லது ஆதரவு சேவைகளை அணுகுவதற்கு முன் உங்கள் கதையையும் ஆவணங்களையும் ஒழுங்கமைக்க இந்தக் கருவி உதவுகிறது.'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8 animate-fade-in-up delay-200">
        <div className="glass rounded-2xl p-6 border-t-[3px] border-t-[#22c55e]">
          <h3 className="font-bold text-[#0f172a] mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#16a34a]" /> What we do
          </h3>
          <ul className="space-y-3 text-[13px] text-[#475569]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mt-1.5 shrink-0" />
              Organize your story and documents
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mt-1.5 shrink-0" />
              Explain requirements in plain language
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mt-1.5 shrink-0" />
              Show what information is missing
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mt-1.5 shrink-0" />
              Prepare a review-ready package
            </li>
          </ul>
        </div>
        <div className="glass rounded-2xl p-6 border-t-[3px] border-t-[#ef4444]">
          <h3 className="font-bold text-[#0f172a] mb-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <span className="w-3 h-0.5 bg-red-600 rotate-45 absolute" />
              <span className="w-3 h-0.5 bg-red-600 -rotate-45 absolute" />
            </div>
            What we cannot do
          </h3>
          <ul className="space-y-3 text-[13px] text-[#475569]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] mt-1.5 shrink-0" />
              Give legal advice
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] mt-1.5 shrink-0" />
              Decide if you are eligible
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] mt-1.5 shrink-0" />
              Predict case outcomes
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] mt-1.5 shrink-0" />
              File applications for you
            </li>
          </ul>
        </div>
      </div>

      <div className="glass rounded-2xl p-6 mb-8 animate-fade-in-up delay-300">
        <h3 className="font-bold text-[#0f172a] flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-[#2563eb]" /> {lang === 'EN' ? 'Privacy & Consent' : 'தனியுரிமை மற்றும் ஒப்புதல்'}
        </h3>
        <p className="text-[13px] text-[#475569] leading-relaxed mb-5">
          {lang === 'EN' 
            ? 'We do not store your documents permanently. Data is processed locally on your device where possible. You can delete your session at any time. By proceeding, you agree to have your input processed to create a preparation summary.' 
            : 'உங்கள் ஆவணங்களை நாங்கள் நிரந்தரமாக சேமிப்பதில்லை. முடிந்தவரை உங்கள் சாதனத்திலேயே தரவு செயலாக்கப்படும். நீங்கள் எப்போது வேண்டுமானாலும் உங்கள் அமர்வை நீக்கலாம். தொடர்வதன் மூலம், ஒரு தயாரிப்பு சுருக்கத்தை உருவாக்க உங்கள் உள்ளீடுகளை செயலாக்க நீங்கள் ஒப்புக்கொள்கிறீர்கள்.'}
        </p>
        <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-[#f8faff] border border-[#e2e8f0] hover:border-[#bfdbfe] transition-colors">
          <div className="mt-0.5">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-[#cbd5e1] text-[#2563eb] focus:ring-[#2563eb]"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
          </div>
          <span className="text-[13px] font-medium text-[#0f172a]">
            {lang === 'EN' 
              ? 'I understand this is not legal advice and I agree to the privacy policy.' 
              : 'இது சட்ட ஆலோசனை அல்ல என்பதை நான் புரிந்துகொள்கிறேன் மற்றும் தனியுரிமை கொள்கையை நான் ஏற்றுக்கொள்கிறேன்.'}
          </span>
        </label>
      </div>

      <div className="flex justify-end animate-fade-in-up delay-300">
        <Link href={agreed ? "/intake" : "#"}>
          <button
            disabled={!agreed}
            className={`px-8 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2 text-[15px] transition-all ${
              agreed
                ? 'btn-primary'
                : 'bg-[#f1f5f9] text-[#94a3b8] cursor-not-allowed border border-[#e2e8f0]'
            }`}
          >
            {lang === 'EN' ? 'Start Intake' : 'தொடங்கு'} <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}