import React from 'react';
import { Award, CheckCircle2, XCircle, Clock, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { candidates } from '../../data/candidates';

export default function OfferHistory() {
  const offersList = [
    { candidate: candidates[1].name, role: candidates[1].job, salary: '$165,000', equity: '9,000 ISOs', status: 'Accepted', date: 'July 5, 2026' },
    { candidate: candidates[0].name, role: candidates[0].job, salary: '$175,000', equity: '10,000 ISOs', status: 'Pending Review', date: 'July 6, 2026' },
    { candidate: candidates[2].name, role: candidates[2].job, salary: '$150,000', equity: '6,000 ISOs', status: 'Declined', date: 'June 28, 2026' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Offer History Logs</h1>
        <p className="text-slate-500 text-sm mt-1">Audit status tracks for previously extended employment contracts and candidate response indicators.</p>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Candidate</th>
                <th className="py-4 px-6">Target Role</th>
                <th className="py-4 px-6">Base Salary</th>
                <th className="py-4 px-6">Options Grant</th>
                <th className="py-4 px-6">Status Status</th>
                <th className="py-4 px-6 text-right">Date Extended</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
              {offersList.map((offer, i) => (
                <motion.tr
                  key={offer.candidate}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="hover:bg-slate-50/40 transition-colors"
                >
                  <td className="py-4 px-6 font-bold text-slate-800">{offer.candidate}</td>
                  <td className="py-4 px-6 font-medium text-slate-600">{offer.role}</td>
                  <td className="py-4 px-6 font-semibold text-slate-700">{offer.salary}</td>
                  <td className="py-4 px-6 text-slate-500">{offer.equity}</td>
                  
                  {/* Status Indicator */}
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                      offer.status === 'Accepted' ? 'bg-emerald-50 text-emerald-605 border border-emerald-100' :
                      offer.status === 'Declined' ? 'bg-rose-50 text-rose-605 border border-rose-100' :
                      'bg-amber-50 text-amber-605 border border-amber-100'
                    }`}>
                      {offer.status === 'Accepted' ? <CheckCircle2 className="h-3 w-3 mr-1" /> :
                       offer.status === 'Declined' ? <XCircle className="h-3 w-3 mr-1" /> :
                       <Clock className="h-3 w-3 mr-1" />}
                      {offer.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right text-slate-400 font-semibold">{offer.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
