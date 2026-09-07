import React from 'react';
import {
  Brain,
  BarChart3,
  Code2,
  Cpu,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Briefcase
} from 'lucide-react';

const About: React.FC = () => {
  const coreCompetencies = [
    {
      icon: BarChart3,
      title: 'Data Analytics & Dashboards',
      description:
        'Transforming raw operational data into actionable business intelligence using Power BI, SQL queries, and statistical reporting.',
      color: 'from-emerald-500/20 to-teal-500/20',
      textColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30'
    },
    {
      icon: Brain,
      title: 'AI, ML & NLP Models',
      description:
        'Developing and training machine learning algorithms, deep learning models, and NLP text-classification pipelines with scikit-learn & TensorFlow.',
      color: 'from-indigo-500/20 to-purple-500/20',
      textColor: 'text-indigo-400',
      borderColor: 'border-indigo-500/30'
    },
    {
      icon: Code2,
      title: 'Full-Stack AI Applications',
      description:
        'Building responsive end-to-end applications integrating React, Node.js, Flask, MongoDB, and Supabase with custom ML microservices.',
      color: 'from-cyan-500/20 to-blue-500/20',
      textColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/30'
    },
    {
      icon: Cpu,
      title: 'Data Structures & Automation',
      description:
        'Strong problem-solving foundation in data structures, algorithms, and automated pipeline scripts in Python and modern TypeScript.',
      color: 'from-amber-500/20 to-orange-500/20',
      textColor: 'text-amber-400',
      borderColor: 'border-amber-500/30'
    }
  ];

  const highlights = [
    'Hands-on industry internship experience as Data Analyst Intern at Pooja Forge Ltd.',
    'Engineered ML-driven apps like KindLift (ride-matching & sentiment analysis) and Spam Detection ML.',
    'Proficient in Power BI, SQL, Python, scikit-learn, React, and Flask.',
    'B.Tech in Computer Science Engineering at GLA University, Mathura (2024–2028).'
  ];

  return (
    <section id="about" className="py-24 relative bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
            <Sparkles size={13} />
            <span>DISCOVER MY JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Me</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Applying analytical rigor and machine learning engineering to solve real-world problems.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 p-[2px]">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <GraduationCap className="text-emerald-400" size={28} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Vikash</h3>
                  <p className="text-xs font-mono text-indigo-400">Data Analyst & AI/ML Engineer</p>
                  <p className="text-xs text-slate-400">GLA University, Mathura</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Computer Science undergraduate with hands-on experience across <strong className="text-white">Data Analytics, Machine Learning, Deep Learning</strong>, and <strong className="text-white">AI-driven application development</strong>.
                </p>
                <p>
                  Through an industry internship, I honed my ability to build interactive <strong className="text-indigo-300">Power BI dashboards</strong> and execute complex <strong className="text-emerald-300">SQL queries</strong> to support data-driven decision making.
                </p>
                <p>
                  I love creating end-to-end systems — from engineering ML/NLP models to designing modern web applications that empower users.
                </p>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-800/80 text-xs font-mono">
                <div>
                  <span className="text-slate-500 block">LOCATION</span>
                  <span className="text-slate-200 font-semibold">Palwal, Haryana, India</span>
                </div>
                <div>
                  <span className="text-slate-500 block">EDUCATION</span>
                  <span className="text-slate-200 font-semibold">B.Tech CSE (2024–28)</span>
                </div>
                <div>
                  <span className="text-slate-500 block">EMAIL</span>
                  <span className="text-slate-200 font-semibold truncate block">vikashbhardwaj430@...</span>
                </div>
                <div>
                  <span className="text-slate-500 block">FOCUS</span>
                  <span className="text-emerald-400 font-semibold">AI/ML & Data Science</span>
                </div>
              </div>
            </div>

            {/* Bullet Highlights */}
            <div className="space-y-2.5">
              {highlights.map((point, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/60 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: 4 Core Pillar Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {coreCompetencies.map(({ icon: Icon, title, description, color, textColor, borderColor }) => (
              <div
                key={title}
                className={`glass-card rounded-2xl p-6 border ${borderColor} hover:border-indigo-500/50 transition-all duration-300 group hover:-translate-y-1`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={textColor} size={24} />
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {title}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;