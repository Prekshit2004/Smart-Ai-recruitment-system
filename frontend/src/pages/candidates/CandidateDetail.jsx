import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Phone, Mail, MapPin, EyeOff, Eye, FileText, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { candidates } from '../../data/candidates';

export default function CandidateDetail() {
  const { id } = useParams();
  const [blindMode, setBlindMode] = useState(false);

  // Find candidate by ID, fallback to first candidate
  const matchedCandidate = candidates.find(c => c.id === id) || candidates[0];

  const candidate = {
    ...matchedCandidate,
    jobTitle: matchedCandidate.job,
    matchScore: `${matchedCandidate.score}%`,
    experience: matchedCandidate.experience,
    skills: matchedCandidate.skills.map((s, idx) => ({
      name: s,
      level: Math.max(60, 95 - idx * 5)
    })),
    timeline: matchedCandidate.timeline || [
      { stage: 'Resume Parsed & Screened', date: 'June 20, 2026', desc: `AI parsed profile: ${matchedCandidate.score}% skills match score`, status: 'done' },
      { stage: 'Recruiter Screening Call', date: 'June 22, 2026', desc: 'Screened by Emily R. Notes: Good capabilities matching requisitions.', status: 'done' },
      { stage: 'Technical Assessment', date: 'June 25, 2026', desc: 'Practical assessment completed.', status: 'done' },
      { stage: 'Next Step / Review', date: 'Pending', desc: `Current stage: ${matchedCandidate.status}`, status: 'pending' }
    ]
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="flex items-center space-x-4">
          <Link 
            to="/candidates" 
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-xl transition-all focus-ring"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 font-semibold">
              <span>Candidate Management</span>
              <span>/</span>
              <span>Profile</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-display mt-0.5 animate-pulse-slow">
              {blindMode ? 'Candidate #' + candidate.id + ' (Anonymized)' : candidate.name}
            </h1>
          </div>
        </div>

        {/* DEI Blind Mode Toggle */}
        <button
          onClick={() => setBlindMode(!blindMode)}
          className={`py-2 px-4 rounded-input text-xs font-semibold flex items-center space-x-2 border transition-all ${
            blindMode 
              ? 'bg-brand-950 border-brand-950 text-white shadow-active'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
          }`}
        >
          {blindMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          <span>{blindMode ? 'Disable Anonymity' : 'Enable Anonymity (DEI)'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Bio details, Resume screening results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bio block */}
          <div className="premium-card p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-50 gap-4">
              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-bold text-lg shadow-sm">
                  {blindMode ? 'XX' : candidate.avatarInitials}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 font-display text-base">
                    {blindMode ? 'Applicant #' + candidate.id : candidate.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5">{candidate.jobTitle}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 self-start sm:self-auto">
                <div className="flex items-center bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-xs font-bold">
                  <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                  <span>{candidate.matchScore} Match Score</span>
                </div>
                <div className="flex items-center bg-brand-50 border border-brand-100 text-brand-650 px-3 py-1 rounded-lg text-xs font-bold">
                  <span>ATS: {candidate.atsScore || candidate.score}/100</span>
                </div>
              </div>
            </div>

            {/* Profile Contact info (Anonymized under DEI Mode) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-650">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{blindMode ? '[Email Anonymized]' : candidate.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-slate-400" />
                <span>{blindMode ? '[Phone Anonymized]' : candidate.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>{blindMode ? '[Region Anonymized]' : candidate.location}</span>
              </div>
            </div>
          </div>

          {/* AI Assessment Skills Breakdown */}
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">AI Skill-Match Verification</h3>
            <div className="space-y-4">
              {candidate.skills.map((skill) => (
                <div key={skill.name} className="space-y-1 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-700">{skill.name}</span>
                    <span className="text-slate-500">{skill.level}% Confidence</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.6 }}
                      className="bg-brand-500 h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Screening & Match Analysis Insights */}
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 flex items-center space-x-2">
              <Sparkles className="h-4.5 w-4.5 text-brand-500" />
              <span>AI Screening & Match Insights</span>
            </h3>

            {/* Match Recommendation Banner */}
            <div className={`p-4 rounded-xl border flex items-start space-x-3.5 ${
              candidate.recommendation.toLowerCase().includes('strong')
                ? 'bg-emerald-50/50 border-emerald-100/50 text-emerald-800'
                : candidate.recommendation.toLowerCase().includes('reject')
                ? 'bg-rose-50/50 border-rose-100/50 text-rose-800'
                : 'bg-amber-50/50 border-amber-100/50 text-amber-800'
            }`}>
              <div className={`p-2 rounded-lg shrink-0 ${
                candidate.recommendation.toLowerCase().includes('strong')
                  ? 'bg-emerald-500 text-white'
                  : candidate.recommendation.toLowerCase().includes('reject')
                  ? 'bg-rose-500 text-white'
                  : 'bg-amber-500 text-white'
              }`}>
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Hiring Decision Recommendation</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${
                    candidate.recommendation.toLowerCase().includes('strong')
                      ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                      : candidate.recommendation.toLowerCase().includes('reject')
                      ? 'bg-rose-100 border-rose-200 text-rose-700'
                      : 'bg-amber-100 border-amber-200 text-amber-700'
                  }`}>
                    {candidate.recommendation}
                  </span>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-slate-700">{candidate.recommendationReasoning}</p>
              </div>
            </div>

            {/* Strengths & Areas for Improvement Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths Card */}
              <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl space-y-2.5">
                <h4 className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Key Technical Strengths</span>
                </h4>
                <p className="text-xs text-slate-650 leading-relaxed font-medium">
                  {candidate.strengths || 'No explicit strengths evaluated.'}
                </p>
              </div>

              {/* Weaknesses/Areas for Improvement */}
              <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl space-y-2.5">
                <h4 className="text-xs font-extrabold text-amber-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span>Areas of Development / Weaknesses</span>
                </h4>
                <p className="text-xs text-slate-650 leading-relaxed font-medium">
                  {candidate.weaknesses || 'No significant development gaps evaluated.'}
                </p>
              </div>
            </div>

            {/* Missing Gaps Tags */}
            {candidate.missingSkills && (
              <div className="pt-4 border-t border-slate-50 space-y-2.5">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Missing Requisition Skills</span>
                <div className="flex flex-wrap gap-2">
                  {typeof candidate.missingSkills === 'string'
                    ? candidate.missingSkills.split(',').map((skill, sIdx) => (
                        <span key={sIdx} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-200/60 rounded-lg text-slate-600 text-xs font-semibold transition-colors">
                          {skill.trim()}
                        </span>
                      ))
                    : Array.isArray(candidate.missingSkills)
                    ? candidate.missingSkills.map((skill, sIdx) => (
                        <span key={sIdx} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-200/60 rounded-lg text-slate-600 text-xs font-semibold transition-colors">
                          {skill}
                        </span>
                      ))
                    : null
                  }
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Workflow timeline */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-850 font-display text-base pb-3 border-b border-slate-50">Interview Progress</h3>
            
            <div className="relative pl-6 border-l border-slate-100 space-y-6">
              {candidate.timeline.map((step, index) => (
                <div key={step.stage} className="relative text-xs">
                  <span className={`absolute -left-[31px] top-0.5 h-4.5 w-4.5 rounded-full border border-white flex items-center justify-center text-white ${
                    step.status === 'done' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
                  }`}>
                    {step.status === 'done' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800">{step.stage}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{step.date}</p>
                    <p className="text-slate-550 mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-3">
              <button className="w-full py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active">
                Advance Stage
              </button>
              <button className="w-full py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-all">
                Schedule Next Interview
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
