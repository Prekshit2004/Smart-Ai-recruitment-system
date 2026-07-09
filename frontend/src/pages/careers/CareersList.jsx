import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiFetchJSON } from '../../utils/api';

export default function CareersList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [jobsList, setJobsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await apiFetchJSON('/api/v1/jobs');
      if (res.success && Array.isArray(res.data)) {
        // Only show Active jobs on careers portal
        const activeJobs = res.data.filter(j => j.status === 'Active');
        const mapped = activeJobs.map(job => ({
          id: job.jobId,
          title: job.jobTitle,
          dept: job.departmentName,
          location: job.location,
          type: job.employmentType,
          salary: job.salaryRange 
            ? `$${job.salaryRange.min.toLocaleString()} - $${job.salaryRange.max.toLocaleString()}`
            : '$120,000 - $160,000'
        }));
        setJobsList(mapped);
      } else {
        throw new Error(res.message || 'Failed to retrieve jobs');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Filtering
  const filteredJobs = jobsList.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.dept.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All Departments' || job.dept === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Header Banner */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link to="/careers" className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-650 flex items-center justify-center shadow-md shadow-brand-500/10">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight text-slate-900 font-display text-lg">SmartRecruit <span className="text-brand-500 text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 border border-brand-100 ml-1">CAREERS</span></span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/login" className="py-2 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-all shadow-md">
              Internal Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <Link to="/careers" className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-white transition-colors text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Careers Home</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">Explore Open Positions</h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto">Discover opportunities to join our team of engineering, product, and analytic experts.</p>
        </div>
      </section>

      {/* Main Jobs Board */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 space-y-8">
        
        {/* Search & Filter panel */}
        <div className="premium-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 w-full">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search roles, skills, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:border-brand-400 transition-all"
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full sm:w-56 px-3.5 py-2.5 border border-slate-200 rounded-input text-xs font-bold focus-ring bg-white text-slate-700"
          >
            <option>All Departments</option>
            <option>Engineering</option>
            <option>Product</option>
            <option>Data & Analytics</option>
            <option>Business Operations</option>
          </select>
        </div>

        {/* Listings Group */}
        <div className="space-y-4">
          {loading ? (
            <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
              <p className="text-xs text-slate-455">Loading open positions...</p>
            </div>
          ) : error ? (
            <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3 text-rose-500">
              <h4 className="font-bold text-slate-700 font-display text-sm">Failed to load positions</h4>
              <p className="text-xs max-w-xs leading-relaxed">{error}</p>
            </div>
          ) : (
            <AnimatePresence>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, i) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="premium-card p-5 hover:border-brand-300 hover:shadow-lg transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-100 uppercase tracking-wider">{job.dept}</span>
                        <span className="text-[10px] font-bold text-slate-550 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/50">{job.type}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-800 font-display">{job.title}</h3>
                      
                      <div className="flex items-center space-x-4 text-slate-400 text-xs font-medium">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-350" />
                          <span>{job.location}</span>
                        </div>
                        <span>•</span>
                        <span>Target: {job.salary}</span>
                      </div>
                    </div>

                    <Link
                      to={`/careers/jobs/${job.id}`}
                      className="py-2.5 px-5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center space-x-1.5 self-start sm:self-auto"
                    >
                      <span>View Specifications</span>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 premium-card space-y-3">
                  <Briefcase className="h-10 w-10 text-slate-300 mx-auto" />
                  <h4 className="font-bold text-slate-700 text-sm">No vacancies match your search filters</h4>
                  <p className="text-slate-455 text-xs max-w-xs mx-auto">Try modifying your department filter or keyword search phrase.</p>
                </div>
              )}
            </AnimatePresence>
          )}
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs">
          &copy; 2026 SmartRecruit Inc. All rights reserved. Equal Opportunity Employer.
        </div>
      </footer>
    </div>
  );
}
