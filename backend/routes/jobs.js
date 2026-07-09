const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// 2.2 Get Jobs
router.get('/', authenticateToken, (req, res) => {
  const { status, location, department, keyword } = req.query;
  let jobs = db.get('jobs');

  if (status) {
    jobs = jobs.filter(j => j.status.toLowerCase() === status.toLowerCase());
  }
  if (location) {
    jobs = jobs.filter(j => j.location.toLowerCase().includes(location.toLowerCase()));
  }
  if (department) {
    jobs = jobs.filter(j => j.departmentName.toLowerCase().includes(department.toLowerCase()) || j.departmentId.toLowerCase() === department.toLowerCase());
  }
  if (keyword) {
    jobs = jobs.filter(j => 
      j.jobTitle.toLowerCase().includes(keyword.toLowerCase()) || 
      j.requiredSkills.some(s => s.toLowerCase().includes(keyword.toLowerCase()))
    );
  }

  return res.status(200).json({
    success: true,
    message: 'Jobs retrieved successfully',
    data: jobs
  });
});

// Get Single Job
router.get('/:jobId', authenticateToken, (req, res) => {
  const { jobId } = req.params;
  const job = db.find('jobs', j => j.jobId === jobId);
  if (!job) {
    return res.status(404).json({
      success: false,
      message: 'Requested job not found'
    });
  }
  return res.status(200).json({
    success: true,
    message: 'Job retrieved successfully',
    data: job
  });
});

// 2.1 Create Job
router.post('/', authenticateToken, requireRole(['Organization Administrator', 'HR Manager', 'Recruiter']), (req, res) => {
  const { jobTitle, departmentId, location, employmentType, experience, requiredSkills, salaryRange, description, status } = req.body;

  // Validation
  if (!jobTitle) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'jobTitle', message: 'Job title is mandatory.' }]
    });
  }
  if (!departmentId) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'departmentId', message: 'Department is required.' }]
    });
  }
  if (!requiredSkills || !Array.isArray(requiredSkills) || requiredSkills.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'requiredSkills', message: 'Required skills cannot be empty.' }]
    });
  }
  if (!salaryRange || typeof salaryRange.min !== 'number' || typeof salaryRange.max !== 'number' || salaryRange.min > salaryRange.max) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'salaryRange', message: 'Salary range must be valid.' }]
    });
  }

  // Resolve department name
  let departmentName = req.body.departmentName || 'Engineering';
  if (!req.body.departmentName) {
    if (departmentId === 'DEP002') departmentName = 'Design';
    if (departmentId === 'DEP003') departmentName = 'Human Resources';
    if (departmentId === 'DEP004') departmentName = 'Product';
    if (departmentId === 'DEP005') departmentName = 'Data & Analytics';
    if (departmentId === 'DEP006') departmentName = 'Engineering — AI/ML';
    if (departmentId === 'DEP007') departmentName = 'Business Operations';
  }

  // Check duplicate
  const existingJob = db.find('jobs', j => j.jobTitle.toLowerCase() === jobTitle.toLowerCase() && j.location.toLowerCase() === location.toLowerCase());
  if (existingJob) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate Job: A job post with this title and location already exists.'
    });
  }

  // Create new record
  const allJobs = db.get('jobs');
  const nextNum = allJobs.length + 1;
  const jobId = `JOB${String(nextNum).padStart(3, '0')}`;

  const newJob = {
    jobId,
    jobTitle,
    departmentId,
    departmentName,
    location: location || 'San Francisco, CA',
    employmentType: employmentType || 'Full-Time',
    experience: experience || 0,
    requiredSkills,
    salaryRange,
    status: status || 'Draft',
    description: description || '',
    postedDate: new Date().toISOString().split('T')[0]
  };

  db.insert('jobs', newJob);

  return res.status(201).json({
    success: true,
    message: 'Job created successfully',
    data: {
      jobId,
      status: newJob.status
    }
  });
});

// 2.3 Update Job
router.put('/:jobId', authenticateToken, requireRole(['Organization Administrator', 'HR Manager', 'Recruiter']), (req, res) => {
  const { jobId } = req.params;
  const updates = req.body;

  const job = db.find('jobs', j => j.jobId === jobId);
  if (!job) {
    return res.status(404).json({
      success: false,
      message: 'Requested job not found'
    });
  }

  const updatedJob = db.update('jobs', 'jobId', jobId, updates);

  return res.status(200).json({
    success: true,
    message: 'Job updated successfully',
    data: updatedJob
  });
});

// 2.4 Delete Job
router.delete('/:jobId', authenticateToken, requireRole(['Organization Administrator', 'HR Manager']), (req, res) => {
  const { jobId } = req.params;

  const job = db.find('jobs', j => j.jobId === jobId);
  if (!job) {
    return res.status(404).json({
      success: false,
      message: 'Requested job not found'
    });
  }

  db.delete('jobs', 'jobId', jobId);

  return res.status(200).json({
    success: true,
    message: 'Job deleted successfully'
  });
});

module.exports = router;
