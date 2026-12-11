import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Resume', id: 'resume' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#080B12] py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#0D111B] border border-white/15 flex items-center justify-center">
                <span className="font-display font-bold text-sm text-[#F4F7FF]">
                  VB<span className="text-[#477BFF]">.</span>
                </span>
              </div>
              <span className="font-display text-lg font-bold text-[#F4F7FF] tracking-tight">
                Vikash Bhardwaj
              </span>
            </div>
            <p className="text-sm text-[#A1AABC] max-w-sm leading-relaxed">
              Data Analyst, AI/ML Engineer, Data Scientist, and Full-Stack Developer building
              scalable web applications and intelligent software solutions.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#667085]">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {links.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-[#A1AABC] hover:text-[#F4F7FF] transition-colors focus:outline-none focus-visible:text-[#56D9FF]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between space-y-5">
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#667085] mb-3">
                Connect
              </h4>
              <div className="flex gap-2.5">
                <a
                  href="https://github.com/vikash893/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#477BFF]/15 text-[#A1AABC] hover:text-[#F4F7FF] border border-white/10 hover:border-[#477BFF]/45 transition-all"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/vikash-bhardwaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#477BFF]/15 text-[#A1AABC] hover:text-[#F4F7FF] border border-white/10 hover:border-[#477BFF]/45 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="mailto:vikashbhardwaj430@gmail.com"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#20D9A0]/15 text-[#A1AABC] hover:text-[#F4F7FF] border border-white/10 hover:border-[#20D9A0]/45 transition-all"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#A1AABC] hover:text-[#F4F7FF] transition-colors self-start group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF] rounded-lg"
            >
              <span className="p-2 rounded-lg bg-white/[0.05] border border-white/10 group-hover:border-[#477BFF]/45 group-hover:-translate-y-0.5 transition-all">
                <ArrowUp size={14} className="text-[#477BFF]" />
              </span>
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#667085]">
          <div>© {new Date().getFullYear()} Vikash. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
            <span>Engineered with React, TypeScript &amp; Three.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
