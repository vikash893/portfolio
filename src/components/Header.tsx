import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Eye } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

interface HeaderProps {
  onOpenResume?: () => void;
}

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const Header: React.FC<HeaderProps> = ({ onOpenResume }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);

      // Map auxiliary sections (#education, #highlights, #resume) cleanly to nearest primary nav anchor
      const trackedIds = [
        'home',
        'about',
        'skills',
        'projects',
        'experience',
        'education',
        'highlights',
        'resume',
        'contact',
      ];
      const probeY = 180;
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom >= probeY) {
            if (id === 'education' || id === 'highlights' || id === 'resume') {
              setActiveSection('experience');
            } else {
              setActiveSection(id);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled ? 'pt-3 px-4 sm:px-6' : 'pt-5 px-4 sm:px-8'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto transition-all duration-500 ease-out ${
          isScrolled ? 'max-w-5xl' : 'max-w-7xl'
        }`}
      >
        <div
          className={`relative rounded-full transition-all duration-500 flex items-center justify-between border backdrop-blur-[20px] ${
            isScrolled
              ? 'px-4 sm:px-5 py-2 bg-[#080B12]/80 border-white/15 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85),0_0_30px_-15px_rgba(71,123,255,0.22)]'
              : 'px-4 sm:px-6 py-2.5 bg-white/[0.045] border-white/10 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.55)]'
          }`}
        >
          {/* Left: Personal Logo / Initials VB */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF] rounded-full pr-2"
            aria-label="Vikash Bhardwaj — Go to top"
          >
            <div className="relative w-9 h-9 rounded-full bg-[#0D111B] border border-white/15 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] group-hover:border-[#477BFF]/60 transition-colors duration-300">
              <span className="font-display font-bold text-sm tracking-tight text-[#F4F7FF]">
                VB<span className="text-[#477BFF]">.</span>
              </span>
            </div>
            <span className="hidden lg:inline-block font-display text-sm font-semibold tracking-tight text-[#F4F7FF]/90 group-hover:text-white transition-colors">
              Vikash
            </span>
          </button>

          {/* Center: Capsule Navigation Links with Animated Active Underline */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF] ${
                    isActive
                      ? 'text-[#F4F7FF]'
                      : 'text-[#A1AABC] hover:text-[#F4F7FF]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#477BFF] to-[#56D9FF]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Availability Status + Resume Download CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-[#A1AABC]"
              title="Available for AI/ML, Data Analytics & Full-Stack roles"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#20D9A0] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#20D9A0] shadow-[0_0_8px_#20D9A0]" />
              </span>
              <span className="hidden lg:inline text-[#F4F7FF]/90">Available</span>
            </div>

            <MagneticButton
              as="a"
              href="/Vikash.pdf"
              download="Vikash_Resume.pdf"
              strength={0.18}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#477BFF] hover:bg-[#5b89ff] text-white text-[13px] font-semibold shadow-[0_8px_24px_-6px_rgba(71,123,255,0.6)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#56D9FF]"
              ariaLabel="Download Vikash Resume PDF"
            >
              <Download size={13} />
              <span>Resume</span>
            </MagneticButton>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-full bg-white/[0.06] border border-white/10 text-[#F4F7FF] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-3 p-4 rounded-2xl bg-[#0D111B]/95 backdrop-blur-2xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between px-3 pb-3 mb-2 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A1AABC]">
                  <span className="w-2 h-2 rounded-full bg-[#20D9A0] shadow-[0_0_8px_#20D9A0]" />
                  <span>Available for Opportunities</span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#477BFF]/15 text-[#F4F7FF] border border-[#477BFF]/30'
                          : 'text-[#A1AABC] hover:bg-white/[0.05] hover:text-[#F4F7FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#477BFF]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                <a
                  href="/Vikash.pdf"
                  download="Vikash_Resume.pdf"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary py-2.5 px-3 text-xs justify-center"
                >
                  <Download size={14} />
                  <span>Download CV</span>
                </a>
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenResume();
                    }}
                    className="btn-secondary py-2.5 px-3 text-xs justify-center"
                  >
                    <Eye size={14} />
                    <span>Preview CV</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
