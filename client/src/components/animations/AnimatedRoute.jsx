import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AnimatedRoute() {
  const containerRef = useRef(null);
  const roadRef = useRef(null);
  const carRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current || !roadRef.current || !carRef.current) return;

    const ctx = gsap.context(() => {
      const length = roadRef.current.getTotalLength();
      gsap.set(roadRef.current, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(roadRef.current, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        carRef.current,
        { x: 0 },
        {
          x: 240,
          duration: 2.2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={containerRef} className="w-full max-w-4xl mx-auto my-8 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 800 120" className="w-full h-24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mountain & Temple Silhouettes */}
        <path d="M 40 90 L 100 35 L 160 90 Z" fill="#D4A017" opacity="0.15" />
        <path d="M 640 90 L 700 30 L 760 90 Z" fill="#D4A017" opacity="0.15" />

        {/* Curved Road */}
        <path
          ref={roadRef}
          d="M 30 95 Q 220 45 400 85 T 770 65"
          stroke="#D4A017"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Location Pins */}
        <circle cx="30" cy="95" r="5" fill="#F3D477" />
        <circle cx="400" cy="85" r="5" fill="#F3D477" />
        <circle cx="770" cy="65" r="5" fill="#F3D477" />

        {/* Moving Car Silhouette */}
        <g ref={carRef} transform="translate(80, 62)">
          <rect x="0" y="6" width="28" height="10" rx="3" fill="#F3D477" />
          <path d="M 5 6 L 9 0 L 19 0 L 23 6 Z" fill="#D4A017" />
          <circle cx="7" cy="17" r="3" fill="#031725" stroke="#F3D477" strokeWidth="1.5" />
          <circle cx="21" cy="17" r="3" fill="#031725" stroke="#F3D477" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
