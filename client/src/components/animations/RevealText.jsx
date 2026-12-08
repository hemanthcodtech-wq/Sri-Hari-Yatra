import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { animationPresets } from '../../animations/animationPresets';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function RevealText({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: animationPresets.duration.normal,
          delay,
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
  }, [delay, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
