import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className='fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-xl'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className='relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col'
        >
          {/* Modal Header Bar */}
          <div className='p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg'>
                📄
              </div>
              <div>
                <h2 className='text-base sm:text-lg font-bold text-slate-100'>Smit Bhavsar — Curriculum Vitae</h2>
                <p className='text-xs font-mono text-cyan-400'>Full Stack JavaScript Developer</p>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <a href='/images/Smit Resume.pdf' download='Smit_Bhavsar_Resume.pdf'>
                <button
                  className='px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer'
                  title='Save PDF'
                >
                  <Download className='w-4 h-4' />
                  <span className='hidden sm:inline'>Save PDF</span>
                </button>
              </a>
              <button
                onClick={onClose}
                className='p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer'
              >
                <X className='w-5 h-5' />
              </button>
            </div>
          </div>

          {/* Printable Resume Document View Area */}
          <div className='p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-200 font-sans print:bg-white print:text-black print:p-0 scrollbar-thin scrollbar-thumb-slate-700'>
            {/* Resume Header */}
            <div className='border-b border-slate-800 pb-6 space-y-3'>
              <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
                <div>
                  <h1 className='text-3xl font-extrabold text-slate-100 print:text-black'>{PERSONAL_INFO.name}</h1>
                  <p className='text-sm font-semibold text-cyan-400 print:text-blue-700'>{PERSONAL_INFO.title}</p>
                </div>

                <div className='text-xs font-mono text-slate-400 space-y-1 print:text-gray-700'>
                  <div className='flex items-center gap-1'>
                    <Mail className='w-3.5 h-3.5 text-cyan-400' /> {PERSONAL_INFO.email}
                  </div>
                  <div className='flex items-center gap-1'>
                    <Phone className='w-3.5 h-3.5 text-blue-400' /> {PERSONAL_INFO.phones.join(' / ')}
                  </div>
                  <div className='flex items-center gap-1'>
                    <MapPin className='w-3.5 h-3.5 text-rose-400' /> {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>

              <p className='text-xs text-slate-300 print:text-gray-800 leading-relaxed font-light'>
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Technical Skills Section */}
            <div className='space-y-3'>
              <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold border-b border-slate-800/80 pb-1 print:text-blue-800 print:border-gray-300'>
                Technical Skills
              </h3>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono'>
                <div>
                  <strong className='text-slate-100 print:text-black'>Frontend:</strong> React.js, Next.js, JavaScript
                  (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Redux, GSAP, Bootstrap
                </div>
                <div>
                  <strong className='text-slate-100 print:text-black'>Backend & APIs:</strong> Node.js, Express.js, REST
                  APIs, ChatGPT / OpenAI API, MVC Architecture
                </div>
                <div>
                  <strong className='text-slate-100 print:text-black'>Databases:</strong> MySQL, Prisma ORM, Firebase
                </div>
                <div>
                  <strong className='text-slate-100 print:text-black'>Tools & Languages:</strong> Git/GitHub, Agile,
                  Java, Python, C++, Vite, Component Architecture
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div className='space-y-4'>
              <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold border-b border-slate-800/80 pb-1 print:text-blue-800 print:border-gray-300'>
                Work Experience
              </h3>
              <div className='space-y-4'>
                {EXPERIENCES.filter((e) => e.type === 'work').map((exp) => (
                  <div key={exp.id} className='space-y-1.5'>
                    <div className='flex items-center justify-between text-xs font-mono'>
                      <strong className='text-sm text-slate-100 print:text-black'>
                        {exp.title} — {exp.organization}
                      </strong>
                      <span className='text-slate-400 print:text-gray-600'>
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className='space-y-1 text-xs text-slate-300 print:text-gray-800 pl-4 list-disc font-light'>
                      {exp.bulletPoints.map((bp, i) => (
                        <li key={i}>{bp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Section */}
            <div className='space-y-4'>
              <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold border-b border-slate-800/80 pb-1 print:text-blue-800 print:border-gray-300'>
                Key Projects
              </h3>
              <div className='space-y-4'>
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className='space-y-1'>
                    <div className='flex items-center justify-between text-xs font-mono'>
                      <strong className='text-slate-100 print:text-black'>{proj.title}</strong>
                      <span className='text-slate-400 print:text-gray-600'>{proj.dates}</span>
                    </div>
                    <p className='text-xs text-slate-300 print:text-gray-800 font-light'>{proj.description}</p>
                    <div className='text-[11px] font-mono text-cyan-400 print:text-blue-700'>
                      Technologies: {proj.tags.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              <div className='space-y-3'>
                <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold border-b border-slate-800/80 pb-1 print:text-blue-800 print:border-gray-300'>
                  Education
                </h3>
                {EXPERIENCES.filter((e) => e.type === 'education').map((edu) => (
                  <div key={edu.id} className='text-xs space-y-0.5'>
                    <strong className='text-slate-100 print:text-black block'>{edu.title}</strong>
                    <div className='text-slate-400 print:text-gray-600 font-mono'>
                      {edu.organization} ({edu.period})
                    </div>
                  </div>
                ))}
              </div>

              <div className='space-y-3'>
                <h3 className='text-sm font-mono text-cyan-400 uppercase font-bold border-b border-slate-800/80 pb-1 print:text-blue-800 print:border-gray-300'>
                  Certifications
                </h3>
                <ul className='space-y-1.5 text-xs text-slate-300 print:text-gray-800 font-mono'>
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className='flex items-start gap-1'>
                      <span className='text-cyan-400'>•</span>
                      <span>
                        {cert.title} ({cert.date})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
