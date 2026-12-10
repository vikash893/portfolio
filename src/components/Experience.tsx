import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: 'Data Analyst Intern',
      company: 'Pooja Forge Ltd.',
      location: 'Faridabad, Haryana',
      period: 'Jun 2026 – Jul 2026',
      badge: 'Industry Internship',
      description:
        'Analyzed core operational and manufacturing data to drive data-backed business insights, reporting directly to management.',
      achievements: [
        'Built and maintained interactive Power BI dashboards to visualize key business and production metrics for stakeholders.',
        'Collected, cleaned, and analyzed operational data using Power BI and SQL to support data-driven decision-making.',
        'Collaborated with the analytics team to identify trends and prepared summary reports for management review.',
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
      metrics: [
        { label: 'Dashboards', value: 'Interactive Power BI' },
        { label: 'Data Tooling', value: 'SQL & Query Optimization' },
        { label: 'Focus', value: 'Production & Operational KPIs' },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 relative bg-[#050505] emerald-mesh-dark bg-grid-dark overflow-hidden"
    >
      {/* 3D Perspective Floor Grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 grid-floor-3d pointer-events-none opacity-35"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-mono font-semibold mb-3">
              <Briefcase size={12} className="text-emerald-400" />
              <span>INDUSTRY TRACK RECORD</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Work{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Experience
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/60">
              Professional industry experience applying analytics to production environments.
            </p>
          </div>
        </Reveal3D>

        {/* Experience 3D Card */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <Reveal3D key={idx} direction="zoom" delay={100}>
              <Tilt3DCard
                maxTilt={5}
                scale={1.012}
                glareTone="white"
                className="obsidian-card rounded-3xl p-6 sm:p-10 border border-white/15 hover:border-white/35 shadow-[0_28px_70px_rgba(0,0,0,0.85)] relative overflow-hidden group transition-colors"
              >
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15 z-depth-20">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-white text-[#050505]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        {exp.badge}
                      </span>
                    </div>
                    <div className="text-base font-medium text-white/90 flex flex-wrap items-center gap-3">
                      <span className="text-white font-bold">{exp.company}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-white/60 text-sm flex items-center gap-1 font-mono">
                        <MapPin size={13} className="text-emerald-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-mono font-semibold self-start sm:self-center">
                    <Calendar size={14} className="text-emerald-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description & Key Achievements */}
                <div className="py-6 space-y-3 z-depth-10">
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="space-y-2.5 pt-2">
                    {exp.achievements.map((ach, achIdx) => (
                      <div key={achIdx} className="flex items-start gap-3 text-sm text-white/75">
                        <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 py-5 my-2 border-y border-white/10 z-depth-20">
                  {exp.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className={`p-3.5 rounded-xl border transition-transform duration-300 hover:-translate-y-0.5 ${
                        mIdx === 1
                          ? 'bg-white text-[#050505] border-white shadow-md'
                          : 'bg-white/5 text-white border-white/15'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-mono block uppercase font-semibold ${
                          mIdx === 1 ? 'text-black/55' : 'text-white/50'
                        }`}
                      >
                        {m.label}
                      </span>
                      <span className="text-xs sm:text-sm font-bold mt-0.5 block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Skills Tags */}
                <div className="pt-4 flex flex-wrap gap-2 z-depth-20">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#111111] text-white/85 border border-white/15 hover:border-white/40 transition-colors"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
