import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Atom, Globe, Code2, FileCode, Palette, Layers, Server, Database, HardDrive, Flame, GitBranch, Terminal, Binary, Sparkles, Filter, Eye } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { SkillItem } from '../types';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(SKILLS[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'orbit'>('grid');

  const categories = ['All', 'Frontend', 'Backend & DB', 'Languages', 'Tools & CS'];

  const filteredSkills = SKILLS.filter(
    (skill) => activeCategory === 'All' || skill.category === activeCategory
  );

  // Helper to resolve icon
  const renderSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Atom': return <Atom className="w-5 h-5 text-cyan-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-zinc-300" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-blue-400" />;
      case 'FileCode': return <FileCode className="w-5 h-5 text-amber-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-sky-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-400" />;
      case 'Server': return <Server className="w-5 h-5 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-gray-300" />;
      case 'Database': return <Database className="w-5 h-5 text-teal-400" />;
      case 'HardDrive': return <HardDrive className="w-5 h-5 text-blue-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-orange-500" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-red-400" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-red-500" />;
      case 'Binary': return <Binary className="w-5 h-5 text-indigo-400" />;
      default: return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Engineering <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-slate-400 font-light text-base sm:text-lg">
            Interactive visualization of frontend frameworks, backend runtimes, databases, and core computer science competencies.
          </p>
        </div>

        {/* Controls: Category Filter Tabs & View Mode Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/80 p-2 rounded-2xl border border-slate-800 backdrop-blur-xl">

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-800 text-cyan-300 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Filter className="w-3.5 h-3.5" /> Grid View
            </button>
            <button
              onClick={() => setViewMode('orbit')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'orbit'
                  ? 'bg-slate-800 text-purple-300 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Orbit Constellation
            </button>
          </div>

        </div>

        {/* Grid View Mode */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

            {/* Skills Cards Grid */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill?.id === skill.id;
                return (
                  <motion.div
                    key={skill.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => setSelectedSkill(skill)}
                    className={`p-4 rounded-2xl border backdrop-blur-xl transition-all cursor-pointer group relative overflow-hidden ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-500 shadow-xl shadow-cyan-500/10'
                        : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0">
                          {renderSkillIcon(skill.icon)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-100">{skill.name}</h3>
                          <span className="text-[10px] font-mono text-cyan-400">{skill.masteryTag}</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400">{skill.level}%</span>
                    </div>

                    {/* Progress Fill Line */}
                    <div className="mt-3 w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Selected Skill Detail Inspector Panel */}
            <div className="md:col-span-5 sticky top-28">
              {selectedSkill ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSkill.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl backdrop-blur-xl space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                          {renderSkillIcon(selectedSkill.icon)}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-100">{selectedSkill.name}</h3>
                          <span className="text-xs font-mono text-cyan-400">{selectedSkill.category}</span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs font-bold">
                        {selectedSkill.masteryTag}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {selectedSkill.description}
                    </p>

                    {selectedSkill.codeSnippet && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                          <span>Usage Pattern Code Snippet</span>
                          <span className="text-cyan-400">TypeScript / ES6</span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto">
                          <code>{selectedSkill.codeSnippet}</code>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">Mastery Level</span>
                        <span className="text-slate-100 font-bold">{selectedSkill.level}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${selectedSkill.color}`}
                          style={{ width: `${selectedSkill.level}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 text-center text-slate-400 text-sm font-mono">
                  Select a skill card to inspect architecture details & code samples.
                </div>
              )}
            </div>

          </div>
        )}

        {/* Orbit Constellation Mode */}
        {viewMode === 'orbit' && (
          <div className="relative w-full max-w-2xl mx-auto aspect-square flex items-center justify-center p-4 bg-slate-950/60 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
            {/* Center Core */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-2xl z-20 animate-pulse">
              React Dev
            </div>

            {/* Orbit Rings */}
            <div className="absolute w-[240px] h-[240px] border border-cyan-500/20 rounded-full animate-[spin_30s_linear_infinite]" />
            <div className="absolute w-[380px] h-[380px] border border-blue-500/20 rounded-full animate-[spin_45s_linear_infinite_reverse]" />
            <div className="absolute w-[500px] h-[500px] border border-purple-500/20 rounded-full animate-[spin_60s_linear_infinite]" />

            {/* Interactive Orbital Skill Nodes */}
            <div className="absolute inset-0 flex items-center justify-center">
              {SKILLS.slice(0, 10).map((skill, index) => {
                const angle = (index / 10) * Math.PI * 2;
                const radius = 120 + (index % 2) * 60;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={skill.id}
                    onClick={() => {
                      setSelectedSkill(skill);
                      setViewMode('grid');
                    }}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    className="absolute z-30 cursor-pointer group"
                    whileHover={{ scale: 1.2 }}
                  >
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 shadow-lg flex items-center gap-2 hover:border-cyan-400 transition-colors">
                      {renderSkillIcon(skill.icon)}
                      <span className="text-xs font-mono text-slate-200 font-semibold">{skill.name}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
