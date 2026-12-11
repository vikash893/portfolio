import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ChevronDown,
  FileText,
  Sparkles,
  Cpu,
} from 'lucide-react';
import Hero3DCanvas from './3d/Hero3DCanvas';
import MagneticButton from './ui/MagneticButton';

interface HeroProps {
  onOpenResume?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, 48]);
  const cardsY = useTransform(scrollY, [0, 600], [0, -36]);
  const glowOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-14 overflow-hidden bg-grid-architectural"
    >
      <Hero3DCanvas />

      <motion.div
        style={{ opacity: glowOpacity }}
        aria-hidden="true"
        className="absolute top-[22%] left-[12%] sm:left-[22%] w-[520px] sm:w-[680px] h-[360px] rounded-full blur-[130px] pointer-events-none z-0"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(71, 123, 255, 0.22) 0%, rgba(86, 217, 255, 0.08) 45%, rgba(32, 217, 160, 0.05) 70%, transparent 100%)',
          }}
        />
      </motion.div>

      <div
        className="absolute inset-x-0 bottom-0 h-44 grid-floor-3d pointer-events-none opacity-40 z-0"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <motion.div
            style={{ y: contentY }}
            className="lg:col-span-8 text-left space-y-6 sm:space-y-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.045] border border-white/10 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#20D9A0] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#20D9A0] shadow-[0_0_8px_#20D9A0]" />
                </span>
                <span className="text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase text-[#F4F7FF]/90">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <p className="font-display text-xl sm:text-3xl font-medium tracking-[-0.02em] text-[#A1AABC]">
                Hey, I&apos;m
              </p>

              <div className="relative inline-flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-5">
                <h1 className="font-display text-[clamp(3.6rem,9.5vw,6.875rem)] font-bold tracking-[-0.045em] leading-[0.94] text-[#F4F7FF]">
                  Vikash<span className="text-[#477BFF]">.</span>
                </h1>

                <div className="sm:pb-2.5 flex items-center gap-2 select-none">
                  <svg
                    className="hidden sm:block w-7 h-7 text-[#56D9FF]/70 -ml-1 shrink-0"
                    viewBox="0 0 36 28"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M32 6C21 4 12 10 5 22M5 22L12 20M5 22L7 15"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-hand text-xl sm:text-[28px] text-[#56D9FF]/90 leading-snug -rotate-1 inline-block">
                    building the future, one line at a time.
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] text-[#F4F7FF]/95">
                Engineer. Builder. Problem Solver.
              </h2>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-[13px] font-mono text-[#A1AABC]">
                <span className="text-[#56D9FF]">Data Analyst</span>
                <span className="text-[#667085]">·</span>
                <span>AI / ML Engineer</span>
                <span className="text-[#667085]">·</span>
                <span>Data Scientist</span>
                <span className="text-[#667085]">·</span>
                <span className="text-[#20D9A0]">Full Stack Developer</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2.5 max-w-2xl"
            >
              <p className="text-[15px] sm:text-[18px] text-[#A1AABC] leading-[1.7]">
                I build intelligent digital experiences, scalable web applications and AI-powered
                solutions that turn ambitious ideas into reality.
              </p>
              <p className="text-xs sm:text-[13px] font-mono text-[#667085]">
                B.Tech CSE at GLA University · Ex-Data Analyst Intern at Pooja Forge Ltd. · Palwal, India
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-primary group"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollToSection('contact')}
                className="btn-secondary"
              >
                <span>Let&apos;s Connect</span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => {
                  if (onOpenResume) onOpenResume();
                  else window.open('/Vikash.pdf', '_blank', 'noopener,noreferrer');
                }}
                className="btn-ghost group"
              >
                <FileText size={15} className="text-[#20D9A0]" />
                <span>Preview CV</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 pt-4 border-t border-white/10 max-w-md"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#667085] mr-1">
                Connect
              </span>
              <a
                href="https://github.com/vikash893/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A1AABC] hover:text-[#F4F7FF] hover:border-[#477BFF]/50 hover:bg-[#477BFF]/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
                aria-label="GitHub Profile"
                title="GitHub (@vikash893)"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/vikash-bhardwaj/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A1AABC] hover:text-[#F4F7FF] hover:border-[#477BFF]/50 hover:bg-[#477BFF]/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
                aria-label="LinkedIn Profile"
                title="LinkedIn (Vikash Bhardwaj)"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="mailto:vikashbhardwaj430@gmail.com"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#A1AABC] hover:text-[#F4F7FF] hover:border-[#20D9A0]/50 hover:bg-[#20D9A0]/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20D9A0]"
                aria-label="Email Vikash"
                title="vikashbhardwaj430@gmail.com"
              >
                <Mail size={17} />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: cardsY }}
            className="hidden lg:flex lg:col-span-4 flex-col justify-between min-h-[380px] items-end pointer-events-none select-none"
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl p-4 w-64 animate-float shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#56D9FF]">
                  AI / ML &amp; Data
                </span>
                <Sparkles size={14} className="text-[#477BFF]" />
              </div>
              <p className="text-xs font-medium text-[#F4F7FF]">
                Machine Learning &amp; BI
              </p>
              <p className="text-[11px] font-mono text-[#A1AABC] mt-1">
                Python · SQL · Power BI · TensorFlow
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl p-4 w-64 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#20D9A0]">
                  Full Stack Build
                </span>
                <Cpu size={14} className="text-[#20D9A0]" />
              </div>
              <p className="text-xs font-medium text-[#F4F7FF]">
                Scalable Web &amp; Streaming
              </p>
              <p className="text-[11px] font-mono text-[#A1AABC] mt-1">
                React · Node.js · Flask · WebRTC
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="mt-10 sm:mt-14 text-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#667085] hover:text-[#F4F7FF] transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF] rounded-lg px-3 py-1"
          aria-label="Scroll down to About section"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#477BFF] group-hover:text-[#56D9FF]"
          >
            <ChevronDown size={16} />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
