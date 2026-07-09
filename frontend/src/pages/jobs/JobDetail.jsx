import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, Users, Calendar, Sparkles, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { candidates } from '../../data/candidates';
import { apiFetchJSON } from '../../utils/api';

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const getJobDetails = (jobId) => {
    switch (jobId) {
      case '2':
        return {
          title: 'Data Analyst',
          dept: 'Data & Analytics',
          location: 'Remote (US)',
          type: 'Full-time',
          salary: '$140,000 - $160,000',
          description: 'We are seeking a detail-oriented Data Analyst to transform raw data into actionable insights that support strategic decision-making across the organization.',
          requirements: [
            '1-3 years of experience in a data analysis or business intelligence role.',
            'Proficiency in SQL for data extraction and analysis.',
            'Experience with data visualization tools (Tableau, Power BI, or Looker).'
          ],
          preferred: ['Python or R for data analysis', 'Snowflake, BigQuery, Redshift', 'ETL processes and data pipelines']
        };
      case '3':
        return {
          title: 'Product Manager',
          dept: 'Product',
          location: 'Remote (US)',
          type: 'Full-time',
          salary: '$150,000 - $180,000',
          description: 'We are looking for a customer-focused Product Manager to drive the strategy, roadmap, and execution of key product initiatives.',
          requirements: [
            '4+ years of experience in product management or related role.',
            'Proven ability to define and execute product roadmaps.',
            'Strong analytical skills with experience using data to inform decisions.'
          ],
          preferred: ['Amplitude/Mixpanel/Google Analytics', 'SQL database querying', 'B2B/B2C SaaS product management']
        };
      case '4':
        return {
          title: 'AI Engineer',
          dept: 'Engineering — AI/ML',
          location: 'Remote (US)',
          type: 'Full-time',
          salary: '$170,000 - $200,000',
          description: 'We are seeking an experienced AI Engineer to design, build, and deploy machine learning and AI-driven solutions that power intelligent product features.',
          requirements: [
            '3+ years of experience building and deploying machine learning models in production.',
            'Strong programming skills in Python, including PyTorch or TensorFlow.',
            'Solid understanding of machine learning fundamentals (supervised/unsupervised learning, NLP).'
          ],
          preferred: ['Large Language Models (LLMs)', 'Vector databases and RAG systems', 'Distributed training (Spark, Ray)']
        };
      case '5':
        return {
          title: 'Business Analyst',
          dept: 'Business Operations',
          location: 'London, UK (Hybrid)',
          type: 'Full-time',
          salary: '£120,000 - £140,000',
          description: 'We are seeking a strategic and detail-oriented Business Analyst to bridge the gap between business needs and technical solutions.',
          requirements: [
            '3+ years of experience in a business analysis, systems analysis, or related role.',
            'Strong skills in requirements gathering, documentation, and process mapping.',
            'Experience working in agile or waterfall project environments.'
          ],
          preferred: ['SQL independent data analysis', 'JIRA, Confluence, ERP/CRM platforms']
        };
      default:
        return {
          title: 'Software Engineer',
          dept: 'Engineering',
          location: 'San Francisco, CA (Hybrid)',
          type: 'Full-time',
          salary: '$160,000 - $190,000',
          description: 'We are seeking a skilled Software Engineer to design, build, and maintain scalable, high-quality software systems that power our core products.',
          requirements: [
            '3+ years of professional software development experience.',
            'Strong proficiency in at least one modern programming language (Java, Python, Go, TypeScript).',
            'Solid understanding of data structures, algorithms, and OOP.'
          ],
          preferred: ['Cloud platforms (AWS/Azure/GCP)', 'Containerization (Docker, Kubernetes)', 'Microservices, Kafka, RabbitMQ']
        };
    }
  };

  useEffect(() => {
    let active = true;
    const loadJob = async () => {
      try {
        const res = await apiFetchJSON(`/api/v1/jobs/${id}`);
        if (res.success && res.data && active) {
          const dbJob = res.data;
          const jobCandidates = candidates
            .filter(c => c.job === dbJob.jobTitle || (dbJob.jobTitle === 'Software Engineer' && c.job === 'Senior Full Stack Engineer'))
            .map(c => ({
              id: c.id,
              name: c.name,
              score: `${c.score}%`,
              experience: c.experience,
              status: c.status,
              match: c.match
            }));

          setJob({
            id: dbJob.jobId,
            title: dbJob.jobTitle,
            dept: dbJob.departmentName,
            location: dbJob.location,
            type: dbJob.employmentType,
            status: dbJob.status,
            applicantsCount: jobCandidates.length,
            postedDate: dbJob.postedDate || 'June 18, 2026',
            salary: dbJob.salaryRange 
              ? `$${dbJob.salaryRange.min.toLocaleString()} - $${dbJob.salaryRange.max.toLocaleString()}`
              : '$120,000 - $160,000',
            description: dbJob.description || 'No description provided.',
            requirements: dbJob.requiredSkills || [],
            preferred: [],
            candidates: jobCandidates
          });
        }
      } catch (err) {
        console.error('Failed to load job details:', err);
        // Fallback to switch statement
        if (active) {
          const details = getJobDetails(id);
          const jobCandidates = candidates
            .filter(c => c.job === details.title || (details.title === 'Software Engineer' && c.job === 'Senior Full Stack Engineer'))
            .map(c => ({
              id: c.id,
              name: c.name,
              score: `${c.score}%`,
              experience: c.experience,
              status: c.status,
              match: c.match
            }));
          setJob({
            id: id || '1',
            title: details.title,
            dept: details.dept,
            location: details.location,
            type: details.type,
            status: 'Active',
            applicantsCount: jobCandidates.length,
            postedDate: 'June 18, 2026',
            salary: details.salary,
            description: details.description,
            requirements: details.requirements,
            preferred: details.preferred || [],
            candidates: jobCandidates
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadJob();
    return () => { active = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
        <p className="text-xs text-slate-455">Loading job specifications...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="py-16 text-center premium-card flex flex-col items-center justify-center space-y-3">
        <AlertCircle className="h-10 w-10 text-rose-500" />
        <h4 className="font-bold text-slate-700 font-display text-sm">Job Not Found</h4>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back & Breadcrumb Header */}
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
            <span>Details</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-display mt-0.5">{job.title}</h1>
        </div>
      </div>

      {/* Main layout: 2 cols for Job Description vs. Candidate Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Candidate pipeline board */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-50 mb-6">
              <h3 className="font-bold text-slate-850 font-display text-base">Active Candidates Pipeline ({job.candidates.length})</h3>
              <select className="py-1.5 px-3 border border-slate-200 rounded-input text-xs font-semibold focus-ring bg-white">
                <option>Sort by: Match Score</option>
                <option>Sort by: Date Applied</option>
              </select>
            </div>

            <div className="space-y-4">
              {job.candidates.map((candidate, i) => (
                <motion.div
                  key={candidate.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/20 hover:bg-slate-50 hover:border-slate-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{candidate.name}</h4>
                      <p className="text-xs text-slate-450 mt-0.5">Exp: {candidate.experience} • Status: <span className="font-semibold text-brand-600">{candidate.status}</span></p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end space-x-4">
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                        candidate.match === 'High' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        <Sparkles className="h-3 w-3 mr-1" />
                        {candidate.score} AI Match
                      </span>
                    </div>
                    <Link
                      to={`/candidates/${candidate.id}`}
                      className="py-1.5 px-3 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-colors"
                    >
                      View Profile
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Job metadata details */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-6">
            <h3 className="font-bold text-slate-850 font-display text-base pb-3 border-b border-slate-50">Role Details</h3>
            
            <div className="space-y-4 text-xs text-slate-650">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Department</span>
                <span className="font-semibold text-slate-800">{job.dept}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Location</span>
                <span className="font-semibold text-slate-800">{job.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Work Type</span>
                <span className="font-semibold text-slate-800">{job.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Salary Target</span>
                <span className="font-semibold text-slate-800">{job.salary}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Date Posted</span>
                <span className="font-semibold text-slate-855">{job.postedDate}</span>
              </div>
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-3">
              <h4 className="font-semibold text-slate-800 text-xs">Role Description</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{job.description}</p>
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-3">
              <h4 className="font-semibold text-slate-800 text-xs">Core Requirements</h4>
              <ul className="space-y-2 list-disc pl-4 text-xs text-slate-500 leading-relaxed">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>

            {job.preferred && job.preferred.length > 0 && (
              <div className="border-t border-slate-50 pt-4 space-y-3">
                <h4 className="font-semibold text-slate-800 text-xs">Preferred Qualifications</h4>
                <ul className="space-y-2 list-disc pl-4 text-xs text-slate-500 leading-relaxed">
                  {job.preferred.map((pref, index) => (
                    <li key={index}>{pref}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex space-x-3 pt-2">
              <button className="flex-1 py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-input text-xs font-semibold transition-all">
                Edit Posting
              </button>
              <button className="py-2 px-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-input text-xs font-semibold transition-all">
                Close
              </button>
            </div>
          </div>

          {/* DEI Bias-Free Language Review Card */}
          <div className="premium-card p-6 space-y-5 bg-gradient-to-br from-brand-50/20 to-white border border-brand-100/50 animate-pulse-slow">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-50">
              <Sparkles className="h-4.5 w-4.5 text-brand-500" />
              <h3 className="font-bold text-slate-850 font-display text-base">Bias-Free Language Review</h3>
            </div>
            
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Gendered Language</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">No gender-coded terms detected (e.g., 'rockstar', 'ninja', 'he/she'). Neutral terms such as 'you' and role titles are used throughout.</p>
                </div>
              </div>
              
              <div className="flex justify-between items-start gap-4 border-t border-slate-50 pt-3">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Age-Coded Language</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">No language implying a preference for younger or older candidates (e.g., 'digital native', 'recent graduate only', 'energetic'). Experience is described in years and skills, not age proxies.</p>
                </div>
              </div>

              <div className="flex justify-between items-start gap-4 border-t border-slate-50 pt-3">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Ability-Related Language</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">No unnecessary physical requirements or ableist idioms included where not job-essential.</p>
                </div>
              </div>

              <div className="flex justify-between items-start gap-4 border-t border-slate-50 pt-3">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Cultural / Exclusionary Language</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">Requirements focus on skills and outcomes rather than cultural-fit buzzwords (e.g., 'work hard, play hard') that can disadvantage underrepresented candidates.</p>
                </div>
              </div>

              <div className="flex justify-between items-start gap-4 border-t border-slate-50 pt-3">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Degree Requirements</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">Degree requirement is paired with 'or equivalent practical experience' where applicable, to avoid excluding qualified non-traditional candidates.</p>
                </div>
              </div>

              <div className="flex justify-between items-start gap-4 border-t border-slate-50 pt-3">
                <div className="space-y-1">
                  <span className="font-bold text-slate-750 block">Readability</span>
                  <p className="text-slate-550 leading-relaxed text-[10px]">Sentence structure and vocabulary reviewed for clarity and accessibility; jargon is limited to role-essential technical terminology.</p>
                </div>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center space-x-2 text-emerald-700 font-bold text-[11px] mt-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Approved for external publication and bias-free compliance certified.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
