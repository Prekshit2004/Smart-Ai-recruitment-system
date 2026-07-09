import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-display">Reset Password</h2>
        <p className="text-sm text-slate-500">
          {!submitted 
            ? "Enter your work email address and we'll send password recovery instructions." 
            : "Check your email for instructions to reset your password."}
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600" htmlFor="email">Work Email</label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-input text-sm focus-ring bg-slate-50/50 focus:bg-white transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-sm font-semibold transition-all shadow-active flex items-center justify-center space-x-2 focus-ring group"
          >
            <span>Send Reset Instructions</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center space-x-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
            <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
            <div className="text-xs text-emerald-800">
              <p className="font-semibold">Reset email sent!</p>
              <p className="mt-0.5">Please check {email} within the next 15 minutes.</p>
            </div>
          </div>
          
          <button
            onClick={() => setSubmitted(false)}
            className="w-full py-2 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-all"
          >
            Re-enter email address
          </button>
        </div>
      )}

      <div className="text-center pt-2">
        <Link to="/login" className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </div>
  );
}
