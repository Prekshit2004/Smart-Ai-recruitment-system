import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Briefcase, ArrowRight, Sparkles, AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Checkbox from '../../components/ui/Checkbox';
import { motion } from 'framer-motion';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Predefined demo accounts
  const demoAccounts = [
    { username: 'admin', password: 'Admin@123', role: 'Admin', desc: 'Super Admin', name: 'Prekshit Jain', email: 'prekshit.j@talentsphere.ai' },
    { username: 'recruiter1', password: 'Recruit@123', role: 'Recruiter', desc: 'Recruiter', name: 'Emily Rose', email: 'emily.r@talentsphere.ai' },
    { username: 'manager1', password: 'Manager@123', role: 'Hiring Manager', desc: 'Hiring Manager', name: 'Dan Kowalski', email: 'dan.k@talentsphere.ai' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Check credentials
    const matchedAccount = demoAccounts.find(
      acc => acc.username.toLowerCase() === username.trim().toLowerCase() && acc.password === password
    );

    if (matchedAccount) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        localStorage.setItem('is_logged_in', 'true');
        localStorage.setItem('user_actual_role', matchedAccount.role);
        localStorage.setItem('user_role', matchedAccount.role);
        localStorage.setItem('user_name', matchedAccount.name);
        localStorage.setItem('user_email', matchedAccount.email);

        if (matchedAccount.role === 'Admin') {
          navigate('/admin/users');
        } else {
          navigate('/admin/dashboard');
        }
      }, 1000);
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="space-y-7 w-full"
    >
      <div>
        <Link 
          to="/" 
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-400 hover:text-brand-500 transition-colors uppercase tracking-wider mb-2"
        >
          <span>← Go to Careers Portal</span>
        </Link>
      </div>
      {/* Header section */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2.5 mb-2 lg:hidden justify-center">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-600 flex items-center justify-center shadow-active">
            <Briefcase className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
            TalentSphere <span className="text-brand-500 font-light">AI</span>
          </span>
        </div>
        
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-display">Console Sign In</h2>
        <p className="text-xs text-slate-500">Sign in to access your role-based recruiting workspace.</p>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center space-x-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Username field */}
        <Input
          label="Username"
          id="username"
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          icon={Mail}
        />

        {/* Password field with show/hide toggle */}
        <div className="space-y-1.5 w-full relative">
          <label htmlFor="password" className="text-xs font-semibold text-slate-650 block select-none">
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Lock className="h-4.5 w-4.5" />
            </div>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white focus:border-brand-400 transition-all outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Options Row */}
        <div className="flex items-center justify-between pt-1">
          <Checkbox
            label="Remember this device"
            id="remember-me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link 
            to="/forgot-password" 
            className="text-xs font-semibold text-brand-500 hover:text-brand-600 transition-colors hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Action Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isLoading}
          icon={ArrowRight}
          className="group"
        >
          <span>Sign In to System</span>
        </Button>
      </form>
    </motion.div>
  );
}
