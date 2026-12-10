import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/15 text-white/65 py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Bio */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div
                className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-white via-neutral-300 to-neutral-600 p-[1px] shadow-lg"
                style={{ transform: 'perspective(400px) rotateY(-8deg)' }}
              >
                <div className="w-full h-full bg-[#050505] rounded-[11px] flex items-center justify-center text-white font-display font-extrabold text-sm">
                  V
                </div>
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-[#050505]" />
              </div>
              <span className="font-display text-xl font-bold text-white tracking-tight">
                VIKASH
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-sm leading-relaxed">
              Data Analyst &amp; AI/ML Engineer passionate about turning complex datasets into intelligent, actionable insights and production models.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
              Navigation
            </h4>
            <div className="flex flex-col space-y-1.5 text-xs sm:text-sm">
              {[
                'Home',
                'About',
                'Experience',
                'Projects',
                'Skills',
                'Education',
                'Resume',
                'Contact',
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-white/60 hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Socials & Top Trigger */}
          <div className="md:col-span-3 flex flex-col justify-between space-y-4">
            <div>
              <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider mb-2">
                Connect
              </h4>
              <div className="flex gap-2.5">
                <a
                  href="https://github.com/vikash893"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white text-white hover:text-[#050505] border border-white/15 transition-all transform hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/vikash-bhardwaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white text-white hover:text-[#050505] border border-white/15 transition-all transform hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="mailto:vikashbhardwaj430@gmail.com"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white text-white hover:text-[#050505] border border-white/15 transition-all transform hover:-translate-y-0.5"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-white hover:text-white/80 transition-colors self-start group"
            >
              <div className="p-2 rounded-lg bg-white text-[#050505] group-hover:bg-neutral-200 transition-colors shadow-md">
                <ArrowUp size={14} />
              </div>
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45 font-mono">
          <div>© {new Date().getFullYear()} Vikash. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Built with React, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
