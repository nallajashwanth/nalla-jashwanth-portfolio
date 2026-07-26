import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Database, Globe, Target, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Database,
      title: 'Data Analytics & Insights',
      color: 'from-cyan-500 to-blue-600',
      textColor: 'text-cyan-400',
      description: 'Transforming raw unstructured data into actionable business intelligence using SQL, Pandas, NumPy, statistical modeling, and interactive dashboards.'
    },
    {
      icon: Brain,
      title: 'Data Science & Machine Learning',
      color: 'from-blue-500 to-indigo-600',
      textColor: 'text-blue-400',
      description: 'Designing robust ML algorithms, predictive models, Support Vector Machines (SVM), NLP sentiment mining pipelines, and Generative AI applications.'
    },
    {
      icon: Globe,
      title: 'Web Development & Engineering',
      color: 'from-purple-500 to-pink-600',
      textColor: 'text-purple-400',
      description: 'Building modern responsive web interfaces using JavaScript, React, HTML5/CSS3, clean component architecture, and RESTful API integration.'
    }
  ];

  const highlights = [
    'B.Tech CSE (AI & ML) Student (2023-2027) with strong CS core foundation',
    'Proven track record with major end-to-end technical projects in Data & ML',
    'Hands-on proficiency in Python, SQL, Java, React, HTML5/CSS3',
    'Strong analytical problem solving, data modeling, and algorithmic reasoning'
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-wider uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Engineering Intelligence & <span className="text-gradient">Building Data Driven Solutions</span>
          </motion.h2>

          <motion.p
            className="text-slate-300 text-base sm:text-lg leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {PERSONAL_INFO.bio}
          </motion.p>
        </div>

        {/* 3 Core Focus Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${pillar.color} p-[1px] mb-6`}>
                <div className="w-full h-full bg-[#0b0f17] rounded-[15px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                  <pillar.icon className={`w-7 h-7 ${pillar.textColor} group-hover:text-white transition-colors`} />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {pillar.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                {pillar.description}
              </p>

              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Career Objective & Key Highlights Grid */}
        <motion.div
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">Career Goal & Placement Focus</h3>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                As a B.Tech CSE (AI & ML) student (2023–2027), my primary career objective is to contribute as a <strong className="text-cyan-400">Data Analyst</strong>, <strong className="text-blue-400">Data Scientist</strong>, or <strong className="text-purple-400">Web Developer</strong>. I am eager to apply my data modeling, machine learning algorithms, and web development skills to deliver high-value technical solutions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start space-x-2 text-slate-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-blue-400 block mb-1">3+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Major Projects</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-purple-400 block mb-1">3+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Certifications</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-cyan-400 block mb-1">10+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Core Skills</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 block mb-1">8.5+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">CGPA Score</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
