import React from 'react';
import { Layers, Users, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Departments() {
  const departments = [
    { name: 'Engineering', lead: 'Dan Kowalski', headCount: 84, activeReqs: 12, budget: '92% Utilized' },
    { name: 'Product Design', lead: 'Chloe Laurent', headCount: 22, activeReqs: 4, budget: '85% Utilized' },
    { name: 'Product Management', lead: 'Sarah Jenkins (acting)', headCount: 14, activeReqs: 3, budget: '96% Utilized' },
    { name: 'Human Resources', lead: 'Prekshit Jain', headCount: 8, activeReqs: 2, budget: '90% Utilized' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Corporate Departments</h1>
        <p className="text-slate-500 text-sm mt-1">Review organizational structures, check active headcounts, and analyze department requisitions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept, i) => (
          <motion.div
            key={dept.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="premium-card p-6 space-y-4"
          >
            <div className="flex justify-between items-start pb-3 border-b border-slate-50">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-brand-50 text-brand-650 rounded-xl flex items-center justify-center shrink-0 border border-brand-105/20">
                  <Layers className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 font-display text-sm">{dept.name}</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Lead: {dept.lead}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-brand-650 bg-brand-50 px-2 py-0.5 rounded-md">
                {dept.budget} Budget
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Active Headcount: <strong className="text-slate-800">{dept.headCount}</strong></span>
              </div>
              <div className="flex items-center space-x-2 font-medium">
                <Briefcase className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Open Requisitions: <strong className="text-brand-600">{dept.activeReqs}</strong></span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
