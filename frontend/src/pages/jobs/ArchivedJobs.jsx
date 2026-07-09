import React from 'react';
import { Briefcase, Calendar, Users, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ArchivedJobs() {
  const archivedJobs = [
    { title: 'Principal Data Engineer', dept: 'Engineering', location: 'San Francisco, CA', filledDate: 'May 12, 2026', hiredCandidate: 'Julian Thorne' },
    { title: 'Marketing Communications Lead', dept: 'Marketing', location: 'Remote (US)', filledDate: 'April 20, 2026', hiredCandidate: 'Elena Rostova' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Archived Requisitions</h1>
        <p className="text-slate-500 text-sm mt-1">Review filled or closed job postings, hired candidates, and close dates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {archivedJobs.map((job, i) => (
          <motion.div
            key={job.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="premium-card p-6 space-y-4"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-50">
              <div>
                <h3 className="font-bold text-slate-800 font-display text-sm">{job.title}</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">{job.dept} • {job.location}</p>
              </div>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                FILLED
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Date Closed: <strong className="text-slate-800">{job.filledDate}</strong></span>
              </div>
              <div className="flex items-center space-x-2 font-medium">
                <Users className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Hired Talent: <strong className="text-brand-600">{job.hiredCandidate}</strong></span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
