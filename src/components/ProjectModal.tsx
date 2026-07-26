import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../types/portfolio';
import { X, ExternalLink, Cpu, CheckCircle2, Layers, Zap } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          className="relative w-full max-w-4xl bg-[#0b0f17] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header Image / Gradient banner */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900 shrink-0">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/40 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 text-slate-300 hover:text-white border border-white/10 backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title overlay */}
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 text-xs font-semibold tracking-wide uppercase">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Modal Body Content (Scrollable) */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto custom-scrollbar">
            
            {/* Metrics highlight bar */}
            {project.metrics && (
              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center space-x-3 text-blue-300 text-sm font-semibold">
                <Zap className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>{project.metrics}</span>
              </div>
            )}

            {/* Full Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-blue-400" />
                <span>Project Overview & Core Functionality</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {/* Technical Architecture */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Layers className="w-5 h-5 text-purple-400" />
                <span>System Architecture & Engineering Design</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.architecture.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features & Outcomes */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">Key Features & Value Delivered</h3>
              <ul className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="text-sm text-slate-300 flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Action Buttons */}
          <div className="p-6 bg-slate-900/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center space-x-2 transition-colors text-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View GitHub Code</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 flex items-center space-x-2 transition-all shadow-md text-sm"
              >
                <span>Live Repository / Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
