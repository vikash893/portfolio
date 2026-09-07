import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, Brain, Car, Cpu, CheckCircle2, ArrowUpRight, FolderGit2 } from 'lucide-react';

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
        'Coin-based reward economy and dynamic distance-based fare calculation engine'
      ],
      technologies: ['Flask', 'React', 'Node.js', 'MongoDB', 'Machine Learning', 'Tailwind CSS'],
      githubUrl: 'https://github.com/vikash893/kindlift',
      liveUrl: 'https://kindlift.in/',
      image: '/kindlift.png',
      featured: true,
      icon: Car,
      accent: 'from-emerald-500 to-teal-500',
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
        'Rigorous feature engineering and performance evaluation against benchmark datasets'
      ],
      technologies: ['Python', 'scikit-learn', 'NLP', 'TF-IDF', 'Pandas', 'NumPy'],
      githubUrl: 'https://github.com/vikash893/spam_detect_ml_model',
      liveUrl: 'https://github.com/vikash893/spam_detect_ml_model',
      image: null,
      featured: true,
      icon: Brain,
      accent: 'from-indigo-500 to-purple-500',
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
        'Modular architecture designed for plug-and-play enterprise analytics integration'
      ],
      technologies: ['Python', 'AI/Automation', 'Data Pipelines', 'Analytics Engine', 'FastAPI'],
      githubUrl: 'https://github.com/vikash893/B2B-AI',
      liveUrl: 'https://github.com/vikash893/B2B-AI',
      image: null,
      featured: false,
      icon: Cpu,
      accent: 'from-cyan-500 to-blue-500',
    }
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative bg-slate-950/80 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
            <Sparkles size={13} />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">Projects</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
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
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  filter === tab.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.id}
                className="glass-card rounded-3xl overflow-hidden border border-slate-800 flex flex-col group hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-xl"
              >
                {/* Project Header Banner / Preview */}
                <div className="relative h-48 sm:h-52 bg-slate-900 overflow-hidden flex items-center justify-center border-b border-slate-800/80">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${project.accent} p-[1.5px] mb-3 shadow-lg`}>
                        <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                          <IconComponent size={30} className="text-white" />
                        </div>
                      </div>
                      <span className="text-xs font-mono text-indigo-300 font-semibold tracking-wide">
                        {project.badge}
                      </span>
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                  {/* Badge Top Left */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/90 text-indigo-300 border border-indigo-500/30 backdrop-blur-md shadow-md">
                      {project.badge}
                    </span>
                  </div>

                  {/* Quick Action Top Right */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {project.liveUrl && project.liveUrl !== '#' && !project.liveUrl.includes('github') && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-950/80 hover:bg-emerald-600 text-white border border-slate-700/80 hover:border-emerald-500 transition-all shadow-md"
                        title="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-950/80 hover:bg-indigo-600 text-white border border-slate-700/80 hover:border-indigo-500 transition-all shadow-md"
                      title="GitHub Repository"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key points */}
                    <div className="space-y-1.5 pt-2">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack & CTAs */}
                  <div className="space-y-4 pt-4 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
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
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold border border-slate-700/80 transition-all duration-200"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                      {project.liveUrl && project.liveUrl !== '#' && !project.liveUrl.includes('github') ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all duration-200"
                        >
                          <span>Live App</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 hover:text-white text-xs font-semibold border border-indigo-500/30 transition-all duration-200"
                        >
                          <span>View Details</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* GitHub CTA Banner */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/vikash893"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white font-semibold text-sm border border-slate-700 shadow-xl hover:border-indigo-500/50 transform hover:-translate-y-1 transition-all duration-300"
          >
            <FolderGit2 size={18} className="text-indigo-400" />
            <span>Explore All Repositories on GitHub (@vikash893)</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;