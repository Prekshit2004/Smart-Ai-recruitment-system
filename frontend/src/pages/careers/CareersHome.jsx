import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ArrowRight, Star, Globe, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CareersHome() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-500/10 selection:text-brand-600">
      
      {/* Public Header Banner */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center shadow-md shadow-brand-500/20">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <span className="font-extrabold tracking-tight text-slate-900 font-display text-lg">SmartRecruit <span className="text-brand-500 text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 border border-brand-100 ml-1">CAREERS</span></span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/careers/jobs" 
              className="text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Search Jobs
            </Link>
            <Link 
              to="/login" 
              className="py-2 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-500/15"
            >
              Internal Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-24 sm:py-32 flex items-center justify-center bg-gradient-to-b from-white via-slate-50/50 to-slate-50">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto text-center px-6 space-y-8 relative">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-50 border border-brand-100/50 text-brand-600 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <Star className="h-3.5 w-3.5 fill-brand-500 text-brand-500" />
              <span>We're Hiring Across All Departments</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 font-display leading-[1.1]"
            >
              Build the future of technology with <span className="bg-gradient-to-r from-brand-500 to-indigo-650 bg-clip-text text-transparent">elite collaborators</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
            >
              Join an organization dedicated to engineering excellence, bias-free workplaces, and high-impact software systems. Explore our active openings and launch your career today.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link 
                to="/careers/jobs" 
                className="w-full sm:w-auto py-3.5 px-7 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center space-x-2"
              >
                <span>View Open Positions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a 
                href="#culture" 
                className="w-full sm:w-auto py-3.5 px-7 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-bold transition-all shadow-sm flex items-center justify-center"
              >
                Our Core Culture
              </a>
            </motion.div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section id="culture" className="py-20 max-w-7xl mx-auto px-6 border-t border-slate-100">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">Workplace Values & Benefits</h2>
            <p className="text-slate-500 text-sm">We provide an inclusive environment designed to help you execute, learn, and grow your potential.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all">
              <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base font-display">Hybrid & Flexible</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Work from our state-of-the-art office nodes or set up a hybrid workspace designed for remote efficiency.</p>
            </div>

            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base font-display">Inclusive Sourcing</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Our AI audit systems verify that all JD postings and screening filters adhere to bias-free metrics.</p>
            </div>

            <div className="premium-card p-6 space-y-4 hover:-translate-y-1 transition-all">
              <div className="h-10 w-10 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-800 text-base font-display">Wellness Support</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Comprehensive medical and mental health coverages paired with self-care stipends for you and your family.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs">
            &copy; 2026 SmartRecruit Inc. All rights reserved. Equal Opportunity Employer.
          </div>
          <div className="flex space-x-6 text-xs font-semibold">
            <Link to="/careers/jobs" className="hover:text-white transition-colors">Open Positions</Link>
            <Link to="/login" className="hover:text-white transition-colors">Employee Sign-In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
