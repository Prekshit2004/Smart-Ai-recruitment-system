import React, { useState } from 'react';
import { Settings, Save, ShieldCheck, HelpCircle, ToggleLeft, ToggleRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [anonymizeNames, setAnonymizeNames] = useState(true);
  const [anonymizeSchools, setAnonymizeSchools] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);

  const handleSave = (e) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">System Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Configure workspace rules, calibrate AI confidence matching models, and manage third-party API sync keys.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings form body */}
        <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">General HR Administrator Profile</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-xs">
                <label className="font-semibold text-slate-600" htmlFor="admin-name">Administrator Name</label>
                <input
                  id="admin-name"
                  type="text"
                  defaultValue="Prekshit Jain"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/40 focus:bg-white transition-all font-medium"
                />
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="font-semibold text-slate-600" htmlFor="admin-email">Work Email</label>
                <input
                  id="admin-email"
                  type="email"
                  defaultValue="prekshit.j@talentsphere.ai"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/40 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>
          </div>

          {/* AI Settings */}
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 flex items-center space-x-1.5">
              <Settings className="h-4.5 w-4.5 text-brand-500" />
              <span>AI Classifier Parameters</span>
            </h3>

            {/* Slider threshold */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between font-semibold">
                <label className="text-slate-700">Minimum AI Suitability Match Threshold</label>
                <span className="text-brand-650 font-bold">{confidenceThreshold}% Score</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(e.target.value)}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
              <p className="text-[10px] text-slate-405 leading-normal">
                Candidates with computed suitability index below this number will be flagged for review filters immediately.
              </p>
            </div>

            {/* DEI Switches */}
            <div className="border-t border-slate-50 pt-5 space-y-4">
              <h4 className="font-bold text-slate-800 text-xs">Unconscious Bias Mitigation Toggles</h4>
              
              <div className="flex items-center justify-between text-xs py-1">
                <div>
                  <p className="font-semibold text-slate-750">Anonymize Profile Demographics</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Strips candidate names, emails, photos, and location zipcodes.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnonymizeNames(!anonymizeNames)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {anonymizeNames ? (
                    <ToggleRight className="h-9 w-9 text-brand-500" />
                  ) : (
                    <ToggleLeft className="h-9 w-9 text-slate-350" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs py-1 border-t border-slate-50/50 pt-3">
                <div>
                  <p className="font-semibold text-slate-750">Anonymize Institutional Affiliations</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Replaces university and employer titles with tier-based classifications.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnonymizeSchools(!anonymizeSchools)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {anonymizeSchools ? (
                    <ToggleRight className="h-9 w-9 text-brand-500" />
                  ) : (
                    <ToggleLeft className="h-9 w-9 text-slate-350" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end items-center space-x-3.5">
            {saveSuccess && (
              <span className="text-xs font-semibold text-emerald-600 flex items-center space-x-1">
                <Check className="h-3.5 w-3.5" />
                <span>Changes saved successfully</span>
              </span>
            )}
            
            <button
              type="submit"
              className="py-2 px-5 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active flex items-center space-x-1.5 focus-ring"
            >
              <Save className="h-4 w-4" />
              <span>Save Configurations</span>
            </button>
          </div>
        </form>

        {/* Advisor guide */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-4">
            <div className="flex items-center space-x-2 text-brand-600">
              <ShieldCheck className="h-4.5 w-4.5" />
              <h4 className="font-bold font-display text-sm">Security & Access</h4>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Configuring these parameters affects the hiring manager review cards throughout all active pipeline jobs. Change parameters during off-peak times.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
