import React from 'react';
import {
  Terminal,
  Layout,
  Server,
  BrainCircuit,
  Wrench,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';
import Skills3DCore from './3d/Skills3DCore';

interface SkillCategory {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent: 'blue' | 'cyan' | 'green';
  items: { name: string; tag: string }[];
}

const skillEcosystem: SkillCategory[] = [
  {
    number: '01',
    title: 'Programming',
    subtitle: 'Core languages for analytics, ML scripting & software systems',
    icon: Terminal,
    accent: 'blue',
    items: [
      { name: 'Python', tag: 'ML / Scripting' },
      { name: 'SQL', tag: 'Analytics' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'TypeScript', tag: 'Typed UI' },
      { name: 'HTML / CSS', tag: 'Web Core' },
    ],
  },
  {
    number: '02',
    title: 'Frontend & Real-Time UI',
    subtitle: 'Responsive web interfaces, streaming clients & state architecture',
    icon: Layout,
    accent: 'cyan',
    items: [
      { name: 'React.js', tag: 'Components' },
      { name: 'Tailwind CSS', tag: 'Design System' },
      { name: 'Bootstrap', tag: 'Grid UI' },
      { name: 'WebRTC', tag: 'Live Video' },
      { name: 'Socket.IO', tag: 'Real-Time' },
      { name: 'HLS', tag: 'Streaming' },
    ],
  },
  {
    number: '03',
    title: 'Backend & Databases',
    subtitle: 'Scalable REST APIs, authentication, and relational/NoSQL stores',
    icon: Server,
    accent: 'green',
    items: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'API Server' },
      { name: 'Flask', tag: 'Python API' },
      { name: 'REST APIs', tag: 'Integration' },
      { name: 'JWT', tag: 'Auth' },
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'MySQL', tag: 'Relational' },
      { name: 'Supabase', tag: 'Cloud DB' },
    ],
  },
  {
    number: '04',
    title: 'AI, ML & Data Science',
    subtitle: 'Predictive modeling, natural language processing & analytics',
    icon: BrainCircuit,
    accent: 'blue',
    items: [
      { name: 'Machine Learning', tag: 'Supervised' },
      { name: 'Deep Learning', tag: 'Neural Nets' },
      { name: 'NLP', tag: 'Text Pipelines' },
      { name: 'Computer Vision', tag: 'Recognition' },
      { name: 'Data Analytics', tag: 'KPIs & SQL' },
      { name: 'Power BI', tag: 'Dashboards' },
      { name: 'scikit-learn', tag: 'Classifiers' },
      { name: 'TensorFlow', tag: 'Models' },
    ],
  },
  {
    number: '05',
    title: 'Tools & Infrastructure',
    subtitle: 'Containerization, cloud media, CI/CD pipelines & engineering workflow',
    icon: Wrench,
    accent: 'cyan',
    items: [
      { name: 'Git & GitHub', tag: 'Version Control' },
      { name: 'Docker', tag: 'Containers' },
      { name: 'CI/CD', tag: 'Automation' },
      { name: 'AWS S3', tag: 'Media Storage' },
      { name: 'FFmpeg', tag: 'Chunking' },
      { name: 'Agile & Unit Testing', tag: 'QA' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'VS Code & Jupyter', tag: 'Dev Stack' },
      { name: 'Vercel', tag: 'Deployment' },
    ],
  },
];

const accentTokens = {
  blue: {
    badge: 'text-[#477BFF] bg-[#477BFF]/10 border-[#477BFF]/25',
    dot: 'bg-[#477BFF]',
    hoverBorder: 'hover:border-[#477BFF]/45',
    glare: 'blue' as const,
  },
  cyan: {
    badge: 'text-[#56D9FF] bg-[#56D9FF]/10 border-[#56D9FF]/25',
    dot: 'bg-[#56D9FF]',
    hoverBorder: 'hover:border-[#56D9FF]/45',
    glare: 'cyan' as const,
  },
  green: {
    badge: 'text-[#20D9A0] bg-[#20D9A0]/10 border-[#20D9A0]/25',
    dot: 'bg-[#20D9A0]',
    hoverBorder: 'hover:border-[#20D9A0]/45',
    glare: 'emerald' as const,
  },
};

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] bg-[#0D111B]/45 bg-grid-architectural overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="02"
          eyebrow="TECHNOLOGY ECOSYSTEM"
          title="Tools &"
          highlight="Capabilities."
          handwrittenNote="verified through real projects & production work."
          subtitle="A practical stack spanning full-stack web engineering, live streaming, machine learning, and data analytics."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillEcosystem.map((category, idx) => {
            const Icon = category.icon;
            const tokens = accentTokens[category.accent];

            return (
              <Reveal3D key={category.number} delay={idx * 65} className="h-full">
                <Tilt3DCard
                  maxTilt={5}
                  scale={1.012}
                  glareTone={tokens.glare}
                  className={`studio-solid-card p-6 sm:p-7 h-full flex flex-col justify-between group ${tokens.hoverBorder}`}
                >
                  <div className="z-depth-20">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center ${tokens.badge}`}
                        >
                          <Icon size={20} />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-[#667085] block">
                            {category.number} — DOMAIN
                          </span>
                          <h3 className="font-display text-lg font-semibold text-[#F4F7FF]">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#A1AABC] leading-relaxed mb-6">
                      {category.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tech) => (
                        <div
                          key={tech.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.035] border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.06] transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${tokens.dot}`} />
                          <span className="text-xs font-medium text-[#F4F7FF]">
                            {tech.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#667085] hidden sm:inline">
                            · {tech.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            );
          })}

          <Reveal3D delay={350} className="h-full">
            <Tilt3DCard
              maxTilt={5}
              scale={1.012}
              glareTone="blue"
              className="studio-solid-card p-6 sm:p-7 h-full flex flex-col justify-between border-white/10 hover:border-[#477BFF]/45"
            >
              <div className="flex items-center justify-between z-depth-20">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#56D9FF]">
                    Interactive Core
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F4F7FF] mt-0.5">
                    3D Neural Lattice
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#20D9A0]/10 border border-[#20D9A0]/25 text-[10px] font-mono text-[#20D9A0]">
                  <Sparkles size={11} />
                  WebGL
                </span>
              </div>

              <div className="my-2 rounded-2xl bg-[#080B12]/70 border border-white/[0.07] overflow-hidden z-depth-20">
                <Skills3DCore />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#667085] z-depth-20">
                <span>Move pointer to inspect</span>
                <span className="text-[#A1AABC]">Three.js Engine</span>
              </div>
            </Tilt3DCard>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
};

export default Skills;
