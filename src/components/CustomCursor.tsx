import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const trailingPosRef = useRef({ x: -100, y: -100 });
  const targetPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Check touch support
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      targetPosRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    // Trailing animation loop
    let animId: number;
    const animate = () => {
      trailingPosRef.current.x += (targetPosRef.current.x - trailingPosRef.current.x) * 0.18;
      trailingPosRef.current.y += (targetPosRef.current.y - trailingPosRef.current.y) * 0.18;
      setTrailingPos({ x: trailingPosRef.current.x, y: trailingPosRef.current.y });
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    // Track hoverable elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, textarea, [role="button"]');
      const imageTarget = target.closest('[data-cursor="view"], .group\\/project');

      setIsHovered(!!interactive);
      setIsImageHovered(!!imageTarget);
    };

    document.addEventListener('mouseover', handleElementHover);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleElementHover);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-300">
      {/* Brand Steel-Blue Central Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#4A6FA5] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${isHovered ? 0.5 : 1})`,
        }}
      />

      {/* Trailing Ring with Gold/Steel transformation */}
      <div
        className={`fixed top-0 left-0 rounded-full -translate-x-1/2 -translate-y-1/2 border transition-all duration-300 ease-out flex items-center justify-center ${
          isImageHovered
            ? 'w-16 h-16 border-[#C9A84C] bg-[#C9A84C]/15 backdrop-blur-[2px]'
            : isHovered
            ? 'w-12 h-12 border-[#C9A84C] bg-[#C9A84C]/10 scale-110'
            : 'w-8 h-8 border-[#4A6FA5]/60'
        }`}
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`,
        }}
      >
        {isImageHovered && (
          <span className="text-[9px] font-sans tracking-widest text-[#F7F4EF] uppercase font-semibold">
            View
          </span>
        )}
      </div>
    </div>
  );
};
