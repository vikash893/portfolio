import React, { useEffect, useRef, useState } from 'react';

interface Reveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'zoom';
}

const Reveal3D: React.FC<Reveal3DProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = (() => {
    switch (direction) {
      case 'left':
        return 'perspective(1000px) translate3d(-32px, 12px, -30px) rotateY(8deg) scale(0.97)';
      case 'right':
        return 'perspective(1000px) translate3d(32px, 12px, -30px) rotateY(-8deg) scale(0.97)';
      case 'zoom':
        return 'perspective(1000px) translate3d(0, 16px, -60px) rotateX(6deg) scale(0.94)';
      case 'up':
      default:
        return 'perspective(1000px) translate3d(0, 28px, -35px) rotateX(8deg) scale(0.97)';
    }
  })();

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)'
          : hiddenTransform,
        transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal3D;
