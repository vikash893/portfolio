import React from 'react';

/**
 * Fixed ambient atmosphere layer providing the deep navy-black foundation,
 * subtle radial lighting orbs (electric blue & neon green), and fine film noise.
 */
const BackgroundAtmosphere: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Top-left electric blue ambient orb */}
      <div
        className="absolute -top-48 -left-36 w-[560px] h-[560px] rounded-full blur-[140px] animate-orb-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(71, 123, 255, 0.16) 0%, rgba(71, 123, 255, 0.04) 48%, transparent 72%)',
        }}
      />

      {/* Mid-right neon green & soft cyan ambient orb */}
      <div
        className="absolute top-[36%] -right-44 w-[520px] h-[520px] rounded-full blur-[150px] animate-orb-drift-slow"
        style={{
          background:
            'radial-gradient(circle, rgba(32, 217, 160, 0.1) 0%, rgba(86, 217, 255, 0.04) 45%, transparent 72%)',
        }}
      />

      {/* Lower subtle electric blue glow */}
      <div
        className="absolute -bottom-52 left-[22%] w-[620px] h-[440px] rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(71, 123, 255, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Ultra-fine film grain / noise overlay */}
      <div className="absolute inset-0 bg-noise-grain opacity-[0.028] mix-blend-soft-light" />
    </div>
  );
};

export default BackgroundAtmosphere;
