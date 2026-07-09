import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Briefcase, ArrowRight } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sign-up and redirect to dashboard
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-display">Create Account</h2>
        <p className="text-sm text-slate-500">Register an enterprise administrator account to start hiring.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600" htmlFor="name">Full Name</label>
          <div className="relative">
            <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="name"
              type="text"
              required
              placeholder="Alex Mercer"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600" htmlFor="email">Work Email</label>
          <div className="relative">
            <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="email"
              type="email"
              required
              placeholder="alex@company.com"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600" htmlFor="company">Company</label>
            <div className="relative">
              <Briefcase className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="company"
                type="text"
                required
                placeholder="Google"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600" htmlFor="role">Job Title</label>
            <input
              id="role"
              type="text"
              required
              placeholder="HR Lead"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600" htmlFor="password">Password</label>
          <div className="relative">
            <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-sm font-semibold transition-all shadow-active flex items-center justify-center space-x-2 focus-ring group"
        >
          <span>Request Workspace Access</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </form>

      <div className="text-center pt-2">
        <p className="text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-500 hover:text-brand-600 transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
