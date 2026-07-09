import React, { useState } from 'react';
import { Award, Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { candidates } from '../../data/candidates';

export default function GenerateOffer() {
  const [candidateName, setCandidateName] = useState(candidates[0].name);
  const [salary, setSalary] = useState('175000');
  const [equity, setEquity] = useState('10000');
  const [startDate, setStartDate] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState(null);

  const handleGenerate = (e) => {
    e.preventDefault();
    setGenerating(true);
    setGeneratedLetter(null);

    const matchedCandidate = candidates.find(c => c.name.toLowerCase() === candidateName.toLowerCase());
    const matchedJob = matchedCandidate ? matchedCandidate.job : 'Senior Full Stack Engineer';

    setTimeout(() => {
      setGenerating(false);
      setGeneratedLetter(`### 📄 OFFER OF EMPLOYMENT
**Candidate Name:** ${candidateName}
**Position Title:** ${matchedJob}
**Base Compensation:** $${Number(salary).toLocaleString()}/year (Paid semi-monthly)
**Equity Grant:** ${Number(equity).toLocaleString()} Incentive Stock Options (ISOs)
**Target Start Date:** ${startDate || 'July 20, 2026'}

We are pleased to extend this official offer letter to join the TalentSphere AI engineering department. Your background and assessed technical capability scores align with our core strategic targets. This offer is contingent upon regular onboarding verification checks.`);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Generate Offer Letter</h1>
        <p className="text-slate-500 text-sm mt-1">Configure compensation matrices, equity options, and target start dates to compile contract packages.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form panel (2 cols wide) */}
        <form onSubmit={handleGenerate} className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Compensation Specifications</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Candidate Name"
                id="cname"
                type="text"
                required
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
              />

              <Input
                label="Base Annual Salary ($/yr)"
                id="salary"
                type="number"
                required
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Stock Options Grant (Shares)"
                id="equity"
                type="number"
                required
                value={equity}
                onChange={(e) => setEquity(e.target.value)}
              />

              <Input
                label="Target Start Date"
                id="sdate"
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={generating}
              icon={Sparkles}
            >
              <span>Compile Offer Package</span>
            </Button>
          </div>
        </form>

        {/* Right side letter preview (1 col wide) */}
        <div className="space-y-6">
          <AnimatePresence>
            {generatedLetter && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="premium-card p-6 bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-4"
              >
                <span className="font-bold text-brand-650 flex items-center">
                  <FileText className="h-4.5 w-4.5 mr-1.5 text-brand-500" />
                  Compiled Offer Document:
                </span>
                
                <div className="p-4 bg-white rounded-xl border border-slate-100/80 leading-relaxed text-[11px] whitespace-pre-line text-slate-600 font-sans shadow-inner">
                  {generatedLetter}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
