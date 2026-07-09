import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HiringAnalytics() {
  const kpis = [
    { label: 'Avg Time to Hire', value: '18.4 Days', icon: Clock, change: '-3.2 days vs Q1', isPositive: true },
    { label: 'Avg Cost per Hire', value: '$4,120', icon: DollarSign, change: '-$840 vs Q1', isPositive: true },
    { label: 'Pipeline Yield Rate', value: '4.8%', icon: TrendingUp, change: '+0.5% vs Q1', isPositive: true }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Hiring Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Review Talent Acquisition operational metrics, average cycle speeds, and sourcing costs.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="premium-card p-5 space-y-3"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{kpi.label}</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-bold text-slate-800 font-display">{kpi.value}</span>
                <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100">
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Chart Placement */}
      <div className="premium-card p-6">
        <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Sourcing Pipeline Conversion</h3>
        <div className="space-y-4 text-xs text-slate-600">
          <p className="text-xs text-slate-450 leading-relaxed mb-4">Conversion rates of candidates through various hiring phases.</p>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span>Applied to Screening (Yield)</span>
                <span className="font-bold text-brand-600">28.4%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full" style={{ width: '28.4%' }} />
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span>Screening to Technical Assessment</span>
                <span className="font-bold text-brand-600">45.2%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-450 h-full" style={{ width: '45.2%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span>Assessment to Interview</span>
                <span className="font-bold text-brand-600">32.6%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full" style={{ width: '32.6%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
