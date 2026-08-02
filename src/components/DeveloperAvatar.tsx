import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles } from 'lucide-react';

export const DeveloperAvatar: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState<string | null>(
    "Hello! I'm Smit — welcome to my interactive portfolio."
  );

  // Blinking cycle
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 4200);

    return () => clearInterval(blinkInterval);
  }, []);

  // Track mouse position relative to container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const codePhrases = [
    "const developer = { name: 'Smit', stack: ['React', 'Next.js', 'TS'] };",
    "Building scalable, high-performance UI components...",
    "Pixel perfection + motion design = Great UX!",
    "Open for Full Stack & Frontend opportunities!",
    "M.Tech AI student @ ADIT • React Intern Alum @ TatvaSoft"
  ];

  const triggerNextPhrase = () => {
    const nextIndex = Math.floor(Math.random() * codePhrases.length);
    setActiveSpeech(codePhrases[nextIndex]);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center p-4 cursor-pointer select-none group"
      onClick={triggerNextPhrase}
      id="hero-developer-avatar"
    >
      {/* Background glowing halo */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/20 to-purple-600/20 blur-3xl animate-pulse pointer-events-none" />

      {/* Outer Orbit Rings */}
      <div className="absolute inset-2 border border-blue-500/10 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
      <div className="absolute inset-10 border border-cyan-400/15 rounded-full animate-[spin_25s_linear_infinite_reverse] pointer-events-none" />

      {/* Floating 3D Tech Logos in Orbit */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2 left-6 z-20 backdrop-blur-xl bg-slate-900/80 border border-cyan-500/30 p-2.5 rounded-2xl shadow-xl flex items-center gap-2 hover:scale-110 transition-transform"
      >
        <div className="w-8 h-8 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-400 font-bold text-sm">
          ⚛️
        </div>
        <div>
          <div className="text-[11px] font-mono text-cyan-300 font-semibold">React.js</div>
          <div className="text-[9px] text-slate-400">Component State</div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [8, -8, 8],
          rotate: [0, -5, 0],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-12 right-2 z-20 backdrop-blur-xl bg-slate-900/80 border border-blue-500/30 p-2.5 rounded-2xl shadow-xl flex items-center gap-2 hover:scale-110 transition-transform"
      >
        <div className="w-8 h-8 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400 font-bold text-xs">
          TS
        </div>
        <div>
          <div className="text-[11px] font-mono text-blue-300 font-semibold">TypeScript</div>
          <div className="text-[9px] text-slate-400">Strict Safety</div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [-10, 6, -10],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-12 left-2 z-20 backdrop-blur-xl bg-slate-900/80 border border-purple-500/30 p-2.5 rounded-2xl shadow-xl flex items-center gap-2 hover:scale-110 transition-transform"
      >
        <div className="w-8 h-8 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-300 font-bold text-xs">
          ▲
        </div>
        <div>
          <div className="text-[11px] font-mono text-purple-200 font-semibold">Next.js</div>
          <div className="text-[9px] text-slate-400">Server Actions</div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [6, -10, 6],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-6 right-6 z-20 backdrop-blur-xl bg-slate-900/80 border border-emerald-500/30 p-2.5 rounded-2xl shadow-xl flex items-center gap-2 hover:scale-110 transition-transform"
      >
        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
          <Terminal className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[11px] font-mono text-emerald-300 font-semibold">Node & Prisma</div>
          <div className="text-[9px] text-slate-400">REST & ORM</div>
        </div>
      </motion.div>

      {/* Floating Speech Bubble */}
      {activeSpeech && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          key={activeSpeech}
          className="absolute -top-12 sm:-top-16 z-30 max-w-xs bg-slate-900/95 border border-cyan-500/40 text-slate-200 text-xs font-mono px-3.5 py-2 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-2 pointer-events-none"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 animate-spin" />
          <p className="leading-snug">{activeSpeech}</p>
        </motion.div>
      )}

      {/* Avatar Container with 3D Tilt Effect */}
      <motion.div
        style={{
          transform: `perspective(1000px) rotateX(${mousePos.y * -12}deg) rotateY(${mousePos.x * 12}deg)`,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl shadow-2xl overflow-hidden group-hover:border-cyan-500/50 transition-colors"
      >
        {/* Workspace Desk Glow */}
        <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-cyan-950/40 via-blue-950/20 to-transparent" />

        {/* SVG Developer Character Artwork */}
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full relative z-10 transition-transform duration-300"
        >
          <defs>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3d2b7" />
              <stop offset="100%" stopColor="#e2b492" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#221e1a" />
              <stop offset="100%" stopColor="#0d0a08" />
            </linearGradient>
            <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="neonGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* Ambient Headset Neon Light Reflections */}
          <circle cx="160" cy="160" r="140" fill="url(#neonGlow)" opacity="0.08" />

          {/* Developer Torso / Hoodie */}
          <path
            d="M 80 320 C 80 230, 110 210, 160 210 C 210 210, 240 230, 240 320 Z"
            fill="url(#hoodieGrad)"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* React Logo Motif on Hoodie */}
          <circle cx="160" cy="255" r="5" fill="#38bdf8" />
          <ellipse cx="160" cy="255" rx="16" ry="6" fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity="0.8" />
          <ellipse cx="160" cy="255" rx="16" ry="6" fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity="0.8" transform="rotate(60 160 255)" />
          <ellipse cx="160" cy="255" rx="16" ry="6" fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity="0.8" transform="rotate(120 160 255)" />

          {/* Neck */}
          <rect x="142" y="175" width="36" height="40" rx="8" fill="url(#skinGrad)" />

          {/* Head & Head Motion relative to mouse */}
          <g transform={`translate(${mousePos.x * 12}, ${mousePos.y * 10})`}>
            {/* Ears */}
            <circle cx="106" cy="140" r="10" fill="url(#skinGrad)" />
            <circle cx="214" cy="140" r="10" fill="url(#skinGrad)" />

            {/* Developer Head / Face */}
            <rect x="114" y="90" width="92" height="100" rx="42" fill="url(#skinGrad)" />

            {/* Stylish Hair */}
            <path
              d="M 110 110 C 110 70, 140 50, 160 50 C 180 50, 210 70, 210 110 C 200 95, 185 90, 160 90 C 135 90, 120 95, 110 110 Z"
              fill="url(#hairGrad)"
            />

            {/* Stylish Glasses Frames */}
            <rect x="122" y="125" width="32" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
            <rect x="166" y="125" width="32" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" opacity="0.9" />
            <line x1="154" y1="135" x2="166" y2="135" stroke="#38bdf8" strokeWidth="2" />

            {/* Eyes (Tracking Mouse) */}
            <g transform={`translate(${mousePos.x * 6}, ${mousePos.y * 4})`}>
              {isBlinking ? (
                <>
                  <line x1="130" y1="136" x2="146" y2="136" stroke="#f8fafc" strokeWidth="2" />
                  <line x1="174" y1="136" x2="190" y2="136" stroke="#f8fafc" strokeWidth="2" />
                </>
              ) : (
                <>
                  <circle cx="138" cy="136" r="4" fill="#38bdf8" />
                  <circle cx="182" cy="136" r="4" fill="#38bdf8" />
                  <circle cx="139.5" cy="134.5" r="1.5" fill="#ffffff" />
                  <circle cx="183.5" cy="134.5" r="1.5" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Friendly Developer Smile */}
            <path d="M 148 168 Q 160 178 172 168" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

            {/* Developer Headset / Headphones */}
            <path d="M 102 135 C 95 80, 225 80, 218 135" fill="none" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
            <rect x="96" y="125" width="12" height="28" rx="6" fill="#0369a1" />
            <rect x="212" y="125" width="12" height="28" rx="6" fill="#0369a1" />
          </g>

          {/* Foreground Workspace Laptop Frame */}
          <rect x="80" y="275" width="160" height="10" rx="3" fill="#334155" stroke="#475569" strokeWidth="1" />
          <path d="M 110 275 L 125 240 L 195 240 L 210 275 Z" fill="url(#hoodieGrad)" opacity="0.9" />

          {/* Screen Code Lines */}
          <rect x="130" y="246" width="60" height="3" rx="1.5" fill="#38bdf8" />
          <rect x="130" y="252" width="40" height="3" rx="1.5" fill="#818cf8" />
          <rect x="130" y="258" width="50" height="3" rx="1.5" fill="#34d399" />
        </svg>

        {/* Live Status Overlay Pill */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 backdrop-blur-md bg-slate-950/90 border border-emerald-500/40 px-3 py-1 rounded-full flex items-center gap-2 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span className="text-[10px] font-mono text-emerald-300 font-medium whitespace-nowrap">
            Available for Hire • Ahmedabad, IN
          </span>
        </div>
      </motion.div>
    </div>
  );
};
