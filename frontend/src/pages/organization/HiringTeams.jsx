import React from 'react';
import { Users, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HiringTeams() {
  const teams = [
    { name: 'Core Platform Engineering Team', targetJob: 'Senior Full Stack Engineer', reviewers: ['Dan Kowalski (VP Tech)', 'Emily R. (HR)', 'Marcus Vance (PM)'], status: 'Active' },
    { name: 'UI/UX Visual Design Committee', targetJob: 'Product Design Lead', reviewers: ['Chloe Laurent (Design Lead)', 'Prekshit Jain (HR)'], status: 'Active' },
    { name: 'Data Insights Committee', targetJob: 'Data Scientist - NLP', reviewers: ['Siddharth N. (Lead Scientist)', 'Dan Kowalski'], status: 'Forming' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Hiring Committees</h1>
        <p className="text-slate-500 text-sm mt-1">Review active interview boards and recruiter review panels assigned to current pipelines.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teams.map((team, i) => (
          <motion.div
            key={team.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="premium-card p-6 space-y-4"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-50">
              <div>
                <h3 className="font-bold text-slate-800 font-display text-sm">{team.name}</h3>
                <p className="text-[10px] text-brand-600 font-semibold mt-0.5">Pipeline: {team.targetJob}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                team.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
              }`}>
                {team.status}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Panel Reviewers ({team.reviewers.length})</span>
              <div className="flex flex-wrap gap-2 pt-1">
                {team.reviewers.map(rev => (
                  <span key={rev} className="inline-flex items-center px-2.5 py-1 rounded bg-slate-50 border border-slate-100 font-semibold text-slate-650">
                    <ShieldCheck className="h-3.5 w-3.5 mr-1 text-slate-400 shrink-0" />
                    {rev}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
