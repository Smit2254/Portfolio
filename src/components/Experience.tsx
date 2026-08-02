import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, MapPin, Calendar, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'work' | 'education'>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'exp-avesta': true,
    'exp-tatvasoft': true,
    'edu-mtech': true,
    'edu-btech': true
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredExp = EXPERIENCES.filter(
    (item) => filterType === 'all' || item.type === filterType
  );

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Academic Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Work Experience & <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="text-slate-400 font-light text-base sm:text-lg">
            A history of frontend software development internships, engineering degrees, and technical achievements.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-center gap-2">
          {[
            { key: 'all', label: 'All History' },
            { key: 'work', label: 'Work Experience' },
            { key: 'education', label: 'Education' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterType(tab.key as any)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                filterType === tab.key
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 border border-emerald-400/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto space-y-8 before:absolute before:inset-0 before:left-6 sm:before:left-1/2 before:-ml-px before:w-0.5 before:bg-gradient-to-b before:from-emerald-500/40 before:via-cyan-500/20 before:to-transparent">
          {filteredExp.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const isExpanded = expandedIds[item.id] ?? true;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Badge Icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-900 border-2 border-emerald-500 shadow-xl z-20 shrink-0 text-emerald-400 absolute left-0 sm:left-1/2 sm:-translate-x-1/2">
                  {item.type === 'work' ? (
                    <Briefcase className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>

                {/* Card Container */}
                <div className="w-full pl-16 sm:pl-0 sm:w-[calc(50%-2.5rem)]">
                  <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl hover:border-emerald-500/40 transition-colors space-y-4">

                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-4">
                      <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                          {item.badge}
                        </span>
                        <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                        <p className="text-xs font-semibold text-cyan-400">{item.organization}</p>
                      </div>

                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Toggle details"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Dates & Location */}
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-400" />
                        {item.location}
                      </span>
                    </div>

                    {/* Expandable Key Contributions */}
                    {isExpanded && (
                      <div className="space-y-3 pt-2">
                        <ul className="space-y-2 text-xs text-slate-300 font-light">
                          {item.bulletPoints.map((point, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tool Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
