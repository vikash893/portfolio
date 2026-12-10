import React from 'react';
import { Brain, Cpu, Activity, ShieldCheck, Layers } from 'lucide-react';

interface Project3DVisualProps {
  variant: 'nlp' | 'b2b';
  badge: string;
}

const Project3DVisual: React.FC<Project3DVisualProps> = ({ variant, badge }) => {
  if (variant === 'nlp') {
    return (
      <div className="relative w-full h-full bg-[#050505] overflow-hidden flex items-center justify-center select-none">
        {/* 3D Perspective Grid Floor */}
        <div className="absolute inset-x-0 bottom-0 h-32 grid-floor-3d opacity-70" />

        {/* Subtle Monochrome Studio Spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-white/10 rounded-full blur-2xl" />

        {/* 3D Floating Neural Classification Stack */}
        <div
          className="relative flex items-center justify-center gap-4 z-10"
          style={{ transform: 'perspective(800px) rotateX(12deg) rotateY(-10deg)' }}
        >
          {/* Floating Token Layer */}
          <div className="flex flex-col gap-1.5 transform -translate-y-2 group-hover:-translate-y-4 transition-transform duration-500">
            <div className="px-2.5 py-1 rounded-md bg-white text-[#050505] text-[10px] font-mono font-bold shadow-lg">
              TF-IDF
            </div>
            <div className="px-2.5 py-1 rounded-md bg-[#111111] border border-white/25 text-[10px] font-mono text-white shadow-lg">
              NLP Vector
            </div>
            <div className="px-2.5 py-1 rounded-md bg-[#111111] border border-white/15 text-[10px] font-mono text-white/75 shadow-lg">
              Tokenizer
            </div>
          </div>

          {/* Central 3D Classifier Monolith */}
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-white via-neutral-300 to-neutral-600 p-[1px] shadow-[0_18px_35px_rgba(0,0,0,0.65)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
            <div className="w-full h-full rounded-[15px] bg-[#070707] flex flex-col items-center justify-center gap-1">
              <Brain size={25} className="text-white" />
              <span className="text-[9px] font-mono font-bold text-emerald-400 tracking-wider">
                ML CORE
              </span>
            </div>
          </div>

          {/* Classification Output Bars */}
          <div className="flex flex-col gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <div className="w-20 p-2 rounded-lg bg-[#0d0d0d] border border-white/25 shadow-lg">
              <div className="flex items-center justify-between text-[9px] font-mono text-white mb-1">
                <span>HAM</span>
                <ShieldCheck size={10} className="text-emerald-400" />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-emerald-400 rounded-full" />
              </div>
            </div>
            <div className="w-20 p-2 rounded-lg bg-[#0d0d0d] border border-white/15 shadow-lg">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/80 mb-1">
                <span>SPAM</span>
                <Activity size={10} className="text-white" />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <span className="sr-only">{badge}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#050505] overflow-hidden flex items-center justify-center select-none">
      {/* 3D Perspective Grid Floor */}
      <div className="absolute inset-x-0 bottom-0 h-32 grid-floor-3d opacity-70" />

      {/* Subtle Monochrome Studio Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-white/10 rounded-full blur-2xl" />

      {/* 3D Isometric ETL Pipeline Nodes */}
      <div
        className="relative flex items-center justify-center gap-3 z-10"
        style={{ transform: 'perspective(850px) rotateX(14deg) rotateY(10deg)' }}
      >
        {/* Left Ingest Block */}
        <div className="w-16 h-16 rounded-xl bg-white text-[#050505] flex flex-col items-center justify-center shadow-[0_12px_24px_rgba(255,255,255,0.14)] transform -translate-y-3 group-hover:-translate-y-5 transition-transform duration-500">
          <Layers size={18} className="text-[#050505]" />
          <span className="text-[9px] font-mono font-bold mt-1">ETL IN</span>
        </div>

        {/* Conduit Line */}
        <div className="w-6 h-0.5 bg-gradient-to-r from-white to-white/40 rounded-full" />

        {/* Center AI Engine */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white via-neutral-300 to-neutral-600 p-[1px] shadow-[0_18px_35px_rgba(0,0,0,0.65)] group-hover:scale-110 transition-transform duration-500">
          <div className="w-full h-full rounded-[15px] bg-[#070707] flex flex-col items-center justify-center">
            <Cpu size={25} className="text-white" />
            <span className="text-[9px] font-mono font-bold text-emerald-400 mt-1">B2B AI</span>
          </div>
        </div>

        {/* Conduit Line */}
        <div className="w-6 h-0.5 bg-gradient-to-r from-white/40 to-emerald-400 rounded-full" />

        {/* Output Insight Node */}
        <div className="w-16 h-16 rounded-xl bg-[#0d0d0d] border border-white/25 text-white flex flex-col items-center justify-center shadow-[0_12px_24px_rgba(0,0,0,0.5)] transform translate-y-3 group-hover:translate-y-1 transition-transform duration-500">
          <Activity size={18} className="text-emerald-400" />
          <span className="text-[9px] font-mono font-bold text-white mt-1">KPI</span>
        </div>
      </div>

      <span className="sr-only">{badge}</span>
    </div>
  );
};

export default Project3DVisual;
