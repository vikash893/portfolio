import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

interface HeaderProps {
  onOpenResume?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenResume }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      }

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'resume', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 160 && rect.bottom >= 160;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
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

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative rounded-2xl px-4 sm:px-5 py-2.5 flex justify-between items-center transition-all duration-300 ${
            isScrolled
              ? 'bg-[#050505]/95 backdrop-blur-xl border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.65)]'
              : 'bg-[#050505]/85 backdrop-blur-md border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Minimal monochrome scroll progress hairline */}
          <div className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-white/10 rounded-full overflow-hidden pointer-events-none">
            <div
              className="h-full bg-gradient-to-r from-white/50 via-white to-emerald-400 transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Monochrome 3D Logo / Brand */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-3 group focus:outline-none perspective-1000"
          >
            <div
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-white via-neutral-300 to-neutral-600 p-[1px] shadow-[0_6px_18px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-300"
              style={{ transform: 'perspective(400px) rotateY(-8deg)' }}
            >
              <div className="w-full h-full bg-[#050505] rounded-[11px] flex items-center justify-center">
                <span className="font-display font-extrabold text-lg text-white">
                  V
                </span>
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-[#050505]" />
            </div>
            <div className="text-left">
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-white/80 transition-colors">
                VIKASH
              </span>
              <span className="hidden sm:block text-[10px] text-white/50 font-mono tracking-widest uppercase">
                AI/ML &amp; Data
              </span>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <div className="hidden md:flex items-center space-x-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-white text-[#050505] shadow-[0_4px_14px_rgba(255,255,255,0.2)] font-bold'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Pure White Primary Resume CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={() => {
                if (onOpenResume) {
                  onOpenResume();
                } else {
                  scrollToSection('resume');
                }
              }}
              className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] font-bold text-xs lg:text-sm shadow-[0_6px_20px_rgba(255,255,255,0.14)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <FileText size={14} className="text-emerald-600" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl bg-white/10 border border-white/15 text-white hover:border-white/40 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-2.5 p-4 rounded-2xl bg-[#050505]/95 border border-white/15 shadow-2xl backdrop-blur-xl animate-fadeIn">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-white text-[#050505] font-bold'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 mt-1 border-t border-white/10">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (onOpenResume) onOpenResume();
                    else scrollToSection('resume');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] font-bold text-sm shadow-md transition-colors"
                >
                  <FileText size={15} className="text-emerald-600" />
                  View Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
