import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Code2,
  Database,
} from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

const EducationCertifications: React.FC = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'GLA University, Mathura',
      period: '2024 – 2028 (Expected)',
      score: 'CGPA: 7.6 / 10',
      description:
        'Focusing on Data Analytics, Machine Learning, Data Structures & Algorithms, Database Management, and Full-Stack AI Software Engineering.',
      status: 'Current Undergraduate',
      featured: true,
    },
    {
      degree: 'Class XII (CBSE)',
      institution: 'Tagore Public School',
      period: 'Completed',
      score: '90.6%',
      description:
        'Senior Secondary Education with distinction in Mathematics, Physics, and Computer Science.',
      status: 'Senior Secondary',
      featured: false,
    },
    {
      degree: 'Class X (CBSE)',
      institution: 'Tagore Public School',
      period: 'Completed',
      score: '94.6%',
      description: 'Secondary School Education with top-tier academic excellence.',
      status: 'Secondary School',
      featured: false,
    },
  ];

  const certifications = [
    {
      title: 'SQL Assessment',
      issuer: 'HackerRank',
      icon: Database,
      badge: 'Certified',
      description:
        'Demonstrated proficiency in relational database queries, joins, aggregates, and complex subqueries.',
    },
    {
      title: 'Python Certification',
      issuer: 'HackerRank',
      icon: Code2,
      badge: 'Certified',
      description:
        'Validated expertise in Python data structures, algorithms, functional programming, and scripting.',
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'Apna College',
      icon: BookOpen,
      badge: 'Course Completion',
      description:
        'Comprehensive mastery of arrays, linked lists, trees, graphs, dynamic programming, and recursion.',
    },
    {
      title: 'Cyber Security',
      issuer: 'IIT Delhi',
      icon: ShieldCheck,
      badge: 'Certified',
      description:
        'Foundational certification covering network security protocols, system vulnerabilities, and data protection.',
    },
  ];

  return (
    <section
      id="education"
      className="py-24 relative bg-white text-[#050505] bg-grid-light border-t border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#050505] text-white text-xs font-mono font-semibold mb-3 shadow-md">
              <GraduationCap size={12} className="text-emerald-400" />
              <span>ACADEMICS &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#050505] tracking-tight">
              Education &amp;{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Certifications
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-black/60">
              Strong academic credentials backed by verified technical certifications.
            </p>
          </div>
        </Reveal3D>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal3D direction="left">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-[#050505] text-white shadow-md">
                  <GraduationCap size={22} />
                </div>
                <h3 className="text-2xl font-bold text-[#050505]">Academic Qualifications</h3>
              </div>
            </Reveal3D>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <Reveal3D key={idx} delay={idx * 80}>
                  <Tilt3DCard
                    maxTilt={6}
                    scale={1.012}
                    glareTone={item.featured ? 'white' : 'dark'}
                    className={`rounded-2xl p-6 transition-colors relative group ${
                      item.featured
                        ? 'obsidian-card text-white border border-black shadow-[0_22px_45px_-15px_rgba(0,0,0,0.4)]'
                        : 'ivory-card text-[#050505] border border-black/15 hover:border-black/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2 z-depth-20">
                      <div>
                        <h4
                          className={`text-lg font-bold ${
                            item.featured ? 'text-white' : 'text-[#050505]'
                          }`}
                        >
                          {item.degree}
                        </h4>
                        <p
                          className={`text-sm font-semibold ${
                            item.featured ? 'text-white/75' : 'text-black/70'
                          }`}
                        >
                          {item.institution}
                        </p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span
                          className={`px-3 py-0.5 rounded-full text-xs font-mono font-bold ${
                            item.featured
                              ? 'bg-white text-[#050505]'
                              : 'bg-[#050505] text-white'
                          }`}
                        >
                          {item.score}
                        </span>
                        <span
                          className={`text-[11px] font-mono mt-1 ${
                            item.featured ? 'text-white/50' : 'text-black/50'
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-3 leading-relaxed z-depth-10 ${
                        item.featured ? 'text-white/70' : 'text-black/65'
                      }`}
                    >
                      {item.description}
                    </p>
                  </Tilt3DCard>
                </Reveal3D>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal3D direction="right">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-[#050505] text-white shadow-md">
                  <Award size={22} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-[#050505]">Verified Certifications</h3>
              </div>
            </Reveal3D>

            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => {
                const Icon = cert.icon;
                const isDark = idx === 1 || idx === 2;
                return (
                  <Reveal3D key={idx} delay={idx * 70} className="h-full">
                    <Tilt3DCard
                      maxTilt={9}
                      scale={1.025}
                      glareTone={isDark ? 'white' : 'dark'}
                      className={`rounded-2xl p-5 flex flex-col justify-between group h-full transition-colors ${
                        isDark
                          ? 'obsidian-card text-white border border-black shadow-[0_20px_40px_-16px_rgba(0,0,0,0.4)]'
                          : 'ivory-card text-[#050505] border border-black/15 hover:border-black/35'
                      }`}
                    >
                      <div className="z-depth-20">
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
                              isDark
                                ? 'bg-white text-[#050505]'
                                : 'bg-[#050505] text-white'
                            }`}
                          >
                            <Icon size={18} />
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                              isDark
                                ? 'bg-white/15 text-white border border-white/20'
                                : 'bg-neutral-100 text-[#050505] border border-black/10'
                            }`}
                          >
                            {cert.issuer}
                          </span>
                        </div>
                        <h4
                          className={`text-base font-bold ${
                            isDark ? 'text-white' : 'text-[#050505]'
                          }`}
                        >
                          {cert.title}
                        </h4>
                        <p
                          className={`text-xs mt-2 leading-relaxed ${
                            isDark ? 'text-white/70' : 'text-black/65'
                          }`}
                        >
                          {cert.description}
                        </p>
                      </div>

                      <div
                        className={`mt-4 pt-3 border-t flex items-center gap-1.5 text-xs font-mono font-semibold z-depth-20 ${
                          isDark
                            ? 'border-white/15 text-white/85'
                            : 'border-black/10 text-[#050505]'
                        }`}
                      >
                        <CheckCircle2 size={13} className="text-emerald-500" />
                        <span>{cert.badge}</span>
                      </div>
                    </Tilt3DCard>
                  </Reveal3D>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationCertifications;
