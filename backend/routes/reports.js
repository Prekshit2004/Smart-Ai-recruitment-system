const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// 9.1 Recruitment Report Logs
router.get('/recruitment', authenticateToken, requireRole(['HR Manager', 'Organization Administrator']), (req, res) => {
  const candidates = db.get('candidates');
  const reports = candidates.map(c => ({
    candidateName: c.name,
    email: c.email,
    appliedJob: c.job,
    source: 'LinkedIn Synced',
    score: c.score,
    recommendation: c.recommendation,
    status: c.status
  }));

  return res.status(200).json({
    success: true,
    data: reports
  });
});

// 9.2 Offer Audit Reports
router.get('/offers', authenticateToken, requireRole(['HR Manager', 'Organization Administrator']), (req, res) => {
  const candidates = db.get('candidates');
  const offersList = candidates
    .filter(c => c.status === 'Offer Stage' || c.recommendation.toLowerCase().includes('strong'))
    .map((c, idx) => ({
      candidate: c.name,
      role: c.job,
      salary: `$${140000 + (idx * 5000)}`,
      equity: `${8000 + (idx * 500)} ISOs`,
      status: idx === 0 ? 'Pending Review' : 'Accepted',
      date: '2026-07-06'
    }));

  return res.status(200).json({
    success: true,
    data: offersList
  });
});

// 9.3 Interview Outcomes Reports
router.get('/interviews', authenticateToken, requireRole(['HR Manager', 'Organization Administrator']), (req, res) => {
  const interviews = db.get('interviews');
  const outcomes = interviews.map(i => ({
    interviewId: i.interviewId,
    candidateName: i.candidateName,
    jobTitle: i.jobTitle,
    interviewType: i.interviewType,
    scheduledDateTime: i.scheduledDateTime,
    status: i.status,
    verdict: i.feedback ? i.feedback.recommendation : 'Pending Outcome'
  }));

  return res.status(200).json({
    success: true,
    data: outcomes
  });
});

module.exports = router;
