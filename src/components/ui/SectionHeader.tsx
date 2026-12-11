import React from 'react';
import Reveal3D from '../3d/Reveal3D';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  handwrittenNote?: string;
  align?: 'left' | 'center';
}

/**
 * Editorial section header combining monospace technical index,
 * Space Grotesk display heading (48-64px desktop), and selective Caveat annotation.
 */
const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  handwrittenNote,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <Reveal3D>
      <div
        className={`mb-14 sm:mb-16 ${
          isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'
        }`}
      >
        <div
          className={`inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase text-[#A1AABC] mb-5 ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          <span className="text-[#477BFF] font-semibold">{index}</span>
          <span className="w-1 h-1 rounded-full bg-white/25" />
          <span>{eyebrow}</span>
        </div>

        <div className="relative">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#F4F7FF]">
            {title}{' '}
            {highlight && (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#477BFF] via-[#56D9FF] to-[#20D9A0]">
                {highlight}
              </span>
            )}
          </h2>

          {handwrittenNote && (
            <p
              className={`font-hand text-xl sm:text-2xl text-[#56D9FF]/85 mt-2 tracking-wide ${
                isCenter ? 'mx-auto' : ''
              }`}
            >
              {handwrittenNote}
            </p>
          )}
        </div>

        {subtitle && (
          <p className="mt-4 text-[15px] sm:text-[17px] text-[#A1AABC] leading-[1.7] max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal3D>
  );
};

export default SectionHeader;
