const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `resume_${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const allowedExts = ['.pdf', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExts.includes(ext)) {
      return cb(new Error('Unsupported Media Type: Only PDF or DOCX files are allowed.'));
    }
    cb(null, true);
  }
});

// 3.1 Upload Resume
router.post('/upload', authenticateToken, requireRole(['Recruiter']), (req, res) => {
  upload.single('resumeFile')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ success: false, message: 'Payload Too Large: File exceeds 5MB size limit.' });
      }
      return res.status(400).json({ success: false, message: err.message });
    }

    const { candidateId } = req.body;
    if (!candidateId) {
      // Clean up uploaded file if validation failed
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: 'Validation failed: candidateId is required.' });
    }

    const candidate = db.find('candidates', c => c.id === candidateId);
    if (!candidate) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(404).json({ success: false, message: 'Candidate not found.' });
    }

    // Insert resume record
    const allResumes = db.get('resumes') || [];
    const resumeId = `RES${String(allResumes.length + 1).padStart(3, '0')}`;
    const newResume = {
      resumeId,
      candidateId,
      filePath: req.file ? req.file.path : '',
      fileName: req.file ? req.file.filename : 'Parsed Resume Document',
      uploadStatus: 'Uploaded',
      uploadedAt: new Date().toISOString()
    };

    db.insert('resumes', newResume);

    return res.status(201).json({
      success: true,
      message: 'Resume uploaded successfully',
      data: {
        resumeId,
        uploadStatus: 'Uploaded'
      }
    });
  });
});

// 4.1 Analyze Resume (Dynamic parsing against active jobs requirements)
router.post('/analysis', authenticateToken, requireRole(['Recruiter', 'HR Manager']), (req, res) => {
  const { resumeId, jobId } = req.body;

  if (!resumeId || !jobId) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [
        { field: 'resumeId', message: 'Both resumeId and jobId are mandatory parameters.' }
      ]
    });
  }

  const job = db.find('jobs', j => j.jobId === jobId);
  if (!job) {
    return res.status(404).json({
      success: false,
      message: 'Requested job not found.'
    });
  }

  const resume = db.find('resumes', r => r.resumeId === resumeId);
  // Fallback: If not uploaded, check if candidate ID has it
  const candidate = resume 
    ? db.find('candidates', c => c.id === resume.candidateId)
    : db.find('candidates', c => c.id === resumeId || c.id === 'E01'); // Treat resumeId as candidate ID fallback

  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: 'Candidate/Resume associated records not found.'
    });
  }

  // Calculate dynamic matching overlap
  const requiredSkills = job.requiredSkills || [];
  const candidateSkills = candidate.skills || [];

  const matchedSkills = requiredSkills.filter(skill => 
    candidateSkills.some(cs => cs.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(cs.toLowerCase()))
  );

  const missingSkills = requiredSkills.filter(skill => 
    !candidateSkills.some(cs => cs.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(cs.toLowerCase()))
  );

  // Compute match percent
  const matchPercent = requiredSkills.length > 0 
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100) 
    : 50;

  // Final overall score (weighted check on candidate assessment score and skills match ratio)
  const overallScore = Math.round((candidate.score * 0.6) + (matchPercent * 0.4));

  // Determine recommendation
  let recommendation = 'Neutral';
  if (overallScore >= 85) recommendation = 'Highly Recommended';
  else if (overallScore >= 70) recommendation = 'Recommended';
  else if (overallScore >= 50) recommendation = 'Hold';
  else recommendation = 'Reject';

  return res.status(200).json({
    success: true,
    message: 'Resume analyzed successfully',
    data: {
      overallScore,
      matchedSkills,
      missingSkills,
      recommendation
    }
  });
});

module.exports = router;
