import React from 'react';
import SectionHeader from './ui/SectionHeader';
import Reveal3D from './3d/Reveal3D';

const highlights = [
  {
    index: '01',
    metric: '100+ Users',
    title: 'UniSkill Live Platform',
    detail:
      'Built an AI-powered learning platform with an in-house WebRTC & HLS live classroom streaming system.',
    accent: 'text-[#477BFF]',
  },
  {
    index: '02',
    metric: '30% / 15%',
    title: 'Pooja Forge Impact',
    detail:
      'Improved Power BI stakeholder reporting efficiency by 30% and reduced production downtime by 15% via SQL analytics.',
    accent: 'text-[#20D9A0]',
  },
  {
    index: '03',
    metric: '50+ Mentored',
    title: 'Teaching & Leadership',
    detail:
      'Mentoring 50+ students at UniSkill in programming, core engineering workflows, and technical career growth.',
    accent: 'text-[#56D9FF]',
  },
  {
    index: '04',
    metric: '94.6% & 90.6%',
    title: 'HBSE Academic Excellence',
    detail:
      'Class X (94.6%) and Class XII (90.6%) at Tagore Public School; pursuing B.Tech CSE at GLA University.',
    accent: 'text-[#F4F7FF]',
  },
];

const Highlights: React.FC = () => {
  return (
    <section
      id="highlights"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] bg-[#0D111B]/45 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="06"
          eyebrow="MILESTONES"
          title="Personal"
          highlight="Highlights."
          subtitle="Verified outcomes across shipped products, industry analytics, student mentorship, and academics."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, idx) => (
            <Reveal3D key={item.index} delay={idx * 70} className="h-full">
              <div className="studio-card p-6 sm:p-7 h-full flex flex-col justify-between bg-[#080B12]/70">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#667085]">
                      {item.index}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  </div>

                  <div
                    className={`font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] ${item.accent}`}
                  >
                    {item.metric}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F4F7FF] mt-2">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-[13px] text-[#A1AABC] leading-relaxed mt-4 pt-4 border-t border-white/[0.07]">
                  {item.detail}
                </p>
              </div>
            </Reveal3D>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
