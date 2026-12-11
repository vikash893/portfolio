import React from 'react';
import {
  Brain,
  Cpu,
  Activity,
  ShieldCheck,
  Layers,
  Video,
  Radio,
  Users,
} from 'lucide-react';

interface Project3DVisualProps {
  variant: 'uniskill' | 'nlp' | 'b2b';
  badge: string;
}

const Project3DVisual: React.FC<Project3DVisualProps> = ({ variant, badge }) => {
  if (variant === 'uniskill') {
    return (
      <div className="relative w-full h-full bg-[#080B12] overflow-hidden flex items-center justify-center select-none">
        <div className="absolute inset-x-0 bottom-0 h-36 grid-floor-3d opacity-75" />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(71,123,255,0.24) 0%, rgba(32,217,160,0.12) 55%, transparent 78%)',
          }}
        />

        {/* Live Classroom & Streaming Architecture Stage */}
        <div
          className="relative flex flex-col items-center justify-center gap-3.5 z-10 px-4 w-full max-w-md"
          style={{ transform: 'perspective(900px) rotateX(8deg) rotateY(-6deg)' }}
        >
          {/* Top Streaming Viewport Mock */}
          <div className="w-full rounded-2xl bg-[#0D111B]/95 border border-white/15 p-4 shadow-[0_24px_55px_rgba(0,0,0,0.75)] group-hover:scale-[1.02] transition-transform duration-500">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#20D9A0] animate-pulse" />
                <span className="text-[11px] font-mono font-semibold text-[#F4F7FF]">
                  uniskill.in · Live Classroom
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#477BFF]/15 border border-[#477BFF]/30 text-[10px] font-mono text-[#56D9FF]">
                WebRTC + HLS
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2 rounded-xl bg-[#080B12] border border-white/10 p-3 flex flex-col justify-between h-24">
                <div className="flex items-center justify-between">
                  <Video size={16} className="text-[#477BFF]" />
                  <span className="text-[10px] font-mono text-[#20D9A0]">HD Stream</span>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[#F4F7FF]">
                    FFmpeg Video Chunking
                  </p>
                  <p className="text-[10px] font-mono text-[#667085]">AWS S3 Delivery</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#080B12] border border-white/10 p-3 flex flex-col justify-between h-24">
                <Radio size={15} className="text-[#56D9FF]" />
                <div>
                  <p className="text-sm font-display font-bold text-[#F4F7FF]">100+</p>
                  <p className="text-[10px] font-mono text-[#A1AABC]">Real Users</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tech Protocol Strip */}
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-[#0D111B] border border-white/15 text-[#56D9FF] inline-flex items-center gap-1.5">
              <Users size={11} />
              Socket.IO Sync
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#0D111B] border border-white/15 text-[#20D9A0]">
              JWT Auth
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#0D111B] border border-white/15 text-[#A1AABC]">
              MERN Stack
            </span>
          </div>
        </div>

        <span className="sr-only">{badge}</span>
      </div>
    );
  }

  if (variant === 'nlp') {
    return (
      <div className="relative w-full h-full bg-[#080B12] overflow-hidden flex items-center justify-center select-none">
        <div className="absolute inset-x-0 bottom-0 h-36 grid-floor-3d opacity-75" />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(71,123,255,0.22) 0%, rgba(86,217,255,0.08) 55%, transparent 75%)',
          }}
        />

        <div
          className="relative flex items-center justify-center gap-4 sm:gap-5 z-10 px-4"
          style={{ transform: 'perspective(850px) rotateX(10deg) rotateY(-8deg)' }}
        >
          <div className="flex flex-col gap-2 transform -translate-y-2 group-hover:-translate-y-4 transition-transform duration-500">
            <div className="px-3 py-1.5 rounded-lg bg-[#477BFF] text-white text-[11px] font-mono font-semibold shadow-lg">
              TF-IDF
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-[#0D111B] border border-white/15 text-[11px] font-mono text-[#F4F7FF] shadow-lg">
              NLP Vector
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-[#0D111B] border border-white/10 text-[11px] font-mono text-[#A1AABC] shadow-lg">
              Tokenizer
            </div>
          </div>

          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-[#477BFF]/70 via-[#56D9FF]/40 to-[#20D9A0]/50 p-[1px] shadow-[0_20px_45px_rgba(0,0,0,0.75)] group-hover:scale-105 group-hover:rotate-2 transition-all duration-500">
            <div className="w-full h-full rounded-[15px] bg-[#0D111B] flex flex-col items-center justify-center gap-1.5">
              <Brain size={28} className="text-[#56D9FF]" />
              <span className="text-[10px] font-mono font-semibold text-[#20D9A0] tracking-wider">
                ML CORE
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <div className="w-24 p-2.5 rounded-xl bg-[#0D111B]/95 border border-[#20D9A0]/30 shadow-lg">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#F4F7FF] mb-1.5">
                <span>HAM</span>
                <ShieldCheck size={11} className="text-[#20D9A0]" />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-[#20D9A0] rounded-full" />
              </div>
            </div>
            <div className="w-24 p-2.5 rounded-xl bg-[#0D111B]/95 border border-[#477BFF]/30 shadow-lg">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#A1AABC] mb-1.5">
                <span>SPAM</span>
                <Activity size={11} className="text-[#477BFF]" />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-[#477BFF] rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <span className="sr-only">{badge}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#080B12] overflow-hidden flex items-center justify-center select-none">
      <div className="absolute inset-x-0 bottom-0 h-36 grid-floor-3d opacity-75" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(32,217,160,0.16) 0%, rgba(71,123,255,0.18) 55%, transparent 75%)',
        }}
      />

      <div
        className="relative flex items-center justify-center gap-3.5 sm:gap-5 z-10 px-4"
        style={{ transform: 'perspective(850px) rotateX(10deg) rotateY(8deg)' }}
      >
        <div className="w-20 h-20 rounded-2xl bg-[#0D111B] border border-[#477BFF]/40 text-[#F4F7FF] flex flex-col items-center justify-center shadow-[0_14px_28px_rgba(0,0,0,0.65)] transform -translate-y-2.5 group-hover:-translate-y-4 transition-transform duration-500">
          <Layers size={20} className="text-[#477BFF]" />
          <span className="text-[10px] font-mono font-semibold mt-1.5">ETL IN</span>
        </div>

        <div className="w-8 h-0.5 bg-gradient-to-r from-[#477BFF] to-[#56D9FF] rounded-full" />

        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#477BFF]/75 via-[#56D9FF]/45 to-[#20D9A0]/60 p-[1px] shadow-[0_20px_45px_rgba(0,0,0,0.75)] group-hover:scale-105 transition-transform duration-500">
          <div className="w-full h-full rounded-[15px] bg-[#0D111B] flex flex-col items-center justify-center">
            <Cpu size={28} className="text-[#F4F7FF]" />
            <span className="text-[10px] font-mono font-semibold text-[#56D9FF] mt-1.5">
              B2B AI
            </span>
          </div>
        </div>

        <div className="w-8 h-0.5 bg-gradient-to-r from-[#56D9FF] to-[#20D9A0] rounded-full" />

        <div className="w-20 h-20 rounded-2xl bg-[#0D111B] border border-[#20D9A0]/40 text-[#F4F7FF] flex flex-col items-center justify-center shadow-[0_14px_28px_rgba(0,0,0,0.65)] transform translate-y-2.5 group-hover:translate-y-1 transition-transform duration-500">
          <Activity size={20} className="text-[#20D9A0]" />
          <span className="text-[10px] font-mono font-semibold mt-1.5">LEADS</span>
        </div>
      </div>

      <span className="sr-only">{badge}</span>
    </div>
  );
};

export default Project3DVisual;
