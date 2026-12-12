"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, UploadCloud, FileText, CheckCircle2, Loader2, File } from 'lucide-react';

const DEMO_FILES = [
  { id: 'f1', name: 'Employment_Agreement_2026.pdf', type: 'PDF', size: '245 KB' },
  { id: 'f2', name: 'SBI_Statement_Nov2025_Feb2026.pdf', type: 'PDF', size: '1.2 MB' },
  { id: 'f3', name: 'Supervisor_Notice_Transcript.txt', type: 'TXT', size: '12 KB' },
];

export default function UploadPage() {
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadedIds, setUploadedIds] = useState<Set<string>>(new Set());

  const simulateUpload = (id: string) => {
    setUploading(id);
    setTimeout(() => {
      setUploadedIds(prev => new Set(prev).add(id));
      setUploading(null);
    }, 1500);
  };

  const uploadAll = () => {
    DEMO_FILES.forEach(f => {
      if (!uploadedIds.has(f.id)) simulateUpload(f.id);
    });
  };

  const allUploaded = uploadedIds.size === DEMO_FILES.length;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 md:px-6">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#eff6ff] text-[#2563eb] border border-[#bfdbfe] mb-4">
          <UploadCloud className="w-3 h-3" /> Step 4 of 10 — Upload Evidence
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight tracking-tight mb-2">
          Document Upload & Reading
        </h1>
        <p className="text-[#475569] text-[15px] leading-relaxed max-w-2xl">
          Upload documents related to your case. The system will extract facts and preserve their exact sources.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8 animate-fade-in-up delay-100">
        <div className="flex flex-col gap-4">
          <div className="border-2 border-dashed border-[#bfdbfe] bg-[#f8faff] rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-colors hover:border-[#60a5fa] hover:bg-[#eff6ff]">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <UploadCloud className="w-6 h-6 text-[#3b82f6]" />
            </div>
            <h3 className="font-bold text-[#0f172a] mb-1">Click to upload or drag files</h3>
            <p className="text-[12px] text-[#64748b] mb-4">PDF, JPG, PNG or TXT up to 10MB</p>
            <button onClick={uploadAll} className="btn-secondary px-5 py-2 rounded-lg text-[13px] font-semibold">
              Simulate Demo Uploads
            </button>
          </div>
          
          <label className="flex items-start gap-3 p-4 rounded-xl border border-[#e2e8f0] bg-white cursor-pointer hover:border-[#bfdbfe] transition-colors shadow-sm">
            <input type="checkbox" className="mt-1 w-4 h-4 text-[#2563eb] rounded border-[#cbd5e1] focus:ring-[#3b82f6]" />
            <div>
              <p className="text-[13px] font-bold text-[#0f172a]">Enable OCR Scanning</p>
              <p className="text-[11px] text-[#64748b]">Extract text from images, photographs, and scanned receipts.</p>
            </div>
          </label>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-[13px] font-bold text-[#475569] uppercase tracking-wider mb-4 flex items-center justify-between">
            Your Documents
            <span className="bg-[#eef2ff] text-[#3b82f6] px-2 py-0.5 rounded-full text-[10px]">
              {uploadedIds.size} of {DEMO_FILES.length}
            </span>
          </h3>
          
          <div className="space-y-3">
            {DEMO_FILES.map(file => {
              const isUploading = uploading === file.id;
              const isUploaded = uploadedIds.has(file.id);

              return (
                <div key={file.id} className="flex items-center justify-between p-3 rounded-xl border border-[#e2e8f0] bg-white">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isUploaded ? 'bg-[#dcfce7] text-[#16a34a]' : 'bg-[#f1f5f9] text-[#94a3b8]'
                    }`}>
                      {isUploaded ? <FileText className="w-4 h-4" /> : <File className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#0f172a] truncate" title={file.name}>{file.name}</p>
                      <p className="text-[11px] text-[#64748b]">{file.size} &middot; {file.type}</p>
                    </div>
                  </div>
                  <div className="shrink-0 ml-3">
                    {isUploading ? (
                      <Loader2 className="w-4 h-4 text-[#3b82f6] animate-spin" />
                    ) : isUploaded ? (
                      <CheckCircle2 className="w-5 h-5 text-[#22c55e]" />
                    ) : (
                      <button onClick={() => simulateUpload(file.id)} className="text-[11px] font-semibold text-[#2563eb] hover:underline">
                        Upload
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end animate-fade-in-up delay-200">
        <Link href={allUploaded ? "/evidence-map" : "#"}>
          <button
            disabled={!allUploaded}
            className={`px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 text-[14px] transition-all ${
              allUploaded
                ? 'btn-primary'
                : 'bg-[#f1f5f9] text-[#94a3b8] cursor-not-allowed border border-[#e2e8f0]'
            }`}
          >
            Process & View Map <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}