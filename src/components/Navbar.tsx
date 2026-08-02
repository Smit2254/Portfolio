import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, FileText, Command, Menu, X, Sun, Moon, MousePointer } from 'lucide-react';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onSelectTheme,
  cursorEnabled,
  onToggleCursor,
  onOpenResume,
  onOpenCommandPalette,
}) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll spy & hide/show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Scroll spy logic
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Badges' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextTheme = () => {
    const themes: ThemeMode[] = ['dark', 'light', 'midnight', 'luxe'];
    const currIdx = themes.indexOf(theme);
    const nextIdx = (currIdx + 1) % themes.length;
    onSelectTheme(themes[nextIdx]);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className='fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl'
      >
        <div className='px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-2xl shadow-2xl flex items-center justify-between'>
          {/* Logo Mark */}
          <button
            onClick={() => scrollToSection('hero')}
            className='flex items-center gap-2.5 text-left group cursor-pointer'
          >
            <div className='w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md group-hover:scale-105 transition-transform'>
              SB
            </div>
            <div className='hidden sm:block'>
              <div className='text-xs font-bold text-slate-100 font-mono tracking-tight group-hover:text-cyan-400 transition-colors'>
                Smit Bhavsar
              </div>
              <div className='text-[10px] text-slate-400 font-mono'>React & Full Stack Developer</div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className='hidden md:flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/60'>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium font-mono transition-all cursor-pointer relative ${
                    isActive ? 'text-cyan-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId='activeNavIndicator'
                      className='absolute inset-0 rounded-lg bg-slate-800 border border-slate-700/80 -z-10'
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className='flex items-center gap-2'>
            {/* Cmd+K Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className='hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono transition-colors cursor-pointer'
              title='Open Command Palette (Cmd+K)'
            >
              <Command className='w-3.5 h-3.5 text-cyan-400' />
              <span>Cmd+K</span>
            </button>

            {/* Custom Cursor Toggle */}
            <button
              onClick={onToggleCursor}
              className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                cursorEnabled
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-950 border-slate-800 text-slate-500'
              }`}
              title='Toggle Custom Glowing Cursor'
            >
              <MousePointer className='w-4 h-4' />
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={nextTheme}
              className='p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-yellow-400 transition-colors cursor-pointer capitalize'
              title={`Current Theme: ${theme}. Click to switch.`}
            >
              {theme === 'light' ? (
                <Sun className='w-4 h-4 text-amber-400' />
              ) : (
                <Moon className='w-4 h-4 text-cyan-400' />
              )}
            </button>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className='hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold transition-all shadow-md cursor-pointer'
            >
              <FileText className='w-3.5 h-3.5' />
              <span>Resume</span>
            </button>

            {/* Mobile Drawer Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='md:hidden p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer'
            >
              {mobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className='fixed top-20 left-4 right-4 z-40 p-6 rounded-3xl bg-slate-900/95 border border-slate-800 backdrop-blur-2xl shadow-2xl space-y-4 md:hidden'
          >
            <div className='flex flex-col space-y-2'>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`p-3 rounded-xl text-left text-xs font-mono font-semibold transition-colors ${
                    activeSection === link.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className='pt-4 border-t border-slate-800 grid grid-cols-2 gap-2'>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className='p-3 rounded-xl bg-blue-600 text-white text-xs font-mono font-bold flex items-center justify-center gap-2'
              >
                <FileText className='w-4 h-4' /> Resume PDF
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
