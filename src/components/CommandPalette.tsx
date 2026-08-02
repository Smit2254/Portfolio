import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, FileText, User, Cpu, FolderGit2, Briefcase, Mail, X } from 'lucide-react';
import { ThemeMode } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
  onOpenResume: () => void;
  onToggleTheme: (theme: ThemeMode) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectSection,
  onOpenResume,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled externally
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'sec-hero',
      label: 'Go to Hero & Overview',
      category: 'Navigation',
      icon: <User className='w-4 h-4 text-cyan-400' />,
      action: () => onSelectSection('hero'),
    },
    {
      id: 'sec-about',
      label: 'Go to About & Journey',
      category: 'Navigation',
      icon: <User className='w-4 h-4 text-blue-400' />,
      action: () => onSelectSection('about'),
    },
    {
      id: 'sec-skills',
      label: 'Go to Skills & Tech Stack',
      category: 'Navigation',
      icon: <Cpu className='w-4 h-4 text-purple-400' />,
      action: () => onSelectSection('skills'),
    },
    {
      id: 'sec-projects',
      label: 'Go to Featured Projects',
      category: 'Navigation',
      icon: <FolderGit2 className='w-4 h-4 text-emerald-400' />,
      action: () => onSelectSection('projects'),
    },
    {
      id: 'sec-exp',
      label: 'Go to Experience & Education',
      category: 'Navigation',
      icon: <Briefcase className='w-4 h-4 text-amber-400' />,
      action: () => onSelectSection('experience'),
    },
    {
      id: 'sec-contact',
      label: 'Go to Contact & WhatsApp',
      category: 'Navigation',
      icon: <Mail className='w-4 h-4 text-rose-400' />,
      action: () => onSelectSection('contact'),
    },
    {
      id: 'act-resume',
      label: 'View Printable Resume PDF',
      category: 'Documents',
      icon: <FileText className='w-4 h-4 text-cyan-400' />,
      action: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'thm-dark',
      label: 'Switch Theme: Dark Luxury',
      category: 'Theme',
      icon: <span className='text-xs'>🌙</span>,
      action: () => {
        onToggleTheme('dark');
        onClose();
      },
    },
    {
      id: 'thm-light',
      label: 'Switch Theme: Apple Light',
      category: 'Theme',
      icon: <span className='text-xs'>☀️</span>,
      action: () => {
        onToggleTheme('light');
        onClose();
      },
    },
    {
      id: 'thm-mid',
      label: 'Switch Theme: Midnight Synth',
      category: 'Theme',
      icon: <span className='text-xs'>🌆</span>,
      action: () => {
        onToggleTheme('midnight');
        onClose();
      },
    },
  ];

  const filteredActions = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) || a.category.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <AnimatePresence>
      <div className='fixed inset-0 z-[130] flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-xl'>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className='relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden'
        >
          {/* Input Header */}
          <div className='p-4 bg-slate-950 border-b border-slate-800 flex items-center gap-3'>
            <Search className='w-5 h-5 text-cyan-400 shrink-0' />
            <input
              type='text'
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search sections, launch AI, change themes...'
              className='flex-1 bg-transparent border-none text-slate-100 font-mono text-xs focus:outline-none placeholder:text-slate-500'
            />
            <button
              onClick={onClose}
              className='p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer'
            >
              <X className='w-4 h-4' />
            </button>
          </div>

          {/* Action List */}
          <div className='p-2 max-h-80 overflow-y-auto space-y-1 font-mono text-xs scrollbar-thin scrollbar-thumb-slate-700'>
            {filteredActions.length === 0 ? (
              <div className='p-6 text-center text-slate-500 text-xs'>No matching actions found for "{query}".</div>
            ) : (
              filteredActions.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className='w-full px-3.5 py-2.5 rounded-xl hover:bg-slate-800/80 transition-colors flex items-center justify-between text-left group cursor-pointer'
                >
                  <div className='flex items-center gap-3'>
                    {item.icon}
                    <span className='text-slate-200 group-hover:text-cyan-300 font-medium'>{item.label}</span>
                  </div>
                  <span className='text-[10px] text-slate-500 group-hover:text-slate-400 uppercase'>
                    {item.category}
                  </span>
                </button>
              ))
            )}
          </div>

          {/* Footer Shortcuts hint */}
          <div className='p-3 bg-slate-950/80 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between'>
            <span>Navigation Command Palette</span>
            <span className='flex items-center gap-1'>
              Press <kbd className='px-1.5 py-0.5 rounded bg-slate-800 text-slate-300'>Esc</kbd> to exit
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
