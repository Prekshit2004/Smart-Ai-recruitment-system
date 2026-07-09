import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Cpu, 
  Calendar, 
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import { candidates } from '../../data/candidates';

export default function ResumeAnalysis() {
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [questions, setQuestions] = useState([]);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const candidateId = location.state?.candidateId || searchParams.get('id') || 'E01';

  const selectedCandidate = candidates.find(c => c.id === candidateId) || candidates[0];

  const candidate = {
    ...selectedCandidate,
    name: selectedCandidate.name,
    role: selectedCandidate.job || selectedCandidate.role,
    atsScore: selectedCandidate.score,
    recommendation: selectedCandidate.recommendation,
    recommendationReasoning: selectedCandidate.recommendationReasoning,
    metrics: [
      { label: 'Skill Set Match', value: selectedCandidate.score },
      { label: 'Experience Match', value: Math.max(50, selectedCandidate.score - 4) },
      { label: 'Education Match', value: Math.max(55, selectedCandidate.score - 7) }
    ],
    skillsFound: selectedCandidate.skills,
    missingSkills: selectedCandidate.type === 'Excellent' 
      ? ['Redis Caching (Nice-to-have)'] 
      : selectedCandidate.type === 'Average'
      ? ['System Design (Required)', 'AWS Deployment (Nice-to-have)']
      : ['Advanced Frameworks (Required)', 'System Design (Required)', 'Cloud Architecture (Nice-to-have)'],
    education: [
      { degree: selectedCandidate.education, school: 'Verified Institution', gradYear: 'Recent' }
    ],
    experience: selectedCandidate.projects.map((proj, idx) => ({
      company: idx === 0 ? 'TechNova Solutions' : 'PixelFlow Interactive',
      duration: idx === 0 ? '2023 - Present' : '2020 - 2023',
      role: selectedCandidate.role,
      desc: selectedCandidate.achievements[idx] || `Key contributor on ${proj} development.`
    })),
    certifications: selectedCandidate.certifications.length > 0 && selectedCandidate.certifications[0] !== 'None'
      ? selectedCandidate.certifications 
      : ['Basic IT Professional certification']
  };

  const handleGenerateQuestions = () => {
    setGeneratingQuestions(true);
    setQuestions([]);
    
    setTimeout(() => {
      setGeneratingQuestions(false);
      setQuestions([
        `Explain a scenario where you had to use ${candidate.skillsFound[0] || 'programming'} to refactor a slow service. What optimization strategies did you apply?`,
        `Describe the specific architectural layers of your "${candidate.projects[0] || 'core project'}" and how you handled caching or system throughput.`,
        `How would you leverage your skills in ${candidate.skillsFound.slice(0, 3).join(', ') || 'software development'} to design a real-time reporting portal?`
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Resume Analysis</h1>
          <p className="text-slate-500 text-sm mt-1">Review AI screening matching breakdowns, structural skills verification, and gap optimizations.</p>
        </div>
      </div>

      {/* Candidate Profile Summary Header Card */}
      <div className="premium-card p-6 flex flex-col md:flex-row items-center md:justify-between gap-6 bg-gradient-to-r from-brand-50/40 via-white to-white">
        <div className="flex flex-col sm:flex-row items-center space-x-4 text-center sm:text-left">
          {/* Profile Picture Placeholder */}
          <div className="h-16 w-16 rounded-2xl bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-extrabold text-xl shadow-sm shrink-0 mb-4 sm:mb-0">
            {candidate.avatarInitials}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl font-bold text-slate-850 font-display">{candidate.name}</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-bold">
                {candidate.recommendation}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-400">{candidate.role}</p>
            <p className="text-[10px] text-slate-400">Application Source: LinkedIn Recruiter Sync</p>
          </div>
        </div>

        <div className="flex items-center space-x-3.5 self-center">
          <Button variant="outline" size="sm">
            Download Parsed CV
          </Button>
          <Button variant="secondary" size="sm">
            Forward to Team
          </Button>
        </div>
      </div>

      {/* Main Details Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: ATS metrics breakdown, skills, experience, projects */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* ATS Fit Metrics Progress Bars */}
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Match Indicators</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {candidate.metrics.map((metric) => (
                <div key={metric.label} className="space-y-2 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-650">{metric.label}</span>
                    <span className="text-brand-650 font-bold">{metric.value}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="bg-brand-500 h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Found vs Missing Gaps */}
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Skills Audit</h3>
            
            <div className="space-y-4">
              {/* Skills Found */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Skills Identified in CV ({candidate.skillsFound.length})</span>
                <div className="flex flex-wrap gap-2">
                  {candidate.skillsFound.map((skill) => (
                    <span key={skill} className="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50/50 border border-emerald-100/50 text-emerald-700 text-xs font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-500 shrink-0" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gaps/Missing */}
              <div className="space-y-2.5 pt-2 border-t border-slate-50">
                <span className="text-[10px] font-bold text-slate-455 uppercase tracking-wider block">Potential Skills Gaps ({candidate.missingSkills.length})</span>
                <div className="flex flex-wrap gap-2">
                  {candidate.missingSkills.map((skill) => (
                    <span key={skill} className="inline-flex items-center px-2.5 py-1 rounded-lg bg-amber-50/50 border border-amber-100/50 text-amber-700 text-xs font-semibold">
                      <AlertTriangle className="h-3.5 w-3.5 mr-1 text-amber-500 shrink-0" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Experience & Projects timeline */}
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Work History & Projects</h3>
            
            <div className="relative border-l border-slate-100 pl-6 space-y-6 text-xs text-slate-650">
              {candidate.experience.map((job) => (
                <div key={job.company} className="relative">
                  {/* timeline dot indicator */}
                  <span className="absolute -left-[30.5px] top-1.5 h-3 w-3 bg-brand-500 border border-white rounded-full" />
                  
                  <div className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                      <h4 className="font-bold text-slate-800 text-sm">{job.role}</h4>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md flex items-center">
                        <Calendar className="h-3 w-3 mr-1 text-slate-400" />
                        {job.duration}
                      </span>
                    </div>
                    <p className="font-semibold text-brand-650">{job.company}</p>
                    <p className="text-slate-500 leading-relaxed mt-2.5">{job.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Education Card */}
            <div className="premium-card p-6 space-y-4">
              <h3 className="font-bold text-slate-800 font-display text-sm pb-2.5 border-b border-slate-50 flex items-center space-x-1.5">
                <GraduationCap className="h-4.5 w-4.5 text-brand-550 shrink-0" />
                <span>Education Background</span>
              </h3>
              
              <div className="space-y-3.5 text-xs">
                {candidate.education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                    <p className="text-slate-500 font-semibold">{edu.school}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Class of {edu.gradYear}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Card */}
            <div className="premium-card p-6 space-y-4">
              <h3 className="font-bold text-slate-800 font-display text-sm pb-2.5 border-b border-slate-50 flex items-center space-x-1.5">
                <Award className="h-4.5 w-4.5 text-brand-550 shrink-0" />
                <span>Certifications</span>
              </h3>
              
              <div className="space-y-2.5 text-xs text-slate-600">
                {candidate.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-500 shrink-0" />
                    <span className="font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right 1 Column: Gauge Match Score, AI recommendations, Question Generator */}
        <div className="space-y-6">
          
          {/* Circular ATS Gauge */}
          <div className="premium-card p-6 text-center space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">ATS Fit Index</h3>
            
            <div className="flex justify-center relative items-center">
              {/* SVG circular progress ring */}
              <svg className="w-36 h-36 transform -rotate-90">
                <circle cx="72" cy="72" r="60" className="stroke-slate-100" strokeWidth="10" fill="transparent" />
                <motion.circle 
                  cx="72" 
                  cy="72" 
                  r="60" 
                  className="stroke-brand-500" 
                  strokeWidth="10" 
                  fill="transparent" 
                  strokeDasharray={376.99} // 2 * PI * 60
                  initial={{ strokeDashoffset: 376.99 }}
                  animate={{ strokeDashoffset: 376.99 - (candidate.atsScore / 100) * 376.99 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-slate-800 font-display block leading-none">{candidate.atsScore}%</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Match Index</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 leading-normal">Overall suitability rating evaluated against position criteria.</p>
          </div>

          {/* AI Recommendation & Reasoning Card */}
          <div className="premium-card p-6 space-y-4 bg-gradient-to-b from-brand-950 to-slate-900 text-white relative overflow-hidden shadow-premium">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(12,141,233,0.15),transparent_50%)]" />
            
            <div className="relative z-10 space-y-3.5">
              <div className="flex items-center space-x-2 text-brand-350">
                <Sparkles className="h-4.5 w-4.5" />
                <h4 className="font-bold font-display text-sm">AI Fit Verdict</h4>
              </div>
              
              <div className="p-3.5 bg-brand-900/60 rounded-xl border border-brand-850 text-xs leading-relaxed text-slate-350">
                {candidate.recommendationReasoning}
              </div>
            </div>
          </div>

          {/* Interactive AI Interview Question Generator */}
          <div className="premium-card p-6 space-y-5">
            <div className="space-y-1">
              <h3 className="font-bold text-slate-800 font-display text-base">Custom Questions Generator</h3>
              <p className="text-[10px] text-slate-450 leading-normal">Generate technical questions tailored to Sarah's resume gaps.</p>
            </div>

            <Button
              variant="secondary"
              fullWidth
              isLoading={generatingQuestions}
              onClick={handleGenerateQuestions}
              icon={Cpu}
              className="text-xs py-2.5"
            >
              {questions.length > 0 ? 'Regenerate Questions' : 'Generate Interview Questions'}
            </Button>

            {/* Generated questions output */}
            <AnimatePresence>
              {questions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3.5 pt-4 border-t border-slate-50 text-xs"
                >
                  <span className="font-bold text-brand-650 flex items-center">
                    <MessageSquare className="h-4 w-4 mr-1.5 text-brand-500" />
                    Generated Questions:
                  </span>
                  
                  {questions.map((question, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-550 leading-relaxed relative flex items-start space-x-2"
                    >
                      <span className="font-bold text-brand-500 mt-0.5">{idx + 1}.</span>
                      <span>{question}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
