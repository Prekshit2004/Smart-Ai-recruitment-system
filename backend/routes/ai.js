const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// 8.1 Generate Job Description
router.post('/job-description', authenticateToken, requireRole(['Recruiter', 'HR Manager']), (req, res) => {
  const { jobTitle, experience, skills } = req.body;

  if (!jobTitle) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed: jobTitle is required.'
    });
  }

  const skillsList = skills && Array.isArray(skills) ? skills.join(', ') : 'Software Engineering tools';

  const jobDescription = `### 💼 Position Post: ${jobTitle}
*   **Department:** Engineering / Product Development
*   **Experience Level:** ${experience || 3}+ Years (Target Level L2/L3)
*   **Work Location:** San Francisco / Hybrid

#### 🚀 Key Responsibilities:
*   Collaborate with design and product counterparts to design high-throughput features.
*   Enforce writing strict unit tests and maintaining CI/CD integration pipelines.
*   Refactor legacy architectures towards highly decoupled microservices.

#### 🛠️ Candidate Core Requirements:
*   Proved track record with engineering frameworks: ${skillsList}.
*   Excellent database indexing and caching optimization capability.
*   Strong alignment with modern software development life cycles (Git workflow).`;

  return res.status(200).json({
    success: true,
    data: {
      jobDescription
    }
  });
});

// 8.2 Generate Interview Questions
router.post('/interview-questions', authenticateToken, (req, res) => {
  const { jobId, difficulty, questionCount } = req.body;
  const count = questionCount || 3;

  const job = db.find('jobs', j => j.jobId === jobId || j.jobId === 'JOB001');
  const skills = job ? job.requiredSkills : ['Java', 'React', 'Databases'];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const skill = skills[i % skills.length];
    if (i === 0) {
      questions.push(`Describe a scenario where you scaled a client-server transaction module utilizing ${skill}. What locking structures did you configure?`);
    } else if (i === 1) {
      questions.push(`How do you profile slow queries and manage schemas for systems implementing ${skill}?`);
    } else {
      questions.push(`Explain the architectural pros and cons of using ${skill} inside a distributed microservices network.`);
    }
  }

  return res.status(200).json({
    success: true,
    data: {
      jobTitle: job ? job.jobTitle : 'Senior Software Engineer',
      difficulty: difficulty || 'Intermediate',
      questions
    }
  });
});

// 8.3 Generate Candidate Summary
router.post('/candidate-summary', authenticateToken, (req, res) => {
  const { candidateId } = req.body;

  if (!candidateId) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed: candidateId is required.'
    });
  }

  const candidate = db.find('candidates', c => c.id === candidateId);
  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: 'Candidate not found.'
    });
  }

  const summary = `### 📄 Candidate CV Profile: ${candidate.name}
*   **Target Requisition:** ${candidate.job} (${candidate.score}% suitability score)
*   **Experience Level:** ${candidate.experience} (${candidate.role})
*   **Key Credentials:** ${candidate.education}.
*   **Core Technical Stack:** ${candidate.skills.slice(0, 5).join(', ')}.
*   **Key Achievements:** ${candidate.achievements.join('; ')}.
*   **AI Verdict:** ${candidate.recommendation}. ${candidate.recommendationReasoning}`;

  return res.status(200).json({
    success: true,
    data: {
      candidateId,
      summary
    }
  });
});

module.exports = router;
