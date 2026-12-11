import React, { useRef, useState, useEffect } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glareTone?: 'emerald' | 'blue' | 'cyan' | 'white' | 'dark';
}

const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 6,
  scale = 1.012,
  glareTone = 'blue',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(Boolean(finePointer && !reducedMotion));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - py) * 2 * maxTilt;

    setTransformStyle(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseEnter = () => {
    if (!canTilt) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setIsHovered(false);
    setTransformStyle('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const glareColor = (() => {
    switch (glareTone) {
      case 'emerald':
        return 'rgba(32, 217, 160, 0.11)';
      case 'cyan':
        return 'rgba(86, 217, 255, 0.11)';
      case 'dark':
        return 'rgba(0, 0, 0, 0.14)';
      case 'white':
        return 'rgba(244, 247, 255, 0.08)';
      case 'blue':
      default:
        return 'rgba(71, 123, 255, 0.12)';
    }
  })();

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt ? transformStyle : undefined,
        transformStyle: canTilt ? 'preserve-3d' : undefined,
        transition: canTilt
          ? isHovered
            ? 'transform 0.14s cubic-bezier(0.2, 0.8, 0.2, 1)'
            : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
          : undefined,
      }}
      className={`relative will-change-transform ${className}`}
    >
      {canTilt && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, ${glareColor}, transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

export default Tilt3DCard;
