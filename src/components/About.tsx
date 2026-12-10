import React from 'react';
import {
  Brain,
  BarChart3,
  Code2,
  Cpu,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

const About: React.FC = () => {
  const coreCompetencies = [
    {
      icon: BarChart3,
      title: 'Data Analytics & Dashboards',
      description:
        'Transforming raw operational data into actionable business intelligence using Power BI, SQL queries, and statistical reporting.',
      dark: false,
    },
    {
      icon: Brain,
      title: 'AI, ML & NLP Models',
      description:
        'Developing and training machine learning algorithms, deep learning models, and NLP text-classification pipelines with scikit-learn & TensorFlow.',
      dark: true,
    },
    {
      icon: Code2,
      title: 'Full-Stack AI Applications',
      description:
        'Building responsive end-to-end applications integrating React, Node.js, Flask, MongoDB, and Supabase with custom ML microservices.',
      dark: true,
    },
    {
      icon: Cpu,
      title: 'Data Structures & Automation',
      description:
        'Strong problem-solving foundation in data structures, algorithms, and automated pipeline scripts in Python and modern TypeScript.',
      dark: false,
    },
  ];

  const highlights = [
    'Hands-on industry internship experience as Data Analyst Intern at Pooja Forge Ltd.',
    'Engineered ML-driven apps like KindLift (ride-matching & sentiment analysis) and Spam Detection ML.',
    'Proficient in Power BI, SQL, Python, scikit-learn, React, and Flask.',
    'B.Tech in Computer Science Engineering at GLA University, Mathura (2024–2028).',
  ];

  return (
    <section
      id="about"
      className="py-24 relative bg-white text-[#050505] bg-grid-light border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#050505] text-white text-xs font-mono font-semibold mb-3 shadow-md">
              <Sparkles size={12} className="text-emerald-400" />
              <span>DISCOVER MY JOURNEY</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#050505] tracking-tight">
              About{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Me
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-black/60">
              Applying analytical rigor and machine learning engineering to solve real-world problems.
            </p>
          </div>
        </Reveal3D>

        {/* 2-Column Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Jet Black Bio Monolith on Pure White Canvas */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal3D direction="left">
              <Tilt3DCard
                maxTilt={6}
                scale={1.015}
                glareTone="white"
                className="obsidian-card rounded-3xl p-6 sm:p-8 text-white shadow-[0_28px_60px_-15px_rgba(0,0,0,0.45)] border border-black relative overflow-hidden"
              >
                <div className="flex items-center gap-4 mb-6 z-depth-20">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#050505] flex items-center justify-center shadow-lg">
                    <GraduationCap size={26} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Vikash</h3>
                    <p className="text-xs font-mono text-white/75 font-medium">
                      Data Analyst &amp; AI/ML Engineer
                    </p>
                    <p className="text-xs text-white/50">GLA University, Mathura</p>
                  </div>
                </div>

                <div className="space-y-4 text-white/75 text-sm sm:text-base leading-relaxed z-depth-10">
                  <p>
                    I am a Computer Science undergraduate with hands-on experience across{' '}
                    <strong className="text-white">
                      Data Analytics, Machine Learning, Deep Learning
                    </strong>
                    , and <strong className="text-white">AI-driven application development</strong>.
                  </p>
                  <p>
                    Through an industry internship, I honed my ability to build interactive{' '}
                    <strong className="text-white">Power BI dashboards</strong> and execute
                    complex <strong className="text-white">SQL queries</strong> to support
                    data-driven decision making.
                  </p>
                  <p>
                    I love creating end-to-end systems — from engineering ML/NLP models to
                    designing modern web applications that empower users.
                  </p>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/15 text-xs font-mono z-depth-20">
                  <div>
                    <span className="text-white/45 block">LOCATION</span>
                    <span className="text-white font-semibold">Palwal, Haryana, India</span>
                  </div>
                  <div>
                    <span className="text-white/45 block">EDUCATION</span>
                    <span className="text-white font-semibold">B.Tech CSE (2024–28)</span>
                  </div>
                  <div>
                    <span className="text-white/45 block">EMAIL</span>
                    <span
                      className="text-white font-semibold truncate block"
                      title="vikashbhardwaj430@gmail.com"
                    >
                      vikashbhardwaj430@...
                    </span>
                  </div>
                  <div>
                    <span className="text-white/45 block">FOCUS</span>
                    <span className="text-white font-semibold inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      AI/ML &amp; Data Science
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>

            {/* Bullet Highlights */}
            <div className="space-y-2.5">
              {highlights.map((point, index) => (
                <Reveal3D key={index} delay={index * 55}>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-black/10 hover:border-black/30 text-xs sm:text-sm text-[#050505] shadow-sm transition-colors">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{point}</span>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>

          {/* Right Column: 4 Monochrome 3D Core Pillar Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {coreCompetencies.map(({ icon: Icon, title, description, dark }, idx) => (
              <Reveal3D key={title} delay={100 + idx * 70}>
                <Tilt3DCard
                  maxTilt={9}
                  scale={1.02}
                  glareTone={dark ? 'white' : 'dark'}
                  className={`rounded-2xl p-6 h-full transition-colors group ${
                    dark
                      ? 'obsidian-card text-white border border-black shadow-[0_22px_45px_-15px_rgba(0,0,0,0.4)]'
                      : 'ivory-card text-[#050505] hover:border-black/30'
                  }`}
                >
                  <div className="z-depth-20">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 shadow-md ${
                        dark
                          ? 'bg-white text-[#050505]'
                          : 'bg-[#050505] text-white'
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <h4
                      className={`text-lg font-bold mb-2 transition-colors ${
                        dark ? 'text-white' : 'text-[#050505]'
                      }`}
                    >
                      {title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        dark ? 'text-white/70' : 'text-black/65'
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
