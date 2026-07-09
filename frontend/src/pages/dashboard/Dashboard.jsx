import React, { useState, useEffect } from 'react';
import { candidates } from '../../data/candidates';
import { apiFetchJSON } from '../../utils/api';
import { 
  Users, 
  Briefcase, 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight, 
  FileText, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Scale,
  Fingerprint,
  Layers,
  UserCheck,
  Star,
  Video
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const userRole = localStorage.getItem('user_role') || 'Admin';

  if (userRole === 'Admin') {
    return <AdminConsole />;
  } else if (userRole === 'Recruiter') {
    return <RecruiterConsole />;
  } else {
    return <HiringManagerConsole />;
  }
}

// 1. SUPER ADMIN DASHBOARD (ADMIN CONSOLE)
function AdminConsole() {
  const adminStats = [
    { label: 'Active SaaS Users', value: '5', change: 'All Active', icon: UserCheck, color: 'text-blue-650 bg-blue-50/70 border-blue-100' },
    { label: 'Active Job Posts', value: '14', change: '+2 new today', icon: Briefcase, color: 'text-indigo-650 bg-indigo-50/70 border-indigo-100' },
    { label: 'Total Index Pool', value: '1,482', change: '+14.2% MoM', icon: Users, color: 'text-amber-650 bg-amber-50/70 border-amber-100' },
    { label: 'Sourcing Channels', value: '4', change: 'Optimal status', icon: Layers, color: 'text-emerald-650 bg-emerald-50/70 border-emerald-100' }
  ];

  const orgSummary = [
    { name: 'Engineering', lead: 'Dan Kowalski', headcount: 84, requisitions: 12 },
    { name: 'Product Design', lead: 'Chloe Laurent', headcount: 22, requisitions: 4 },
    { name: 'Product Management', lead: 'Sarah Jenkins (acting)', headcount: 14, requisitions: 3 },
    { name: 'Human Resources', lead: 'Prekshit Jain', headcount: 8, requisitions: 2 }
  ];

  const recentSecurityLogs = [
    { action: 'SaaS User Role Modified', user: 'Prekshit Jain', time: '10 mins ago', status: 'Success' },
    { action: 'Offer Package Compiled', user: 'David Mercer', time: '1 hour ago', status: 'Success' },
    { action: 'Security Login Attempt', user: 'Unknown IP', time: '10 hours ago', status: 'Blocked' }
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Admin Console</h1>
        <p className="text-slate-500 text-sm mt-1">Global system calibrations, SaaS user accounts setup, and platform audit records.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {adminStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="premium-card p-5 flex flex-col justify-between space-y-4"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-800 font-display">{stat.value}</h3>
                <p className="text-[10px] text-slate-450 mt-1 font-semibold">{stat.change}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Split Grids: Org Summary vs Security logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Org Summary */}
        <div className="lg:col-span-2 premium-card p-6">
          <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Organizational Overview</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3">Department</th>
                  <th className="pb-3">Division Lead</th>
                  <th className="pb-3 text-center">Headcount</th>
                  <th className="pb-3 text-right">Requisitions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {orgSummary.map(dept => (
                  <tr key={dept.name} className="hover:bg-slate-50/20">
                    <td className="py-3 font-bold text-slate-800">{dept.name}</td>
                    <td className="py-3 text-slate-500 font-medium">{dept.lead}</td>
                    <td className="py-3 text-center font-semibold text-slate-650">{dept.headcount}</td>
                    <td className="py-3 text-right font-bold text-brand-600">{dept.requisitions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Security logs & AI Insight */}
        <div className="space-y-6">
          {/* Security logs */}
          <div className="premium-card p-6 space-y-4">
            <h3 className="font-bold text-slate-800 font-display text-sm pb-2.5 border-b border-slate-50">Recent System Audits</h3>
            <div className="space-y-3.5 text-xs">
              {recentSecurityLogs.map((log, i) => (
                <div key={i} className="flex justify-between items-start text-slate-600 gap-2">
                  <div>
                    <p className="font-bold text-slate-800">{log.action}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">By {log.user} • {log.time}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    log.status === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// 2. RECRUITER DASHBOARD (RECRUITER CONSOLE)
function RecruiterConsole() {
  const [recentJobs, setRecentJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  const statsCards = [
    { label: 'Applications', value: '1,482', change: '+14.2%', isPositive: true, icon: FileText, color: 'text-blue-650 bg-blue-50/70 border-blue-100' },
    { label: 'Shortlisted', value: '412', change: '+8.4%', isPositive: true, icon: CheckCircle2, color: 'text-indigo-650 bg-indigo-50/70 border-indigo-100' },
    { label: 'Interviewed', value: '184', change: '+12.1%', isPositive: true, icon: Users, color: 'text-amber-650 bg-amber-50/70 border-amber-100' },
    { label: 'Offers', value: '38', change: '-2.4%', isPositive: false, icon: Briefcase, color: 'text-emerald-650 bg-emerald-50/70 border-emerald-100' },
    { label: 'Hiring Rate', value: '78.5%', change: '+4.3%', isPositive: true, icon: TrendingUp, color: 'text-violet-650 bg-violet-50/70 border-violet-100' },
  ];

  const recentCandidates = [
    { name: candidates[0].name, job: candidates[0].job, score: `${candidates[0].score}%`, date: 'Today, 10:14 AM', status: candidates[0].status, initial: candidates[0].avatarInitials, matchType: 'High' },
    { name: candidates[1].name, job: candidates[1].job, score: `${candidates[1].score}%`, date: 'Today, 09:30 AM', status: candidates[1].status, initial: candidates[1].avatarInitials, matchType: 'High' },
    { name: candidates[4].name, job: candidates[4].job, score: `${candidates[4].score}%`, date: 'Yesterday', status: candidates[4].status, initial: candidates[4].avatarInitials, matchType: 'High' },
    { name: candidates[10].name, job: candidates[10].job, score: `${candidates[10].score}%`, date: '2 days ago', status: candidates[10].status, initial: candidates[10].avatarInitials, matchType: 'Medium' }
  ];

  const applicantMapping = {
    'JOB001': 148,
    'JOB002': 92,
    'JOB003': 34,
    'JOB004': 64,
    'JOB005': 110
  };

  useEffect(() => {
    let active = true;
    apiFetchJSON('/api/v1/jobs')
      .then(res => {
        if (res.success && Array.isArray(res.data) && active) {
          const mapped = res.data.map(job => ({
            id: job.jobId,
            title: job.jobTitle,
            dept: job.departmentName,
            applicants: applicantMapping[job.jobId] || 0,
            status: job.status
          }));
          setRecentJobs(mapped);
        }
      })
      .catch(err => console.error('Failed to load dashboard jobs:', err))
      .finally(() => {
        if (active) setLoadingJobs(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Recruiter Console</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time indicators, matching metrics, and AI recommendations for your pipeline.</p>
        </div>
        <div className="flex items-center space-x-3.5">
          <button className="py-2.5 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold bg-white transition-all shadow-sm">
            Export Analytics
          </button>
          <button className="py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active">
            Post New Position
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {statsCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="premium-card p-5 flex flex-col justify-between space-y-4"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-slate-800 font-display">{stat.value}</h3>
                <div className="flex items-center text-[10px] font-bold">
                  {stat.isPositive ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-0.5 shrink-0" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-rose-500 mr-0.5 shrink-0" />
                  )}
                  <span className={stat.isPositive ? 'text-emerald-600' : 'text-rose-600'}>
                    {stat.change}
                  </span>
                  <span className="text-slate-405 ml-1 font-normal">this month</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Chart & AI suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 premium-card p-6">
          <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Hiring Pipeline Analytics</h3>
          <div className="space-y-4">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Engineering Pipeline</span>
                <span className="font-bold text-brand-650">148 Applications</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
                <div className="bg-brand-500 h-full" style={{ width: '45%' }} />
                <div className="bg-brand-300 h-full" style={{ width: '25%' }} />
                <div className="bg-indigo-400 h-full" style={{ width: '15%' }} />
              </div>
            </div>
            
            <div className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Design Pipeline</span>
                <span className="font-bold text-brand-650">92 Applications</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden flex">
                <div className="bg-brand-500 h-full" style={{ width: '38%' }} />
                <div className="bg-brand-300 h-full" style={{ width: '22%' }} />
                <div className="bg-indigo-400 h-full" style={{ width: '20%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="premium-card p-6 bg-gradient-to-br from-brand-950 to-slate-900 text-white relative overflow-hidden shadow-premium flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(12,141,233,0.18),transparent_50%)]" />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex h-9 w-9 bg-brand-500/20 border border-brand-400/30 rounded-xl items-center justify-center text-brand-350">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-white font-display text-base">AI Recruitment Advisory</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Automated screening suggestions.</p>
            </div>
            <div className="space-y-3.5 text-xs">
              <div className="p-3 bg-brand-900/50 rounded-xl border border-brand-800/20 flex items-start space-x-2.5">
                <TrendingUp className="h-4.5 w-4.5 text-brand-400 shrink-0 mt-0.5" />
                <div className="text-slate-300 text-[11px]">
                  <strong className="text-white block mb-0.5">Fast-track Match Candidate</strong>
                  {candidates[0].name} scored a {candidates[0].score}% skills match. Recommend scheduling.
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Candidates & Jobs split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 premium-card p-6">
          <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Recent Candidates</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3">Candidate</th>
                  <th className="pb-3">Applied Position</th>
                  <th className="pb-3 text-center">Match Rating</th>
                  <th className="pb-3 text-right">Workflow Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {recentCandidates.map(c => (
                  <tr key={c.name} className="hover:bg-slate-50/20">
                    <td className="py-3 font-bold">{c.name}</td>
                    <td className="py-3 text-slate-500 font-medium">{c.job}</td>
                    <td className="py-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold text-[10px]">
                        {c.score}
                      </span>
                    </td>
                    <td className="py-3 text-right text-slate-405 font-bold">{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="premium-card p-6">
          <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-4">Active Positions</h3>
          <div className="space-y-4">
            {loadingJobs ? (
              <div className="py-8 text-center flex flex-col items-center justify-center space-y-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-500"></div>
                <p className="text-[10px] text-slate-400">Loading positions...</p>
              </div>
            ) : recentJobs.length === 0 ? (
              <p className="text-center text-[10px] text-slate-400 py-6">No active vacancies listed.</p>
            ) : (
              recentJobs.map(job => (
                <div key={job.id} className="p-3 bg-slate-50/40 border border-slate-100 rounded-xl text-xs flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-800">{job.title}</h4>
                    <p className="text-[10px] text-slate-400">Dept: {job.dept}</p>
                  </div>
                  <span className="inline-block px-1.5 py-0.5 rounded bg-brand-50 text-brand-650 font-bold text-[10px]">
                    {job.applicants} applicants
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// 3. HIRING MANAGER DASHBOARD
function HiringManagerConsole() {
  const managerStats = [
    { label: 'Vacancies Lead', value: '3', change: 'All active roles', icon: Briefcase, color: 'text-blue-650 bg-blue-50/70 border-blue-100' },
    { label: 'Profiles to Review', value: '18', change: 'Need action', icon: UserCheck, color: 'text-indigo-650 bg-indigo-50/70 border-indigo-100' },
    { label: 'Interviews Scheduled', value: '6', change: 'Next 3 days', icon: Calendar, color: 'text-amber-650 bg-amber-50/70 border-amber-100' },
    { label: 'Evaluations Complete', value: '12', change: '92% completion rate', icon: ShieldCheck, color: 'text-emerald-650 bg-emerald-50/70 border-emerald-100' }
  ];

  const assignedJobs = [
    { title: 'Software Engineer', dept: 'Engineering', activeCandidates: 28, interviews: 3, stage: 'Technical Assessment' },
    { title: 'Data Analyst', dept: 'Data & Analytics', activeCandidates: 14, interviews: 2, stage: 'Panel Review' },
    { title: 'AI Engineer', dept: 'Engineering — AI/ML', activeCandidates: 12, interviews: 1, stage: 'Resume screening' }
  ];

  const managerInterviews = [
    { time: '10:00 AM', candidate: candidates[0].name, role: candidates[0].job, type: 'Google Meet' },
    { time: '02:00 PM', candidate: candidates[10].name, role: candidates[10].job, type: 'Google Meet' }
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Hiring Manager Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Review profiles, complete interview scorecards, and audit hiring panel actions.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {managerStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="premium-card p-5 flex flex-col justify-between space-y-4"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-800 font-display">{stat.value}</h3>
                <p className="text-[10px] text-slate-450 mt-1 font-semibold">{stat.change}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Assigned Pipelines vs Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Pipelines */}
        <div className="lg:col-span-2 premium-card p-6">
          <h3 className="font-bold text-slate-805 font-display text-base pb-3 border-b border-slate-50 mb-4">Your Requisitions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3">Vacancy Title</th>
                  <th className="pb-3 text-center">Active Candidates</th>
                  <th className="pb-3 text-center">Your Scheduled Interviews</th>
                  <th className="pb-3 text-right">Workflow Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {assignedJobs.map(job => (
                  <tr key={job.title} className="hover:bg-slate-50/20">
                    <td className="py-3 font-bold text-slate-800">{job.title}</td>
                    <td className="py-3 text-center font-medium text-slate-500">{job.activeCandidates}</td>
                    <td className="py-3 text-center font-semibold text-slate-650">{job.interviews}</td>
                    <td className="py-3 text-right font-bold text-brand-600">{job.stage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Schedule Agenda */}
        <div className="premium-card p-6 space-y-4">
          <h3 className="font-bold text-slate-800 font-display text-sm pb-2.5 border-b border-slate-50">Today's Agenda</h3>
          
          <div className="space-y-3.5 text-xs">
            {managerInterviews.map((meet, i) => (
              <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                <div className="flex justify-between items-start font-bold">
                  <span className="text-slate-800">{meet.candidate}</span>
                  <span className="text-[10px] text-brand-655 flex items-center font-mono"><Clock className="h-3 w-3 mr-0.5" />{meet.time}</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-normal">{meet.role}</p>
                <button className="w-full mt-1 py-1.5 px-3 bg-white hover:bg-slate-50 border border-slate-205 text-slate-700 font-bold rounded-lg text-[10px] flex items-center justify-center space-x-1">
                  <Video className="h-3.5 w-3.5" />
                  <span>Launch Virtual Meet</span>
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
