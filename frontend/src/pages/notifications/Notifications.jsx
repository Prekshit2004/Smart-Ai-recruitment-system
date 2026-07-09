import React from 'react';
import { Bell, ShieldAlert, AlertTriangle, Info, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Notifications() {
  const alerts = [
    { type: 'Critical', message: 'Gender-Coded Language Bias Flagged in draft Product Design Lead JD.', time: '10 mins ago', category: 'Compliance' },
    { type: 'Warning', message: 'Time-to-Hire average increased to 18.4 Days (+3.2 days vs Q1).', time: '2 hours ago', category: 'Analytics' },
    { type: 'Info', message: 'Rahul Sharma updated PostgreSQL skill credentials to "Advanced".', time: '4 hours ago', category: 'Candidate Update' },
    { type: 'Info', message: 'System executed automated Diversity Audit scan of candidate pool.', time: '1 day ago', category: 'System' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display flex items-center">
          <Bell className="h-8 w-8 text-brand-500 mr-3 shrink-0" />
          <span>Alerts & Notifications Inbox</span>
        </h1>
        <p className="text-slate-500 text-sm mt-1">Review operational updates, bias compliance alarms, and candidate skill updates.</p>
      </div>

      <div className="space-y-4.5 max-w-4xl">
        {alerts.map((alert, i) => {
          const isCritical = alert.type === 'Critical';
          const isWarning = alert.type === 'Warning';

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className={`p-5 rounded-2xl border flex items-start space-x-4 shadow-sm bg-white hover:border-slate-300 transition-colors ${
                isCritical ? 'border-red-100 hover:border-red-200' :
                isWarning ? 'border-amber-100 hover:border-amber-200' :
                'border-slate-105'
              }`}
            >
              {/* Alert Icon */}
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border ${
                isCritical ? 'bg-red-50 text-red-500 border-red-100/50' :
                isWarning ? 'bg-amber-50 text-amber-550 border-amber-100/50' :
                'bg-slate-50 text-slate-450 border-slate-200/50'
              }`}>
                {isCritical ? <ShieldAlert className="h-5 w-5" /> :
                 isWarning ? <AlertTriangle className="h-5 w-5" /> :
                 <Info className="h-5 w-5" />}
              </div>

              {/* Message Details */}
              <div className="flex-grow space-y-1 text-xs">
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-slate-800">{alert.message}</span>
                  <span className="text-[10px] text-slate-400 shrink-0 font-semibold">{alert.time}</span>
                </div>
                <div className="flex items-center space-x-2 pt-1">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                    isCritical ? 'bg-red-50 text-red-600' :
                    isWarning ? 'bg-amber-50 text-amber-600' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {alert.type}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">• Tag: {alert.category}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
