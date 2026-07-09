import React from 'react';
import { Award, CheckCircle2, TrendingUp, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RecruiterPerformance() {
  const performanceLogs = [
    { recruiter: 'David Mercer', sourced: 212, closed: 12, ratio: '94.2%', rating: 4.9 },
    { recruiter: 'Emily Rose', sourced: 148, closed: 8, ratio: '91.8%', rating: 4.8 },
    { recruiter: 'Elena Rostova', sourced: 92, closed: 4, ratio: '88.5%', rating: 4.6 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Recruiter Performance Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Monitor individual talent partner sourcing ratios, interview feedback ratings, and offer sign-off yields.</p>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Recruiter Name</th>
                <th className="py-4 px-6 text-center">Candidates Sourced</th>
                <th className="py-4 px-6 text-center">Offers Closed</th>
                <th className="py-4 px-6 text-center">Offer Closure Ratio</th>
                <th className="py-4 px-6 text-right">Interviewer Satisfaction Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
              {performanceLogs.map((log, i) => (
                <motion.tr
                  key={log.recruiter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="hover:bg-slate-50/40 transition-colors"
                >
                  <td className="py-4 px-6 font-bold text-slate-800">{log.recruiter}</td>
                  <td className="py-4 px-6 text-center font-medium text-slate-600">{log.sourced}</td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">{log.closed}</td>
                  <td className="py-4 px-6 text-center">
                    <span className="inline-block px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-bold">
                      {log.ratio}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-slate-800">
                    <span className="inline-flex items-center justify-end">
                      <Star className="h-3.5 w-3.5 text-amber-500 mr-1 fill-amber-500" />
                      {log.rating} / 5.0
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
