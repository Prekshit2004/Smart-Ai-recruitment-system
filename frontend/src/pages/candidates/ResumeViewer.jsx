import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, FileText, Download, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { candidates } from '../../data/candidates';

export default function ResumeViewer() {
  const { id } = useParams();
  const candidate = candidates.find(c => c.id === id) || candidates[0];

  const mockResume = {
    name: candidate.name,
    role: candidate.job || candidate.role,
    email: candidate.email,
    fileSize: '1.2 MB',
    fileName: `${candidate.name.replace(/\s+/g, '_')}_CV_2026.pdf`,
    skills: candidate.skills,
    summary: candidate.summary
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-4">
          <Link 
            to="/candidates" 
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-xl transition-all focus-ring bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 font-semibold">
              <span>Candidate Pool</span>
              <span>/</span>
              <span>Resume Viewer</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-display mt-0.5">{mockResume.name} - Resume</h1>
          </div>
        </div>

        <button className="py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active flex items-center justify-center space-x-1.5">
          <Download className="h-4 w-4" />
          <span>Download CV</span>
        </button>
      </div>

      {/* Split layout: mock document viewer vs parsed metadata */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Mock Document PDF Canvas Panel (2 Cols wide) */}
        <div className="lg:col-span-2 premium-card p-8 bg-slate-800 text-slate-100 flex flex-col justify-between min-h-[500px] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/40" />
          
          <div className="relative z-10 space-y-6 max-w-xl mx-auto py-4 bg-white text-slate-800 p-8 rounded-lg shadow-inner text-xs border border-slate-200">
            {/* Header Document segment */}
            <div className="text-center space-y-1.5 border-b border-slate-100 pb-4 mb-4">
              <h2 className="text-lg font-bold font-display text-slate-800">{mockResume.name}</h2>
              <p className="text-[10px] text-slate-500 font-medium">Email: {mockResume.email} | Location: {candidate.location}</p>
            </div>

            {/* Profile segment */}
            <div className="space-y-1.5">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[9px] border-b border-slate-50 pb-1">Professional Profile</h4>
              <p className="text-slate-600 leading-relaxed text-[11px]">{mockResume.summary}</p>
            </div>

            {/* Experience segment */}
            <div className="space-y-2 pt-2">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[9px] border-b border-slate-50 pb-1">Core Professional History</h4>
              
              <div className="space-y-2.5 text-[11px] text-slate-650">
                {candidate.projects.map((proj, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between font-bold text-slate-700">
                      <span>{proj}</span>
                      <span>{idx === 0 ? '2023 - Present' : '2020 - 2023'}</span>
                    </div>
                    <p className="text-slate-500 leading-normal mt-0.5">
                      {candidate.achievements[idx] || `Key project contributor. Handled systems integration and performance auditing.`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/50 pt-4">
            <span>Viewing page 1 of 1</span>
            <span>File Name: {mockResume.fileName}</span>
          </div>
        </div>

        {/* Right Side: AI screening parameters (1 Col wide) */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-4">
            <div className="flex items-center space-x-2 text-brand-650">
              <Sparkles className="h-4.5 w-4.5 text-brand-500" />
              <h4 className="font-bold font-display text-sm">Parsed Metadata Overview</h4>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              These structural headings and keywords were parsed and translated into the candidate suitability index.
            </p>

            <div className="space-y-3.5 pt-2 text-xs">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Extracted Stack Skills</span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {mockResume.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 bg-brand-50 text-brand-650 rounded text-[10px] font-bold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-105 flex items-start space-x-2.5 text-xs text-slate-500 mt-2">
                <Info className="h-4.5 w-4.5 text-brand-550 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Blind recruitment configurations are active. This text is anonymized during hiring manager evaluations.
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
