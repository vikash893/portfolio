import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  FolderGit2,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Reveal3D from './3d/Reveal3D';
import Project3DVisual from './3d/Project3DVisual';

type ProjectCategory = 'all' | 'fullstack' | 'ai-ml' | 'automation';

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: string;
  description: string;
  problemSolved: string;
  keyContribution: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string | null;
  visualVariant: 'uniskill' | 'nlp' | 'b2b' | null;
}

const projects: ProjectItem[] = [
  {
    id: 'uniskill',
    number: '01',
    title: 'UniSkill — AI-Powered Learning & Live Classroom Platform',
    category: 'fullstack',
    badge: 'Full-Stack & Live Streaming',
    description:
      'A scalable learning platform serving 100+ real users with interactive course management and an in-house real-time live classroom engine.',
    problemSolved:
      'Delivering reliable HD virtual classrooms and interactive learning without third-party latency bottlenecks.',
    keyContribution:
      'Built the full MERN + WebRTC/Socket.IO architecture featuring FFmpeg HLS video chunking, AWS S3 delivery, JWT auth, and real-time room communication.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'WebRTC',
      'Socket.IO',
      'AWS S3',
      'FFmpeg',
      'HLS',
      'JWT',
    ],
    liveUrl: 'https://uniskill.in/',
    image: null,
    visualVariant: 'uniskill',
  },
  {
    id: 'kindlift',
    number: '02',
    title: 'KindLift — Community Ride-Sharing Platform',
    category: 'fullstack',
    badge: 'Full-Stack & Machine Learning',
    description:
      'A community ride-sharing platform featuring ML-driven sentiment analysis, OTP authentication, real-time ride matching, and automated fare calculation.',
    problemSolved:
      'Making community ride-sharing trustworthy and transparent through verified matching, RESTful APIs, and automated feedback analysis.',
    keyContribution:
      'Built the Flask, React, Node.js & MongoDB system with OTP auth, coin-based rewards, distance-based pricing, and ML sentiment analysis using Agile workflows.',
    technologies: [
      'Flask',
      'React',
      'Node.js',
      'MongoDB',
      'Machine Learning',
      'REST APIs',
      'Docker',
    ],
    githubUrl: 'https://github.com/vikash893/kindlift',
    liveUrl: 'https://kindlift.in/',
    image: '/kindlift.png',
    visualVariant: null,
  },
  {
    id: 'spam-detect',
    number: '03',
    title: 'Spam Detection ML Model',
    category: 'ai-ml',
    badge: 'NLP & Machine Learning',
    description:
      'End-to-end Natural Language Processing text classification system built to detect and filter spam messages accurately across real-world datasets.',
    problemSolved:
      'Filtering deceptive and unsolicited messages reliably despite noisy text, abbreviations, and varied message lengths.',
    keyContribution:
      'Built the preprocessing pipeline (tokenization, stop-word removal, TF-IDF vectorization) and benchmarked multi-class & binary scikit-learn classifiers.',
    technologies: ['Python', 'scikit-learn', 'NLP', 'TF-IDF', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/vikash893/spam_detect_ml_model',
    image: null,
    visualVariant: 'nlp',
  },
  {
    id: 'b2b-ai',
    number: '04',
    title: 'B2B-AI — Business Intelligence Automation',
    category: 'automation',
    badge: 'AI & Business Automation',
    description:
      'Modular automation engine engineered to ingest multi-source enterprise data, surface high-value leads, and detect operational anomalies.',
    problemSolved:
      'Eliminating fragmented manual B2B data preparation that delays executive reporting and lead prioritization.',
    keyContribution:
      'Designed automated ETL ingestion pipelines and FastAPI analytics endpoints to transform raw records into structured operational recommendations.',
    technologies: [
      'Python',
      'FastAPI',
      'Data Pipelines',
      'AI / Automation',
      'Analytics Engine',
    ],
    githubUrl: 'https://github.com/vikash893/B2B-AI',
    image: null,
    visualVariant: 'b2b',
  },
];

