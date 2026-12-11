import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Reveal3D from './3d/Reveal3D';

const experiences = [
  {
    role: 'Data Analyst Intern',
    company: 'Pooja Forge Ltd.',
    location: 'Faridabad, Haryana',
    period: 'Jun 2026 – Jul 2026',
    badge: 'Industry Internship',
    description:
      'Analyzed core operational and manufacturing datasets to build stakeholder dashboards and reduce production downtime.',
    contributions: [
      'Built and maintained interactive Power BI dashboards for key production metrics, improving stakeholder reporting efficiency by 30%.',
      'Collected and analyzed operational data using Power BI and SQL, leading to a 15% reduction in production downtime.',
    ],
    skills: [
      'Power BI',
      'SQL',
      'Data Analytics',
      'Data Cleaning',
      'ETL',
      'Business Intelligence',
      'Production Metrics',
    ],
    highlights: [
      { label: 'Reporting Efficiency', value: '+30% Improvement' },
      { label: 'Downtime Impact', value: '15% Reduction' },
      { label: 'Core Tooling', value: 'Power BI & SQL' },
    ],
  },
];

const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] bg-[#0D111B]/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="04"
          eyebrow="EXPERIENCE"
          title="Industry"
          highlight="Timeline."
          subtitle="Applying analytical rigor, SQL querying, and BI reporting inside live manufacturing operations."
        />

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl pl-6 sm:pl-12">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-white/[0.08] rounded-full"
          />

          {/* Animated Glowing Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#477BFF] via-[#56D9FF] to-[#20D9A0] shadow-[0_0_12px_rgba(71,123,255,0.5)]"
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <Reveal3D key={idx} delay={idx * 90}>
                <div className="relative">
                  {/* Glowing Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] sm:-left-[39px] top-8 flex h-4 w-4 items-center justify-center"
                  >
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#477BFF]/40 animate-ping" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-gradient-to-tr from-[#477BFF] to-[#20D9A0] ring-4 ring-[#080B12]" />
                  </span>

                  {/* Content Card */}
                  <div className="studio-solid-card p-6 sm:p-9">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#20D9A0]/10 border border-[#20D9A0]/25 text-[11px] font-mono font-medium text-[#20D9A0]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
                            {exp.badge}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F4F7FF]">
                          {exp.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A1AABC]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F7FF]">
                            <Building2 size={15} className="text-[#477BFF]" />
                            {exp.company}
                          </span>
                          <span className="text-[#667085]">·</span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A1AABC]">
                            <MapPin size={13} className="text-[#56D9FF]" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-[#F4F7FF] self-start shrink-0">
                        <Calendar size={14} className="text-[#477BFF]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="py-6 space-y-4">
                      <p className="text-[15px] text-[#A1AABC] leading-[1.7]">
                        {exp.description}
                      </p>

                      <ul className="space-y-2.5">
                        {exp.contributions.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-3 text-sm text-[#F4F7FF]/85"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#20D9A0] shrink-0 mt-0.5"
                            />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Focus Metrics */}
                    <div className="grid sm:grid-cols-3 gap-3 py-5 border-y border-white/[0.08]">
                      {exp.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                        >
                          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#667085] block">
                            {item.label}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF] mt-1 block">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Skill Chips */}
                    <div className="pt-5 flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg text-xs font-mono text-[#A1AABC] bg-white/[0.035] border border-white/[0.08]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
