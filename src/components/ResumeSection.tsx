import React, { useState } from 'react';
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  MapPin,
  X,
} from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';
import Reveal3D from './3d/Reveal3D';

interface ResumeSectionProps {
  isModalOpen?: boolean;
  onCloseModal?: () => void;
}

const ResumeSection: React.FC<ResumeSectionProps> = ({ isModalOpen = false, onCloseModal }) => {
  const [showFullPreview, setShowFullPreview] = useState(false);

  const resumeData = {
    name: 'VIKASH',
    titles: 'Data Analyst | AI/ML Engineer | Data Scientist',
    contact: {
      location: 'Palwal, Haryana, India',
      phone: '+91 7015283332',
      email: 'vikashbhardwaj430@gmail.com',
      linkedin: 'linkedin.com/in/vikash-bhardwaj',
      github: 'github.com/vikash893',
      portfolio: 'myportfolio2403.netlify.app',
    },
    summary:
      'Computer Science undergraduate with hands-on experience across Data Analytics, Machine Learning, Deep Learning, and AI-driven application development. Skilled in SQL, Python, and Power BI dashboarding through an industry internship, and in building ML/NLP models and full-stack AI applications through independent projects. Quick learner with a strong foundation in data structures, statistics, and problem-solving, seeking to apply analytical and AI/ML skills to real-world business problems.',
    skills: {
      languages: 'Python, SQL, JavaScript, TypeScript, HTML/CSS',
      aiml: 'Machine Learning, Deep Learning, NLP, Computer Vision, Data Analytics, Power BI, scikit-learn, TensorFlow',
      databases: 'MySQL, MongoDB, Supabase',
      web: 'Flask, React, Node.js, Bootstrap',
      tools: 'Git, GitHub, VS Code, Jupyter Notebook, Postman, Vercel',
    },
    experience: {
      role: 'Data Analyst Intern',
      company: 'Pooja Forge Ltd., Faridabad',
      period: 'Jun 2026 – Jul 2026',
      points: [
        'Built and maintained interactive Power BI dashboards to visualize key business and production metrics for stakeholders.',
        'Collected, cleaned, and analyzed operational data using Power BI and SQL to support data-driven decision-making.',
        'Collaborated with the analytics team to identify trends and prepared summary reports for management review.',
      ],
    },
    projects: [
      {
        title: 'Spam Detection ML Model',
        tech: 'Python, scikit-learn, NLP',
        repo: 'github.com/vikash893/spam_detect_ml_model',
        points: [
          'Built and trained a machine learning model using NLP techniques to classify messages as spam or legitimate with high accuracy.',
          'Performed text preprocessing and feature engineering on real-world datasets for classification.',
        ],
      },
      {
        title: 'KindLift — Community Ride-Sharing Platform',
        tech: 'Flask, React, Node.js, MongoDB, Machine Learning',
        repo: 'github.com/vikash893/kindlift',
        live: 'https://kindlift.in/',
        points: [
          'Developed a full-stack ride-sharing platform with ML-based sentiment analysis, OTP authentication, and real-time ride matching.',
          'Implemented coin-based rewards and distance-based fare calculation logic.',
        ],
      },
      {
        title: 'B2B-AI — Business Intelligence Automation',
        tech: 'Python, AI/Automation',
        repo: 'github.com/vikash893/B2B-AI',
        points: [
          'Designed an AI-powered platform to automate B2B data processing and support intelligent business decision-making.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.Tech, Computer Science Engineering',
        school: 'GLA University, Mathura',
        period: '2024 – 2028 (Expected)',
        detail: 'CGPA: 7.6 / 10',
      },
      {
        degree: 'Class XII (CBSE)',
        school: 'Tagore Public School',
        period: 'Senior Secondary',
        detail: '90.6%',
      },
      {
        degree: 'Class X (CBSE)',
        school: 'Tagore Public School',
        period: 'Secondary',
        detail: '94.6%',
      },
    ],
    certifications: [
      'SQL — HackerRank',
      'Python — HackerRank',
      'Data Structures & Algorithms — Apna College',
      'Cyber Security — IIT Delhi',
    ],
  };

  const isPreviewing = isModalOpen || showFullPreview;

  const closePreview = () => {
    setShowFullPreview(false);
    if (onCloseModal) onCloseModal();
  };

  return (
    <section
      id="resume"
      className="py-24 relative bg-[#050505] emerald-mesh-dark bg-grid-dark border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal3D>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-mono font-semibold mb-3">
              <FileText size={12} className="text-emerald-400" />
              <span>CURRICULUM VITAE</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Updated{' '}
              <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">
                Resume
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/60">
              View the verified resume online or download the official PDF document.
            </p>
          </div>
        </Reveal3D>

        {/* Action Banner Card */}
        <Reveal3D delay={90}>
          <Tilt3DCard
            maxTilt={4}
            scale={1.008}
            glareTone="white"
            className="max-w-4xl mx-auto obsidian-card rounded-3xl p-8 sm:p-10 border border-white/15 shadow-2xl relative overflow-hidden mb-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 z-depth-20">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-white/10 text-white border border-white/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Latest Version Refreshed
                  </span>
                  <span className="text-xs text-white/50 font-mono">PDF Format</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Vikash — Data Analyst &amp; AI/ML Engineer
                </h3>
                <p className="text-white/70 text-sm max-w-lg">
                  Includes verified industry internship at Pooja Forge Ltd., ML/NLP projects, GLA University education, and technical certifications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <button
                  onClick={() => setShowFullPreview(true)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0d0d0d] hover:bg-neutral-900 border border-white/25 hover:border-white/50 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <Eye size={16} />
                  <span>Interactive View</span>
                </button>

                <a
                  href="/Vikash.pdf"
                  download="Vikash_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(255,255,255,0.16)] transition-all transform hover:-translate-y-0.5"
                >
                  <Download size={16} className="text-emerald-600" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </Reveal3D>

        {/* Embedded Physical Pure White 3D Resume Document Sheet */}
        <Reveal3D direction="zoom" delay={140}>
          <Tilt3DCard
            maxTilt={2.5}
            scale={1.004}
            glareTone="dark"
            className="max-w-4xl mx-auto bg-white text-[#050505] rounded-3xl border-t-4 border-[#050505] shadow-[0_32px_90px_rgba(0,0,0,0.88)] p-6 sm:p-10 font-sans"
          >
            {/* Header */}
            <div className="text-center pb-6 border-b border-black/15 z-depth-20">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#050505] tracking-wide">
                {resumeData.name}
              </h1>
              <p className="text-sm sm:text-base font-bold text-black/75 mt-1 font-mono">
                {resumeData.titles}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-black/65 font-mono mt-3">
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="text-emerald-600" />
                  {resumeData.contact.location}
                </span>
                <span>|</span>
                <a href={`tel:${resumeData.contact.phone}`} className="hover:text-[#050505]">
                  {resumeData.contact.phone}
                </a>
                <span>|</span>
                <a href={`mailto:${resumeData.contact.email}`} className="hover:text-[#050505]">
                  {resumeData.contact.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono mt-1.5">
                <a
                  href="https://linkedin.com/in/vikash-bhardwaj"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#050505] font-semibold hover:underline"
                >
                  linkedin.com/in/vikash-bhardwaj
                </a>
                <span className="text-black/35">|</span>
                <a
                  href="https://github.com/vikash893"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#050505] font-semibold hover:underline"
                >
                  github.com/vikash893
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="py-5 border-b border-black/10">
              <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Professional Summary
              </h4>
              <p className="text-xs sm:text-sm text-black/80 leading-relaxed text-justify">
                {resumeData.summary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="py-5 border-b border-black/10">
              <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Technical Skills
              </h4>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div>
                  <strong className="text-[#050505] font-bold">Programming &amp; Query Languages: </strong>
                  <span className="text-black/75 font-mono">{resumeData.skills.languages}</span>
                </div>
                <div>
                  <strong className="text-[#050505] font-bold">AI / ML / Data: </strong>
                  <span className="text-black/75 font-mono">{resumeData.skills.aiml}</span>
                </div>
                <div>
                  <strong className="text-[#050505] font-bold">Databases: </strong>
                  <span className="text-black/75 font-mono">{resumeData.skills.databases}</span>
                </div>
                <div>
                  <strong className="text-[#050505] font-bold">Web Development: </strong>
                  <span className="text-black/75 font-mono">{resumeData.skills.web}</span>
                </div>
                <div>
                  <strong className="text-[#050505] font-bold">Tools &amp; Platforms: </strong>
                  <span className="text-black/75 font-mono">{resumeData.skills.tools}</span>
                </div>
              </div>
            </div>

            {/* Internship Experience */}
            <div className="py-5 border-b border-black/10">
              <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Internship Experience
              </h4>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm mb-2">
                <div>
                  <span className="font-bold text-[#050505]">{resumeData.experience.role}</span> —{' '}
                  <span className="text-black/75 font-semibold">{resumeData.experience.company}</span>
                </div>
                <span className="text-black/60 font-mono text-xs">{resumeData.experience.period}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-black/80 pl-1">
                {resumeData.experience.points.map((pt, pIdx) => (
                  <li key={pIdx} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div className="py-5 border-b border-black/10">
              <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Projects
              </h4>
              <div className="space-y-4">
                {resumeData.projects.map((proj, prIdx) => (
                  <div key={prIdx} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold text-[#050505]">{proj.title}</span>
                      <span className="text-black/65 font-mono text-[11px] font-semibold">
                        {proj.tech}
                      </span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-xs text-black/80 pl-1">
                      {proj.points.map((pt, ptIdx) => (
                        <li key={ptIdx} className="leading-relaxed">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid sm:grid-cols-2 gap-6 pt-5">
              <div>
                <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Education
                </h4>
                <div className="space-y-2 text-xs">
                  {resumeData.education.map((edu, eIdx) => (
                    <div key={eIdx} className="border-l-2 border-black/25 pl-2.5">
                      <div className="font-bold text-[#050505]">{edu.degree}</div>
                      <div className="text-black/65">{edu.school}</div>
                      <div className="text-[#050505] font-mono font-semibold">{edu.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#050505] font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Certifications
                </h4>
                <div className="space-y-1.5 text-xs">
                  {resumeData.certifications.map((c, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2 text-black/80">
                      <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </Reveal3D>
      </div>

      {/* Interactive Modal View */}
      {isPreviewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0a0a0a] border border-white/20 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between bg-[#050505]">
              <div className="flex items-center gap-2.5">
                <FileText className="text-emerald-400" size={20} />
                <h3 className="font-bold text-white text-base">
                  Vikash — Official Resume Preview
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/Vikash.pdf"
                  download="Vikash_Resume.pdf"
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <Download size={14} className="text-emerald-600" />
                  <span>Download PDF</span>
                </a>
                <button
                  onClick={closePreview}
                  className="p-2 rounded-xl bg-white/10 text-white hover:bg-white hover:text-[#050505] transition-colors"
                  aria-label="Close resume modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Content / Crisp White Paper */}
            <div className="p-6 sm:p-8 overflow-y-auto bg-[#070707]">
              <div className="bg-white text-[#050505] p-6 sm:p-8 rounded-2xl border-t-4 border-[#050505] shadow-2xl space-y-5 text-xs sm:text-sm">
                <div className="text-center pb-4 border-b border-black/15">
                  <h2 className="font-display text-2xl font-extrabold text-[#050505]">
                    {resumeData.name}
                  </h2>
                  <p className="text-black/75 font-mono text-xs font-semibold">
                    {resumeData.titles}
                  </p>
                  <p className="text-black/60 text-xs font-mono mt-1">
                    {resumeData.contact.location} • {resumeData.contact.phone} •{' '}
                    {resumeData.contact.email}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#050505] font-mono uppercase mb-1.5">
                    Summary
                  </h4>
                  <p className="text-black/80 text-xs leading-relaxed">{resumeData.summary}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#050505] font-mono uppercase mb-1.5">
                    Internship Experience
                  </h4>
                  <p className="font-bold text-[#050505] text-xs">
                    {resumeData.experience.role} — {resumeData.experience.company} (
                    {resumeData.experience.period})
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-black/80 mt-1">
                    {resumeData.experience.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#050505] font-mono uppercase mb-1.5">
                    Key Projects
                  </h4>
                  {resumeData.projects.map((proj, idx) => (
                    <div key={idx} className="mb-2.5">
                      <p className="font-bold text-[#050505] text-xs">
                        {proj.title}{' '}
                        <span className="font-mono text-black/60 font-medium">
                          ({proj.tech})
                        </span>
                      </p>
                      <ul className="list-disc list-inside text-xs text-black/80">
                        {proj.points.map((p, pidx) => (
                          <li key={pidx}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-black/10">
                  <div>
                    <h4 className="text-xs font-bold text-[#050505] font-mono uppercase mb-1.5">
                      Education
                    </h4>
                    {resumeData.education.map((e, idx) => (
                      <div key={idx} className="text-xs text-black/80 mb-1">
                        <strong className="text-[#050505]">{e.degree}</strong> ({e.detail}) -{' '}
                        {e.school}
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#050505] font-mono uppercase mb-1.5">
                      Certifications
                    </h4>
                    {resumeData.certifications.map((c, idx) => (
                      <div key={idx} className="text-xs text-black/80 flex items-center gap-1.5 mb-1">
                        <CheckCircle2 size={12} className="text-emerald-600" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-white/15 bg-[#050505] flex justify-end">
              <button
                onClick={closePreview}
                className="px-5 py-2 rounded-xl bg-white hover:bg-neutral-200 text-[#050505] text-xs font-bold transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResumeSection;