const filterTabs: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack & Web' },
  { id: 'ai-ml', label: 'AI / ML & NLP' },
  { id: 'automation', label: 'Automation & Data' },
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <SectionHeader
              index="03"
              eyebrow="SELECTED WORK"
              title="Featured"
              highlight="Projects."
              handwrittenNote="shipped with real code & ML."
              subtitle="Production web platforms, live video streaming systems, NLP classifiers, and automated data pipelines."
            />
          </div>

          <Reveal3D delay={80} className="lg:mb-16">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/[0.035] border border-white/10">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF] ${
                      isActive ? 'text-[#F4F7FF]' : 'text-[#A1AABC] hover:text-[#F4F7FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#477BFF]/20 border border-[#477BFF]/45"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal3D>
        </div>

        {/* Editorial Studio Showcase Cards */}
        <div className="space-y-8 sm:space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isAllMode = filter === 'all';
              const isFullShowcase = isAllMode && index === 2;
              const isReversed = isAllMode && index % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative rounded-[24px] sm:rounded-[28px] p-[1px] bg-gradient-to-br from-white/12 via-white/[0.04] to-white/10 hover:from-[#477BFF]/55 hover:via-[#56D9FF]/30 hover:to-[#20D9A0]/45 transition-all duration-500 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative rounded-[23px] sm:rounded-[27px] bg-[#0D111B]/95 backdrop-blur-xl overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-0 items-stretch">
                      {/* Visual Preview Stage */}
                      <div
                        className={`relative overflow-hidden bg-[#080B12] ${
                          isFullShowcase
                            ? 'lg:col-span-12 min-h-[260px] sm:min-h-[300px] border-b border-white/[0.08]'
                            : isReversed
                            ? 'lg:col-span-6 lg:order-2 min-h-[280px] sm:min-h-[360px] border-b lg:border-b-0 lg:border-l border-white/[0.08]'
                            : 'lg:col-span-6 min-h-[280px] sm:min-h-[360px] border-b lg:border-b-0 lg:border-r border-white/[0.08]'
                        }`}
                      >
                        <div className="absolute top-5 left-5 z-20 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#080B12]/80 backdrop-blur-md border border-white/15">
                          <span className="font-mono text-xs font-semibold text-[#56D9FF]">
                            {project.number}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-white/30" />
                          <span className="text-[11px] font-mono text-[#F4F7FF]/90">
                            {project.badge}
                          </span>
                        </div>

                        {project.image ? (
                          <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] flex items-center justify-center p-8 sm:p-12 bg-gradient-to-br from-[#0B101B] via-[#0E1525] to-[#080B12]">
                            <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)] bg-white group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                              <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                className="w-full h-auto object-cover"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="w-full h-full min-h-[260px] sm:min-h-[320px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <Project3DVisual
                              variant={project.visualVariant || 'nlp'}
                              badge={project.badge}
                            />
                          </div>
                        )}
                      </div>

                      {/* Editorial Information Panel */}
                      <div
                        className={`p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 ${
                          isFullShowcase
                            ? 'lg:col-span-12'
                            : isReversed
                            ? 'lg:col-span-6 lg:order-1'
                            : 'lg:col-span-6'
                        }`}
                      >
                        <div
                          className={
                            isFullShowcase
                              ? 'grid lg:grid-cols-12 gap-6 lg:gap-10 items-start'
                              : 'space-y-5'
                          }
                        >
                          <div
                            className={isFullShowcase ? 'lg:col-span-6 space-y-4' : 'space-y-4'}
                          >
                            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F7FF] group-hover:text-white transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-[15px] text-[#A1AABC] leading-[1.7]">
                              {project.description}
                            </p>
                          </div>

                          <div
                            className={
                              isFullShowcase
                                ? 'lg:col-span-6 grid sm:grid-cols-2 gap-4'
                                : 'grid sm:grid-cols-2 gap-4 pt-1'
                            }
                          >
                            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#477BFF] block mb-1.5">
                                Problem Solved
                              </span>
                              <p className="text-xs sm:text-[13px] text-[#A1AABC] leading-relaxed">
                                {project.problemSolved}
                              </p>
                            </div>

                            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#20D9A0] flex items-center gap-1.5 mb-1.5">
                                <CheckCircle2 size={11} />
                                Key Contribution
                              </span>
                              <p className="text-xs sm:text-[13px] text-[#A1AABC] leading-relaxed">
                                {project.keyContribution}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Tech Stack & Action Links */}
                        <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-[#A1AABC] bg-white/[0.04] border border-white/[0.08]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary py-2.5 px-4 text-xs sm:text-[13px] group/btn"
                              >
                                <Github size={14} />
                                <span>Source Code</span>
                                <ArrowUpRight
                                  size={14}
                                  className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                />
                              </a>
                            )}

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary py-2.5 px-4 text-xs sm:text-[13px] group/live"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
                                <span>Live App</span>
                                <ExternalLink
                                  size={13}
                                  className="transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <Reveal3D delay={120}>
          <div className="mt-14 text-center">
            <a
              href="https://github.com/vikash893/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex group px-6 py-3.5"
            >
              <FolderGit2 size={17} className="text-[#477BFF]" />
              <span>Explore All Repositories on GitHub (@vikash893)</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal3D>
      </div>
    </section>
  );
};

export default Projects;
