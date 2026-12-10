import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Sparkles,
  Brain,
  Car,
  Cpu,
  CheckCircle2,
  ArrowUpRight,
  FolderGit2,
} from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';
import Project3DVisual from './3d/Project3DVisual';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ai-ml' | 'fullstack' | 'automation'>('all');

  const projects = [
    {
      id: 'kindlift',
      title: 'KindLift — Community Ride-Sharing Platform',
      category: 'fullstack',
      badge: 'Full-Stack & Machine Learning',
      description:
        'A comprehensive ride-sharing ecosystem featuring ML-driven sentiment analysis, smart ride matching, and distance-based automated fare calculations.',
      features: [
        'ML-based sentiment analysis on passenger feedback and driver ratings',
        'Secure OTP authentication & real-time passenger-driver matching algorithm',
        'Coin-based reward economy and dynamic distance-based fare calculation engine',
      ],
      technologies: ['Flask', 'React', 'Node.js', 'MongoDB', 'Machine Learning', 'Tailwind CSS'],
      githubUrl: 'https://github.com/vikash893/kindlift',
      liveUrl: 'https://kindlift.in/',
      image: '/kindlift.png',
      visualVariant: null as 'nlp' | 'b2b' | null,
      featured: true,
      icon: Car,
    },
    {
      id: 'spam-detect',
      title: 'Spam Detection ML Model',
      category: 'ai-ml',
      badge: 'NLP & Machine Learning',
      description:
        'End-to-end Natural Language Processing classification model engineered to identify and filter spam messages with high precision on real-world datasets.',
      features: [
        'Trained multi-class & binary NLP classifiers with scikit-learn algorithms',
        'Comprehensive text preprocessing: tokenization, stop-word removal, and TF-IDF vectorization',
        'Rigorous feature engineering and performance evaluation against benchmark datasets',
      ],
      technologies: ['Python', 'scikit-learn', 'NLP', 'TF-IDF', 'Pandas', 'NumPy'],
      githubUrl: 'https://github.com/vikash893/spam_detect_ml_model',
      liveUrl: 'https://github.com/vikash893/spam_detect_ml_model',
      image: null,
      visualVariant: 'nlp' as 'nlp' | 'b2b' | null,
      featured: true,
      icon: Brain,
    },
    {
      id: 'b2b-ai',
      title: 'B2B-AI — Business Intelligence Automation',
      category: 'automation',
      badge: 'AI & Business Automation',
      description:
        'Intelligent platform that automates enterprise B2B data processing pipelines and generates data-backed recommendations for executive decision making.',
      features: [
        'Automated ingestion and ETL transformation of multi-source business data',
        'AI algorithms to detect operational anomalies and surface high-value business leads',
        'Modular architecture designed for plug-and-play enterprise analytics integration',
      ],
      technologies: ['Python', 'AI/Automation', 'Data Pipelines', 'Analytics Engine', 'FastAPI'],
      githubUrl: 'https://github.com/vikash893/B2B-AI',
      liveUrl: 'https://github.com/vikash893/B2B-AI',
      image: null,
      visualVariant: 'b2b' as 'nlp' | 'b2b' | null,
      featured: false,
      icon: Cpu,
    },
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-24 relative bg-white text-[#050505] bg-grid-light border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#050505] text-white text-xs font-mono font-semibold mb-3 shadow-md">
              <Sparkles size={12} className="text-emerald-400" />
              <span>PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#050505] tracking-tight">
              Featured{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Projects
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-black/60">
              Real-world projects showcasing AI/ML engineering, data pipelines, and full-stack solutions.
            </p>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'fullstack', label: 'Full-Stack & Web' },
                { id: 'ai-ml', label: 'AI / ML & NLP' },
                { id: 'automation', label: 'Automation & Data' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as 'all' | 'ai-ml' | 'fullstack' | 'automation')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    filter === tab.id
                      ? 'bg-[#050505] text-white border border-[#050505] shadow-[0_8px_20px_rgba(0,0,0,0.2)] -translate-y-0.5'
                      : 'bg-neutral-100 text-black/70 hover:text-[#050505] hover:bg-neutral-200 border border-black/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal3D>

        {/* Projects 3D Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <Reveal3D key={project.id} delay={idx * 80} className="h-full">
              <Tilt3DCard
                maxTilt={7}
                scale={1.018}
                glareTone="dark"
                className="ivory-card rounded-3xl overflow-hidden border border-black/15 hover:border-black/35 flex flex-col group shadow-[0_24px_50px_-20px_rgba(0,0,0,0.2)] h-full transition-colors"
              >
                {/* Project Header Banner / 3D Visual */}
                <div className="relative h-48 sm:h-52 bg-[#050505] overflow-hidden flex items-center justify-center border-b border-black/10 z-depth-10">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-[#050505]/10 to-transparent" />
                    </>
                  ) : (
                    <Project3DVisual
                      variant={project.visualVariant || 'nlp'}
                      badge={project.badge}
                    />
                  )}

                  {/* Badge Top Left */}
                  <div className="absolute top-3.5 left-3.5 z-20">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#050505]/90 text-white border border-white/20 backdrop-blur-md shadow-md">
                      {project.badge}
                    </span>
                  </div>

                  {/* Quick Action Top Right */}
                  <div className="absolute top-3.5 right-3.5 flex gap-2 z-20">
                    {project.liveUrl && project.liveUrl !== '#' && !project.liveUrl.includes('github') && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] border border-white transition-all shadow-md"
                        title="Live Demo"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#050505]/90 hover:bg-white text-white hover:text-[#050505] border border-white/25 transition-all shadow-md"
                      title="GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 z-depth-20">
                  <div className="space-y-3">
                    <h3 className="text-xl font-extrabold text-[#050505]">
                      {project.title}
                    </h3>
                    <p className="text-black/65 text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key points */}
                    <div className="space-y-1.5 pt-2">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-black/75">
                          <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack & CTAs */}
                  <div className="space-y-4 pt-4 border-t border-black/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-neutral-100 text-[#050505] border border-black/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#050505] hover:bg-neutral-800 text-white text-xs font-bold border border-[#050505] transition-all duration-200 shadow-md"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                      {project.liveUrl && project.liveUrl !== '#' && !project.liveUrl.includes('github') ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-100 text-[#050505] text-xs font-bold border border-black/25 shadow-sm transition-all duration-200"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>Live App</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#050505] text-xs font-bold border border-black/15 transition-all duration-200"
                        >
                          <span>View Details</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* GitHub CTA Banner */}
        <Reveal3D delay={160}>
          <div className="mt-16 text-center">
            <a
              href="https://github.com/vikash893"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#050505] hover:bg-neutral-900 text-white font-bold text-sm border border-[#050505] shadow-[0_18px_40px_rgba(0,0,0,0.22)] transform hover:-translate-y-1 transition-all duration-300"
            >
              <FolderGit2 size={18} className="text-emerald-400" />
              <span>Explore All Repositories on GitHub (@vikash893)</span>
            </a>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
};

export default Projects;
