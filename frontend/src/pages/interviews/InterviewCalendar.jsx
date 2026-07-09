import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video, User, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiFetchJSON } from '../../utils/api';

export default function InterviewCalendar() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date('2026-07-08')); // Set to seeded data's base date

  const loadInterviews = async () => {
    try {
      setLoading(true);
      const data = await apiFetchJSON('/api/v1/interviews');
      if (data.success) {
        setInterviews(data.data);
      } else {
        throw new Error(data.message || 'Failed to retrieve interviews');
      }
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load interviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInterviews();
  }, []);

  const handlePrevDay = () => {
    const prev = new Date(currentDate);
    prev.setDate(prev.getDate() - 1);
    setCurrentDate(prev);
  };

  const handleNextDay = () => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + 1);
    setCurrentDate(next);
  };

  const formattedSelectedDate = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  // Filter interviews for the selected date
  const filteredInterviews = interviews.filter(meeting => {
    const meetDate = new Date(meeting.scheduledDateTime);
    return meetDate.toDateString() === currentDate.toDateString();
  });

  // Sort by time
  const sortedInterviews = [...filteredInterviews].sort((a, b) => {
    return new Date(a.scheduledDateTime) - new Date(b.scheduledDateTime);
  });

  return (
    <div className="space-y-8">
      {/* Title & Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Interview Calendar</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor daily schedules, calendar syncing checkpoints, and virtual meet links.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-input p-1 self-start sm:self-auto shadow-sm">
          <button 
            onClick={handlePrevDay} 
            className="p-1.5 hover:bg-slate-50 rounded text-slate-550 transition-colors"
            title="Previous Day"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-semibold px-2 min-w-28 text-center">{formattedSelectedDate}</span>
          <button 
            onClick={handleNextDay} 
            className="p-1.5 hover:bg-slate-50 rounded text-slate-550 transition-colors"
            title="Next Day"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Timeline Panel (2 Cols wide) */}
        <div className="lg:col-span-2 premium-card p-6 space-y-6">
          <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Today's Slots</h3>

          {loading ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              Loading calendar slots...
            </div>
          ) : sortedInterviews.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No interviews scheduled for this date.
            </div>
          ) : (
            <div className="space-y-4 text-xs text-slate-650">
              {sortedInterviews.map((item, idx) => {
                const formattedTime = new Date(item.scheduledDateTime).toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit'
                });

                return (
                  <motion.div 
                    key={item.interviewId || idx} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.35 }}
                    className="flex p-4 rounded-xl bg-slate-50/40 border border-slate-100 items-center justify-between gap-4"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="font-bold text-brand-650 shrink-0 text-right w-16">
                        {formattedTime}
                      </div>
                      <div className="h-6 border-l border-slate-200" />
                      <div>
                        <h4 className="font-bold text-slate-800">{item.candidateName} ({item.jobTitle})</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Interviewer: {item.interviewerNames ? item.interviewerNames.join(' & ') : 'None assigned'}</p>
                      </div>
                    </div>

                    <button className="py-1.5 px-3 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-input font-semibold flex items-center space-x-1 transition-all">
                      <Video className="h-3.5 w-3.5" />
                      <span>{item.meetingPlatform || 'Launch Meet'}</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sync Summary Card (1 Col wide) */}
        <div className="premium-card p-6 space-y-4 h-fit">
          <h3 className="font-bold text-slate-855 font-display text-sm pb-2.5 border-b border-slate-50">Sync Checkpoints</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            All interviews are synchronized with GSuite / Google Calendar endpoints and MS Exchange systems automatically.
          </p>
        </div>
      </div>
    </div>
  );
}
