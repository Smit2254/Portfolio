import React, { useEffect, useState } from 'react';
import { ThemeMode } from './types';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const getThemeContainerClass = () => {
    switch (theme) {
      case 'light':
        return 'bg-slate-900 text-slate-100 theme-light';
      case 'midnight':
        return 'bg-zinc-950 text-slate-100 theme-midnight';
      case 'luxe':
        return 'bg-stone-950 text-slate-100 theme-luxe';
      default:
        return 'bg-slate-950 text-slate-100 theme-dark';
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSelectSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div
        className={`min-h-screen relative font-sans selection:bg-cyan-500 selection:text-slate-950 ${getThemeContainerClass()}`}
      >
        {/* Background canvas effects */}
        <BackgroundCanvas theme={theme} />

        {/* Custom magnetic cursor */}
        <CustomCursor enabled={cursorEnabled} />

        {/* Navigation header */}
        <Navbar
          theme={theme}
          onSelectTheme={setTheme}
          cursorEnabled={cursorEnabled}
          onToggleCursor={() => setCursorEnabled(!cursorEnabled)}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        {/* Main Page Content Sections */}
        <main className='relative z-10'>
          <Hero onOpenResume={() => setResumeModalOpen(true)} onOpenContact={() => handleSelectSection('contact')} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact onOpenResume={() => setResumeModalOpen(true)} />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Modals */}
        <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onSelectSection={handleSelectSection}
          onOpenResume={() => setResumeModalOpen(true)}
          onToggleTheme={setTheme}
        />
      </div>
    </>
  );
}
