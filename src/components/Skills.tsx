import React from 'react';
import { Code, Brain, Database, Globe, Wrench, Sparkles, Check } from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';
import Skills3DCore from './3d/Skills3DCore';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Brain,
      title: 'AI / ML & Data Analytics',
      description:
        'Core focus on machine learning algorithms, deep learning, NLP, and business intelligence.',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'NLP (Natural Language Processing)',
        'Computer Vision',
        'Data Analytics',
        'Power BI Dashboards',
        'scikit-learn',
        'TensorFlow',
      ],
    },
    {
      icon: Code,
      title: 'Programming & Query Languages',
      description:
        'Languages for data scripting, query execution, and high-performance applications.',
      skills: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      icon: Database,
      title: 'Databases & Cloud Storage',
      description: 'Relational & NoSQL database management, query design, and cloud databases.',
      skills: ['MySQL', 'MongoDB', 'Supabase', 'Relational Schemas', 'Query Optimization'],
    },
    {
      icon: Globe,
      title: 'Web & Backend Development',
      description: 'Full-stack application architecture and API microservices.',
      skills: ['Flask', 'React.js', 'Node.js', 'REST APIs', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      icon: Wrench,
      title: 'Tools & Platforms',
      description:
        'Development environment, version control, model prototyping, and deployment.',
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman', 'Vercel'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 relative bg-[#050505] emerald-mesh-dark bg-grid-dark border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-mono font-semibold mb-3">
              <Sparkles size={12} className="text-emerald-400" />
              <span>TECHNICAL PROFICIENCIES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Skills &amp;{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Expertise
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/60">
              A comprehensive overview of my technical stack across Data Science, AI/ML, and Full-Stack development.
            </p>
          </div>
        </Reveal3D>

        {/* Skill Category 3D Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            const isWide = idx === 0;
            return (
              <Reveal3D
                key={category.title}
                delay={idx * 70}
                className={isWide ? 'lg:col-span-2' : ''}
              >
                <Tilt3DCard
                  maxTilt={isWide ? 4 : 7}
                  scale={1.012}
                  glareTone="white"
                  className="obsidian-card rounded-3xl p-7 border border-white/15 hover:border-white/35 transition-colors flex flex-col justify-between group h-full"
                >
                  <div
                    className={
                      isWide
                        ? 'grid md:grid-cols-12 gap-6 items-center h-full'
                        : 'flex flex-col justify-between h-full'
                    }
                  >
                    <div
                      className={
                        isWide ? 'md:col-span-7 flex flex-col justify-between h-full' : ''
                      }
                    >
                      <div>
                        <div className="flex items-center gap-3.5 mb-4 z-depth-20">
                          <div className="w-12 h-12 rounded-2xl bg-white text-[#050505] flex items-center justify-center shadow-[0_8px_20px_rgba(255,255,255,0.14)]">
                            <Icon size={22} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {category.title}
                            </h3>
                            <p className="text-xs text-white/50 font-mono">
                              {category.skills.length} core technologies
                            </p>
                          </div>
                        </div>

                        <p className="text-white/65 text-xs sm:text-sm leading-relaxed mb-6 z-depth-10">
                          {category.description}
                        </p>
                      </div>

                      {/* Monochrome Skill Chips */}
                      <div className="flex flex-wrap gap-2 pt-2 z-depth-20">
                        {category.skills.map((skill, sIdx) => (
                          <span
                            key={skill}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 hover:-translate-y-0.5 ${
                              sIdx === 0
                                ? 'bg-white text-[#050505] border-white shadow-sm'
                                : 'bg-[#111111] text-white/90 border-white/15 hover:border-white/40'
                            }`}
                          >
                            <Check size={12} className="text-emerald-500" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Three.js 3D Polyhedron Core inside Primary Card */}
                    {isWide && (
                      <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl bg-[#050505] border border-white/15 p-3 z-depth-30">
                        <Skills3DCore />
                        <span className="text-[10px] font-mono text-white/55 uppercase tracking-widest mt-1 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Interactive 3D Core
                        </span>
                      </div>
                    )}
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
