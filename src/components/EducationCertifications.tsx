import React from 'react';
import {
  GraduationCap,
  Award,
  Brain,
  BookOpen,
  ShieldCheck,
  Code2,
  Database,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Reveal3D from './3d/Reveal3D';

const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'GLA University, Mathura',
    period: '2024 – 2028 (Expected)',
    badge: '2024 – 2028',
    description:
      'Coursework and practical engineering across Full-Stack Development, Data Analytics, Machine Learning, Data Structures & Algorithms, DBMS, and Operating Systems.',
    featured: true,
  },
  {
    degree: 'Class XII (HBSE)',
    institution: 'Tagore Public School',
    period: 'Senior Secondary',
    badge: '90.6%',
    description:
      'Senior Secondary Education with distinction in Mathematics, Physics, and Computer Science.',
    featured: false,
  },
  {
    degree: 'Class X (HBSE)',
    institution: 'Tagore Public School',
    period: 'Secondary School',
    badge: '94.6%',
    description: 'Secondary School Education with top-tier academic excellence.',
    featured: false,
  },
];

const certifications = [
  {
    title: 'AI Frontier',
    issuer: 'NEC Corporation',
    icon: Brain,
    badge: 'Certified',
    description:
      'Industry certification covering applied artificial intelligence concepts, model architectures, and enterprise AI workflows.',
  },
  {
    title: 'SQL Assessment',
    issuer: 'HackerRank',
    icon: Database,
    badge: 'Certified',
    description:
      'Verified proficiency in relational database queries, joins, aggregations, and complex subqueries.',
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
      'Comprehensive mastery of arrays, linked lists, trees, graphs, recursion, and dynamic programming.',
  },
  {
    title: 'Cyber Security',
    issuer: 'IIT Delhi',
    icon: ShieldCheck,
    badge: 'Certified · 2024',
    description:
      'Foundational certification covering network security protocols, vulnerabilities, and data protection.',
  },
  {
    title: 'E-Summit Participation',
    issuer: 'IIT Roorkee',
    icon: Sparkles,
    badge: 'Certificate · 2025',
    description:
      'Participated in entrepreneurship and technology summit sessions focused on product building and startups.',
  },
];

const EducationCertifications: React.FC = () => {
  return (
    <section
      id="education"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="05"
          eyebrow="ACADEMICS & CREDENTIALS"
          title="Education &"
          highlight="Certifications."
          subtitle="Computer Science academic background paired with verified technical credentials."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Compact Education Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#477BFF]/15 border border-[#477BFF]/30 flex items-center justify-center">
                <GraduationCap size={18} className="text-[#477BFF]" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F4F7FF]">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <Reveal3D key={item.degree} delay={idx * 70}>
                  <div
                    className={`studio-solid-card p-5 sm:p-6 ${
                      item.featured ? 'border-[#477BFF]/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-base sm:text-lg font-semibold text-[#F4F7FF]">
                          {item.degree}
                        </h4>
                        <p className="text-sm text-[#A1AABC] mt-0.5">
                          {item.institution}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[#477BFF]/15 text-[#56D9FF] border border-[#477BFF]/25 shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#A1AABC]/90 leading-relaxed mt-3">
                      {item.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-white/[0.06] text-[11px] font-mono text-[#667085]">
                      {item.period}
                    </div>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>

          {/* Verified Certifications Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#20D9A0]/15 border border-[#20D9A0]/30 flex items-center justify-center">
                <Award size={18} className="text-[#20D9A0]" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F4F7FF]">
                Verified Certifications
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <Reveal3D key={cert.title} delay={idx * 60} className="h-full">
                    <div className="studio-solid-card p-5 h-full flex flex-col justify-between group">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:border-[#477BFF]/45 transition-colors">
                            <Icon size={17} className="text-[#56D9FF]" />
                          </div>
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-[#A1AABC] border border-white/10">
                            {cert.issuer}
                          </span>
                        </div>
                        <h4 className="font-display text-base font-semibold text-[#F4F7FF]">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-[#A1AABC] leading-relaxed mt-2">
                          {cert.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-mono text-[#20D9A0]">
                        <CheckCircle2 size={13} />
                        <span>{cert.badge}</span>
                      </div>
                    </div>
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
