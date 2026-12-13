import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, select, textarea, [role="button"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled || !isVisible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,border-color,background-color] duration-200 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHoveringInteractive ? '44px' : '28px',
          height: isHoveringInteractive ? '44px' : '28px',
          border: isHoveringInteractive
            ? '1.5px solid rgba(0, 212, 255, 0.75)'
            : '1px solid rgba(139, 92, 246, 0.45)',
          backgroundColor: isHoveringInteractive ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
          boxShadow: isHoveringInteractive ? '0 0 24px rgba(0, 212, 255, 0.25)' : 'none',
        }}
      />
    </div>
  );
};
