import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ExternalLink, Github, ShieldCheck, CheckCircle2, X, Maximize2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'React/Next.js', 'Full Stack', 'AI Integrated'];

  const filteredProjects = PROJECTS.filter((p) => activeCategory === 'All' || p.category === activeCategory);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id='projects' className='py-24 relative z-10'>
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12'>
        {/* Section Header */}
        <div className='text-center space-y-4 max-w-3xl mx-auto'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono'>
            <FolderGit2 className='w-3.5 h-3.5' />
            <span>Product Showcase</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight'>
            Featured{' '}
            <span className='bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent'>
              Engineering Projects
            </span>
          </h2>
          <p className='text-slate-400 font-light text-base sm:text-lg'>
            High-impact web systems built with React, Next.js, TypeScript, Tailwind CSS, Prisma, and AI model APIs.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className='flex items-center justify-center gap-2 flex-wrap'>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-mono transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/20 border border-purple-400/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className='group rounded-3xl bg-slate-900/90 border border-slate-800/90 backdrop-blur-xl shadow-2xl overflow-hidden hover:border-purple-500/40 transition-all flex flex-col'
            >
              {/* Image Preview / Device Mockup Wrapper */}
              <div
                onClick={() => setSelectedProject(project)}
                className='relative aspect-video w-full overflow-hidden bg-slate-950 cursor-pointer'
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent' />

                {/* Category Badge */}
                <span className='absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 text-cyan-300 text-[10px] font-mono font-semibold backdrop-blur-md'>
                  {project.category}
                </span>

                {/* Inspect Button */}
                <div className='absolute bottom-4 right-4 px-3.5 py-1.5 rounded-xl bg-purple-600/90 hover:bg-purple-600 text-white text-xs font-mono font-medium flex items-center gap-1.5 backdrop-blur-md shadow-lg group-hover:scale-105 transition-transform'>
                  <Maximize2 className='w-3.5 h-3.5' />
                  <span>Case Study</span>
                </div>
              </div>

              {/* Card Body Details */}
              <div className='p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between'>
                <div className='space-y-2'>
                  <div className='flex items-center justify-between text-xs text-slate-400 font-mono'>
                    <span>{project.dates}</span>
                    <span className='text-purple-400 font-semibold'>{project.role}</span>
                  </div>

                  <h3 className='text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors'>
                    {project.title}
                  </h3>

                  <p className='text-xs text-slate-400 font-light leading-relaxed line-clamp-2'>
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags Tag Cloud */}
                <div className='flex flex-wrap gap-1.5 pt-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 text-[10px] font-mono'
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className='pt-4 border-t border-slate-800/80 flex items-center justify-between'>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className='text-xs font-mono text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer'
                  >
                    View Architectural Case Study →
                  </button>

                  <div className='flex items-center gap-3'>
                    <a
                      href={project.github}
                      target='_blank'
                      rel='noreferrer'
                      className='p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors'
                      title='GitHub Repository'
                    >
                      <Github className='w-4 h-4' />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target='_blank'
                        rel='noreferrer'
                        className='p-2 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 transition-colors'
                        title='Live Demonstration'
                      >
                        <ExternalLink className='w-4 h-4' />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-Screen Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-xl'>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className='relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8'
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className='absolute top-6 right-6 z-[999] w-11 h-11 rounded-full bg-black/80 hover:bg-red-500 text-white flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer'
              >
                <X className='w-5 h-5' />
              </button>

              {/* Modal Header Image & Device Switcher */}
              <div className='relative aspect-video w-full bg-slate-950 overflow-hidden'>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className='w-full h-full object-cover opacity-80'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent' />

                <div className='absolute bottom-6 left-6 right-6 space-y-2'>
                  <div className='flex items-center gap-2'>
                    <span className='px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 text-xs font-mono font-bold'>
                      {selectedProject.category}
                    </span>
                    <span className='text-xs font-mono text-slate-300'>{selectedProject.dates}</span>
                  </div>

                  <h2 className='text-2xl sm:text-4xl font-extrabold text-white'>{selectedProject.title}</h2>
                  <p className='text-xs sm:text-sm text-slate-300 font-mono'>{selectedProject.subtitle}</p>
                </div>
              </div>

              {/* Modal Content Body */}
              <div className='p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700'>
                {/* Long Overview */}
                <div className='space-y-2'>
                  <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold tracking-wider'>
                    Project Overview
                  </h3>
                  <p className='text-sm text-slate-300 font-light leading-relaxed'>{selectedProject.longDescription}</p>
                </div>

                {/* Key Features & Impact Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {/* Impact & Accomplishments */}
                  <div className='p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3'>
                    <h4 className='text-xs font-mono text-emerald-400 uppercase font-bold flex items-center gap-1.5'>
                      <CheckCircle2 className='w-4 h-4' /> Key Impact & Results
                    </h4>
                    <ul className='space-y-2 text-xs text-slate-300 font-light'>
                      {selectedProject.impact.map((imp, i) => (
                        <li key={i} className='flex items-start gap-2'>
                          <span className='text-emerald-400 font-bold'>•</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenges Solved */}
                  <div className='p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3'>
                    <h4 className='text-xs font-mono text-amber-400 uppercase font-bold flex items-center gap-1.5'>
                      <ShieldCheck className='w-4 h-4' /> Engineering Challenges Solved
                    </h4>
                    <ul className='space-y-2 text-xs text-slate-300 font-light'>
                      {selectedProject.challenges.map((ch, i) => (
                        <li key={i} className='flex items-start gap-2'>
                          <span className='text-amber-400 font-bold'>•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className='space-y-2'>
                  <h3 className='text-sm font-mono text-purple-400 uppercase font-bold tracking-wider'>
                    Core Capabilities
                  </h3>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300'>
                    {selectedProject.keyFeatures.map((feat, i) => (
                      <div
                        key={i}
                        className='p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2'
                      >
                        <span className='text-cyan-400'>✔</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className='p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between'>
                <span className='text-xs font-mono text-slate-400'>
                  Role: <strong className='text-slate-200'>{selectedProject.role}</strong>
                </span>

                <div className='flex items-center gap-3'>
                  <a
                    href={selectedProject.github}
                    target='_blank'
                    rel='noreferrer'
                    className='px-4 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white font-mono text-xs flex items-center gap-2 transition-colors'
                  >
                    <Github className='w-4 h-4' /> Source Code
                  </a>
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target='_blank'
                      rel='noreferrer'
                      className='px-4 py-2 rounded-xl bg-purple-600 text-white font-mono text-xs font-bold flex items-center gap-2 hover:bg-purple-500 transition-colors'
                    >
                      <ExternalLink className='w-4 h-4' /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
