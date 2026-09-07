import React from 'react';
import {
  Code,
  Brain,
  Database,
  Globe,
  Wrench,
  Sparkles,
  BarChart,
  Check
} from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Brain,
      title: 'AI / ML & Data Analytics',
      accent: 'from-purple-500 to-indigo-500',
      tagColor: 'text-purple-300 bg-purple-950/60 border-purple-800/60',
      description: 'Core focus on machine learning algorithms, deep learning, NLP, and business intelligence.',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'NLP (Natural Language Processing)',
        'Computer Vision',
        'Data Analytics',
        'Power BI Dashboards',
        'scikit-learn',
        'TensorFlow'
      ]
    },
    {
      icon: Code,
      title: 'Programming & Query Languages',
      accent: 'from-blue-500 to-cyan-500',
      tagColor: 'text-blue-300 bg-blue-950/60 border-blue-800/60',
      description: 'Languages for data scripting, query execution, and high-performance applications.',
      skills: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3']
    },
    {
      icon: Database,
      title: 'Databases & Cloud Storage',
      accent: 'from-emerald-500 to-teal-500',
      tagColor: 'text-emerald-300 bg-emerald-950/60 border-emerald-800/60',
      description: 'Relational & NoSQL database management, query design, and cloud databases.',
      skills: ['MySQL', 'MongoDB', 'Supabase', 'Relational Schemas', 'Query Optimization']
    },
    {
      icon: Globe,
      title: 'Web & Backend Development',
      accent: 'from-cyan-500 to-indigo-500',
      tagColor: 'text-cyan-300 bg-cyan-950/60 border-cyan-800/60',
      description: 'Full-stack application architecture and API microservices.',
      skills: ['Flask', 'React.js', 'Node.js', 'REST APIs', 'Bootstrap', 'Tailwind CSS']
    },
    {
      icon: Wrench,
      title: 'Tools & Platforms',
      accent: 'from-amber-500 to-orange-500',
      tagColor: 'text-amber-300 bg-amber-950/60 border-amber-800/60',
      description: 'Development environment, version control, model prototyping, and deployment.',
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Postman', 'Vercel']
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-slate-950 glow-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
            <Sparkles size={13} />
            <span>TECHNICAL PROFICIENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">Expertise</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            A comprehensive overview of my technical stack across Data Science, AI/ML, and Full-Stack development.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            const isWide = idx === 0; // AI/ML gets emphasis or first position
            return (
              <div
                key={category.title}
                className={`glass-card rounded-3xl p-7 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between group ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.accent} p-[1px] shadow-md`}>
                      <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center">
                        <Icon className="text-white" size={22} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">
                        {category.skills.length} core technologies
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${category.tagColor} transition-transform hover:scale-105 duration-150`}
                    >
                      <Check size={12} className="opacity-75" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;