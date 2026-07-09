import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, FileText, Check, Award, HelpCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiFetchJSON } from '../../utils/api';

export default function CareersDetail() {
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
          type: 'Full-Time',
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
          type: 'Full-Time',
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
          type: 'Full-Time',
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
          type: 'Full-Time',
          salary: '£120,000 - £140,050',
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
          type: 'Full-Time',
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
          setJob({
            id: dbJob.jobId,
            title: dbJob.jobTitle,
            dept: dbJob.departmentName,
            location: dbJob.location,
            type: dbJob.employmentType,
            status: dbJob.status,
            postedDate: dbJob.postedDate || 'June 18, 2026',
            salary: dbJob.salaryRange 
              ? `$${dbJob.salaryRange.min.toLocaleString()} - $${dbJob.salaryRange.max.toLocaleString()}`
              : '$120,000 - $160,000',
            description: dbJob.description || 'No description provided.',
            requirements: dbJob.requiredSkills || [],
            preferred: []
          });
        }
      } catch (err) {
        console.error('Failed to load careers job details:', err);
        if (active) {
          const details = getJobDetails(id);
          setJob({
            id: id || '1',
            title: details.title,
            dept: details.dept,
            location: details.location,
            type: details.type,
            status: 'Active',
            postedDate: 'June 18, 2026',
            salary: details.salary,
            description: details.description,
            requirements: details.requirements,
            preferred: details.preferred || []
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
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center font-sans">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
        <p className="text-xs text-slate-455 mt-2">Loading specifications...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center font-sans space-y-3">
        <AlertCircle className="h-10 w-10 text-rose-500" />
        <h4 className="font-bold text-slate-700 font-display text-sm">Job Not Found</h4>
        <Link to="/careers/jobs" className="text-xs text-brand-500 font-semibold hover:underline">Back to positions list</Link>
      </div>
    );
  }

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
          
          <div className="flex items-center space-x-4">
            <Link to="/login" className="py-2 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-all shadow-md">
              Internal Portal
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 space-y-6">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link to="/careers/jobs" className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-slate-700 transition-colors text-xs font-semibold">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Job Search</span>
          </Link>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-105 border border-slate-200/50 px-2.5 py-1 rounded">Open Vacancy</span>
        </div>

        {/* Content Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Details (2 cols wide) */}
          <div className="md:col-span-2 space-y-6">
            <div className="premium-card p-6 space-y-6">
              <div className="space-y-2 pb-4 border-b border-slate-50">
                <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded border border-brand-100 uppercase tracking-wider inline-block">{job.dept}</span>
                <h2 className="text-2xl font-extrabold text-slate-900 font-display mt-2">{job.title}</h2>
                <div className="flex items-center space-x-4 text-slate-400 text-xs font-semibold pt-1">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{job.location}</span>
                  </div>
                  <span>•</span>
                  <span>{job.type}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-slate-800 text-sm">Role Summary</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">{job.description}</p>
              </div>

              <div className="space-y-3.5">
                <h4 className="font-bold text-slate-800 text-sm">Key Responsibilities & Requirements</h4>
                <ul className="space-y-3.5">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-2 text-xs text-slate-500 font-normal leading-relaxed">
                      <Check className="h-4 w-4 text-brand-550 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {job.preferred && job.preferred.length > 0 && (
                <div className="space-y-3.5">
                  <h4 className="font-bold text-slate-800 text-sm">Preferred Qualifications</h4>
                  <ul className="space-y-3.5">
                    {job.preferred.map((pref, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-slate-500 font-normal leading-relaxed">
                        <Award className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                        <span>{pref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Quick Specifications Sidebar Card (1 col wide) */}
          <div className="space-y-6">
            <div className="premium-card p-6 space-y-6">
              <h3 className="font-bold text-slate-800 font-display text-sm pb-2.5 border-b border-slate-50">Quick Facts</h3>
              
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-400 block font-medium">Department</span>
                  <span className="font-bold text-slate-700">{job.dept}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 block font-medium">Salary Target</span>
                  <span className="font-bold text-slate-700">{job.salary}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 block font-medium">Schedule</span>
                  <span className="font-bold text-slate-700">{job.type}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 block font-medium">Location</span>
                  <span className="font-bold text-slate-700">{job.location}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50">
                <Link
                  to={`/careers/apply/${id}`}
                  className="w-full py-3 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-1.5"
                >
                  <FileText className="h-4 w-4" />
                  <span>Apply For This Position</span>
                </Link>
              </div>
            </div>

            <div className="p-4.5 bg-slate-100 rounded-2xl border border-slate-200/50 flex space-x-3 text-slate-500 text-xs">
              <HelpCircle className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
              <p className="leading-relaxed">Need help requesting reasonable accommodations during the recruitment process? Contact us at <span className="font-semibold text-brand-600">recruitment@company.com</span>.</p>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs">
          &copy; 2026 SmartRecruit Inc. All rights reserved. Equal Opportunity Employer.
        </div>
      </footer>
    </div>
  );
}
