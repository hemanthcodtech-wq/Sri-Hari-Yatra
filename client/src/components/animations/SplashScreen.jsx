import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsapConfig';
import logo from '../../assets/logo.png';
import { businessData } from '../../data/businessData';

export default function SplashScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return !sessionStorage.getItem('shy_splash_seen');
  });

  const containerRef = useRef(null);
  const arcRef = useRef(null);
  const logoRef = useRef(null);
  const taglineRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('shy_splash_seen', 'true');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        arcRef.current,
        { strokeDashoffset: 340 },
        { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }
      )
        .fromTo(
          logoRef.current,
          { opacity: 0, scale: 0.92, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.4, ease: 'power2.inOut', transformOrigin: 'left center' },
          '-=0.25'
        )
        .to(containerRef.current, {
          opacity: 0,
          scale: 1.03,
          duration: 0.4,
          delay: 0.1,
          ease: 'power2.inOut',
        });
    }, containerRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#031725] text-white pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle Golden Arc */}
      <svg className="w-60 h-10 mb-2" viewBox="0 0 260 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          ref={arcRef}
          d="M 10 34 Q 130 2 250 34"
          stroke="#D4A017"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="340"
          strokeDashoffset="340"
        />
      </svg>

      {/* Logo in Soft Ivory-Gold Spotlight */}
      <div
        ref={logoRef}
        className="opacity-0 relative flex items-center justify-center px-10 py-6 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,249,238,0.96) 0%, rgba(255,249,238,0.85) 45%, rgba(212,160,23,0.18) 70%, rgba(3,23,37,0) 100%)',
        }}
      >
        <img
          src={logo}
          alt={businessData.name}
          className="h-24 sm:h-28 w-auto object-contain"
        />
      </div>

      <p
        ref={taglineRef}
        className="opacity-0 mt-3 font-serif text-base sm:text-lg tracking-wide text-[#F3D477]"
      >
        {businessData.tagline}
      </p>

      <div className="w-40 h-0.5 bg-white/10 rounded-full mt-4 overflow-hidden">
        <div ref={barRef} className="h-full bg-[#D4A017] scale-x-0" />
      </div>
    </div>
  );
}
