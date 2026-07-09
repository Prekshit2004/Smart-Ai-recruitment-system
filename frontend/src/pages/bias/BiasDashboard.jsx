import React, { useState } from 'react';
import { 
  Scale, 
  ShieldAlert, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  HelpCircle,
  ArrowRight,
  RefreshCw,
  Compass,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function BiasDashboard() {
  const [recalculating, setRecalculating] = useState(false);

  const stats = [
    { label: 'Overall Neutrality Index', value: '94/100', status: 'Optimal', change: '+2 pts this month' },
    { label: 'Blind Screening Rate', value: '98.5%', status: 'Optimal', change: '842 profiles masked' },
    { label: 'DEI Compliance Score', value: 'Grade A', status: 'Compliant', change: 'Audited 2 hours ago' }
  ];

  const handleRecalculate = () => {
    setRecalculating(true);
    setTimeout(() => setRecalculating(false), 1200);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display flex items-center">
            <Scale className="h-8 w-8 text-brand-500 mr-3 shrink-0" />
            <span>DEI & Bias Detection Dashboard</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">Audit diversity metrics, review anonymization checks, and optimize job posts for neutrality.</p>
        </div>
        <button 
          onClick={handleRecalculate}
          disabled={recalculating}
          className="py-2.5 px-4 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all shadow-sm self-start md:self-auto disabled:opacity-60 disabled:pointer-events-none"
        >
          <RefreshCw className={`h-4 w-4 text-slate-500 ${recalculating ? 'animate-spin' : ''}`} />
          <span>{recalculating ? 'Analyzing pool...' : 'Re-run Bias Audit'}</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className="premium-card p-5 space-y-3"
          >
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{stat.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-800 font-display">{stat.value}</span>
              <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100">
                {stat.status}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium pt-2 border-t border-slate-50">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Demographic Distributions Grids (5 Distribution Charts) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Gender Distribution Card */}
        <div className="premium-card p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 font-display text-sm">Gender Distribution</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Female / Male / Non-binary applicant ratio.</p>
          </div>
          
          <div className="space-y-3.5 text-xs pt-2">
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Female Candidates</span>
                <span className="text-brand-650 font-bold">48.2%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full rounded-full" style={{ width: '48.2%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Male Candidates</span>
                <span className="text-brand-650 font-bold">47.5%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-300 h-full rounded-full" style={{ width: '47.5%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Non-binary & Undisclosed</span>
                <span className="text-brand-650 font-bold">4.3%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full rounded-full" style={{ width: '4.3%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Age Distribution Card */}
        <div className="premium-card p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 font-display text-sm">Age Distribution</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Candidate age demographics.</p>
          </div>
          
          <div className="flex items-end justify-between h-28 pt-4 pb-2 px-2 text-[9px] font-bold text-slate-400 text-center">
            <div className="space-y-2 flex-grow flex flex-col items-center">
              <div className="bg-brand-300 w-6 rounded-t-md" style={{ height: '36px' }} />
              <span>20-29</span>
            </div>
            <div className="space-y-2 flex-grow flex flex-col items-center">
              <div className="bg-brand-500 w-6 rounded-t-md" style={{ height: '72px' }} />
              <span>30-39</span>
            </div>
            <div className="space-y-2 flex-grow flex flex-col items-center">
              <div className="bg-brand-600 w-6 rounded-t-md" style={{ height: '54px' }} />
              <span>40-49</span>
            </div>
            <div className="space-y-2 flex-grow flex flex-col items-center">
              <div className="bg-slate-300 w-6 rounded-t-md" style={{ height: '24px' }} />
              <span>50+</span>
            </div>
          </div>
        </div>

        {/* Education Distribution Card */}
        <div className="premium-card p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 font-display text-sm">Education Level</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Highest credential credentials achieved.</p>
          </div>
          
          <div className="space-y-3.5 text-xs pt-2">
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-655">Bachelor's Degree</span>
                <span className="text-brand-650 font-bold">52%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full rounded-full" style={{ width: '52%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-655">Master's / Graduate</span>
                <span className="text-brand-650 font-bold">38%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-400 h-full rounded-full" style={{ width: '38%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-655">PhD / Doctorate</span>
                <span className="text-brand-650 font-bold">10%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full rounded-full" style={{ width: '10%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* University Distribution Card */}
        <div className="premium-card p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 font-display text-sm">University Sourcing</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Tier 1 Elite vs State/Alternative pools.</p>
          </div>
          
          <div className="space-y-3.5 text-xs pt-2">
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Tier 1 Elite Institutions</span>
                <span className="text-brand-650 font-bold">42%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-600 h-full" style={{ width: '42%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Tier 2 State Universities</span>
                <span className="text-brand-650 font-bold">36%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-400 h-full" style={{ width: '36%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Specialized Bootcamps & Alt</span>
                <span className="text-brand-650 font-bold">22%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: '22%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Location Distribution Card */}
        <div className="premium-card p-5 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 font-display text-sm">Geographical Distribution</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">Location parameters of incoming applicants.</p>
          </div>
          
          <div className="space-y-3.5 text-xs pt-2">
            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">Remote Candidates (US/Global)</span>
                <span className="text-brand-650 font-bold">58%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-500 h-full" style={{ width: '58%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">San Francisco Bay Area</span>
                <span className="text-brand-650 font-bold">26%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-300 h-full" style={{ width: '26%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-650">New York Metro Area</span>
                <span className="text-brand-650 font-bold">16%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full" style={{ width: '16%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* General DEI Compliance advice */}
        <div className="premium-card p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-brand-600">
              <Info className="h-4.5 w-4.5" />
              <h4 className="font-bold font-display text-xs">DEI Audit Guidelines</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              These ratios represent aggregated, fully anonymized demographics. Identifying attributes are filtered out prior to recruiter evaluation.
            </p>
          </div>
          <button className="w-full py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-colors flex items-center justify-center space-x-1">
            <span>Learn more about blind screening</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>

      {/* Bias Alerts & AI Recommendations split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Bias Alerts Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6">
            <h3 className="font-bold text-slate-805 font-display text-base pb-3 border-b border-slate-50 mb-6">Unconscious Bias Alerts Log</h3>
            
            <div className="space-y-4 text-xs text-slate-650">
              {/* Alert 1 */}
              <div className="p-4 rounded-xl border border-red-100 bg-red-50/20 flex items-start space-x-3.5">
                <ShieldAlert className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <div className="space-y-2 flex-grow">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-slate-800 text-sm">Gender-Coded Language Found</span>
                    <span className="text-[10px] font-bold text-red-600 uppercase">High Priority</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    The newly drafted **Product Design Lead** job description contains a high frequency of agentic/masculine-coded adjectives (e.g. "aggressively scaling", "dominant").
                  </p>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="p-4 rounded-xl border border-amber-100 bg-amber-50/20 flex items-start space-x-3.5">
                <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-2 flex-grow">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-slate-800 text-sm">Homogeneous Sourcing Channels</span>
                    <span className="text-[10px] font-bold text-amber-600 uppercase">Warning</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Over 82% of applicants for the **Data Scientist** role were sourced from a single platform. This decreases pipeline demographic diversity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: AI Recommendations */}
        <div className="space-y-6">
          <div className="premium-card p-6 bg-gradient-to-br from-brand-950 to-slate-900 text-white relative overflow-hidden shadow-premium h-full flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(12,141,233,0.18),transparent_50%)]" />
            
            <div className="relative z-10 space-y-4">
              <div className="inline-flex h-9 w-9 bg-brand-500/20 border border-brand-400/30 rounded-xl items-center justify-center text-brand-350">
                <Sparkles className="h-4.5 w-4.5" />
              </div>

              <div>
                <h3 className="font-bold text-white font-display text-base">AI Neutrality Remedies</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Automated actions to resolve flagged bias alerts.</p>
              </div>

              {/* Recommendations items */}
              <div className="space-y-3.5 pt-2 text-xs">
                <div className="p-3 bg-brand-900/50 rounded-xl border border-brand-800/20 flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="leading-relaxed text-slate-300 text-[11px]">
                    <strong className="text-white block mb-0.5">Replace Adjectives in Design Post</strong>
                    Change "aggressively scaling" to "expanding rapidly", and "dominant market presence" to "established industry presence".
                  </div>
                </div>

                <div className="p-3 bg-brand-900/50 rounded-xl border border-brand-800/20 flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="leading-relaxed text-slate-300 text-[11px]">
                    <strong className="text-white block mb-0.5">Diversify Channels for Data Scientist</strong>
                    Cross-post the NLP Scientist requisition to niche technical groups (e.g. Women in Machine Learning, Dev.to).
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-6 relative z-10">
              <button className="w-full py-2.5 px-3 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 shadow-[0_4px_12px_rgba(12,141,233,0.35)]">
                <span>Apply All Optimization Remedies</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
