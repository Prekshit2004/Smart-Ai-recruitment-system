import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Sparkles, User, Mail, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { addCandidate } from '../../data/candidates';

export default function ResumeUpload() {
  const navigate = useNavigate();

  // Single candidate upload state
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [targetJob, setTargetJob] = useState('Software Engineer');
  const [singleFile, setSingleFile] = useState(null);
  
  // Drag & drop interactive states
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Batch upload state (simulated)
  const [batchFiles, setBatchFiles] = useState([]);
  const [isBatchDragActive, setIsBatchDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processFileSelection(file);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFileSelection(file);
    }
  };

  const processFileSelection = (file) => {
    // Validate file extensions
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const validExtensions = ['pdf', 'docx', 'txt'];
    
    if (!validExtensions.includes(fileExtension)) {
      alert('Unsupported file type. Please upload a PDF, DOCX, or TXT file.');
      return;
    }

    setSingleFile({
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    });
    setUploadSuccess(false);
    simulateUpload();
  };

  const simulateUpload = () => {
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadSuccess(true);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!singleFile || !candidateName || !candidateEmail) {
      alert('Please fill out all candidate details and upload a resume before triggering AI analysis.');
      return;
    }

    // Add candidate to global state dynamically
    const newId = 'C' + String(150 + Math.floor(Math.random() * 10000));
    const newCandidate = {
      id: newId,
      name: candidateName,
      email: candidateEmail,
      phone: '+1 555-0199',
      location: 'Remote (US)',
      education: 'B.S. in Computer Science',
      experience: '3 years',
      role: targetJob,
      job: targetJob,
      skills: ['SQL', 'Python', 'React', 'Node.js', 'Project Architecture'],
      projects: ['Automated Portal Integration'],
      certifications: ['Hiring Platform Certified'],
      achievements: ['Integrated workflow optimization modules'],
      score: 85,
      status: 'Applied',
      match: 'High',
      avatarInitials: candidateName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      summary: `Newly registered applicant for the ${targetJob} vacancy.`,
      atsScore: 85,
      recommendation: 'Recommended',
      recommendationReasoning: 'Meets core technical criteria and shows strong functional competency.',
      strengths: 'Solid technical background matching baseline requirements.',
      weaknesses: 'Needs cloud deployments exposure.',
      missingSkills: 'AWS, Kubernetes'
    };

    addCandidate(newCandidate);

    // Redirect to the resume analysis screen after simulated delay
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      navigate('/resumes/analyse', { state: { candidateId: newId } });
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Resume Indexing</h1>
        <p className="text-slate-500 text-sm mt-1">Directly assign candidate profiles to active jobs, upload documents, and invoke automated skills matching.</p>
      </div>

      {/* Main Form Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Manual Candidate indexing (2 cols wide) */}
        <form onSubmit={handleAnalyze} className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-800 font-display text-base pb-3 border-b border-slate-50">Single Candidate Profiler</h3>

            {/* Candidate Metadata Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Candidate Full Name"
                id="name"
                type="text"
                required
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="e.g. Aarav Mehta"
                icon={User}
              />

              <Input
                label="Email Address"
                id="email"
                type="email"
                required
                value={candidateEmail}
                onChange={(e) => setCandidateEmail(e.target.value)}
                placeholder="e.g. aarav.mehta@gmail.com"
                icon={Mail}
              />
            </div>

            {/* Job Position Selector */}
            <div className="space-y-1.5 text-xs">
              <label className="font-semibold text-slate-650" htmlFor="job-select">Select Job Position <span className="text-red-500">*</span></label>
              <select
                id="job-select"
                value={targetJob}
                onChange={(e) => setTargetJob(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-input focus-ring bg-white font-medium"
              >
                <option>Software Engineer</option>
                <option>Data Analyst</option>
                <option>Product Manager</option>
                <option>AI Engineer</option>
                <option>Business Analyst</option>
              </select>
            </div>

            {/* Interactive Drag & Drop File Zone */}
            <div className="space-y-2 text-xs">
              <span className="font-semibold text-slate-650">Upload Resume File <span className="text-red-500">*</span></span>
              
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-card p-8 text-center flex flex-col items-center justify-center transition-all ${
                  isDragActive 
                    ? 'border-brand-500 bg-brand-50/20' 
                    : 'border-slate-200 bg-slate-50/20 hover:border-brand-400 hover:bg-slate-50/40'
                }`}
              >
                <div className="h-12 w-12 rounded-xl bg-brand-550/15 text-brand-650 flex items-center justify-center mb-3.5">
                  <UploadCloud className="h-5.5 w-5.5" />
                </div>
                
                <h4 className="font-bold text-slate-700 text-xs">Drag & drop candidate CV document here</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-normal">
                  Supported File Types: <span className="font-semibold text-slate-500">PDF, DOCX, TXT</span> (Max 15MB)
                </p>

                <label className="mt-4.5 py-2 px-4 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-input font-semibold cursor-pointer transition-colors shadow-sm inline-block">
                  <span>Browse File</span>
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileChange} 
                  />
                </label>
              </div>
            </div>

            {/* File Upload Progress Indicator */}
            <AnimatePresence>
              {(uploading || singleFile) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2.5">
                      <FileText className="h-4.5 w-4.5 text-slate-500" />
                      <div>
                        <p className="font-semibold text-slate-800">{singleFile?.name || 'Uploading file...'}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{singleFile?.size || ''}</p>
                      </div>
                    </div>
                    {uploadSuccess && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center">
                        <CheckCircle2 className="h-3 w-3 mr-1" /> Ready
                      </span>
                    )}
                  </div>

                  {uploading && (
                    <div className="space-y-1.5">
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-brand-500 h-full rounded-full transition-all duration-150" 
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Trigger button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={uploading}
              disabled={!singleFile || !candidateName || !candidateEmail}
              icon={Sparkles}
              className="px-6 py-3 text-sm shadow-[0_4px_14px_rgba(12,141,233,0.25)]"
            >
              <span>Analyze Resume</span>
            </Button>
          </div>
        </form>

        {/* Right Column: Information Portal Card (1 col wide) */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-4">
            <div className="flex items-center space-x-2 text-brand-600">
              <Sparkles className="h-4.5 w-4.5" />
              <h4 className="font-bold font-display text-sm">AI Screening Service</h4>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Once you click **Analyze Resume**, the platform parses structural blocks to construct a comparative match indicator profile.
            </p>

            <div className="border-t border-slate-50 pt-4 space-y-3.5 text-xs text-slate-650">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Automatically checks matching thresholds</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Audits profile grammar syntax blocks</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <AlertCircle className="h-4.5 w-4.5 text-brand-500 shrink-0 mt-0.5" />
                <span className="text-slate-500 leading-relaxed">
                  Blind recruitment rules will mask identifying info automatically.
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
