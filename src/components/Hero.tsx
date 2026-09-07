import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileDown,
  ArrowRight,
  Database,
  Brain,
  BarChart3,
  Code2,
  Sparkles,
  Award,
  ChevronDown
} from 'lucide-react';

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
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden glow-mesh bg-grid-pattern"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-inner backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-slate-300">
                Available for AI/ML & Data Analyst Opportunities
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-mono text-indigo-400 font-semibold tracking-wider uppercase">
                Hello, World! I am
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                VIKASH
              </h1>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
                <span className="px-3 py-1 text-xs sm:text-sm font-semibold rounded-lg bg-indigo-950/80 border border-indigo-500/40 text-indigo-300">
                  Data Analyst
                </span>
                <span className="text-slate-600">•</span>
                <span className="px-3 py-1 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
                  AI / ML Engineer
                </span>
                <span className="text-slate-600">•</span>
                <span className="px-3 py-1 text-xs sm:text-sm font-semibold rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                  Data Scientist
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Computer Science undergraduate with hands-on experience in{' '}
              <span className="text-white font-medium">Data Analytics, Machine Learning, Deep Learning</span>, and{' '}
              <span className="text-white font-medium">AI-driven full-stack development</span>. Experienced in SQL & Power BI through industry internship, and building production-ready ML/NLP solutions.
            </p>

            {/* Location & Quick Meta */}
            <div className="flex items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-indigo-400" />
                Palwal, Haryana, India
              </span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">GLA University (B.Tech CSE)</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
              <button
                onClick={scrollToProjects}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
              >
                <span>View My Work</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => {
                  if (onOpenResume) onOpenResume();
                  else window.open('/Vikash.pdf', '_blank');
                }}
                className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white font-semibold text-sm shadow-lg backdrop-blur-md transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 group"
              >
                <FileDown size={16} className="text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Resume / CV</span>
              </button>

              <button
                onClick={scrollToContact}
                className="px-5 py-3.5 rounded-xl bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800 text-slate-300 hover:text-white text-sm font-medium transition-all duration-200"
              >
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-800/60">
              <span className="text-xs text-slate-400 font-mono">Connect:</span>
              <a
                href="https://github.com/vikash893"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/vikash-bhardwaj"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:vikashbhardwaj430@gmail.com"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-slate-800 transition-all"
                aria-label="Email Vikash"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right Image / Tech Card Showcase Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm">
              
              {/* Outer decorative gradient frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse-slow"></div>

              {/* Profile Card Container */}
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-3 shadow-2xl overflow-hidden">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/80">
                  <img
                    src="/image.png"
                    alt="Vikash - Data Analyst & AI/ML Engineer"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback if image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  {/* Bottom badge inside image */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/60 shadow-lg flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Vikash</p>
                      <p className="text-[11px] text-indigo-400 font-mono">B.Tech CSE (2024–2028)</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 text-[11px] font-mono font-medium">
                      <Sparkles size={12} className="text-indigo-400" />
                      GLA Univ
                    </div>
                  </div>
                </div>

                {/* Floating Skill Badges */}
                <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/80">
                    <Brain className="mx-auto text-indigo-400 mb-1" size={16} />
                    <span className="text-[11px] font-medium text-slate-300 block">AI / ML</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/80">
                    <BarChart3 className="mx-auto text-emerald-400 mb-1" size={16} />
                    <span className="text-[11px] font-medium text-slate-300 block">Power BI</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/80">
                    <Database className="mx-auto text-amber-400 mb-1" size={16} />
                    <span className="text-[11px] font-medium text-slate-300 block">SQL & Python</span>
                  </div>
                </div>
              </div>

              {/* Floating Highlight Tag */}
              <div className="absolute -top-4 -right-3 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-indigo-500/40 shadow-xl backdrop-blur-md flex items-center gap-1.5">
                <Award size={14} className="text-yellow-400" />
                <span className="text-xs font-semibold text-white">Data Analyst Intern</span>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Highlights Counter Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { label: 'Core Projects', value: '3+', desc: 'ML, Full-Stack & B2B AI' },
            { label: 'Industry Internship', value: '1', desc: 'Pooja Forge Ltd. (Analytics)' },
            { label: 'Technical Certifications', value: '4+', desc: 'HackerRank, DSA, IIT Delhi' },
            { label: 'Class X & XII Scores', value: '90%+', desc: 'Tagore Public School' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-4 text-center border border-slate-800/80 hover:border-indigo-500/30 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">{stat.label}</div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 text-center">
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-slate-500 hover:text-indigo-400 transition-colors inline-flex flex-col items-center gap-1 animate-bounce text-xs font-mono"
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