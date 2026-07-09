import React from 'react';
import { Outlet } from 'react-router-dom';
import { Briefcase, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Column: Visual branding for Enterprise appeal */}
      <div className="hidden lg:flex lg:w-1/2 bg-brand-950 relative overflow-hidden flex-col justify-between p-12 text-white select-none">
        {/* Decorative background gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(12,141,233,0.15),transparent_50%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-[gradient-to-t,rgba(8,41,74,0.8),transparent]" />
        
        {/* Dynamic backdrop blob animation */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"
        />

        {/* Top brand part */}
        <div className="relative z-10 flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-400 to-brand-600 flex items-center justify-center shadow-active">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white to-brand-100 bg-clip-text text-transparent">
            TalentSphere <span className="text-brand-400 font-light">AI</span>
          </span>
        </div>

        {/* Center content */}
        <div className="relative z-10 my-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-800/40 text-brand-300 border border-brand-700/30 mb-6">
              <Sparkles className="h-3 w-3 mr-1.5 text-brand-400" />
              Next-Gen Enterprise Recruitment
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight font-display mb-6">
              Smart Hiring, <br />
              <span className="bg-gradient-to-r from-brand-300 to-brand-100 bg-clip-text text-transparent">Unbiased Decisions.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              A premium, AI-driven platform for automating resumes screening, conducting interviews, and ensuring DEI compliance seamlessly.
            </p>
          </motion.div>

          {/* Core Features list */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="mt-1 p-1 bg-brand-850 rounded-lg border border-brand-750">
                <Sparkles className="h-4 w-4 text-brand-300" />
              </div>
              <div>
                <h4 className="font-semibold text-white">AI-Powered Resume Analysis</h4>
                <p className="text-sm text-slate-400">Match talent using semantic skills assessment, not just keywords.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="mt-1 p-1 bg-brand-850 rounded-lg border border-brand-750">
                <ShieldCheck className="h-4 w-4 text-brand-300" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Blind Screening & Bias Mitigation</h4>
                <p className="text-sm text-slate-400">Anonymize candidate profiles to maintain strict DEI compliance standards.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="mt-1 p-1 bg-brand-850 rounded-lg border border-brand-750">
                <TrendingUp className="h-4 w-4 text-brand-300" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Advanced Reports & Metrics</h4>
                <p className="text-sm text-slate-400">Get deep insights on pipeline speed, conversion ratios, and source costs.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-slate-400 flex justify-between border-t border-brand-800/40 pt-6">
          <span>&copy; {new Date().getFullYear()} TalentSphere AI. All rights reserved.</span>
          <span className="hover:text-white transition-colors cursor-pointer">Security & Privacy Policy</span>
        </div>
      </div>

      {/* Right Column: Authentication Viewport */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Logo for mobile view */}
          <div className="flex lg:hidden items-center space-x-3 mb-8 justify-center">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-400 to-brand-600 flex items-center justify-center shadow-active">
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-slate-900">
              TalentSphere <span className="text-brand-500 font-normal">AI</span>
            </span>
          </div>

          {/* Form Outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
