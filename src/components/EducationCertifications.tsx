import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Calendar,
  Sparkles,
  ShieldCheck,
  Code2,
  Database
} from 'lucide-react';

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
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
    },
    {
      degree: 'Class XII (CBSE)',
      institution: 'Tagore Public School',
      period: 'Completed',
      score: '90.6%',
      description: 'Senior Secondary Education with distinction in Mathematics, Physics, and Computer Science.',
      status: 'Senior Secondary',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    },
    {
      degree: 'Class X (CBSE)',
      institution: 'Tagore Public School',
      period: 'Completed',
      score: '94.6%',
      description: 'Secondary School Education with top-tier academic excellence.',
      status: 'Secondary School',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
    }
  ];

  const certifications = [
    {
      title: 'SQL Assessment',
      issuer: 'HackerRank',
      icon: Database,
      badge: 'Certified',
      color: 'from-emerald-500 to-teal-500',
      description: 'Demonstrated proficiency in relational database queries, joins, aggregates, and complex subqueries.'
    },
    {
      title: 'Python Certification',
      issuer: 'HackerRank',
      icon: Code2,
      badge: 'Certified',
      color: 'from-blue-500 to-indigo-500',
      description: 'Validated expertise in Python data structures, algorithms, functional programming, and scripting.'
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'Apna College',
      icon: BookOpen,
      badge: 'Course Completion',
      color: 'from-purple-500 to-pink-500',
      description: 'Comprehensive mastery of arrays, linked lists, trees, graphs, dynamic programming, and recursion.'
    },
    {
      title: 'Cyber Security',
      issuer: 'IIT Delhi',
      icon: ShieldCheck,
      badge: 'Certified',
      color: 'from-amber-500 to-red-500',
      description: 'Foundational certification covering network security protocols, system vulnerabilities, and data protection.'
    }
  ];

  return (
    <section id="education" className="py-24 relative bg-slate-950/80 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <GraduationCap size={13} />
            <span>ACADEMICS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Certifications</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Strong academic credentials backed by verified technical certifications.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <GraduationCap size={22} />
              </div>
              <h3 className="text-2xl font-bold text-white">Academic Qualifications</h3>
            </div>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 relative group"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {item.degree}
                      </h4>
                      <p className="text-sm font-medium text-emerald-400">{item.institution}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border ${item.badgeColor}`}>
                        {item.score}
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono mt-1">{item.period}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Award size={22} />
              </div>
              <h3 className="text-2xl font-bold text-white">Verified Certifications</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cert.color} p-[1px]`}>
                          <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                            <Icon size={18} className="text-white" />
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-800/80">
                          {cert.issuer}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      <span>{cert.badge}</span>
                    </div>
                  </div>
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
