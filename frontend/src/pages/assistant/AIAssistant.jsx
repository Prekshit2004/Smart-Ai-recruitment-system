import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  User, 
  Bot, 
  HelpCircle, 
  ArrowRight,
  FileText,
  Briefcase,
  Users,
  MessageSquare,
  Scale,
  Brain,
  Terminal,
  Loader
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { 
      role: 'bot', 
      content: 'Hello! I am your AI Recruitment Assistant. I am trained in semantic candidate indexing, DEI compliance review, and natural language applicant search. You can type a query or choose one of my recruiting skill presets on the side.' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Reusable preset skill routines
  const presetSkills = [
    { 
      name: 'Resume Summary', 
      prompt: 'Summarize the resume of candidate Aarav Mehta.',
      response: `### 📄 Candidate CV Profile: Aarav Mehta
*   **Target Requisition:** Senior Full Stack Engineer (95% suitability score)
*   **Experience Level:** 5 Years (Senior Software Engineer)
*   **Key Credentials:** IIT Delhi B.Tech (2022), AWS Certified Developer Associate, Oracle Java Professional.
*   **Core Technical Stack:** Java, Spring Boot, Microservices, Docker, Kubernetes, AWS, MongoDB, PostgreSQL.
*   **Key Achievement Highlight:** Led migration to microservices, reduced API response time by 40%, Employee Excellence Award (2025).
*   **AI Verdict:** Highly recommended. Match score is exceptional with no core capability gaps.`
    },
    { 
      name: 'Generate Job Description', 
      prompt: 'Generate an enterprise job description for a Senior React & Tailwind Developer.',
      response: `### 💼 Position Post: Senior React & Tailwind Developer
*   **Department:** Engineering
*   **Location:** SF Bay Area / Hybrid
*   **Work Schedule:** Full-time

#### 🚀 Key Responsibilities:
*   Lead client architecture migrations from legacy systems to modern React state contexts.
*   Enforce professional, responsive UI aesthetics using Tailwind CSS configurations.
*   Optimize frontend asset bundles, reducing initial client load speeds under 1.2s.

#### 🛠️ Candidate Core Requirements:
*   4+ years building responsive SPAs using React (hooks, custom contexts, state hooks).
*   High proficiency with custom Tailwind utility extensions and PostCSS configurations.
*   Familiarity with HMR tooling configurations and build pipelines (Vite/Rolldown).`
    },
    { 
      name: 'Compare Candidates', 
      prompt: 'Compare candidates Aarav Mehta and Rahul Sharma for the Senior Full Stack Engineer role.',
      response: `### 📊 Candidate Comparison: Senior Full Stack Engineer

| Evaluation Metric | Aarav Mehta (AM) | Rahul Sharma (RS) |
| :--- | :--- | :--- |
| **ATS Match Rating** | **95%** | **82%** |
| **Experience** | 5 Years | 3 Years |
| **Found Stack** | Java, Spring Boot, AWS, Docker, Kubernetes, PostgreSQL | Java, SQL, HTML, CSS |
| **Missing Gaps** | None | Spring Boot, Docker, Kubernetes, AWS |
| **Assessment Score**| 98/100 (Exceptional) | 78/100 (Average) |

**AI Verdict:** Aarav Mehta is the stronger candidate due to extensive cloud scaling and microservices architecture. Rahul Sharma is a suitable mid-level engineer but has critical stack gaps for this senior role.`
    },
    { 
      name: 'Interview Questions', 
      prompt: 'Generate technical interview questions targeting PostgreSQL gaps for candidate Rahul Sharma.',
      response: `### ❓ Targeted Interview Questions: Rahul Sharma (PostgreSQL Gaps)
*   **Question 1 (DB Performance):** *“Your profile shows basic SQL knowledge, but our database requires heavy query optimization. Explain B-Tree indexing in PostgreSQL and under what circumstances you would use Index-Only Scans.”*
*   **Question 2 (Concurrency):** *“How would you debug connection pooling limits in a Java application communicating with a PostgreSQL database under load?”*
*   **Question 3 (Locks & Transactions):** *“Describe the difference between pessimistic and optimistic locking and how to prevent deadlocks in PostgreSQL transactions.”*`
    },
    { 
      name: 'DEI Bias Check', 
      prompt: 'Perform a DEI language neutrality scan on the drafted Product Designer job post.',
      response: `### ⚖️ DEI Neutrality Scan: Product Designer Draft
*   **Neutrality Score:** 72/100 (Needs Optimization)
*   **Language Skew:** High Masculine Adjective Frequency (2.4x target average)

#### ⚠️ Flagged Adjectives & Phrasing:
1.  **"aggressively scale UI pipelines"** -> *Recommendation:* Replace with *"expand user interfaces rapidly"*.
2.  **"seeking a dominant designer"** -> *Recommendation:* Replace with *"seeking an established UI designer"*.
3.  **"must have Stanford or equivalent pedigree"** -> *Recommendation:* Replace with *"B.S. in Design or equivalent industry portfolio experience"* to broaden candidate yield.`
    }
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Look for preset responses first
    const matchedSkill = presetSkills.find(s => s.prompt.toLowerCase() === text.toLowerCase());
    
    setTimeout(() => {
      setIsTyping(false);
      let botContent = "I have analyzed your prompt. Let me compile the appropriate applicant profiles and query parameters. ";
      
      if (matchedSkill) {
        botContent = matchedSkill.response;
      } else {
        // Natural language fallback answers
        if (text.toLowerCase().includes('react')) {
          botContent = "I analyzed current candidates. We currently have 3 profiles matching 'React' with high match indexes: Ananya Sharma (93%), Rohan Kapoor (94%), and Pooja Gupta (80%). Suggest checking the Candidate Pool to schedule technical assessed slots.";
        } else if (text.toLowerCase().includes('interview')) {
          botContent = "You have 3 technical interviews scheduled tomorrow. Google Meet coordinates are sync'd. Suggest checking the Interviews Scheduler Agenda console.";
        } else {
          botContent = `Based on current databases, I located matching variables for "${text}". Suggest running a detailed Sourcing channel audit inside the Reports panel.`;
        }
      }

      setMessages(prev => [...prev, { role: 'bot', content: botContent }]);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display flex items-center">
          <Brain className="h-8 w-8 text-brand-500 mr-3 shrink-0 animate-pulse-slow" />
          <span>AI Recruiting Assistant</span>
        </h1>
        <p className="text-slate-500 text-sm mt-1">Chat in natural language to compile applicant files, generate job specs, audit DEI language, and draft interview slots.</p>
      </div>

      {/* Main Grid: Left Preset Buttons, Center Chat Window */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-[calc(100vh-270px)] min-h-[550px]">
        
        {/* Left Side: Preset AI Skills Panel (1 Col wide) */}
        <div className="space-y-4 lg:col-span-1">
          <div className="premium-card p-5 space-y-4.5 h-full overflow-y-auto bg-slate-50/40">
            <div className="flex items-center space-x-2 text-brand-600">
              <Sparkles className="h-4.5 w-4.5 shrink-0" />
              <h4 className="font-bold font-display text-xs">AI Agent Skills</h4>
            </div>

            <div className="flex flex-col gap-2.5">
              {presetSkills.map((skill) => (
                <button
                  key={skill.name}
                  onClick={() => handleSend(skill.prompt)}
                  className="w-full text-left p-3 rounded-xl border border-slate-205 hover:border-brand-200 hover:bg-brand-50/30 text-xs font-semibold text-slate-700 bg-white transition-all hover:translate-x-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span>{skill.name}</span>
                    <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center / Right: The Chatbot UI Workspace (3 Cols wide) */}
        <div className="lg:col-span-3 premium-card flex flex-col overflow-hidden h-full">
          
          {/* Chat Window Body */}
          <div className="flex-grow p-6 overflow-y-auto space-y-5 bg-slate-50/10">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex space-x-3 max-w-3xl text-xs ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Avatar Initial Icon */}
                <div className={`h-9.5 w-9.5 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${
                  msg.role === 'user' 
                    ? 'bg-brand-500 text-white border-brand-600 font-bold' 
                    : 'bg-white text-brand-650 border-slate-100'
                }`}>
                  {msg.role === 'user' ? <User className="h-4.5 w-4.5" /> : <Bot className="h-4.5 w-4.5" />}
                </div>

                {/* Bubble Content (Formatted Markdown inside bot content) */}
                <div className={`p-4.5 rounded-2xl leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-brand-550 text-white rounded-tr-none' 
                    : 'bg-white text-slate-750 border border-slate-100 rounded-tl-none shadow-sm'
                }`}>
                  {msg.role === 'user' ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    // Simple Markdown / HTML renderer simulation
                    <div className="space-y-3.5 markdown-body">
                      {msg.content.split('\n\n').map((paragraph, pIdx) => {
                        if (paragraph.startsWith('### ')) {
                          return <h4 key={pIdx} className="font-extrabold text-sm text-slate-850 font-display border-b border-slate-50 pb-1.5">{paragraph.replace('### ', '')}</h4>;
                        }
                        if (paragraph.startsWith('#### ')) {
                          return <h5 key={pIdx} className="font-bold text-xs text-slate-800">{paragraph.replace('#### ', '')}</h5>;
                        }
                        if (paragraph.startsWith('*   ') || paragraph.startsWith('-   ')) {
                          return (
                            <ul key={pIdx} className="list-disc pl-4.5 space-y-1 text-slate-650">
                              {paragraph.split('\n').map((li, liIdx) => (
                                <li key={liIdx}>{li.replace(/^\*   |^-   /, '')}</li>
                              ))}
                            </ul>
                          );
                        }
                        if (paragraph.startsWith('|')) {
                          // Renders comparative table variables
                          const rows = paragraph.split('\n').filter(r => r.trim());
                          return (
                            <div key={pIdx} className="overflow-x-auto my-2 border border-slate-100 rounded-lg">
                              <table className="w-full text-left border-collapse text-[11px]">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-650">
                                    {rows[0].split('|').slice(1, -1).map((th, thIdx) => (
                                      <th key={thIdx} className="py-2 px-3.5 font-bold">{th.trim()}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-600 bg-white">
                                  {rows.slice(2).map((tr, trIdx) => (
                                    <tr key={trIdx}>
                                      {tr.split('|').slice(1, -1).map((td, tdIdx) => (
                                        <td key={tdIdx} className="py-2 px-3.5" dangerouslySetInnerHTML={{ __html: td.trim().replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );
                        }
                        return <p key={pIdx} className="text-slate-650 leading-relaxed" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Simulated Typing State */}
            {isTyping && (
              <div className="flex space-x-3 max-w-2xl text-xs">
                <div className="h-9.5 w-9.5 rounded-xl bg-white text-brand-650 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="h-4.5 w-4.5 animate-bounce" />
                </div>
                <div className="p-4 bg-white text-slate-500 border border-slate-100 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2">
                  <Loader className="h-3.5 w-3.5 animate-spin text-brand-500" />
                  <span>AI Agent is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Form input chat bar */}
          <div className="p-4 border-t border-slate-100 bg-white">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} 
              className="flex items-center space-x-3 bg-slate-50/50 border border-slate-205 rounded-input px-3.5 py-1 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2 focus-within:bg-white transition-all shadow-inner"
            >
              <input
                type="text"
                placeholder="Ask AI Recruiting Assistant about candidate profiles, DEI checks..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-grow py-3.5 text-xs outline-none text-slate-800 placeholder-slate-400 bg-transparent"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="p-2 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-200 text-white rounded-lg transition-colors flex items-center justify-center shrink-0 disabled:pointer-events-none"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
