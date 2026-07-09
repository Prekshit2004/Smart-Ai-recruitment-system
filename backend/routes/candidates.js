const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// 5.2 Get Candidates (List and Search)
router.get('/', authenticateToken, (req, res) => {
  const { keyword, status, match } = req.query;
  let list = db.get('candidates');

  if (status) {
    list = list.filter(c => c.status.toLowerCase() === status.toLowerCase());
  }
  if (match) {
    list = list.filter(c => c.match.toLowerCase() === match.toLowerCase());
  }
  if (keyword) {
    list = list.filter(c => 
      c.name.toLowerCase().includes(keyword.toLowerCase()) || 
      c.skills.some(s => s.toLowerCase().includes(keyword.toLowerCase()))
    );
  }

  return res.status(200).json({
    success: true,
    message: 'Candidates retrieved successfully',
    data: list
  });
});

// 5.3 Get Candidate by ID
router.get('/:candidateId', authenticateToken, (req, res) => {
  const { candidateId } = req.params;
  const candidate = db.find('candidates', c => c.id === candidateId);

  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: 'Requested resource not found'
    });
  }

  return res.status(200).json({
    success: true,
    data: candidate
  });
});

// 5.1 Create Candidate
router.post('/', authenticateToken, requireRole(['Recruiter', 'HR Manager']), (req, res) => {
  const { firstName, lastName, email, phone, experience, job } = req.body;

  // Validation
  if (!firstName || !lastName || !email) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [
        { field: 'firstName', message: 'First name, last name, and email are mandatory.' }
      ]
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'email', message: 'Email address must follow RFC-compliant formatting.' }]
    });
  }

  // Check unique email
  const existingCandidate = db.find('candidates', c => c.email.toLowerCase() === email.toLowerCase());
  if (existingCandidate) {
    return res.status(409).json({
      success: false,
      message: 'Resource conflict: A candidate with this email address already exists.'
    });
  }

  // Create record
  const allCandidates = db.get('candidates');
  const count = allCandidates.length + 1;
  const candidateId = `CAN${String(count).padStart(3, '0')}`;

  const newCandidate = {
    id: candidateId,
    name: `${firstName} ${lastName}`,
    email,
    phone: phone || '+91-0000000000',
    location: 'Remote',
    education: 'B.S. in Computer Science',
    experience: `${experience || 1} years`,
    role: 'Software Engineer',
    job: job || 'Senior Full Stack Engineer',
    skills: ['JavaScript', 'HTML', 'CSS'],
    projects: ['Personal Portfolio Site'],
    certifications: ['Basic Professional Course'],
    achievements: ['Completed recruitment onboarding portal'],
    score: 75,
    status: 'Applied',
    match: 'Medium',
    avatarInitials: `${firstName[0] || 'C'}${lastName[0] || 'C'}`,
    summary: 'Proactive developer seeking professional engagement.',
    atsScore: 75,
    recommendation: 'Moderate Fit',
    recommendationReasoning: 'New applicant requiring standard initial screening process.',
    strengths: 'Eager to contribute, solid programming fundamentals.',
    weaknesses: 'Requires cloud containerization and scaling development experience.',
    missingSkills: 'Docker, Kubernetes, AWS'
  };

  db.insert('candidates', newCandidate);

  return res.status(201).json({
    success: true,
    message: 'Candidate created successfully',
    data: {
      candidateId
    }
  });
});

// 5.4 Update Candidate
router.put('/:candidateId', authenticateToken, requireRole(['Recruiter', 'HR Manager']), (req, res) => {
  const { candidateId } = req.params;
  const updates = req.body;

  const candidate = db.find('candidates', c => c.id === candidateId);
  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: 'Requested candidate not found'
    });
  }

  // Format update key name
  const updated = db.update('candidates', 'id', candidateId, updates);

  return res.status(200).json({
    success: true,
    message: 'Candidate updated successfully',
    data: updated
  });
});

// 5.5 Delete Candidate
router.delete('/:candidateId', authenticateToken, requireRole(['HR Manager']), (req, res) => {
  const { candidateId } = req.params;

  const candidate = db.find('candidates', c => c.id === candidateId);
  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: 'Requested candidate not found'
    });
  }

  db.delete('candidates', 'id', candidateId);

  return res.status(200).json({
    success: true,
    message: 'Candidate deleted successfully'
  });
});

module.exports = router;
