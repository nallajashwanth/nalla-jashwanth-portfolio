import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle2 } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wider uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Academic Background
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Education & <span className="text-gradient">Academic Excellence</span>
          </motion.h2>

          <motion.p
            className="text-slate-300 text-base leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Specializing in Computer Science & Engineering with focus on Artificial Intelligence and Machine Learning algorithms.
          </motion.p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {EDUCATION_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              className="glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-blue-500/40 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Degree Badge & Institution */}
                <div className="md:col-span-8 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-md">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-semibold text-purple-400">
                        {item.specialization}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm font-medium flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span>{item.institution}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                    <span className="flex items-center space-x-1 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>{item.timeline}</span>
                    </span>
                    <span className="flex items-center space-x-1 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.location}</span>
                    </span>
                    <span className="flex items-center space-x-1 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/30 text-cyan-400 font-bold">
                      <Award className="w-3.5 h-3.5" />
                      <span>{item.grade}</span>
                    </span>
                  </div>
                </div>

                {/* Coursework & Key Focus Areas */}
                <div className="md:col-span-4 space-y-3 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-medium text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Achievements Footer */}
              {item.achievements && item.achievements.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
