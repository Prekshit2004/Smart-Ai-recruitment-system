import React from 'react';
import { BarChart3, TrendingUp, Download, Calendar, Mail, FileText, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Reports() {
  const reportsList = [
    { title: 'Quarterly Hiring Pipeline Dynamics', date: 'Q2 2026', format: 'PDF', size: '2.4 MB' },
    { title: 'DEI Compliance & Blind Screening Audit', date: 'June 2026', format: 'CSV', size: '840 KB' },
    { title: 'Talent Acquisition Channel Efficiency', date: 'May 2026', format: 'PDF', size: '1.8 MB' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Review operational recruiting statistics, download audit reports, and inspect candidate source conversions.</p>
        </div>
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <button className="py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active flex items-center justify-center space-x-1.5">
            <Download className="h-4 w-4" />
            <span>Generate New Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Analytics overview & Report list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="premium-card p-5 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average Time-to-Hire</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-slate-800">18.4 Days</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">-3.2 days (YoY)</span>
              </div>
              <p className="text-xs text-slate-500 leading-normal pt-1 border-t border-slate-50/50">Average duration from first screening click to offer sign.</p>
            </div>

            <div className="premium-card p-5 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Offer Acceptance Ratio</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-slate-800">92.6%</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-650">Stable</span>
              </div>
              <p className="text-xs text-slate-500 leading-normal pt-1 border-t border-slate-50/50">Percentage of published offers accepted by candidate target.</p>
            </div>
          </div>

          {/* Download Logs */}
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Saved Reports Inventory</h3>
            
            <div className="space-y-3.5">
              {reportsList.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50/40 border border-slate-100 rounded-xl text-xs hover:bg-slate-50/70 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-500 shrink-0">
                      <FileText className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{item.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Created: {item.date} • Size: {item.size}</p>
                    </div>
                  </div>
                  <button className="py-1.5 px-3 border border-slate-200 hover:bg-slate-50 text-slate-650 rounded-input font-semibold flex items-center space-x-1 transition-all bg-white shadow-sm">
                    <Download className="h-3.5 w-3.5" />
                    <span>Get {item.format}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Channel Conversion */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-4">
            <h3 className="font-bold text-slate-850 font-display text-base pb-3 border-b border-slate-50">Channel Effectiveness</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Where did your high-scoring candidates submit resumes from?</p>

            <div className="space-y-3.5 pt-2 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-700">LinkedIn Recruiter Integration</span>
                  <span className="text-slate-500">54%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full w-[54%]" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-700">Direct Portal / Upload Tool</span>
                  <span className="text-slate-500">28%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full w-[28%]" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-700">Internal Referral Programs</span>
                  <span className="text-slate-500">18%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full w-[18%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
