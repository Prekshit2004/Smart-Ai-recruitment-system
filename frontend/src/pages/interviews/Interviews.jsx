import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video, Users, User, Plus, Search, CheckCircle2, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiFetchJSON } from '../../utils/api';
import Button from '../../components/ui/Button';

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  
  // Form States
  const [selectedCandidateId, setSelectedCandidateId] = useState('');
  const [selectedJobId, setSelectedJobId] = useState('');
  const [interviewType, setInterviewType] = useState('Technical');
  const [meetingPlatform, setMeetingPlatform] = useState('Google Meet');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [selectedInterviewerIds, setSelectedInterviewerIds] = useState(['USR003']);
  
  const [submitting, setSubmitting] = useState(false);
  const [schedulerSuccess, setSchedulerSuccess] = useState(false);
  const [schedulerError, setSchedulerError] = useState('');

  const interviewersList = [
    { id: 'USR003', name: 'Prekshit Jain', role: 'Admin' },
    { id: 'USR002', name: 'Dan Kowalski', role: 'Hiring Manager' },
    { id: 'USR001', name: 'Emily Rose', role: 'Recruiter' }
  ];

  // Fetch interviews from backend
  const loadData = async () => {
    try {
      setLoading(true);
      const data = await apiFetchJSON('/api/v1/interviews');
      if (data.success) {
        setInterviews(data.data);
      } else {
        throw new Error(data.message || 'Failed to retrieve interviews');
      }
      
      // Load candidates & jobs for the scheduling dropdowns
      const candidatesData = await apiFetchJSON('/api/v1/candidates');
      if (candidatesData.success) {
        setCandidates(candidatesData.data);
      }
      
      const jobsData = await apiFetchJSON('/api/v1/jobs');
      if (jobsData.success) {
        setJobs(jobsData.data);
      }
      
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInterviewerToggle = (id) => {
    if (selectedInterviewerIds.includes(id)) {
      if (selectedInterviewerIds.length > 1) {
        setSelectedInterviewerIds(prev => prev.filter(i => i !== id));
      }
    } else {
      setSelectedInterviewerIds(prev => [...prev, id]);
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSchedulerError('');
    setSchedulerSuccess(false);

    try {
      const scheduledDateTime = new Date(`${scheduledDate}T${scheduledTime}`).toISOString();
      const payload = {
        applicationId: `APP_${selectedCandidateId || 'E01'}`,
        candidateId: selectedCandidateId,
        jobId: selectedJobId,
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
        // Reload interview list to show newly added interview
        await loadData();
        setTimeout(() => {
          setShowModal(false);
          setSchedulerSuccess(false);
          // Reset form fields
          setSelectedCandidateId('');
          setSelectedJobId('');
          setScheduledDate('');
          setScheduledTime('');
          setSelectedInterviewerIds(['USR003']);
        }, 1500);
      }
    } catch (err) {
      setSchedulerError(err.message || 'Error occurred while scheduling interview.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Interview Scheduler</h1>
          <p className="text-slate-500 text-sm mt-1">Manage scheduled calendar slots, link video meetings, and track interviewer feedback.</p>
        </div>
        <button 
          onClick={() => {
            // Set defaults when opening modal
            if (candidates.length > 0 && !selectedCandidateId) setSelectedCandidateId(candidates[0].id);
            if (jobs.length > 0 && !selectedJobId) setSelectedJobId(jobs[0].jobId);
            setShowModal(true);
          }}
          className="py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active flex items-center justify-center space-x-1.5 self-start md:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Interview</span>
        </button>
      </div>

      {error && (
        <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && interviews.length === 0 ? (
        <div className="text-center py-12 text-slate-400 font-medium text-xs">
          Loading interviews list...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Columns: Scheduled Meetings */}
          <div className="lg:col-span-2 space-y-6">
            <div className="premium-card p-6">
              <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50 mb-6">Upcoming Agenda</h3>

              <div className="space-y-4">
                {interviews.length === 0 ? (
                  <p className="text-slate-400 text-xs py-4 text-center">No scheduled interviews found.</p>
                ) : (
                  interviews.map((meeting, i) => {
                    const parsedDate = new Date(meeting.scheduledDateTime);
                    const formattedDate = parsedDate.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    });
                    const formattedTime = parsedDate.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit'
                    });

                    return (
                      <motion.div
                        key={meeting.interviewId || meeting.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                        className="p-4 rounded-xl border border-slate-100 bg-slate-50/25 hover:bg-slate-50 hover:border-slate-200 transition-all flex flex-col md:flex-row justify-between gap-4 text-xs"
                      >
                        <div className="space-y-3 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              meeting.status === 'Completed' 
                                ? 'bg-emerald-50 text-emerald-600' 
                                : meeting.status === 'Scheduled'
                                ? 'bg-blue-50 text-blue-600'
                                : 'bg-amber-50 text-amber-600'
                            }`}>
                              {meeting.status}
                            </span>
                            <span className="font-semibold text-slate-400">{meeting.jobTitle}</span>
                          </div>

                          <h4 className="font-bold text-slate-800 text-sm">{meeting.interviewType} Call with {meeting.candidateName}</h4>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-500">
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
                              <span>{formattedDate} at {formattedTime}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-slate-400 shrink-0" />
                              <span className="truncate">Interviewer: {meeting.interviewerNames ? meeting.interviewerNames.join(' & ') : 'None assigned'}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center md:justify-end shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100/60">
                          <button className="py-2 px-3 bg-brand-50 hover:bg-brand-100 text-brand-650 rounded-input font-semibold flex items-center space-x-1.5 transition-colors">
                            <Video className="h-3.5 w-3.5" />
                            <span>{meeting.meetingPlatform || 'Join Meeting'}</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Right 1 Column: Calendar Integrations */}
          <div className="space-y-6">
            <div className="premium-card p-6 space-y-4">
              <h3 className="font-bold text-slate-855 font-display text-base pb-3 border-b border-slate-50">Calendar Integrations</h3>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between p-3.5 bg-slate-50/50 rounded-xl border border-slate-100">
                  <div className="flex items-center space-x-2.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    <span className="font-semibold text-slate-700">Google Calendar</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Connected
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-slate-50/50 rounded-xl border border-slate-100">
                  <div className="flex items-center space-x-2.5">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    <span className="font-semibold text-slate-700">Microsoft Outlook</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    Disconnected
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Schedule Interview Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black z-30"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-white rounded-card border border-slate-100 shadow-2xl p-6 z-40 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <h3 className="font-bold text-slate-850 font-display text-base">Schedule New Interview</h3>
                <button onClick={() => setShowModal(false)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg">
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {schedulerSuccess ? (
                <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Interview scheduled successfully & invitations sent!</span>
                </div>
              ) : (
                <form onSubmit={handleScheduleSubmit} className="space-y-4">
                  {schedulerError && (
                    <div className="flex items-center space-x-2 p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{schedulerError}</span>
                    </div>
                  )}

                  {/* Candidate Selection */}
                  <div className="space-y-1.5 text-xs">
                    <label className="font-semibold text-slate-650" htmlFor="candidate-select">Select Candidate</label>
                    <select
                      id="candidate-select"
                      required
                      value={selectedCandidateId}
                      onChange={(e) => setSelectedCandidateId(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                    >
                      <option value="" disabled>Select a Candidate</option>
                      {candidates.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.job})</option>
                      ))}
                    </select>
                  </div>

                  {/* Job Selection */}
                  <div className="space-y-1.5 text-xs">
                    <label className="font-semibold text-slate-650" htmlFor="job-select">Select Job Position</label>
                    <select
                      id="job-select"
                      required
                      value={selectedJobId}
                      onChange={(e) => setSelectedJobId(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                    >
                      <option value="" disabled>Select a Job</option>
                      {jobs.map(j => (
                        <option key={j.jobId} value={j.jobId}>{j.jobTitle}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Date */}
                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="meet-date">Select Date</label>
                      <input
                        id="meet-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      />
                    </div>

                    {/* Time */}
                    <div className="space-y-1.5 text-xs">
                      <label className="font-semibold text-slate-650" htmlFor="meet-time">Time Slot</label>
                      <input
                        id="meet-time"
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Interview Type */}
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

                    {/* Meeting Platform */}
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

                  {/* Interviewer Selection Checkboxes */}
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

                  {/* Actions */}
                  <div className="flex justify-end space-x-2.5 pt-4 border-t border-slate-50">
                    <Button variant="outline" size="sm" onClick={() => setShowModal(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm" isLoading={submitting}>
                      Schedule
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
