import React, { useState, useEffect } from 'react';
import { FileText, User, Star, CheckCircle, HelpCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiFetchJSON } from '../../utils/api';

export default function InterviewFeedback() {
  const [feedbackLogs, setFeedbackLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadFeedback = async () => {
    try {
      setLoading(true);
      const data = await apiFetchJSON('/api/v1/interviews');
      if (data.success) {
        // Filter interviews that have feedback details submitted
        const completed = data.data.filter(meeting => meeting.status === 'Completed' || meeting.feedback);
        
        // Map backend objects to UI structure
        const mappedLogs = completed.map(meeting => {
          const fb = meeting.feedback || {};
          const tech = fb.technicalScore || 0;
          const comm = fb.communicationScore || 0;
          const prob = fb.problemSolvingScore || 0;
          
          // Calculate rating out of 5 based on 10-point scale average
          const avgTenScale = (tech + comm + prob) / 3;
          const ratingOutofFive = (avgTenScale / 2).toFixed(1);
          
          return {
            interviewId: meeting.interviewId,
            candidate: meeting.candidateName,
            role: meeting.jobTitle,
            interviewer: meeting.interviewerNames ? meeting.interviewerNames.join(' & ') : 'Unknown Interviewer',
            rating: `${ratingOutofFive}/5`,
            verdict: fb.recommendation ? fb.recommendation.toUpperCase() : 'NO DECISION',
            comments: fb.comments || 'No comment summary logged.',
            detailedScores: {
              Technical: tech,
              Communication: comm,
              'Problem Solving': prob
            }
          };
        });
        
        setFeedbackLogs(mappedLogs);
      } else {
        throw new Error(data.message || 'Failed to retrieve feedback logs');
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
    loadFeedback();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Interviewer Feedback Scorecards</h1>
        <p className="text-slate-500 text-sm mt-1">Review candidate performance evaluations, scoring parameters, and hiring manager logs.</p>
      </div>

      {error && (
        <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-slate-400 text-xs font-medium">
          Loading feedback logs...
        </div>
      ) : (
        <div className="space-y-6">
          {feedbackLogs.length === 0 ? (
            <p className="text-center py-12 text-slate-400 text-xs">No feedback scorecards found.</p>
          ) : (
            feedbackLogs.map((log, i) => (
              <motion.div
                key={log.interviewId || i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                className="premium-card p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-50 gap-2">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 bg-brand-50 text-brand-650 rounded-xl flex items-center justify-center shrink-0 font-bold">
                      {log.candidate.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-805 text-sm">{log.candidate}</h3>
                      <p className="text-[10px] text-slate-400 font-semibold">{log.role} • Scorecard by {log.interviewer}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 self-start sm:self-auto text-xs">
                    <span className="font-bold text-slate-700 flex items-center">
                      <Star className="h-4 w-4 text-amber-500 mr-1 fill-amber-500" />
                      {log.rating}
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase tracking-wider border ${
                      log.verdict.includes('REJECT')
                        ? 'bg-rose-50 border-rose-100 text-rose-600'
                        : log.verdict.includes('PROCEED') || log.verdict.includes('HIRE')
                        ? 'bg-emerald-50 border-emerald-100 text-emerald-600'
                        : 'bg-amber-50 border-amber-100 text-amber-600'
                    }`}>
                      {log.verdict}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Detailed Scores */}
                  <div className="bg-slate-50/25 p-3.5 rounded-xl border border-slate-100/50 space-y-2">
                    <p className="font-semibold text-slate-750">Score breakdown (out of 10):</p>
                    <div className="grid grid-cols-3 gap-2 text-[10px] text-slate-550 text-center">
                      <div className="p-2 bg-white rounded-lg border border-slate-100">
                        <span className="block font-bold text-slate-700 text-xs">{log.detailedScores.Technical}</span>
                        <span>Technical</span>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-slate-100">
                        <span className="block font-bold text-slate-700 text-xs">{log.detailedScores.Communication}</span>
                        <span>Comm.</span>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-slate-100">
                        <span className="block font-bold text-slate-700 text-xs">{log.detailedScores.ProblemSolving || log.detailedScores['Problem Solving']}</span>
                        <span>Problem Solv.</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary comments */}
                  <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3.5 rounded-xl border border-slate-100/50">
                    <p className="font-semibold text-slate-700 mb-1">Interviewer Summary Comments:</p>
                    <p className="text-slate-550">{log.comments}</p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
