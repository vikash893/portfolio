import React from 'react';
import {
  Brain,
  BarChart3,
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Compass,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

const About: React.FC = () => {
  const metadataCards = [
    {
      icon: Sparkles,
      label: 'Current Focus',
      value: 'Full-Stack, AI / ML & Data',
      accent: 'text-[#477BFF]',
    },
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech CSE · GLA University',
      accent: 'text-[#56D9FF]',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Palwal, Haryana, India',
      accent: 'text-[#20D9A0]',
    },
    {
      icon: Compass,
      label: 'Interests & Mentorship',
      value: 'Cricket, Photography, Writing & Music',
      accent: 'text-[#A1AABC]',
    },
  ];

  const pillars = [
    {
      icon: BarChart3,
      title: 'Data Analytics & BI',
      description:
        'Transforming raw operational datasets into interactive Power BI dashboards and SQL reports that cut downtime and boost visibility.',
    },
    {
      icon: Brain,
      title: 'AI, ML & NLP Models',
      description:
        'Designing classification and NLP pipelines with scikit-learn, TensorFlow, TF-IDF vectorization, and feature engineering.',
    },
    {
      icon: Code2,
      title: 'Full-Stack & Live Systems',
      description:
        'Shipping scalable React, Node.js, Express, Flask & MongoDB products with WebRTC live classrooms, HLS streaming, and REST APIs.',
    },
    {
      icon: Cpu,
      title: 'Teaching & Mentorship',
      description:
        'Serving as a mentor to 50+ students at UniSkill — guiding learners in programming, core technical skills, and career growth.',
    },
  ];

  return (
    <section
      id="about"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="01"
          eyebrow="ABOUT ME"
          title="A little"
          highlight="about me."
          handwrittenNote="building things that matter."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <Reveal3D direction="left">
              <div className="relative max-w-md mx-auto lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[32px] blur-2xl opacity-70 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(71, 123, 255, 0.24), rgba(32, 217, 160, 0.12) 60%, transparent 80%)',
                  }}
                />

                <Tilt3DCard
                  maxTilt={5}
                  scale={1.01}
                  glareTone="blue"
                  className="relative rounded-[24px] p-3 bg-[#0D111B]/90 border border-white/10 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative aspect-[4/4.4] rounded-[18px] overflow-hidden bg-[#111827] border border-white/10">
                    <img
                      src="/profile2.png"
                      alt="Portrait of Vikash, Full-Stack Developer and AI/ML Engineer"
                      loading="lazy"
                      className="w-full h-full object-cover object-top scale-[1.02] transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(8,11,18,0.18) 0%, transparent 35%, rgba(8,11,18,0.78) 100%)',
                      }}
                    />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#080B12]/75 backdrop-blur-xl border border-white/10">
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F4F7FF]">
                          Vikash Bhardwaj
                        </p>
                        <p className="text-[11px] font-mono text-[#A1AABC]">
                          B.Tech CSE · GLA University
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#20D9A0]/10 border border-[#20D9A0]/30 text-[10px] font-mono text-[#20D9A0]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
                        2024–28
                      </span>
                    </div>
                  </div>

                  <div className="px-2 pt-3 pb-1 flex items-center justify-between">
                    <span className="font-hand text-2xl text-[#56D9FF]/90 -rotate-1 inline-block">
                      always iterating &amp; shipping.
                    </span>
                    <span className="text-[11px] font-mono text-[#667085]">
                      28.14° N, 77.33° E
                    </span>
                  </div>
                </Tilt3DCard>
              </div>
            </Reveal3D>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <Reveal3D direction="right" delay={80}>
              <div className="space-y-5 text-[15px] sm:text-[17px] text-[#A1AABC] leading-[1.75]">
                <p>
                  I&apos;m a Computer Science undergraduate at{' '}
                  <span className="text-[#F4F7FF] font-medium">GLA University, Mathura</span>{' '}
                  with hands-on experience in{' '}
                  <span className="text-[#F4F7FF] font-medium">
                    full-stack web development, Data Analytics, and AI/ML
                  </span>
                  . I specialize in building scalable products with React, Node.js, Express, and
                  Flask backed by clean REST APIs and SQL/NoSQL data architectures.
                </p>
                <p>
                  During my internship as a{' '}
                  <span className="text-[#F4F7FF] font-medium">
                    Data Analyst Intern at Pooja Forge Ltd.
                  </span>
                  , I built interactive Power BI dashboards and SQL workflows that improved
                  stakeholder reporting efficiency by 30% and helped reduce production downtime by
                  15%.
                </p>
                <p>
                  I built{' '}
                  <span className="text-[#56D9FF] font-medium">UniSkill</span> (serving 100+ real
                  users with an in-house WebRTC/HLS live classroom) and{' '}
                  <span className="text-[#56D9FF] font-medium">KindLift</span> (community
                  ride-sharing with ML sentiment analysis), while mentoring 50+ students in
                  programming and technical growth.
                </p>
              </div>
            </Reveal3D>

            <div className="grid sm:grid-cols-2 gap-4">
              {metadataCards.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal3D key={item.label} delay={120 + idx * 60}>
                    <div className="studio-solid-card p-4 sm:p-5 flex items-start gap-3.5 h-full">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className={item.accent} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#667085] block">
                          {item.label}
                        </span>
                        <p className="text-sm font-semibold text-[#F4F7FF] mt-1 leading-snug">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </Reveal3D>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal3D key={pillar.title} delay={80 + idx * 65}>
                <Tilt3DCard
                  maxTilt={5}
                  scale={1.012}
                  glareTone={idx % 2 === 0 ? 'blue' : 'emerald'}
                  className="studio-solid-card p-6 h-full flex flex-col justify-between group"
                >
                  <div className="z-depth-20">
                    <div className="w-11 h-11 rounded-xl bg-[#477BFF]/10 border border-[#477BFF]/25 flex items-center justify-center mb-5 group-hover:border-[#56D9FF]/50 transition-colors">
                      <Icon size={20} className="text-[#56D9FF]" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F4F7FF] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A1AABC] leading-relaxed">
                      {pillar.description}
                    </p>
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

export default About;
