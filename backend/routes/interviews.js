const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// GET all interviews
router.get('/', authenticateToken, (req, res) => {
  const interviews = db.get('interviews');
  return res.status(200).json({
    success: true,
    data: interviews
  });
});

// 6.1 Schedule Interview
router.post('/', authenticateToken, requireRole(['Recruiter', 'Hiring Manager', 'Organization Administrator']), (req, res) => {
  const { applicationId, candidateId, jobId, interviewType, interviewerIds, scheduledDateTime, meetingPlatform } = req.body;

  // Validation
  if (!applicationId || !interviewType || !interviewerIds || !scheduledDateTime) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed: Required fields cannot be empty.'
    });
  }

  // Interview time must be in the future
  const schedTime = new Date(scheduledDateTime);
  if (isNaN(schedTime.getTime()) || schedTime <= new Date()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'scheduledDateTime', message: 'Interview time must be in the future.' }]
    });
  }

  // Resolve candidate details
  const candidate = db.find('candidates', c => c.id === candidateId || c.id === 'E01');
  const job = db.find('jobs', j => j.jobId === jobId || j.jobId === 'JOB001');

  // Verify interviewers are valid users
  const users = db.get('users');
  const interviewerNames = [];
  for (const id of interviewerIds) {
    const user = users.find(u => u.userId === id);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: `Validation failed: Interviewer with ID ${id} is not a valid active user.`
      });
    }
    interviewerNames.push(user.name);
  }

  // Check conflicts (simulated)
  const interviews = db.get('interviews');
  const conflict = interviews.find(i => 
    i.scheduledDateTime === scheduledDateTime && 
    i.interviewerIds.some(id => interviewerIds.includes(id))
  );

  if (conflict) {
    return res.status(409).json({
      success: false,
      message: 'Schedule conflict: One of the selected interviewers is already booked at this time.'
    });
  }

  const interviewId = `INT${String(interviews.length + 1).padStart(3, '0')}`;

  const newInterview = {
    interviewId,
    applicationId,
    candidateId: candidate ? candidate.id : 'E01',
    candidateName: candidate ? candidate.name : 'Unknown Candidate',
    jobId: job ? job.jobId : 'JOB001',
    jobTitle: job ? job.jobTitle : 'Software Engineer',
    interviewType,
    interviewerIds,
    interviewerNames,
    scheduledDateTime,
    meetingPlatform: meetingPlatform || 'Google Meet',
    status: 'Scheduled'
  };

  db.insert('interviews', newInterview);

  return res.status(201).json({
    success: true,
    message: 'Interview scheduled successfully',
    data: {
      interviewId,
      status: 'Scheduled'
    }
  });
});

// 7.1 Submit Feedback
router.post('/:interviewId/feedback', authenticateToken, requireRole(['Hiring Manager', 'Recruiter', 'Organization Administrator']), (req, res) => {
  const { interviewId } = req.params;
  const { technicalScore, communicationScore, problemSolvingScore, comments, recommendation } = req.body;

  // Validation
  if (technicalScore === undefined || communicationScore === undefined || problemSolvingScore === undefined || !comments || !recommendation) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed: Scorecard details and recommendation are mandatory.'
    });
  }

  // Score boundaries (1 - 10)
  const scores = [technicalScore, communicationScore, problemSolvingScore];
  if (scores.some(s => typeof s !== 'number' || s < 1 || s > 10)) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed: Scores must be integers between 1 and 10.'
    });
  }

  const interview = db.find('interviews', i => i.interviewId === interviewId);
  if (!interview) {
    return res.status(404).json({
      success: false,
      message: 'Requested interview not found.'
    });
  }

  // Update status and save feedback
  const feedbackData = {
    technicalScore,
    communicationScore,
    problemSolvingScore,
    comments,
    recommendation
  };

  db.update('interviews', 'interviewId', interviewId, {
    status: 'Completed',
    feedback: feedbackData
  });

  // Automatically sync candidate status in pool based on recommendation
  let syncStatus = 'Hiring Manager Review';
  if (recommendation === 'Proceed') syncStatus = 'Offer Stage';
  if (recommendation === 'Reject') syncStatus = 'Rejected';
  
  db.update('candidates', 'id', interview.candidateId, { status: syncStatus });

  return res.status(200).json({
    success: true,
    message: 'Feedback submitted successfully.'
  });
});

module.exports = router;
