import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, UploadCloud, FileText, CheckCircle2, User, Mail, Phone, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { addCandidate } from '../../data/candidates';

export default function CareersApply() {
  const { id } = useParams();
  const navigate = useNavigate();

  const getJobTitle = (jobId) => {
    switch (jobId) {
      case '2': return 'Data Analyst';
      case '3': return 'Product Manager';
      case '4': return 'AI Engineer';
      case '5': return 'Business Analyst';
      default: return 'Software Engineer';
    }
  };

  const jobTitle = getJobTitle(id);

  // Form Fields State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('3');
  const [singleFile, setSingleFile] = useState(null);

  // Upload States
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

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
    const ext = file.name.split('.').pop().toLowerCase();
    const allowed = ['pdf', 'docx'];
    
    if (!allowed.includes(ext)) {
      alert('Unsupported file format. Please upload a PDF or DOCX resume document.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File is too large. Resume files must be under 5MB.');
      return;
    }

    setSingleFile({
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    });
    setUploadSuccess(false);
    
    // Simulate upload progress
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadSuccess(true);
          return 100;
        }
        return p + 25;
      });
    }, 150);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !phone || !singleFile) {
      alert('Please fill in all required fields and upload your resume before submitting.');
      return;
    }

    // Build the stateful candidate registration payload
    const newId = 'C' + String(150 + Math.floor(Math.random() * 10000));
    const randomScore = Math.floor(Math.random() * 20) + 75; // 75 - 95 realistic ATS matches
    
    const newCandidate = {
      id: newId,
      name: `${firstName} ${lastName}`,
      email,
      phone,
      location: 'Remote (US)',
      education: 'B.S. / M.S. degree or equivalent practical experience',
      experience: `${experience} years`,
      role: jobTitle,
      job: jobTitle,
      skills: jobTitle === 'Software Engineer' 
        ? ['Java', 'Python', 'React', 'Databases', 'Git', 'CI/CD']
        : jobTitle === 'AI Engineer'
        ? ['Python', 'PyTorch', 'TensorFlow', 'LLMs', 'MLOps']
        : jobTitle === 'Data Analyst'
        ? ['SQL', 'Tableau', 'Excel', 'Python', 'Power BI']
        : jobTitle === 'Product Manager'
        ? ['Product Roadmap', 'Agile/Scrum', 'Stakeholder Management', 'Discovery']
        : ['Excel', 'Visio', 'Lucidchart', 'Process Mapping', 'SQL'],
      projects: ['Personal Application System Portfolio', 'Core Integration Service'],
      certifications: ['Certified Domain Specialist Badge'],
      achievements: ['Optimized transaction workflows by 20%'],
      score: randomScore,
      status: 'Applied',
      match: randomScore >= 85 ? 'High' : 'Medium',
      avatarInitials: `${firstName[0]}${lastName[0]}`.toUpperCase(),
      summary: `Applicant registered via the Career Portal for the ${jobTitle} opening.`,
      atsScore: randomScore,
      recommendation: randomScore >= 85 ? 'Strong Proceed' : 'Proceed',
      recommendationReasoning: 'Meets mandatory screening parameters and exhibits domain familiarity.',
      strengths: 'Matches baseline skill filters; positive academic or experience parameters.',
      weaknesses: 'Requires deep dive on advanced cloud orchestration architectures.',
      missingSkills: jobTitle === 'Software Engineer' ? 'Kubernetes, Kafka' : 'None'
    };

    // Save to our stateful data pool (writing to localStorage dynamically)
    addCandidate(newCandidate);

    // Redirect to the Careers Success Page passing details
    navigate('/careers/success', {
      state: {
        name: `${firstName} ${lastName}`,
        email,
        jobTitle
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Header Banner */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link to="/careers" className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-650 flex items-center justify-center shadow-md shadow-brand-500/10">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight text-slate-900 font-display text-lg">SmartRecruit <span className="text-brand-500 text-xs font-semibold px-2 py-0.5 rounded bg-brand-50 border border-brand-100 ml-1">CAREERS</span></span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-12">
        <div className="space-y-6">
          <Link to={`/careers/jobs/${id}`} className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-slate-700 transition-colors text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Job Specifications</span>
          </Link>

          <div className="premium-card p-6 space-y-6">
            <div className="pb-4 border-b border-slate-50">
              <h1 className="text-xl font-extrabold text-slate-850 font-display">Submit Application</h1>
              <p className="text-xs text-slate-500 mt-1">Applying for: <span className="font-bold text-brand-600">{jobTitle}</span></p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-650" htmlFor="fname">First Name <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="fname"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. John"
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-655" htmlFor="lname">Last Name <span className="text-red-500">*</span></label>
                  <input
                    id="lname"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="e.g. Doe"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Contact fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-650" htmlFor="email">Email Address <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john.doe@example.com"
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-slate-650" htmlFor="phone">Phone Number <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <Phone className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 019-9823"
                      className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-input focus-ring bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Experience input */}
              <div className="space-y-1.5 text-xs">
                <label className="font-semibold text-slate-650" htmlFor="exp">Years of Experience <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Clock className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-input focus-ring bg-white font-medium"
                  >
                    <option value="1">1 Year or Less</option>
                    <option value="3">2 - 4 Years</option>
                    <option value="6">5 - 7 Years</option>
                    <option value="9">8+ Years</option>
                  </select>
                </div>
              </div>

              {/* File Upload Zone */}
              <div className="space-y-2 text-xs">
                <span className="font-semibold text-slate-650">Upload Resume <span className="text-red-500">*</span></span>
                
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
                  <div className="h-10 w-10 rounded-xl bg-brand-550/10 text-brand-650 flex items-center justify-center mb-3">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  
                  <h4 className="font-bold text-slate-700 text-xs">Drag and drop your CV document here</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Accepted Formats: <span className="font-semibold text-slate-550">PDF, DOCX</span> (Max 5MB)</p>

                  <label className="mt-4 py-2 px-4 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl font-bold cursor-pointer transition-colors shadow-sm inline-block">
                    <span>Browse Document</span>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".pdf,.docx"
                      onChange={handleFileChange} 
                    />
                  </label>
                </div>
              </div>

              {/* Progress */}
              <AnimatePresence>
                {(uploading || singleFile) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                        <FileText className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-700 text-xs truncate max-w-[180px] sm:max-w-xs">{singleFile?.name}</h5>
                        <p className="text-[10px] text-slate-400">{singleFile?.size}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {uploading ? (
                        <div className="text-[10px] font-bold text-slate-450 bg-slate-100 px-2 py-1 rounded">
                          {uploadProgress}%
                        </div>
                      ) : uploadSuccess ? (
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 text-emerald-650 font-bold text-[10px] bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-650" />
                            <span>Ready</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSingleFile(null);
                              setUploadSuccess(false);
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                            title="Remove file"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={uploading || !singleFile}
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold transition-all shadow-md mt-2 flex items-center justify-center"
              >
                <span>Submit Applications</span>
              </button>

            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
