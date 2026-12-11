import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  MapPin,
  X,
  ExternalLink,
} from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Reveal3D from './3d/Reveal3D';

interface ResumeSectionProps {
  isModalOpen?: boolean;
  onCloseModal?: () => void;
}

const resumeData = {
  name: 'VIKASH',
  titles: 'Data Analyst | AI/ML Engineer | Data Scientist | Full Stack Developer',
  contact: {
    location: 'Palwal, Haryana, India',
    phone: '+91 7015283332',
    email: 'vikashbhardwaj430@gmail.com',
    linkedinLabel: 'linkedin.com/in/vikash-bhardwaj',
    linkedinUrl: 'https://www.linkedin.com/in/vikash-bhardwaj/',
    githubLabel: 'github.com/vikash893',
    githubUrl: 'https://github.com/vikash893/',
    portfolioLabel: 'myportfolio2403.netlify.app',
    portfolioUrl: 'https://myportfolio2403.netlify.app/',
  },
  summary:
    'Computer Science undergraduate with hands-on experience in full stack web development and AI/ML. Skilled in building scalable web applications using React, Node.js, and Flask, with strong backend and frontend integration. Experienced in SQL, Python, and REST API development, seeking to leverage full stack skills to deliver impactful software solutions.',
  skills: [
    {
      label: 'Programming & Query Languages',
      value: 'Python, SQL, JavaScript, TypeScript, HTML/CSS',
    },
    {
      label: 'AI / ML / Data',
      value:
        'Machine Learning, Deep Learning, NLP (Natural Language Processing), Computer Vision, Data Analytics, Power BI, scikit-learn, TensorFlow',
    },
    {
      label: 'Databases',
      value: 'MySQL, MongoDB, Supabase',
    },
    {
      label: 'Web Development',
      value:
        'Flask, React, Node.js, Express, Bootstrap, REST APIs, Frontend & Backend Development',
    },
    {
      label: 'Tools & Platforms',
      value:
        'Git, GitHub, Docker, CI/CD, Agile, Unit Testing, VS Code, Jupyter Notebook, Postman, Vercel',
    },
  ],
  experience: {
    role: 'Data Analyst Intern',
    company: 'Pooja Forge Ltd., Faridabad',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Built and maintained interactive Power BI dashboards for key production metrics, improving stakeholder reporting efficiency by 30%.',
      'Collected and analyzed operational data using Power BI and SQL, leading to a 15% reduction in production downtime.',
    ],
  },
  projects: [
    {
      title: 'uniskill – AI-Powered Learning & Live Classroom Platform',
      tech: 'React.js, Node.js, Express.js, MongoDB, WebRTC, Socket.IO, AWS S3, FFmpeg, HLS, JWT, REST APIs',
      links: [{ label: 'uniskill.in', url: 'https://uniskill.in/' }],
      points: [
        'Developed a scalable learning platform serving 100+ real users, integrating interactive learning and seamless course management.',
        'Built an in-house live classroom system with HD video streaming, video chunking for efficient delivery, and optimized real-time communication.',
        'Designed for scalability, performance, and reliability, delivering a smooth virtual learning experience.',
      ],
    },
    {
      title: 'KindLift — Community Ride-Sharing Platform',
      tech: 'Flask, React, Node.js, MongoDB, Machine Learning',
      links: [
        { label: 'github.com/vikash893/kindlift', url: 'https://github.com/vikash893/kindlift' },
        { label: 'kindlift.in', url: 'https://kindlift.in/' },
      ],
      points: [
        'Developed a full-stack ride-sharing platform with ML-based sentiment analysis, OTP authentication, and real-time ride matching.',
        'Implemented coin-based rewards and distance-based fare calculation logic.',
        'Implemented RESTful APIs and integrated frontend-backend components using Agile methods; familiar with CI/CD pipelines and Docker.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science Engineering',
      school: 'GLA University, Mathura',
      period: '2024 – 2028 (Expected)',
      detail: '2024 – 2028 (Expected)',
    },
    {
      degree: 'Class XII (HBSE)',
      school: 'Tagore Public School',
      period: 'Senior Secondary',
      detail: '90.6%',
    },
    {
      degree: 'Class X (HBSE)',
      school: 'Tagore Public School',
      period: 'Secondary',
      detail: '94.6%',
    },
  ],
  certifications: ['AI frontier — NEC Corporation'],
  extracurricular:
    'Actively involved in cricket, photography, writing and music. Passionate about teaching and mentorship, serving as a mentor to 50+ students at UniSkill, guiding them in programming, technical skills, and career development while fostering collaborative learning and growth.',
};

