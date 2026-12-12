"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Scale, ArrowRight, CheckCircle2, AlertCircle, HelpCircle,
  FileText, MapPin, Shield, Zap, Search, FileCheck,
  ChevronRight, ExternalLink, Lock, Globe
} from 'lucide-react';

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe]">
    {children}
  </span>
);

/* ─── HERO ─── */
const Hero = () => (
  <section className="relative min-h-[88vh] flex items-center overflow-hidden px-6 md:px-16 py-20">
    {/* Soft blue blobs */}
    <div className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#3b82f6] opacity-[0.05] blur-[120px]" />
      <div className="absolute bottom-[0%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#6366f1] opacity-[0.04] blur-[100px]" />
      <div className="absolute top-[40%] left-[-5%] w-[300px] h-[300px] rounded-full bg-[#60a5fa] opacity-[0.04] blur-[100px]" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Left */}
      <div className="animate-fade-in-up">
        <Badge><Scale className="w-3 h-3" />AI-Powered Legal Preparation</Badge>

        <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-black text-[#0f172a] leading-[1.05] tracking-tight">
          Find the{' '}
          <span className="text-gradient">missing pieces.</span>
          <br />
          Organize the{' '}
          <span className="relative">
            evidence.
            <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563eb] to-transparent rounded" />
          </span>
        </h1>

        <p className="mt-6 text-lg text-[#475569] leading-relaxed max-w-xl">
          Nyaya Saarathi helps you organize your story and documents <em className="text-[#0f172a] not-italic font-semibold">before</em> approaching legal-aid services. Tell your story, share your papers, and get a clear, review-ready preparation package.
        </p>

        <div className="mt-6 p-4 rounded-xl border border-[#fde68a] bg-[#fffbeb] flex items-start gap-3">
          <span className="w-7 h-7 rounded-full bg-[#fef3c7] border border-[#fde68a] flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-[10px] font-bold text-[#b45309]">A</span>
          </span>
          <div>
            <p className="text-[13px] font-semibold text-[#b45309]">Meet Arun — Demo Case</p>
            <p className="text-[12px] text-[#78716c] mt-0.5">A Tamil Nadu worker with unpaid wages, 3 documents, and 2 conflicting dates. Follow his journey through the preparation workflow.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link href="/welcome">
            <button className="btn-primary px-7 py-3.5 rounded-xl text-[15px] font-semibold inline-flex items-center gap-2">
              Start Preparation <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="btn-secondary px-7 py-3.5 rounded-xl text-[15px] font-medium inline-flex items-center gap-2">
              View Live Demo <ChevronRight className="w-4 h-4 text-[#94a3b8]" />
            </button>
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-6 flex-wrap">
          {[
            { icon: Lock,   label: 'Zero cloud storage' },
            { icon: Shield, label: 'Client-side parsing' },
            { icon: Globe,  label: 'Tamil & English' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-[12px] text-[#64748b]">
              <Icon className="w-3.5 h-3.5 text-[#3b82f6]" />{label}
            </div>
          ))}
        </div>
      </div>

      {/* Right: product card */}
      <div className="animate-fade-in-up delay-200 animate-float">
        <div className="glass rounded-2xl p-6 glow-blue max-w-md mx-auto">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#e2e8f0]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2563eb] to-[#3b82f6] rounded-lg flex items-center justify-center shadow-sm">
                <FileCheck className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#0f172a]">Unpaid Wages Claim</p>
                <p className="text-[11px] text-[#64748b]">Arun&apos;s Demo Case · DLSA Pathway</p>
              </div>
            </div>
            <span className="chip-found text-[10px] px-2 py-0.5 rounded-full font-semibold">Ready</span>
          </div>

          <div className="mb-5">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-[12px] font-semibold text-[#64748b] uppercase tracking-wider">Readiness Index</span>
              <span className="text-[13px] font-bold text-[#2563eb]">75%</span>
            </div>
            <div className="progress-track h-2">
              <div className="progress-fill h-full" style={{ width: '75%' }} />
            </div>
            <div className="flex justify-between text-[10px] text-[#94a3b8] mt-1.5">
              <span>4 of 5 nodes verified</span>
              <span>1 conflict found</span>
            </div>
          </div>

          <div className="space-y-2 mb-5">
            {[
              { label: 'Employment Agreement 2026', status: 'found',   sub: 'Monthly salary: ₹15,000 extracted' },
              { label: 'Supervisor Chat Transcript', status: 'clarify', sub: 'Start date conflicts with letter'   },
              { label: 'SBI Bank Statement',         status: 'found',   sub: 'Feb salary credit confirmed'        },
            ].map((item) => (
              <div key={item.label}
                className={`flex items-center justify-between p-3 rounded-lg ${item.status === 'found' ? 'found-band' : 'conflict-band'}`}>
                <div className="flex items-center gap-2 min-w-0">
                  {item.status === 'found'
                    ? <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                    : <AlertCircle  className="w-4 h-4 text-[#d97706] shrink-0" />}
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#0f172a] truncate">{item.label}</p>
                    <p className="text-[10px] text-[#64748b] truncate">{item.sub}</p>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold shrink-0 ml-2 ${item.status === 'found' ? 'chip-found' : 'chip-clarify'}`}>
                  {item.status === 'found' ? 'Found' : 'Clarify'}
                </span>
              </div>
            ))}
          </div>

          <div className="conflict-band p-3 rounded-lg mb-5">
            <div className="flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
              <div>
                <p className="text-[12px] font-semibold text-[#92400e]">Chronology Discrepancy</p>
                <p className="text-[11px] text-[#78716c] mt-0.5">
                  Your statement says <strong className="text-[#0f172a]">January</strong> — employment letter says <strong className="text-[#0f172a]">1 February 2026</strong>.
                </p>
              </div>
            </div>
          </div>

          <Link href="/intake" className="block">
            <button className="btn-primary w-full py-3 rounded-xl text-[14px] font-semibold">
              Start Your Preparation →
            </button>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

/* ─── HOW IT WORKS ─── */
const HowItWorks = () => {
  const steps = [
    { num: '01', phase: 'INTAKE PHASE',     title: 'Describe Issue in Plain Language', desc: 'Record what happened in your own words. The system isolates date mentions, entity names, monetary values, and grievance categories.', tag: 'Entity Anchor Mapping' },
    { num: '02', phase: 'OCR VERIFICATION', title: 'Upload Docs & Verbatim Parse',      desc: 'Upload PDFs, passbooks, termination memos, or messages. Text is extracted verbatim with exact page references.',                      tag: 'Zero Probabilistic Editing' },
    { num: '03', phase: 'CROSS-RULE AUDIT', title: 'Interactive Evidence Map & Conflict Check', desc: 'Cross-compares dates, wage sums, and designations. Flags internal timing conflicts and statutory limitation expirations.', tag: 'Deterministic Rule Engine' },
    { num: '04', phase: 'FILING DOSSIER',   title: 'Export Dossier & DLSA Route',       desc: 'Generate an index-paginated filing bundle with cryptographic checksum hash and direct statutory referral letter.',                    tag: '100% Admissible Layout' },
  ];

  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-14 animate-fade-in-up">
        <Badge><Zap className="w-3 h-3" />Procedural Mechanics</Badge>
        <h2 className="mt-4 text-4xl md:text-5xl font-black text-[#0f172a] leading-tight tracking-tight">
          How <span className="text-gradient">Nyaya Saarathi</span> Works
        </h2>
        <p className="mt-4 text-[#475569] text-lg max-w-2xl leading-relaxed">
          A completely predictable 4-step pipeline that builds verified preparation dossiers through rule-based logic and explicit provenance tags.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, i) => (
          <div key={step.num} className="glass glass-hover rounded-2xl p-6 flex flex-col relative overflow-hidden animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="absolute top-0 right-0 text-[80px] font-black text-[rgba(59,130,246,0.05)] leading-none pointer-events-none select-none">{step.num}</div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white text-[13px] font-bold flex items-center justify-center shadow-[0_2px_10px_rgba(37,99,235,0.25)]">{step.num}</span>
              <span className="text-[9px] font-bold text-[#94a3b8] tracking-widest uppercase">{step.phase}</span>
            </div>
            <h3 className="text-[15px] font-bold text-[#0f172a] mb-2 leading-snug relative z-10">{step.title}</h3>
            <p className="text-[13px] text-[#475569] leading-relaxed flex-1 relative z-10">{step.desc}</p>
            <div className="mt-4 pt-3 border-t border-[#e2e8f0] flex items-center gap-1.5 relative z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
              <span className="text-[11px] font-semibold text-[#2563eb]">{step.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─── FEATURES BENTO ─── */
const Features = () => (
  <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto">
    <div className="mb-12 animate-fade-in-up">
      <Badge><Search className="w-3 h-3" />Core Capabilities</Badge>
      <h2 className="mt-4 text-4xl md:text-5xl font-black text-[#0f172a] leading-tight tracking-tight">
        From scattered papers to <span className="text-gradient">a clear package</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 glass glass-hover rounded-2xl p-8 relative overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[rgba(59,130,246,0.05)] rounded-full blur-3xl" />
        <Badge><FileText className="w-3 h-3" />Smart Extraction</Badge>
        <h3 className="mt-4 text-2xl font-bold text-[#0f172a]">Source-Linked Document Reading</h3>
        <p className="mt-2 text-[#475569] leading-relaxed max-w-lg">Every extracted fact is permanently linked to its exact page and paragraph. Click any fact to see exactly where it came from.</p>
        <div className="mt-6 bg-[#f8faff] border border-[#e2e8f0] rounded-xl p-4 max-w-lg">
          <div className="flex justify-between items-center mb-2 text-[11px] text-[#94a3b8]">
            <span className="font-semibold">Employment_Agreement_2026.pdf</span>
            <span>Page 2, Clause 4</span>
          </div>
          <p className="text-[13px] text-[#475569] font-mono leading-relaxed">
            &quot;Your date of joining will be{' '}
            <mark className="bg-[#dbeafe] text-[#1d4ed8] px-1 rounded not-italic">1 February 2026</mark>
            . Monthly salary:{' '}
            <mark className="bg-[#dbeafe] text-[#1d4ed8] px-1 rounded not-italic">₹15,000</mark>
            ...&quot;
          </p>
        </div>
      </div>

      <div className="glass glass-hover rounded-2xl p-8 relative overflow-hidden animate-fade-in-up delay-100 bg-gradient-to-br from-[#eff6ff] to-[#eef2ff]">
        <Badge><MapPin className="w-3 h-3" />Visual Map</Badge>
        <h3 className="mt-4 text-xl font-bold text-[#0f172a]">Interactive Evidence Map</h3>
        <p className="mt-2 text-[#475569] text-[13px] leading-relaxed">See how your story and documents connect. Instantly spot inconsistencies.</p>
        <div className="mt-6 p-4 rounded-xl border border-dashed border-[#bfdbfe] bg-white/70 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#dbeafe] border border-[#93c5fd] text-[10px] font-bold text-[#1d4ed8] flex items-center justify-center">U</span>
            <span className="text-[#94a3b8] text-[10px]">─────</span>
            <span className="w-8 h-8 rounded-lg bg-[#fef3c7] border border-[#fde68a] text-[10px] font-bold text-[#b45309] flex items-center justify-center">!</span>
            <span className="text-[#94a3b8] text-[10px]">─────</span>
            <span className="w-8 h-8 rounded-full bg-[#dbeafe] border border-[#93c5fd] text-[10px] font-bold text-[#1d4ed8] flex items-center justify-center">D</span>
          </div>
          <p className="text-[10px] text-[#94a3b8] text-center">User ↔ Conflict ↔ Document</p>
        </div>
        <Link href="/evidence-map" className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-[#2563eb] font-semibold hover:gap-2.5 transition-all">
          View Evidence Map <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      <div className="glass glass-hover rounded-2xl p-8 animate-fade-in-up delay-200">
        <Badge><HelpCircle className="w-3 h-3" />Gap Detection</Badge>
        <h3 className="mt-4 text-xl font-bold text-[#0f172a]">Neutral Clarifications</h3>
        <p className="mt-2 text-[#475569] text-[13px] leading-relaxed">When things don&apos;t add up, the system asks simple questions to help you clarify.</p>
        <div className="mt-5 p-4 rounded-xl bg-[#f8faff] border border-[#e2e8f0]">
          <p className="text-[12px] font-semibold text-[#0f172a] mb-3">Two different start dates found:</p>
          <div className="flex justify-between gap-2">
            <div className="flex-1 text-center bg-[#eff6ff] border border-[#bfdbfe] rounded-lg py-2 px-3">
              <p className="text-[10px] text-[#64748b]">Your statement</p>
              <p className="text-[13px] font-bold text-[#0f172a]">January</p>
            </div>
            <div className="flex items-center text-[#d97706] text-[10px] font-bold">vs</div>
            <div className="flex-1 text-center bg-[#fffbeb] border border-[#fde68a] rounded-lg py-2 px-3">
              <p className="text-[10px] text-[#64748b]">Employment letter</p>
              <p className="text-[13px] font-bold text-[#0f172a]">1 Feb 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 glass glass-hover rounded-2xl p-8 animate-fade-in-up delay-300">
        <Badge><CheckCircle2 className="w-3 h-3" />Preparation Tracking</Badge>
        <h3 className="mt-4 text-2xl font-bold text-[#0f172a]">Readiness Dashboard</h3>
        <p className="mt-2 text-[#475569] leading-relaxed max-w-lg">Check gathered information against officially-sourced requirements. Tracks <em className="text-[#0f172a] not-italic font-medium">preparation completeness</em>, not legal merit.</p>
        <div className="mt-6 bg-[#f8faff] border border-[#e2e8f0] rounded-xl overflow-hidden">
          {[
            { label: 'Employment Details',      status: 'clarify', note: 'Start date needs confirmation' },
            { label: 'Salary Information',       status: 'found',   note: '₹15,000 — Employment letter, Cl. 4' },
            { label: 'Payment Records',          status: 'clarify', note: 'Bank statement partially covers period' },
            { label: 'Employer Communication',   status: 'found',   note: 'Employer message available as source' },
          ].map((item, i) => (
            <div key={item.label} className={`flex items-center justify-between px-5 py-3 ${i < 3 ? 'border-b border-[#e2e8f0]' : ''}`}>
              <div>
                <p className="text-[13px] font-medium text-[#0f172a]">{item.label}</p>
                <p className="text-[11px] text-[#94a3b8]">{item.note}</p>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${item.status === 'found' ? 'chip-found' : 'chip-clarify'}`}>
                {item.status === 'found' ? 'Found' : 'Needs Clarification'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ─── CHALLENGES ─── */
const Challenges = () => {
  const challenges = [
    { icon: '💬', title: 'Scattered Papers & Chat Logs',     desc: 'Essential admissions are trapped across screenshots, receipts, and WhatsApp threads without verifiable context.', risk: 'Risk: Inadmissibility under Sec. 65B', color: 'red' },
    { icon: '📚', title: 'Complex Statutory Terminology',     desc: 'Citizens struggle to distinguish between maintainability periods, limitation bars, and statutory grounds under distinct enactments.', risk: 'Risk: Forum non conveniens dismissal', color: 'amber' },
    { icon: '⚡', title: 'Unidentified Inconsistencies',      desc: 'Discrepancies between oral recollection and handwritten receipts remain unflagged until formal cross-examination.', risk: 'Risk: Credibility breakdown at first hearing', color: 'red' },
  ];
  return (
    <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-12 animate-fade-in-up">
        <Badge>Institutional Bottlenecks</Badge>
        <h2 className="mt-4 text-4xl font-black text-[#0f172a] leading-tight">The Challenge in Access to Justice</h2>
        <p className="mt-3 text-[#475569] max-w-2xl leading-relaxed">Over 70% of pre-litigation delay in Lok Adalats arises from disorganized evidentiary paperwork and self-contradicting dates.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {challenges.map((c, i) => (
          <div key={c.title} className="glass glass-hover rounded-2xl overflow-hidden flex flex-col animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="p-7 flex-1">
              <span className="text-3xl mb-4 block">{c.icon}</span>
              <h3 className="text-[17px] font-bold text-[#0f172a] mb-2">{c.title}</h3>
              <p className="text-[13px] text-[#475569] leading-relaxed">{c.desc}</p>
            </div>
            <div className={`px-7 py-3 flex items-center gap-2 text-[11px] font-semibold ${c.color === 'red' ? 'bg-red-50 border-t border-red-100 text-red-600' : 'bg-amber-50 border-t border-amber-100 text-amber-600'}`}>
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />{c.risk}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─── USER JOURNEY ─── */
const UserJourney = () => {
  const [activeStep, setActiveStep] = useState(0);
  const journeySteps = [
    { num: '01', title: 'Welcome & Consent',       desc: 'Language selection, privacy notice, and informed consent before any data is shared.',               path: '/welcome'       },
    { num: '02', title: 'Guided Case Intake',       desc: 'Describe your situation in plain language. No legal jargon required.',                              path: '/intake'        },
    { num: '03', title: 'Pathway Selection',        desc: 'Choose a verified preparation pathway (e.g. Unpaid Wages) with officially sourced requirements.',   path: '/pathway'       },
    { num: '04', title: 'Document Upload',          desc: 'Upload your employment letter, bank statement, and messages. Facts are extracted and linked.',       path: '/upload'        },
    { num: '05', title: 'Evidence Map',             desc: 'See all facts connected in one visual overview. Conflicts are highlighted clearly.',                 path: '/evidence-map'  },
    { num: '06', title: 'Conflict Detection',       desc: 'Two sources disagree? The system surfaces the discrepancy without picking a winner.',                path: '/evidence-map'  },
    { num: '07', title: 'Clarification Loop',       desc: 'Answer neutral questions to resolve gaps. Answers are preserved separately from source docs.',       path: '/clarify'       },
    { num: '08', title: 'Readiness Dashboard',      desc: 'Track preparation completeness — not legal merit or probability of success.',                        path: '/dashboard'     },
    { num: '09', title: 'Review & Export',          desc: 'Approve your summary, select documents to share, and generate a preparation package.',              path: '/review'        },
    { num: '10', title: 'Official Handoff',         desc: 'Get directed to verified legal-aid sources and human support with your organized package.',          path: '/support-worker'},
  ];

  return (
    <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-12 animate-fade-in-up">
        <Badge>Complete Workflow</Badge>
        <h2 className="mt-4 text-4xl font-black text-[#0f172a] leading-tight">Arun&apos;s 10-Step Journey</h2>
        <p className="mt-3 text-[#475569] max-w-2xl">One real-world use case — from scattered documents to an organized preparation package.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-1">
          {journeySteps.map((step, i) => (
            <button key={step.num} onClick={() => setActiveStep(i)}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 ${
                activeStep === i
                  ? 'bg-[#eff6ff] border border-[#bfdbfe]'
                  : 'hover:bg-[#f8faff] border border-transparent'
              }`}>
              <span className={`w-7 h-7 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                activeStep === i ? 'bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white shadow-sm' : 'bg-[#f1f5f9] text-[#94a3b8]'
              }`}>{step.num}</span>
              <span className={`text-[13px] font-medium ${activeStep === i ? 'text-[#1d4ed8] font-semibold' : 'text-[#475569]'}`}>{step.title}</span>
              {activeStep === i && <ChevronRight className="w-4 h-4 text-[#3b82f6] ml-auto" />}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <div className="glass rounded-2xl p-8 h-full min-h-[300px] flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white text-[18px] font-black flex items-center justify-center shadow-[0_2px_12px_rgba(37,99,235,0.3)]">
                {journeySteps[activeStep].num}
              </span>
              <div>
                <p className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-widest">Step {parseInt(journeySteps[activeStep].num)} of 10</p>
                <h3 className="text-xl font-bold text-[#0f172a]">{journeySteps[activeStep].title}</h3>
              </div>
            </div>
            <p className="text-[#475569] leading-relaxed text-[15px] flex-1">{journeySteps[activeStep].desc}</p>
            <div className="mt-8 flex items-center gap-3">
              <Link href={journeySteps[activeStep].path}>
                <button className="btn-primary px-5 py-2.5 rounded-lg text-[13px] font-semibold inline-flex items-center gap-2">
                  Go to this step <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
              {activeStep < journeySteps.length - 1 && (
                <button onClick={() => setActiveStep(activeStep + 1)} className="btn-secondary px-5 py-2.5 rounded-lg text-[13px] font-medium">
                  Next step →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── CTA ─── */
const CTA = () => (
  <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto">
    <div className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center" style={{
      background: 'linear-gradient(135deg, #eff6ff 0%, #eef2ff 50%, #f0f4ff 100%)',
      border: '1px solid #bfdbfe',
      boxShadow: '0 4px 32px rgba(59,130,246,0.1)',
    }}>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#3b82f6] rounded-full blur-[120px] opacity-[0.07] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#6366f1] rounded-full blur-[120px] opacity-[0.05] pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <Badge><Scale className="w-3 h-3" />Ready to begin</Badge>
        <h2 className="mt-6 text-4xl md:text-5xl font-black text-[#0f172a] leading-tight">
          Ready to Organize <span className="text-gradient">Your Case?</span>
        </h2>
        <p className="mt-4 text-[#475569] text-lg max-w-xl mx-auto leading-relaxed">
          Start building your evidence map and preparation package today. Fully private — you are always in control of your data.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/welcome">
            <button className="btn-primary px-8 py-4 rounded-xl text-[15px] font-semibold inline-flex items-center gap-2">
              Start Preparation <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <a href="tel:15100">
            <button className="btn-secondary px-8 py-4 rounded-xl text-[15px] font-medium">
              Call NALSA Helpline: 15100
            </button>
          </a>
        </div>
        <p className="mt-6 text-[12px] text-[#94a3b8]">Preparation tool only · Not legal advice · Accessible under Legal Services Authorities Act, 1987</p>
      </div>
    </div>
  </section>
);

export default function HomePage() {
  return (
    <div className="w-full">
      <Hero />
      <div className="divider-gradient mx-16" />
      <HowItWorks />
      <div className="divider-gradient mx-16" />
      <Features />
      <div className="divider-gradient mx-16" />
      <Challenges />
      <div className="divider-gradient mx-16" />
      <UserJourney />
      <CTA />
    </div>
  );
}
