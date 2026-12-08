import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { animationPresets } from '../../animations/animationPresets';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function RevealImage({ children, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { clipPath: 'inset(0 100% 0 0)', scale: 1.06, opacity: 0.6 },
        {
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          opacity: 1,
          duration: animationPresets.duration.slow,
          ease: animationPresets.ease.out,
          scrollTrigger: {
            trigger: ref.current,
            start: animationPresets.scrollTrigger.start,
            toggleActions: animationPresets.scrollTrigger.toggleActions,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