const ResumeSheet: React.FC = () => (
  <div className="bg-white text-[#080B12] p-6 sm:p-9 rounded-2xl border-t-4 border-[#477BFF] shadow-2xl space-y-5 text-xs sm:text-sm">
    {/* Header */}
    <div className="text-center pb-4 border-b border-black/10">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080B12] tracking-tight">
        {resumeData.name}
      </h2>
      <p className="text-black/75 font-mono text-xs font-semibold mt-1">
        {resumeData.titles}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-black/65 text-xs font-mono mt-2">
        <span className="inline-flex items-center gap-1">
          <MapPin size={12} className="text-[#477BFF]" />
          {resumeData.contact.location}
        </span>
        <span>|</span>
        <a href={`tel:${resumeData.contact.phone}`} className="hover:underline">
          {resumeData.contact.phone}
        </a>
        <span>|</span>
        <a href={`mailto:${resumeData.contact.email}`} className="hover:underline">
          {resumeData.contact.email}
        </a>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-mono mt-1.5">
        <a
          href={resumeData.contact.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#477BFF] font-semibold hover:underline"
        >
          {resumeData.contact.linkedinLabel}
        </a>
        <span className="text-black/35">|</span>
        <a
          href={resumeData.contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#477BFF] font-semibold hover:underline"
        >
          {resumeData.contact.githubLabel}
        </a>
        <span className="text-black/35">|</span>
        <a
          href={resumeData.contact.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#477BFF] font-semibold hover:underline"
        >
          {resumeData.contact.portfolioLabel}
        </a>
      </div>
    </div>

    {/* Professional Summary */}
    <div>
      <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
        Professional Summary
      </h4>
      <p className="text-black/80 text-xs sm:text-[13px] leading-relaxed">
        {resumeData.summary}
      </p>
    </div>

    {/* Technical Skills */}
    <div>
      <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
        Technical Skills
      </h4>
      <div className="space-y-1 text-xs text-black/80">
        {resumeData.skills.map((s) => (
          <p key={s.label}>
            <strong className="text-[#080B12]">{s.label}:</strong> {s.value}
          </p>
        ))}
      </div>
    </div>

    {/* Internship Experience */}
    <div>
      <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
        Internship Experience
      </h4>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <p className="font-bold text-[#080B12] text-xs sm:text-[13px]">
          {resumeData.experience.role} — {resumeData.experience.company}
        </p>
        <span className="font-mono text-[11px] text-black/60">
          {resumeData.experience.period}
        </span>
      </div>
      <ul className="list-disc list-inside space-y-1 text-xs text-black/80 mt-1.5">
        {resumeData.experience.points.map((pt, idx) => (
          <li key={idx} className="leading-relaxed">
            {pt}
          </li>
        ))}
      </ul>
    </div>

    {/* Projects */}
    <div>
      <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
        Projects
      </h4>
      <div className="space-y-3">
        {resumeData.projects.map((proj) => (
          <div key={proj.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-bold text-[#080B12] text-xs sm:text-[13px]">
                {proj.title}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {proj.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[11px] font-mono text-[#477BFF] hover:underline"
                  >
                    <span>{lnk.label}</span>
                    <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            </div>
            <p className="font-mono text-[11px] text-black/60 mt-0.5">{proj.tech}</p>
            <ul className="list-disc list-inside space-y-0.5 text-xs text-black/80 mt-1">
              {proj.points.map((p, pidx) => (
                <li key={pidx} className="leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* Education & Certifications */}
    <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-black/10">
      <div>
        <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
          Education
        </h4>
        {resumeData.education.map((e) => (
          <div key={e.degree} className="text-xs text-black/80 mb-1.5">
            <strong className="text-[#080B12]">{e.degree}</strong> — {e.school}{' '}
            <span className="font-mono font-semibold text-[#080B12]">({e.detail})</span>
          </div>
        ))}
      </div>
      <div>
        <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
          Certifications
        </h4>
        {resumeData.certifications.map((c) => (
          <div
            key={c}
            className="text-xs text-black/80 flex items-center gap-1.5 mb-2"
          >
            <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
            <span>{c}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Extracurricular Interests */}
    <div className="pt-3 border-t border-black/10">
      <h4 className="text-[11px] font-bold text-[#477BFF] font-mono uppercase tracking-wider mb-1.5">
        Extracurricular Interests
      </h4>
      <p className="text-xs text-black/80 leading-relaxed">{resumeData.extracurricular}</p>
    </div>
  </div>
);

const ResumeSection: React.FC<ResumeSectionProps> = ({
  isModalOpen = false,
  onCloseModal,
}) => {
  const [showFullPreview, setShowFullPreview] = useState(false);

  const isPreviewing = isModalOpen || showFullPreview;

  const closePreview = () => {
    setShowFullPreview(false);
    if (onCloseModal) onCloseModal();
  };

  useEffect(() => {
    if (!isPreviewing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreview();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="resume"
      className="py-20 sm:py-24 relative border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="07"
          eyebrow="CURRICULUM VITAE"
          title="Resume &"
          highlight="Credentials."
          subtitle="Inspect the updated curriculum vitae directly or download the official PDF."
        />

        {/* Compact Executive Resume Hub Card */}
        <Reveal3D delay={60}>
          <div className="studio-solid-card p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20D9A0]/10 border border-[#20D9A0]/25 text-[11px] font-mono text-[#20D9A0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#20D9A0]" />
                <span>Updated CV · Interactive &amp; PDF Ready</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F7FF]">
                Vikash — Full-Stack, AI/ML &amp; Data Analyst CV
              </h3>
              <p className="text-sm sm:text-[15px] text-[#A1AABC] leading-relaxed">
                Includes Pooja Forge Ltd. analytics internship, UniSkill (100+ users &amp; live
                classroom), KindLift, GLA University B.Tech CSE, and NEC AI Frontier certification.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowFullPreview(true)}
                className="btn-secondary justify-center"
              >
                <Eye size={16} className="text-[#56D9FF]" />
                <span>Full-Screen Preview</span>
              </button>

              <a
                href="/Vikash.pdf"
                download="Vikash_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </Reveal3D>

        {/* Inline Clean Resume Document Sheet */}
        <Reveal3D delay={110}>
          <div className="max-w-4xl mx-auto">
            <ResumeSheet />
          </div>
        </Reveal3D>
      </div>

      {/* Interactive Full-Screen Resume Preview Modal */}
      <AnimatePresence>
        {isPreviewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Vikash Resume Preview"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B12]/85 backdrop-blur-xl"
            onClick={closePreview}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0D111B] border border-white/15 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#080B12]">
                <div className="flex items-center gap-2.5">
                  <FileText className="text-[#477BFF]" size={19} />
                  <h3 className="font-display font-semibold text-[#F4F7FF] text-base">
                    Vikash — Official Resume Preview
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href="/Vikash.pdf"
                    download="Vikash_Resume.pdf"
                    className="btn-primary py-2 px-4 text-xs"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={closePreview}
                    className="p-2 rounded-xl bg-white/[0.06] text-[#A1AABC] hover:bg-white/15 hover:text-[#F4F7FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#477BFF]"
                    aria-label="Close resume modal"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-8 overflow-y-auto bg-[#080B12]">
                <ResumeSheet />
              </div>

              <div className="px-6 py-3.5 border-t border-white/10 bg-[#080B12] flex justify-end">
                <button
                  type="button"
                  onClick={closePreview}
                  className="btn-secondary py-2 px-5 text-xs"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ResumeSection;
