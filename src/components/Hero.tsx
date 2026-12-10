import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileDown,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import Hero3DCanvas from './3d/Hero3DCanvas';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

interface HeroProps {
  onOpenResume?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050505] emerald-mesh-dark bg-grid-dark"
    >
      {/* Real-Time Three.js 3D Geometric Lattice & Particle Field */}
      <Hero3DCanvas />

      {/* 3D Perspective Architectural Floor Grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 grid-floor-3d pointer-events-none opacity-45 z-0"
        aria-hidden="true"
      />

      {/* Subtle Monochrome Studio Spotlights */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] bg-white/[0.045] rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Editorial Hero Content (open right gallery space showcases the 3D WebGL geometry) */}
          <div className="lg:col-span-8 text-center lg:text-left space-y-6">
            {/* Minimalist Availability Pill */}
            <Reveal3D delay={30}>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0a0a0a]/90 border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-white/85">
                  Available for AI/ML &amp; Data Analyst Opportunities
                </span>
              </div>
            </Reveal3D>

            {/* Monumental Monochrome Typography */}
            <Reveal3D delay={90}>
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-mono text-white/55 font-medium tracking-[0.26em] uppercase">
                  Hello, World! I am
                </p>
                <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-none">
                  VIKASH
                </h1>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-3">
                  <span className="px-3.5 py-1 text-xs sm:text-sm font-bold rounded-lg bg-white text-[#050505] shadow-[0_6px_18px_rgba(255,255,255,0.14)]">
                    Data Analyst
                  </span>
                  <span className="text-white/30">•</span>
                  <span className="px-3.5 py-1 text-xs sm:text-sm font-semibold rounded-lg bg-[#0d0d0d] border border-white/25 text-white">
                    AI / ML Engineer
                  </span>
                  <span className="text-white/30">•</span>
                  <span className="px-3.5 py-1 text-xs sm:text-sm font-semibold rounded-lg bg-[#0d0d0d] border border-white/15 text-white/85">
                    Data Scientist
                  </span>
                </div>
              </div>
            </Reveal3D>

            {/* Description */}
            <Reveal3D delay={150}>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Computer Science undergraduate with hands-on experience in{' '}
                <span className="text-white font-semibold underline decoration-white/30 underline-offset-4">
                  Data Analytics, Machine Learning, Deep Learning
                </span>
                , and{' '}
                <span className="text-white font-semibold">
                  AI-driven full-stack development
                </span>
                . Experienced in SQL &amp; Power BI through industry internship, and building
                production-ready ML/NLP solutions.
              </p>
            </Reveal3D>

            {/* Location & Academic Meta */}
            <Reveal3D delay={200}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-white/60 font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-emerald-400" />
                  Palwal, Haryana, India
                </span>
                <span className="text-white/25">•</span>
                <span className="text-white/90 font-medium">
                  GLA University (B.Tech CSE)
                </span>
              </div>
            </Reveal3D>

            {/* Action Buttons */}
            <Reveal3D delay={250}>
              <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-2">
                <button
                  onClick={scrollToProjects}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] font-bold text-sm shadow-[0_12px_30px_rgba(255,255,255,0.16)] transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                >
                  <span>View My Work</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => {
                    if (onOpenResume) onOpenResume();
                    else window.open('/Vikash.pdf', '_blank');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[#0a0a0a]/95 hover:bg-[#141414] border border-white/25 hover:border-white/50 text-white font-semibold text-sm shadow-[0_10px_25px_rgba(0,0,0,0.5)] backdrop-blur-md transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 group"
                >
                  <FileDown
                    size={16}
                    className="text-emerald-400 group-hover:scale-110 transition-transform"
                  />
                  <span>Resume / CV</span>
                </button>

                <button
                  onClick={scrollToContact}
                  className="px-5 py-3.5 rounded-xl bg-transparent hover:bg-white/10 border border-white/15 text-white/85 hover:text-white text-sm font-medium transition-all duration-300 transform hover:-translate-y-1"
                >
                  Contact Me
                </button>
              </div>
            </Reveal3D>

            {/* Social Links */}
            <Reveal3D delay={300}>
              <div className="flex items-center justify-center lg:justify-start gap-3.5 pt-4 border-t border-white/10 max-w-md mx-auto lg:mx-0">
                <span className="text-xs text-white/50 font-mono uppercase tracking-wider">
                  Connect:
                </span>
                <a
                  href="https://github.com/vikash893"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0a0a0a]/95 border border-white/20 text-white hover:text-[#050505] hover:bg-white hover:border-white transition-all duration-200 transform hover:-translate-y-1 shadow-lg"
                  aria-label="GitHub Profile"
                >
                  <Github size={17} />
                </a>
                <a
                  href="https://linkedin.com/in/vikash-bhardwaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0a0a0a]/95 border border-white/20 text-white hover:text-[#050505] hover:bg-white hover:border-white transition-all duration-200 transform hover:-translate-y-1 shadow-lg"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href="mailto:vikashbhardwaj430@gmail.com"
                  className="p-2.5 rounded-xl bg-[#0a0a0a]/95 border border-white/20 text-white hover:text-[#050505] hover:bg-white hover:border-white transition-all duration-200 transform hover:-translate-y-1 shadow-lg"
                  aria-label="Email Vikash"
                >
                  <Mail size={17} />
                </a>
              </div>
            </Reveal3D>
          </div>
        </div>

        {/* 3D Monochrome Highlights Counter Bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { label: 'Core Projects', value: '3+', desc: 'ML, Full-Stack & B2B AI' },
            { label: 'Industry Internship', value: '1', desc: 'Pooja Forge Ltd. (Analytics)' },
            { label: 'Technical Certifications', value: '4+', desc: 'HackerRank, DSA, IIT Delhi' },
            { label: 'Class X & XII Scores', value: '90%+', desc: 'Tagore Public School' },
          ].map((stat, idx) => (
            <Reveal3D key={idx} delay={220 + idx * 50}>
              <Tilt3DCard
                maxTilt={9}
                scale={1.03}
                glareTone="white"
                className="obsidian-card rounded-2xl p-5 text-center border border-white/15 hover:border-white/35 transition-colors h-full"
              >
                <div className="z-depth-20">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center justify-center gap-1.5">
                    <span>{stat.value}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1" />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white/90 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-white/50 font-mono mt-0.5">
                    {stat.desc}
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 text-center">
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-white/50 hover:text-white transition-colors inline-flex flex-col items-center gap-1 animate-bounce text-xs font-mono"
          >
            <span>Explore More</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
