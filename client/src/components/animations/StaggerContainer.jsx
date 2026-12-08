import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { animationPresets } from '../../animations/animationPresets';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function StaggerContainer({ children, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const items = ref.current.children;
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: animationPresets.duration.normal,
          stagger: animationPresets.stagger.normal,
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
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
