import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, BarChart2, Database, TrendingUp, Sparkles } from 'lucide-react';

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
        'Collaborated with the analytics team to identify trends and prepared summary reports for management review.'
      ],
      skills: ['Power BI', 'SQL', 'Data Analytics', 'Data Cleaning', 'ETL', 'Business Intelligence', 'Production Metrics'],
      metrics: [
        { label: 'Dashboards', value: 'Interactive Power BI' },
        { label: 'Data Tooling', value: 'SQL & Query Optimization' },
        { label: 'Focus', value: 'Production & Operational KPIs' }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-slate-950 glow-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <Briefcase size={13} />
            <span>INDUSTRY TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Experience</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Professional industry experience applying analytics to production environments.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors"></div>

              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {exp.badge}
                    </span>
                  </div>
                  <div className="text-base font-medium text-slate-300 flex flex-wrap items-center gap-3">
                    <span className="text-indigo-400 font-semibold">{exp.company}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 text-sm flex items-center gap-1 font-mono">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-mono text-slate-300 self-start sm:self-center">
                  <Calendar size={14} className="text-emerald-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description & Key Achievements */}
              <div className="py-6 space-y-3">
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>
                <div className="space-y-2.5 pt-2">
                  {exp.achievements.map((ach, achIdx) => (
                    <div key={achIdx} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 my-2 border-y border-slate-800/60">
                {exp.metrics.map((m, mIdx) => (
                  <div key={mIdx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[11px] font-mono text-slate-400 block uppercase">{m.label}</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Skills Tags */}
              <div className="pt-4 flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-900 text-slate-300 border border-slate-700/60 hover:border-emerald-500/40 hover:text-white transition-colors"
                  >
                    #{skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
