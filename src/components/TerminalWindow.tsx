import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Copy, Check, CornerDownLeft, Sparkles } from 'lucide-react';
import { COMMANDS } from '../data/portfolioData';

interface TerminalWindowProps {
  onOpenProjects: () => void;
  onOpenContact: () => void;
}

interface LogEntry {
  id: string;
  command: string;
  output: React.ReactNode;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({ onOpenProjects, onOpenContact }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      id: 'init-1',
      command: 'smit.init()',
      output: (
        <div className='text-cyan-300 font-mono text-xs space-y-1'>
          <p className='text-emerald-400'>✔ Developer Environment initialized: Smit Bhavsar v2.5.0</p>
          <p className='text-slate-400'>Stack: React.js | Next.js | TypeScript | Node.js | Tailwind CSS</p>
          <p className='text-slate-400'>
            Type <span className='text-yellow-300 font-bold'>'help'</span> or click suggested commands below.
          </p>
        </div>
      ),
    },
  ]);
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    runCommand(cmd);
    setInputVal('');
  };

  const runCommand = (cmd: string) => {
    const entryId = Date.now().toString();

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className='space-y-1 text-xs font-mono text-slate-300'>
            <p className='text-cyan-400 font-bold'>Available Commands:</p>
            {COMMANDS.map((c) => (
              <div key={c.command} className='grid grid-cols-3 gap-2'>
                <span className='text-yellow-300 font-bold'>{c.command}</span>
                <span className='col-span-2 text-slate-400'>{c.description}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'about':
        outputNode = (
          <div className='text-xs font-mono text-slate-300 space-y-1.5'>
            <p className='text-cyan-300 font-bold'>Smit Bhavsar — Full Stack JavaScript Developer</p>
            <p>• M.Tech Artificial Intelligence student @ A. D. Patel Institute Of Technology (2024 - 2027)</p>
            <p>• B.Tech Information Technology Graduate (2020 - 2024)</p>
            <p>• Former Frontend Developer Intern @ Avesta Technologies & TatvaSoft</p>
            <p className='text-emerald-400'>
              Specializes in responsive React engineering, Next.js App Router, and AI API integrations.
            </p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className='text-xs font-mono space-y-1 text-slate-300'>
            <p className='text-cyan-400 font-bold'>Technical Stack Breakdown:</p>
            <p>
              <span className='text-blue-400 font-semibold'>Frontend:</span> React.js, Next.js, TypeScript, Tailwind
              CSS, Redux Toolkit, GSAP
            </p>
            <p>
              <span className='text-emerald-400 font-semibold'>Backend:</span> Node.js, Express.js, REST APIs, ChatGPT /
              Gemini API
            </p>
            <p>
              <span className='text-purple-400 font-semibold'>Databases:</span> MySQL, Prisma ORM, Firebase
            </p>
            <p>
              <span className='text-amber-400 font-semibold'>Languages:</span> JavaScript, TypeScript, Java (Star Cert),
              C++ (Star Cert), Python
            </p>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className='text-xs font-mono space-y-1 text-slate-300'>
            <p className='text-cyan-400 font-bold'>Featured Projects:</p>
            <p>
              1. <span className='text-yellow-300'>Earth-Treasure</span> (React, Tailwind, WhatsApp B2B Export)
            </p>
            <p>
              2. <span className='text-yellow-300'>CaseCobra</span> (Next.js, TS, Prisma, UploadThing Custom Cases)
            </p>
            <p>
              3. <span className='text-yellow-300'>Netflix-GPT</span> (React, OpenAI API, Firebase Auth, Redux)
            </p>
            <button
              onClick={onOpenProjects}
              className='mt-1 text-cyan-400 underline hover:text-cyan-300 text-xs flex items-center gap-1 cursor-pointer'
            >
              🚀 Scroll to full interactive project showcase →
            </button>
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className='text-xs font-mono space-y-1 text-slate-300'>
            <p className='text-cyan-400 font-bold'>Work History:</p>
            <p>
              • <span className='text-emerald-400 font-semibold'>Avesta Technologies</span> — Frontend Developer Intern
              (Dec 2023 – Dec 2024)
            </p>
            <p>
              • <span className='text-emerald-400 font-semibold'>TatvaSoft</span> — React.js Developer Intern (May 2023
              – Jun 2023)
            </p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className='text-xs font-mono space-y-1 text-slate-300'>
            <p className='text-cyan-400 font-bold'>Direct Contact Options:</p>
            <p>
              ✉️ Email:{' '}
              <a href='mailto:smitbhavsar23@gmail.com' className='text-cyan-300 underline'>
                smitbhavsar23@gmail.com
              </a>
            </p>
            <p>📱 Phone: +91-9724472079 / +91-8140603174</p>
            <p>
              🔗 LinkedIn:{' '}
              <a
                href='https://linkedin.com/in/smitbhavsar'
                target='_blank'
                rel='noreferrer'
                className='text-blue-400 underline'
              >
                linkedin.com/in/smitbhavsar
              </a>
            </p>
            <button
              onClick={onOpenContact}
              className='mt-1 text-emerald-400 underline hover:text-emerald-300 text-xs cursor-pointer'
            >
              💬 Open interactive contact form →
            </button>
          </div>
        );
        break;

      default:
        outputNode = (
          <p className='text-red-400 text-xs font-mono'>
            Command not recognized: '<span className='text-slate-200'>{cmd}</span>'. Type{' '}
            <span className='text-yellow-300 font-bold'>'help'</span> for a list of commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { id: entryId, command: cmd, output: outputNode }]);
  };

  const copyCodeSnippet = () => {
    const code = `const developer = {\n  name: 'Smit Bhavsar',\n  role: 'Frontend React Developer',\n  email: 'smitbhavsar23@gmail.com'\n};`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='w-full max-w-xl mx-auto rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl'>
      {/* VS Code Window Top Bar */}
      <div className='px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <div className='w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors' />
          <div className='w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors' />
          <div className='w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors' />
          <span className='ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5'>
            <Terminal className='w-3.5 h-3.5 text-cyan-400' />
            smit-bhavsar.ts — zsh
          </span>
        </div>

        <button
          onClick={copyCodeSnippet}
          className='text-slate-400 hover:text-slate-200 text-xs font-mono flex items-center gap-1 bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60 transition-colors cursor-pointer'
          title='Copy Developer Object'
        >
          {copied ? (
            <>
              <Check className='w-3 h-3 text-emerald-400' /> Copied
            </>
          ) : (
            <>
              <Copy className='w-3 h-3' /> Snippet
            </>
          )}
        </button>
      </div>

      {/* Terminal Content Body */}
      <div className='p-4 h-64 overflow-y-auto font-mono text-xs space-y-3 scrollbar-thin scrollbar-thumb-slate-700'>
        {history.map((item) => (
          <div key={item.id} className='space-y-1'>
            <div className='flex items-center gap-2 text-slate-400'>
              <span className='text-emerald-400 font-bold'>➜</span>
              <span className='text-cyan-400 font-semibold'>~/portfolio</span>
              <span className='text-slate-200 font-bold'>$ {item.command}</span>
            </div>
            <div className='pl-4 text-slate-300'>{item.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Interactive Command Input & Quick Buttons */}
      <div className='p-3 bg-slate-900/60 border-t border-slate-800/80 space-y-2'>
        <form onSubmit={handleCommandSubmit} className='flex items-center gap-2'>
          <span className='text-emerald-400 font-bold text-xs font-mono pl-1'>➜</span>
          <input
            type='text'
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'skills', 'projects'..."
            className='flex-1 bg-transparent border-none text-slate-200 font-mono text-xs focus:outline-none placeholder:text-slate-500'
          />
          <button
            type='submit'
            className='p-1.5 rounded-md bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors cursor-pointer'
          >
            <CornerDownLeft className='w-3.5 h-3.5' />
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className='flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-800/40'>
          <span className='text-[10px] font-mono text-slate-500 uppercase tracking-wider'>Try:</span>
          {['help', 'skills', 'projects', 'experience'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => runCommand(cmd)}
              className='text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-cyan-300 hover:bg-cyan-950 hover:text-cyan-200 hover:border-cyan-500/40 border border-slate-700/50 transition-all cursor-pointer'
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
