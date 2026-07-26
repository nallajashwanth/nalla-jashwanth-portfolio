import React from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-wider uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Professional Credentials
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Certifications & <span className="text-gradient">Specializations</span>
          </motion.h2>

          <motion.p
            className="text-slate-300 text-base leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Industry verified credentials validating technical proficiency across Machine Learning, Data Analytics, and Android Development.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATIONS_DATA.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="glass-card p-8 rounded-3xl border border-white/10 relative flex flex-col justify-between group hover:border-blue-500/40"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cert.badgeColor} p-[1px]`}>
                      <div className="w-full h-full bg-[#0b0f17] rounded-[15px] flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-400">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-bold text-cyan-400">
                    {cert.issueDate}
                  </span>
                </div>

                {/* Skills Verified */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Verified Competencies Covered
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skillsCovered.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 flex items-center space-x-1.5"
                      >
                        <CheckCircle2 className="w-3 h-3 text-blue-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified Shield Badge */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Credential Verified</span>
                </span>
                <span className="text-slate-500 font-mono">Issued {cert.issueDate}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
