import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2, User, Code, GraduationCap, Briefcase, Sparkles, Printer } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA, EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';

interface ResumeProps {
  onDownloadResume: () => void;
}

export const Resume: React.FC<ResumeProps> = ({ onDownloadResume }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'projects' | 'education'>('overview');

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wider uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Placement Document
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Curriculum Vitae / <span className="text-gradient">Interactive Resume</span>
          </motion.h2>

          <motion.p
            className="text-slate-300 text-base leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            ATS-optimized technical resume summary tailored for Data Analyst, Data Scientist, and Web Development recruiters.
          </motion.p>
        </div>

        {/* Action Header Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-center sm:text-left">
            <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg shrink-0">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Nalla Jashwanth — Resume Document</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                B.Tech CSE (AI & ML) (2023–2027) | Target Roles: Data Analyst, Data Scientist, Web Developer
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-700 transition-all flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Preview</span>
            </button>

            <button
              onClick={onDownloadResume}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all shadow-lg shadow-blue-600/30 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center space-x-2 mb-8 flex-wrap gap-y-2">
          {[
            { id: 'overview', label: 'Resume Summary', icon: User },
            { id: 'skills', label: 'Technical Stack', icon: Code },
            { id: 'projects', label: 'Showcase Projects', icon: Briefcase },
            { id: 'education', label: 'Education & Certs', icon: GraduationCap },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center space-x-2 transition-all duration-300 ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Resume View Container */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative min-h-[420px]">
          
          {/* Tab Content: Overview */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="border-b border-white/10 pb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{PERSONAL_INFO.name}</h3>
                <p className="text-blue-400 font-semibold text-sm mb-3">{PERSONAL_INFO.headline}</p>
                <p className="text-slate-300 text-sm leading-relaxed">{PERSONAL_INFO.bio}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Target Roles & Specialization</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      <span><strong>1. Data Analyst</strong> (SQL, Pandas, NumPy, Business Intelligence, Data Viz)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400" />
                      <span><strong>2. Data Scientist</strong> (Machine Learning, Scikit-Learn, SVM, PyTorch, Generative AI)</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400" />
                      <span><strong>3. Web Developer</strong> (JavaScript, React, HTML5/CSS3, REST APIs, Web UI Design)</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">Contact & Profiles</h4>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p><strong>Email:</strong> {PERSONAL_INFO.email}</p>
                    <p><strong>Location:</strong> {PERSONAL_INFO.location}</p>
                    <p><strong>GitHub:</strong> <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">{PERSONAL_INFO.github}</a></p>
                    <p><strong>LinkedIn:</strong> <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-purple-400 underline">{PERSONAL_INFO.linkedin}</a></p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tab Content: Skills */}
          {activeTab === 'skills' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                ATS Skill Categories & Technologies
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-cyan-400 mb-3">Data Analytics & SQL</h4>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                    SQL Queries, Database Management Systems (DBMS), Pandas, NumPy, Data Cleaning, Matplotlib, Seaborn, PowerBI / Tableau, Statistical Analysis.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-blue-400 mb-3">Data Science & AI</h4>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                    Python, Scikit-Learn, Support Vector Machines (SVM), PyTorch, TensorFlow, Natural Language Processing (NLP), Generative AI (LLMs), Model Evaluation & Tuning.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-purple-400 mb-3">Web Development</h4>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                    JavaScript, React, HTML5, CSS3, Flexbox & Grid, Glassmorphic UI Design, REST API Integration, Responsive Layouts.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-emerald-400 mb-3">Programming & Core CS</h4>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                    Python, Java, Data Structures & Algorithms, Object-Oriented Programming (OOP), Operating Systems, DBMS.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tab Content: Projects */}
          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Key Technical Projects Summary
              </h3>

              <div className="space-y-6">
                {PROJECTS_DATA.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white">{proj.title}</h4>
                      <span className="text-xs font-bold text-cyan-400 px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                        {proj.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.techStack.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab Content: Education */}
          {activeTab === 'education' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Education & Credentials
              </h3>

              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                  <p className="text-xs font-semibold text-purple-400">{edu.specialization}</p>
                  <p className="text-xs text-slate-300 font-semibold">{edu.institution}</p>
                  <p className="text-xs text-slate-400">{edu.timeline} | {edu.grade}</p>
                </div>
              ))}

              <div className="pt-4">
                <h4 className="text-sm font-bold text-cyan-400 mb-3">Certifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CERTIFICATIONS_DATA.map((c) => (
                    <div key={c.id} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
                      <p className="font-bold text-slate-200">{c.title}</p>
                      <p className="text-slate-400">{c.issuer} ({c.issueDate})</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};
