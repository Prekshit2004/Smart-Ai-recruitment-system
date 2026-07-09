import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Check, Info, AlertCircle } from 'lucide-react';
import { apiFetchJSON } from '../../utils/api';

export default function JobCreate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering',
    location: '',
    type: 'Full-time',
    salaryMin: '',
    salaryMax: '',
    description: '',
    skills: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const deptMapping = {
        'Engineering': 'DEP001',
        'Human Resources': 'DEP003',
        'Product': 'DEP004',
        'Data & Analytics': 'DEP005',
        'Business Operations': 'DEP007'
      };
      
      const departmentId = deptMapping[formData.department] || 'DEP001';
      const requiredSkills = formData.skills
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      const payload = {
        jobTitle: formData.title,
        departmentId,
        departmentName: formData.department,
        location: formData.location,
        employmentType: formData.type,
        experience: 3, // reasonable default requirement
        requiredSkills,
        salaryRange: {
          min: Number(formData.salaryMin) || 120000,
          max: Number(formData.salaryMax) || 160000
        },
        description: formData.description,
        status: 'Active'
      };

      const res = await apiFetchJSON('/api/v1/jobs', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success) {
        navigate('/jobs');
      } else {
        throw new Error(res.message || 'Failed to create job');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred while creating the job.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link 
          to="/jobs" 
          className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-xl transition-all focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 font-semibold">
            <span>Job Management</span>
            <span>/</span>
            <span>Create</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-display mt-0.5">Post New Position</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Body */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-600 flex items-center space-x-2">
              <AlertCircle className="h-4.5 w-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <div className="premium-card p-6 space-y-5">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Position Specifications</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="title">Job Title</label>
                <input
                  id="title"
                  type="text"
                  required
                  placeholder="e.g. Senior Backend Engineer"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="department">Department</label>
                <select
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-white transition-all"
                >
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Data & Analytics</option>
                  <option>Business Operations</option>
                  <option>Human Resources</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="location">Location</label>
                <input
                  id="location"
                  type="text"
                  required
                  placeholder="e.g. San Francisco, CA (Hybrid) or Remote"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="type">Work Schedule</label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-white transition-all"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="salaryMin">Min Salary ($/yr)</label>
                <input
                  id="salaryMin"
                  type="number"
                  placeholder="120000"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600" htmlFor="salaryMax">Max Salary ($/yr)</label>
                <input
                  id="salaryMax"
                  type="number"
                  placeholder="160000"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600" htmlFor="description">Job Description</label>
              <textarea
                id="description"
                rows="4"
                required
                placeholder="Detail the roles and core responsibilities for this hiring vacancy..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* AI Criteria Section */}
          <div className="premium-card p-6 space-y-4">
            <h3 className="font-bold text-slate-800 font-display text-base pb-2 border-b border-slate-50 flex items-center space-x-1.5">
              <Sparkles className="h-4.5 w-4.5 text-brand-500" />
              <span>AI Screening Criteria</span>
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600" htmlFor="skills">Required Skills (Comma separated)</label>
              <input
                id="skills"
                type="text"
                placeholder="React, TypeScript, GraphQL, Node.js"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                className="w-full px-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white transition-all"
              />
              <p className="text-[10px] text-slate-400">Our AI parsing parser parses uploaded resumes and rates applicants against these criteria.</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <Link 
              to="/jobs"
              className="py-2 px-4 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-all"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="py-2 px-5 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active disabled:opacity-50"
            >
              {submitting ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>
        </form>

        {/* Advisor card */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-4">
            <div className="flex items-center space-x-2 text-brand-600">
              <Info className="h-4.5 w-4.5" />
              <h4 className="font-bold font-display text-sm">Hiring Standards</h4>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              When creating descriptions, try to state specific technology stacks and experience brackets.
            </p>

            <div className="space-y-2.5 pt-2 border-t border-slate-50 text-xs">
              <div className="flex items-center space-x-2 text-slate-650">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Auto-creates parsed scoring maps</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-650">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Checks and flags bias indicators</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
