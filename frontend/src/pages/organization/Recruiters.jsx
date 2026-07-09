import React from 'react';
import { User, Award, CheckCircle2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Recruiters() {
  const recruiters = [
    { name: 'Emily Rose', title: 'Senior Talent Partner', activeCandidates: 24, closedOffers: 8, rating: 4.8 },
    { name: 'David Mercer', title: 'Tech Recruiter Lead', activeCandidates: 38, closedOffers: 12, rating: 4.9 },
    { name: 'Elena Rostova', title: 'HR Generalist Strategy', activeCandidates: 14, closedOffers: 4, rating: 4.6 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Active Recruiters</h1>
        <p className="text-slate-500 text-sm mt-1">Review recruiter active quotas, average interview satisfaction rankings, and offer yields.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recruiters.map((rec, i) => (
          <motion.div
            key={rec.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="premium-card p-6 space-y-4"
          >
            <div className="flex items-center space-x-3.5 pb-3 border-b border-slate-50">
              <div className="h-10 w-10 bg-brand-50 text-brand-650 rounded-xl flex items-center justify-center shrink-0 font-bold border border-brand-100/20">
                {rec.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-slate-805 text-sm">{rec.name}</h3>
                <p className="text-[10px] text-slate-400 font-semibold">{rec.title}</p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-600">
              <div className="flex justify-between items-center">
                <span>Active Candidates Owned:</span>
                <span className="font-bold text-slate-800">{rec.activeCandidates}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>Closed Offers (YTD):</span>
                <span className="font-bold text-slate-800">{rec.closedOffers}</span>
              </div>

              <div className="flex justify-between items-center border-t border-slate-50 pt-3">
                <span className="font-semibold text-slate-700">Recruiter Score:</span>
                <span className="font-bold text-slate-800 flex items-center">
                  <Star className="h-3.5 w-3.5 text-amber-500 mr-1 fill-amber-500" />
                  {rec.rating} / 5.0
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
