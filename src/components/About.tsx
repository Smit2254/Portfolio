import React from 'react';
import { motion } from 'motion/react';
import { User, GraduationCap, Code, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import { PERSONAL_INFO, ACHIEVEMENTS } from '../data/portfolioData';

export const About: React.FC = () => {
  const engineeringValues = [
    {
      title: 'Component-Driven Architecture',
      description: 'Building modular, atomic, and strictly typed React components that are easy to test, maintain, and scale across large teams.',
      icon: <Code className="w-5 h-5 text-cyan-400" />
    },
    {
      title: 'Performance & UX Craftsmanship',
      description: 'Optimizing bundle size, rendering performance, Lighthouse metrics, and fluid touch/hover interactions.',
      icon: <Zap className="w-5 h-5 text-amber-400" />
    },
    {
      title: 'AI & Full Stack Integration',
      description: 'Fusing modern frontend engineering with Node.js/Express backends, Prisma ORM, and Gemini/GPT AI APIs.',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />
    },
    {
      title: 'Continuous Technical Evolution',
      description: 'Currently pursuing M.Tech in AI to bridge deep learning models with responsive user interfaces.',
      icon: <GraduationCap className="w-5 h-5 text-emerald-400" />
    }
  ];

  const funFacts = [
    "🚀 Passioned about building pixel-perfect clones and UI component systems.",
    "🎓 M.Tech Artificial Intelligence student pursuing AI-driven full-stack tools.",
    "💻 Dual Star Certified in Java and C++ programming fundamentals.",
    "📚 Active intern alumnus at TatvaSoft and Avesta Technologies.",
    "⚡ Loves keyboard shortcuts, terminal CLIs, and clean dark themes."
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            <User className="w-3.5 h-3.5" />
            <span>Developer Journey & Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Smit Bhavsar</span>
          </h2>
          <p className="text-slate-400 font-light text-base sm:text-lg leading-relaxed">
            A developer who believes that great code is invisible—it simply yields fast, elegant, and reliable digital experiences.
          </p>
        </div>

        {/* Interactive Achievements Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl hover:border-cyan-500/40 transition-colors group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-cyan-400 group-hover:scale-105 transition-transform">
                {ach.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 mt-2">{ach.label}</div>
              <div className="text-xs text-slate-400 mt-1 leading-relaxed font-light">{ach.sublabel}</div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid: Bio + Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Bio Card */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                SB
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-100">{PERSONAL_INFO.name}</h3>
                <p className="text-xs font-mono text-cyan-400">{PERSONAL_INFO.title}</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {PERSONAL_INFO.bio}
            </p>

            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Quick Highlights</h4>
              <div className="space-y-2">
                {funFacts.map((fact, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Engineering Values Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {engineeringValues.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-lg hover:border-blue-500/40 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="text-base font-bold text-slate-100">{val.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">{val.description}</p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
