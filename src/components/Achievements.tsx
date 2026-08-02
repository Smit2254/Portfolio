import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle2, X, FileCheck2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Certification } from '../types';

export const Achievements: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id='achievements' className='py-24 relative z-10'>
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12'>
        {/* Section Header */}
        <div className='text-center space-y-4 max-w-3xl mx-auto'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono'>
            <Award className='w-3.5 h-3.5' />
            <span>Credentials & Recognition</span>
          </div>
          <h2 className='text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight'>
            Certifications &{' '}
            <span className='bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent'>
              Badges
            </span>
          </h2>
          <p className='text-slate-400 font-light text-base sm:text-lg'>
            Verified industry certifications validating Java OOP, C++ programming, Cloud Computing, and Frontend UI
            frameworks.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedCert(cert)}
              className='p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl hover:border-amber-500/40 transition-all cursor-pointer group space-y-4 relative overflow-hidden'
            >
              {/* Top Accent Light Glow */}
              <div className='absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors' />

              <div className='flex items-start justify-between gap-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-110 transition-transform'>
                    <FileCheck2 className='w-6 h-6' />
                  </div>
                  <div>
                    <span className='text-xs font-mono text-amber-400'>{cert.issuer}</span>
                    <h3 className='text-lg font-bold text-slate-100 group-hover:text-amber-300 transition-colors'>
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <span className='text-xs font-mono text-slate-400 shrink-0 bg-slate-950 px-3 py-1 rounded-full border border-slate-800'>
                  {cert.date}
                </span>
              </div>

              <p className='text-xs text-slate-300 font-light leading-relaxed line-clamp-2'>{cert.description}</p>

              {/* Skills Tags */}
              <div className='flex flex-wrap gap-1.5 pt-2'>
                {cert.skillsLearned.map((skill) => (
                  <span
                    key={skill}
                    className='px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[10px] font-mono text-amber-300/80'
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className='pt-2 flex items-center text-xs font-mono text-amber-400 font-semibold group-hover:underline'>
                View Verification Details & Skills →
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certification Inspector Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl'>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className='relative w-full max-w-lg bg-slate-900 border border-amber-500/40 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6'
            >
              <button
                onClick={() => setSelectedCert(null)}
                className='absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer'
              >
                <X className='w-5 h-5' />
              </button>

              <div className='flex items-center gap-3 border-b border-slate-800 pb-4'>
                <div className='w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 font-bold'>
                  🏆
                </div>
                <div>
                  <span className='text-xs font-mono text-amber-400'>{selectedCert.issuer}</span>
                  <h3 className='text-xl font-bold text-slate-100'>{selectedCert.title}</h3>
                </div>
              </div>

              <div className='space-y-2'>
                <h4 className='text-xs font-mono text-slate-400 uppercase'>Description</h4>
                <p className='text-xs text-slate-300 font-light leading-relaxed'>{selectedCert.description}</p>
              </div>

              <div className='space-y-2'>
                <h4 className='text-xs font-mono text-slate-400 uppercase'>Core Skills Verified</h4>
                <div className='grid grid-cols-2 gap-2 text-xs font-mono text-amber-300'>
                  {selectedCert.skillsLearned.map((s, idx) => (
                    <div
                      key={idx}
                      className='p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-1.5'
                    >
                      <CheckCircle2 className='w-3.5 h-3.5 text-emerald-400' />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className='pt-2 flex justify-end'>
                <button
                  onClick={() => setSelectedCert(null)}
                  className='px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-mono text-xs font-bold hover:bg-amber-400 transition-colors cursor-pointer'
                >
                  Close Verification
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
