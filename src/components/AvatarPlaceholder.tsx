import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Code2, Brain } from 'lucide-react';

export const AvatarPlaceholder: React.FC = () => {
  return (
    <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto flex items-center justify-center">
      {/* Outer Rotating Glowing Ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-2 rounded-full border border-purple-500/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      />

      {/* Radial Glow Orbs behind Avatar */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/30 via-purple-600/30 to-cyan-500/20 blur-2xl animate-pulse-glow" />

      {/* Main Avatar Container */}
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-1 bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400 shadow-2xl shadow-blue-500/20">
        <div className="w-full h-full rounded-full bg-[#0b0f17] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden group">
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

          {/* Central Animated Tech Icon */}
          <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
            <Bot className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 group-hover:text-purple-400 transition-colors duration-300" />
            <motion.div
              className="absolute -top-1 -right-1 text-cyan-400"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          </div>

          {/* Initials / Name Badge */}
          <h3 className="relative z-10 text-2xl font-bold tracking-wider text-white">
            <span className="text-blue-400">N</span>ALLA <span className="text-purple-400">J</span>ASHWANTH
          </h3>
          <p className="relative z-10 text-xs font-medium text-slate-400 tracking-wider mt-1">
            CSE (AI & ML)
          </p>

          {/* Corner Floating Tech Badges */}
          <motion.div
            className="absolute top-4 left-4 p-2 rounded-lg bg-blue-950/80 border border-blue-500/30 text-blue-400 shadow-lg"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Brain className="w-4 h-4" />
          </motion.div>

          <motion.div
            className="absolute bottom-4 right-4 p-2 rounded-lg bg-purple-950/80 border border-purple-500/30 text-purple-400 shadow-lg"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Code2 className="w-4 h-4" />
          </motion.div>
        </div>
      </div>

      {/* Floating Status Tag */}
      <motion.div
        className="absolute -bottom-2 sm:bottom-0 px-4 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/40 backdrop-blur-md flex items-center space-x-2 shadow-xl z-20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-xs font-semibold text-slate-200">Open to Roles</span>
      </motion.div>
    </div>
  );
};
