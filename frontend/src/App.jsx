import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Careers Public Pages
import CareersHome from './pages/careers/CareersHome';
import CareersList from './pages/careers/CareersList';
import CareersDetail from './pages/careers/CareersDetail';
import CareersApply from './pages/careers/CareersApply';
import CareersSuccess from './pages/careers/CareersSuccess';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages - Auth
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';

// Pages - Console Dashboard
import Dashboard from './pages/dashboard/Dashboard';
import Jobs from './pages/jobs/Jobs';
import JobDetail from './pages/jobs/JobDetail';
import JobCreate from './pages/jobs/JobCreate';
import ArchivedJobs from './pages/jobs/ArchivedJobs';

import Candidates from './pages/candidates/Candidates';
import CandidateDetail from './pages/candidates/CandidateDetail';
import ResumeViewer from './pages/candidates/ResumeViewer';

import ResumeUpload from './pages/resumes/ResumeUpload';
import ResumeAnalysis from './pages/resumes/ResumeAnalysis';

import Interviews from './pages/interviews/Interviews';
import InterviewCalendar from './pages/interviews/InterviewCalendar';
import InterviewFeedback from './pages/interviews/InterviewFeedback';

import GenerateOffer from './pages/offers/GenerateOffer';
import OfferHistory from './pages/offers/OfferHistory';

import BiasDashboard from './pages/bias/BiasDashboard';
import Reports from './pages/reports/Reports';
import AIAssistant from './pages/assistant/AIAssistant';
import Settings from './pages/settings/Settings';

// Organization
import Departments from './pages/organization/Departments';
import HiringTeams from './pages/organization/HiringTeams';
import Recruiters from './pages/organization/Recruiters';

// Analytics subroutes
import HiringAnalytics from './pages/analytics/HiringAnalytics';
import RecruiterPerformance from './pages/analytics/RecruiterPerformance';

// Admin new pages
import UserManagement from './pages/admin/UserManagement';
import AuditLogs from './pages/admin/AuditLogs';
import Notifications from './pages/notifications/Notifications';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Career Portal Routes */}
        <Route path="/" element={<CareersHome />} />
        <Route path="/careers" element={<CareersHome />} />
        <Route path="/careers/jobs" element={<CareersList />} />
        <Route path="/careers/jobs/:id" element={<CareersDetail />} />
        <Route path="/careers/apply/:id" element={<CareersApply />} />
        <Route path="/careers/success" element={<CareersSuccess />} />

        {/* Authentication Routes Group */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Admin base redirect */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

        {/* Dashboard Console Routes Group */}
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          
          {/* Organization subroutes */}
          <Route path="/organization/departments" element={<Departments />} />
          <Route path="/organization/teams" element={<HiringTeams />} />
          <Route path="/organization/recruiters" element={<Recruiters />} />

          {/* User management subroutes */}
          <Route path="/admin/users" element={<UserManagement />} />

          {/* Job Management subroutes */}
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/create" element={<JobCreate />} />
          <Route path="/jobs/archived" element={<ArchivedJobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />

          {/* Candidates subroutes */}
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/candidates/:id" element={<CandidateDetail />} />
          <Route path="/candidates/:id/resume" element={<ResumeViewer />} />

          {/* Recruitment subroutes */}
          <Route path="/resumes/upload" element={<ResumeUpload />} />
          <Route path="/resumes/analyse" element={<ResumeAnalysis />} />

          {/* Interviews subroutes */}
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/interviews/calendar" element={<InterviewCalendar />} />
          <Route path="/interviews/feedback" element={<InterviewFeedback />} />

          {/* Offers subroutes */}
          <Route path="/offers/generate" element={<GenerateOffer />} />
          <Route path="/offers/history" element={<OfferHistory />} />

          {/* Analytics subroutes */}
          <Route path="/analytics/hiring" element={<HiringAnalytics />} />
          <Route path="/bias-dashboard" element={<BiasDashboard />} />
          <Route path="/analytics/performance" element={<RecruiterPerformance />} />

          {/* Security & System Audit logs */}
          <Route path="/admin/audit-logs" element={<AuditLogs />} />
          <Route path="/notifications" element={<Notifications />} />

          {/* General routes */}
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Catch-all Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
