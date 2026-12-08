import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const reduced = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');

  useEffect(() => {
    if (reduced || isTouch) return;

    const onMouseMove = (e) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') : '');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [reduced, isTouch]);

  if (reduced || isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[95] w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#D4A017] pointer-events-none hidden lg:block"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[94] rounded-full border border-[#06283D]/60 pointer-events-none transition-all duration-150 ease-out hidden lg:flex items-center justify-center ${
          label
            ? 'w-16 h-16 -ml-8 -mt-8 bg-[#031725]/85 text-[#F3D477] text-[10px] font-bold tracking-wider border-[#D4A017]'
            : 'w-7 h-7 -ml-3.5 -mt-3.5 bg-transparent'
        }`}
        aria-hidden="true"
      >
        {label}
      </div>
    </>
  );
}
