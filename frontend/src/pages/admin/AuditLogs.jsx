import React from 'react';
import { Fingerprint, Search, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuditLogs() {
  const logsList = [
    { action: 'SaaS User Role Modified', detail: 'Changed Emily Rose role to Recruiter', user: 'Prekshit Jain', ip: '192.168.1.104', timestamp: 'July 6, 2026 12:12 PM', status: 'Success' },
    { action: 'Offer Package Compiled', detail: 'Generated contract letter for Aarav Mehta', user: 'David Mercer', ip: '192.168.1.121', timestamp: 'July 6, 2026 11:24 AM', status: 'Success' },
    { action: 'DEI Compliance Check Run', detail: 'Recalculated bias neutrality indices', user: 'System (Cron Job)', ip: 'Internal', timestamp: 'July 6, 2026 10:00 AM', status: 'Success' },
    { action: 'Candidate CV Exported', detail: 'Downloaded Aarav Mehta resume document', user: 'Dan Kowalski', ip: '192.168.1.84', timestamp: 'July 5, 2026 04:15 PM', status: 'Success' },
    { action: 'Security Login Attempt', detail: 'Unauthorized IP session blocked', user: 'Unknown', ip: '45.89.24.112', timestamp: 'July 5, 2026 02:40 AM', status: 'Blocked' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display flex items-center">
          <Fingerprint className="h-8 w-8 text-brand-500 mr-3 shrink-0" />
          <span>Security Audit Logs</span>
        </h1>
        <p className="text-slate-500 text-sm mt-1">Audit chronological records of system actions, role adjustments, recruitment compiles, and security checks.</p>
      </div>

      {/* Audit Log Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Event Action</th>
                <th className="py-4 px-6">Description Detail</th>
                <th className="py-4 px-6">Operator User</th>
                <th className="py-4 px-6">Source Location (IP)</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
              {logsList.map((log, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-50/20"
                >
                  <td className="py-4 px-6 font-bold text-slate-800">{log.action}</td>
                  <td className="py-4 px-6 font-medium text-slate-500">{log.detail}</td>
                  <td className="py-4 px-6 font-semibold text-slate-705">{log.user}</td>
                  <td className="py-4 px-6 font-mono text-[10px] text-slate-400">{log.ip}</td>
                  
                  {/* Status Tag */}
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.status === 'Success' 
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                        : 'bg-rose-50 text-rose-600 border border-rose-100'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  
                  <td className="py-4 px-6 text-right text-slate-400 font-semibold">{log.timestamp}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
