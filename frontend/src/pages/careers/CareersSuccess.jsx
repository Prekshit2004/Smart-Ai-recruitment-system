import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Briefcase, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CareersSuccess() {
  const location = useLocation();
  const { name, email, jobTitle } = location.state || {
    name: 'Applicant Candidate',
    email: 'candidate@example.com',
    jobTitle: 'Software Engineer'
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-500/10">
      
      {/* Header Banner */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link to="/careers" className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-650 flex items-center justify-center shadow-md shadow-brand-500/10">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight text-slate-900 font-display text-lg">SmartRecruit <span className="text-brand-500 text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 border border-brand-100 ml-1">CAREERS</span></span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Body */}
      <main className="flex-1 flex items-center justify-center py-12 px-6">
        <div className="max-w-md w-full bg-white rounded-card border border-slate-100 shadow-xl p-8 text-center space-y-6 relative overflow-hidden">
          
          {/* Subtle colored accent strip */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-500 via-indigo-500 to-indigo-650" />

          {/* Success Check Circle Animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.1 }}
            className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-inner"
          >
            <CheckCircle className="h-9 w-9" />
          </motion.div>

          <div className="space-y-2">
            <h1 className="text-xl font-extrabold text-slate-900 font-display">Application Received!</h1>
            <p className="text-slate-450 text-xs leading-relaxed">Thank you for submitting your application to join our organization.</p>
          </div>

          {/* Application Details Summary Card */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-100 text-left text-xs space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
              <span className="text-slate-400 font-medium">Requisition Title</span>
              <span className="font-bold text-brand-655">{jobTitle}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Candidate Name</span>
              <span className="font-semibold text-slate-700">{name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Email Address</span>
              <span className="font-semibold text-slate-700 truncate max-w-[180px]">{email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-medium">Verification Status</span>
              <span className="font-bold text-emerald-650 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">Applied</span>
            </div>
          </div>

          {/* Processing prompt */}
          <div className="p-3 bg-brand-50 border border-brand-100/50 rounded-xl text-[10px] text-brand-700 leading-normal">
            ⚙️ <strong>AI Match Indexing Initiated:</strong> Our ATS pipeline is currently profiling your resume matching credentials. Your scorecard will be indexed for Recruiter review shortly.
          </div>

          <div className="pt-2">
            <Link
              to="/careers/jobs"
              className="w-full py-3 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-2"
            >
              <span>Explore Other Opportunities</span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center text-[10px]">
          &copy; 2026 SmartRecruit Inc. All rights reserved. Equal Opportunity Employer.
        </div>
      </footer>
    </div>
  );
}
