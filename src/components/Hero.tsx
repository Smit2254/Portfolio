import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import { DeveloperAvatar } from './DeveloperAvatar';
import { TerminalWindow } from './TerminalWindow';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenContact }) => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id='hero' className='relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden'>
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center'>
          {/* Left Column: Headline, Bio & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-7 space-y-6 text-center lg:text-left'
          >
            {/* Status Pill */}
            <div className='inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono backdrop-blur-md shadow-lg'>
              <span className='w-2 h-2 rounded-full bg-emerald-400 animate-ping' />
              <span className='w-2 h-2 rounded-full bg-emerald-400 shrink-0' />
              <span className='font-medium text-slate-200'>Full Stack & Frontend Developer • M.Tech AI @ ADIT</span>
            </div>

            {/* Main Headline */}
            <div className='space-y-3'>
              <h1 className='text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.08]'>
                Crafting{' '}
                <span className='bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent'>
                  Pixel-Perfect
                </span>{' '}
                React & Web Systems.
              </h1>
              <p className='text-lg sm:text-xl text-slate-400 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed'>
                Hi, I'm <strong className='text-slate-100 font-semibold'>{PERSONAL_INFO.name}</strong>. I specialize in
                building high-performance React.js & Next.js applications, component-driven UI architectures, type-safe
                APIs, and seamless AI integrations.
              </p>
            </div>

            {/* Action Buttons */}
            <div className='pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4'>
              <button
                onClick={scrollToProjects}
                className='group px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 text-white font-medium text-sm shadow-xl shadow-blue-500/20 hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer'
              >
                <span>Explore Projects</span>
                <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
              </button>

              <button
                onClick={onOpenResume}
                className='px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 text-slate-200 font-medium text-sm shadow-lg hover:border-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer'
              >
                <FileText className='w-4 h-4 text-cyan-400' />
                <span>View Resume</span>
              </button>
            </div>

            {/* Quick Experience Badges */}
            <div className='pt-6 border-t border-slate-800/60 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left'>
              <div className='space-y-0.5'>
                <div className='text-2xl font-bold font-mono text-cyan-400'>1.5+ Yrs</div>
                <div className='text-xs text-slate-400 font-medium'>Industry Internships</div>
              </div>
              <div className='space-y-0.5'>
                <div className='text-2xl font-bold font-mono text-blue-400'>15+</div>
                <div className='text-xs text-slate-400 font-medium'>Projects & Modules</div>
              </div>
              <div className='space-y-0.5 col-span-2 sm:col-span-1'>
                <div className='text-2xl font-bold font-mono text-purple-400'>4x</div>
                <div className='text-xs text-slate-400 font-medium'>CS Certifications</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Developer Interactive Avatar & Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-5 space-y-6'
          >
            {/* Developer Avatar */}
            <DeveloperAvatar />

            {/* Interactive Terminal Window */}
            <TerminalWindow onOpenProjects={scrollToProjects} onOpenContact={onOpenContact} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
