const express = require('express');
const cors = require('cors');
const path = require('path');

const authRouter = require('./routes/auth');
const jobsRouter = require('./routes/jobs');
const candidatesRouter = require('./routes/candidates');
const resumesRouter = require('./routes/resumes');
const interviewsRouter = require('./routes/interviews');
const aiRouter = require('./routes/ai');
const analyticsRouter = require('./routes/analytics');
const reportsRouter = require('./routes/reports');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all requests (including pre-flight OPTIONS)
app.use(cors());

// Parse JSON request payloads
app.use(express.json());

// Mount API route bundles under v1 base URL
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/jobs', jobsRouter);
app.use('/api/v1/candidates', candidatesRouter);
app.use('/api/v1/resumes', resumesRouter);
app.use('/api/v1/interviews', interviewsRouter);
app.use('/api/v1/ai', aiRouter);
app.use('/api/v1/analytics', analyticsRouter);
app.use('/api/v1/reports', reportsRouter);

// Serve static uploaded resume files if requested
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve static frontend files in production
const fs = require('fs');
const frontendPath = path.join(__dirname, '../dist');
if (fs.existsSync(frontendPath)) {
  app.use(express.static(frontendPath));
  
  // SPA fallback for frontend routing
  app.get('*', (req, res, next) => {
    if (req.url.startsWith('/api') || req.url.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

// Standard fallback error handler for validation failure alerts
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.message);
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Boot listening socket
app.listen(PORT, () => {
  console.log(`Enterprise REST API Backend running successfully on port ${PORT}!`);
});
