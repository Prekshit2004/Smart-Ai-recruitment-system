import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Users, 
  Search, 
  Filter, 
  Sparkles, 
  ChevronRight, 
  Download, 
  Eye, 
  Calendar, 
  Trash2, 
  FileText, 
  Check, 
  X,
  Clock,
  UserPlus,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { candidates as mockCandidates } from '../../data/candidates';
import { apiFetchJSON } from '../../utils/api';

export default function Candidates() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('All Stages');
  const [selectedScore, setSelectedScore] = useState('All Match Scores');

  // Candidate Pool State
  const [candidates, setCandidates] = useState(mockCandidates);

  // Modal State for quick interview scheduler
  const [schedulingCandidate, setSchedulingCandidate] = useState(null);
  const [meetDate, setMeetDate] = useState('');
  const [meetTime, setMeetTime] = useState('');
  const [interviewType, setInterviewType] = useState('Technical');
  const [meetingPlatform, setMeetingPlatform] = useState('Google Meet');
  const [selectedInterviewerIds, setSelectedInterviewerIds] = useState(['USR003']);
  
  const [schedulerSuccess, setSchedulerSuccess] = useState(false);
  const [schedulerError, setSchedulerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const interviewersList = [
    { id: 'USR003', name: 'Prekshit Jain', role: 'Admin' },
    { id: 'USR002', name: 'Dan Kowalski', role: 'Hiring Manager' },
    { id: 'USR001', name: 'Emily Rose', role: 'Recruiter' }
  ];

  // Archive / Delete candidate
  const handleArchive = (id) => {
    if (window.confirm('Are you sure you want to archive this candidate? Their application history will be saved in reports.')) {
      setCandidates(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleInterviewerToggle = (id) => {
    if (selectedInterviewerIds.includes(id)) {
      if (selectedInterviewerIds.length > 1) {
        setSelectedInterviewerIds(prev => prev.filter(i => i !== id));
      }
    } else {
      setSelectedInterviewerIds(prev => [...prev, id]);
    }
  };

  // Schedule trigger
  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSchedulerError('');
    setSchedulerSuccess(false);

    try {
      const scheduledDateTime = new Date(`${meetDate}T${meetTime}`).toISOString();
      const jobMapping = {
        'Software Engineer': 'JOB001',
        'Data Analyst': 'JOB002',
        'Product Manager': 'JOB003',
        'AI Engineer': 'JOB004',
        'Business Analyst': 'JOB005'
      };
      const jobId = jobMapping[schedulingCandidate.job] || 'JOB001';

      const payload = {
        applicationId: `APP_${schedulingCandidate.id}`,
        candidateId: schedulingCandidate.id,
        jobId,
        interviewType,
        interviewerIds: selectedInterviewerIds,
        scheduledDateTime,
        meetingPlatform
      };

      const res = await apiFetchJSON('/api/v1/interviews', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success) {
        setSchedulerSuccess(true);
        setTimeout(() => {
          setSchedulerSuccess(false);
          setSchedulingCandidate(null);
          setMeetDate('');
          setMeetTime('');
          setInterviewType('Technical');
          setMeetingPlatform('Google Meet');
          setSelectedInterviewerIds(['USR003']);
        }, 1500);
      }
    } catch (err) {
      setSchedulerError(err.message || 'Error occurred while scheduling interview.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter Logic
  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          candidate.job.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesStage = selectedStage === 'All Stages' || candidate.status === selectedStage;
    
    let matchesScore = true;
    if (selectedScore === 'High (> 90%)') {
      matchesScore = candidate.score >= 90;
    } else if (selectedScore === 'Medium (80-89%)') {
      matchesScore = candidate.score >= 80 && candidate.score < 90;
    } else if (selectedScore === 'Lower (< 80%)') {
      matchesScore = candidate.score < 80;
    }

    return matchesSearch && matchesStage && matchesScore;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Candidates Pool</h1>
          <p className="text-slate-500 text-sm mt-1">Review profiles, check AI compatibility indexes, and manage scheduled interviews.</p>
        </div>
        <div className="flex items-center space-x-3.5 self-start md:self-auto">
          <Link 
            to="/resumes/upload" 
            className="py-2.5 px-4 bg-brand-50 hover:bg-brand-100 text-brand-650 rounded-input text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all bg-white"
          >
            <UserPlus className="h-4 w-4" />
            <span>Upload Resumes</span>
          </Link>
          <button className="py-2.5 px-4 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all shadow-sm">
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="premium-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidates by name, email, position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:border-brand-400 transition-all"
          />
        </div>
        
        <div className="flex items-center space-x-3 flex-wrap gap-y-2 md:gap-y-0">
          <select 
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)}
            className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-650 rounded-input text-xs font-semibold focus-ring bg-white"
          >
            <option>All Stages</option>
            <option>Applied</option>
            <option>Screening</option>
            <option>Technical Assessment</option>
            <option>Technical Interview</option>
            <option>Hiring Manager Review</option>
            <option>Offer Stage</option>
          </select>
          
          <select 
            value={selectedScore}
            onChange={(e) => setSelectedScore(e.target.value)}
            className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-650 rounded-input text-xs font-semibold focus-ring bg-white"
          >
            <option>All Match Scores</option>
            <option>High (&gt; 90%)</option>
            <option>Medium (80-89%)</option>
            <option>Lower (&lt; 80%)</option>
          </select>
        </div>
      </div>

      {/* Candidates List Table */}
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Candidate</th>
                <th className="py-4 px-6">Position Applied</th>
                <th className="py-4 px-6 text-center">AI Fit Rating</th>
                <th className="py-4 px-6">Current Stage</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
              <AnimatePresence>
                {filteredCandidates.map((candidate, i) => (
                  <motion.tr
                    key={candidate.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="hover:bg-slate-50/40 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3.5">
                        <div className="h-9 w-9 rounded-xl bg-brand-50 text-brand-650 font-bold flex items-center justify-center shrink-0 border border-brand-100/30">
                          {candidate.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 hover:text-brand-500 transition-colors">
                            <Link to={`/candidates/${candidate.id}`}>{candidate.name}</Link>
                          </h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">{candidate.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-650">{candidate.job}</td>
                    
                    {/* AI Score Badge */}
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                        candidate.score >= 90 ? 'bg-emerald-50 text-emerald-650 border border-emerald-100' : 'bg-amber-50 text-amber-650 border border-amber-100'
                      }`}>
                        <Sparkles className="h-3 w-3 mr-1 shrink-0" />
                        {candidate.score}% Match
                      </span>
                    </td>
                    
                    {/* Stage status */}
                    <td className="py-4 px-6 font-semibold text-slate-500">{candidate.status}</td>
                    
                    {/* Action buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={`/resumes/analyse?id=${candidate.id}`}
                          className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-brand-600 rounded-lg transition-colors bg-white"
                          title="View AI Analysis report"
                        >
                          <FileText className="h-3.5 w-3.5" />
                        </Link>
                        
                        <button 
                          onClick={() => setSchedulingCandidate(candidate)}
                          className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-brand-600 rounded-lg transition-colors bg-white"
                          title="Schedule interview slot"
                        >
                          <Calendar className="h-3.5 w-3.5" />
                        </button>

                        <button 
                          onClick={() => handleArchive(candidate.id)}
                          className="p-1.5 border border-slate-200 hover:bg-red-50 text-slate-500 hover:text-red-500 rounded-lg transition-colors bg-white"
                          title="Archive profile"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {filteredCandidates.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-400 font-medium">
                    No candidates found matching the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Scheduler Dialog Modal */}
      <AnimatePresence>
        {schedulingCandidate && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSchedulingCandidate(null)}
              className="fixed inset-0 bg-black z-30"
            />
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-white rounded-card border border-slate-100 shadow-2xl p-6 z-40 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <h3 className="font-bold text-slate-850 font-display text-sm">Schedule Technical Interview</h3>
                <button onClick={() => setSchedulingCandidate(null)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg">
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {schedulerSuccess ? (
                <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Interview scheduled & invitations sync'd!</span>
                </div>
              ) : (
                <form onSubmit={handleScheduleSubmit} className="space-y-4">
                  {schedulerError && (
                    <div className="flex items-center space-x-2 p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{schedulerError}</span>
                    </div>
                  )}

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                    <p className="font-semibold text-slate-800">Candidate: {schedulingCandidate.name}</p>
                    <p className="text-slate-500 mt-0.5">Applied For: {schedulingCandidate.job}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="meet-date">Select Date</label>
                      <input
                        id="meet-date"
                        type="date"
                        required
                        value={meetDate}
                        onChange={(e) => setMeetDate(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      />
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="meet-time">Time Slot</label>
                      <input
                        id="meet-time"
                        type="time"
                        required
                        value={meetTime}
                        onChange={(e) => setMeetTime(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="type-select">Interview Type</label>
                      <select
                        id="type-select"
                        required
                        value={interviewType}
                        onChange={(e) => setInterviewType(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      >
                        <option value="HR Screen">HR Screen</option>
                        <option value="Technical">Technical Assessment</option>
                        <option value="System Design">System Design</option>
                        <option value="Behavioral">Behavioral</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="platform-select">Platform</label>
                      <select
                        id="platform-select"
                        required
                        value={meetingPlatform}
                        onChange={(e) => setMeetingPlatform(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      >
                        <option value="Google Meet">Google Meet</option>
                        <option value="Teams Meeting">Microsoft Teams</option>
                        <option value="Zoom">Zoom</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-semibold text-slate-650 block">Select Interviewers</label>
                    <div className="space-y-2 pt-1">
                      {interviewersList.map(interviewer => (
                        <label key={interviewer.id} className="flex items-center space-x-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedInterviewerIds.includes(interviewer.id)}
                            onChange={() => handleInterviewerToggle(interviewer.id)}
                            className="rounded text-brand-500 focus:ring-brand-400 h-4 w-4 border-slate-350"
                          />
                          <span className="text-slate-700 font-medium">{interviewer.name} ({interviewer.role})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2.5 pt-4 border-t border-slate-50">
                    <Button variant="outline" size="sm" onClick={() => setSchedulingCandidate(null)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
                      Send Invitation
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
