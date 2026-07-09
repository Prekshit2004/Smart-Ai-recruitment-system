import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  MapPin, 
  Users, 
  Sparkles, 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Eye, 
  Check, 
  X,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { apiFetchJSON } from '../../utils/api';

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  
  // Stateful Job List
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal / Editing state variables
  const [editingJob, setEditingJob] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDept, setEditDept] = useState('');
  const [editStatus, setEditStatus] = useState('');

  const applicantMapping = {
    'JOB001': 148,
    'JOB002': 92,
    'JOB003': 34,
    'JOB004': 64,
    'JOB005': 110
  };

  const scoreMapping = {
    'JOB001': '98%',
    'JOB002': '88%',
    'JOB003': '96%',
    'JOB004': '96%',
    'JOB005': '73%'
  };

  // Fetch jobs from backend
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await apiFetchJSON('/api/v1/jobs');
      if (res.success && Array.isArray(res.data)) {
        const mappedJobs = res.data.map(job => ({
          id: job.jobId,
          title: job.jobTitle,
          dept: job.departmentName,
          location: job.location,
          type: job.employmentType,
          applicants: applicantMapping[job.jobId] || 0,
          score: scoreMapping[job.jobId] || '0%',
          status: job.status
        }));
        setJobs(mappedJobs);
      } else {
        throw new Error(res.message || 'Failed to fetch jobs');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error occurred while fetching jobs from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Delete handler
  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this job listing? All applicant data will be archived.')) {
      try {
        await apiFetchJSON(`/api/v1/jobs/${id}`, {
          method: 'DELETE'
        });
        setJobs(prev => prev.filter(job => job.id !== id));
      } catch (err) {
        console.error(err);
        alert(err.message || 'Failed to delete job listing.');
      }
    }
  };

  // Edit handler
  const handleOpenEdit = (job) => {
    setEditingJob(job);
    setEditTitle(job.title);
    setEditDept(job.dept);
    setEditStatus(job.status);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      const deptMapping = {
        'Engineering': 'DEP001',
        'Human Resources': 'DEP003',
        'Product': 'DEP004',
        'Data & Analytics': 'DEP005',
        'Business Operations': 'DEP007'
      };
      const departmentId = deptMapping[editDept] || 'DEP001';

      await apiFetchJSON(`/api/v1/jobs/${editingJob.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          jobTitle: editTitle,
          departmentId,
          departmentName: editDept,
          status: editStatus
        })
      });

      setJobs(prev => prev.map(job => 
        job.id === editingJob.id 
          ? { ...job, title: editTitle, dept: editDept, status: editStatus }
          : job
      ));
      setEditingJob(null);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to update job listing.');
    }
  };

  // Filter logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All Departments' || job.dept === selectedDept;
    const matchesStatus = selectedStatus === 'All Statuses' || job.status === selectedStatus;
    
    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Job Management</h1>
          <p className="text-slate-500 text-sm mt-1">Configure active vacancies, monitor matching candidates, and manage hiring workflows.</p>
        </div>
        <Link 
          to="/jobs/create" 
          className="py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-input text-xs font-semibold transition-all shadow-active flex items-center justify-center space-x-1.5 self-start md:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Post New Position</span>
        </Link>
      </div>

      {/* Control panel (Search & Filter) */}
      <div className="premium-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, department, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:border-brand-400 transition-all"
          />
        </div>
        <div className="flex items-center space-x-3 flex-wrap gap-y-2 md:gap-y-0">
          <select 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-650 rounded-input text-xs font-semibold focus-ring bg-white"
          >
            <option>All Departments</option>
            <option>Engineering</option>
            <option>Product</option>
            <option>Data & Analytics</option>
            <option>Business Operations</option>
            <option>Human Resources</option>
          </select>
          
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-650 rounded-input text-xs font-semibold focus-ring bg-white"
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Draft</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      {/* Jobs Grid List */}
      {loading ? (
        <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
          <p className="text-xs text-slate-450">Loading job postings...</p>
        </div>
      ) : error ? (
        <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3 text-rose-500">
          <AlertCircle className="h-10 w-10 text-rose-500" />
          <h4 className="font-bold text-slate-700 font-display text-sm">Failed to load vacancies</h4>
          <p className="text-xs max-w-xs leading-relaxed">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredJobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="premium-card p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Job Header Info */}
                  <div className="flex justify-between items-start">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      job.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                      job.status === 'Draft' ? 'bg-slate-100 text-slate-600 border border-slate-200' :
                      'bg-rose-50 text-rose-600 border border-rose-105'
                    }`}>
                      {job.status}
                    </span>
                    
                    <div className="flex items-center space-x-1 bg-brand-50 text-brand-600 px-2 py-0.5 rounded-md text-[10px] font-bold">
                      <Sparkles className="h-3 w-3" />
                      <span>{job.score} Match</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800 font-display text-base hover:text-brand-500 transition-colors">
                      <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">{job.dept}</p>
                  </div>

                  {/* Badges / Metrics */}
                  <div className="space-y-2.5 text-xs text-slate-500 pt-3 border-t border-slate-100">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-455 shrink-0" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-3.5 w-3.5 text-slate-455 shrink-0" />
                      <span>{job.applicants} Candidate Submissions</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center space-x-2.5 mt-6 pt-4 border-t border-slate-100">
                  <Link 
                    to={`/jobs/${job.id}`} 
                    className="flex-grow py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold text-center transition-all bg-white"
                    title="View Candidates"
                  >
                    Applicants
                  </Link>
                  <button 
                    onClick={() => handleOpenEdit(job)}
                    className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-brand-500 rounded-input transition-colors bg-white"
                    title="Edit listing"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    onClick={() => handleDeleteJob(job.id)}
                    className="p-2 border border-slate-200 hover:bg-red-50 text-slate-550 hover:text-red-500 rounded-input transition-colors bg-white"
                    title="Delete listing"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredJobs.length === 0 && (
            <div className="col-span-full py-16 text-center premium-card p-6 flex flex-col items-center justify-center space-y-3">
              <AlertCircle className="h-10 w-10 text-slate-405" />
              <h4 className="font-bold text-slate-700 font-display text-sm">No vacancies match your search</h4>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">Adjust filters or search parameters to find the appropriate position.</p>
            </div>
          )}
        </div>
      )}

      {/* Edit Job Modal / Slide-over Drawer */}
      <AnimatePresence>
        {editingJob && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingJob(null)}
              className="fixed inset-0 bg-black z-30"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-white rounded-card border border-slate-100 shadow-2xl p-6 z-40 space-y-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <h3 className="font-bold text-slate-850 font-display text-base">Edit Job Specifications</h3>
                <button onClick={() => setEditingJob(null)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50">
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <Input
                  label="Job Title"
                  id="edit-title"
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-655" htmlFor="edit-dept">Department</label>
                  <select
                    id="edit-dept"
                    value={editDept}
                    onChange={(e) => setEditDept(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-input focus-ring bg-white"
                  >
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Data & Analytics</option>
                    <option>Business Operations</option>
                    <option>Human Resources</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-655" htmlFor="edit-status">Status</label>
                  <select
                    id="edit-status"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-input focus-ring bg-white"
                  >
                    <option>Active</option>
                    <option>Draft</option>
                    <option>Closed</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-2.5 pt-4 border-t border-slate-50">
                  <Button variant="outline" size="sm" onClick={() => setEditingJob(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Save Changes
                  </Button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
