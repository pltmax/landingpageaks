'use client';
import { useEffect, useRef } from 'react';
import BookingModal from '@/components/BookingModal';

export default function CTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ScrollTrigger;
    import('gsap').then(async ({ gsap }) => {
      const st = await import('gsap/ScrollTrigger');
      ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const els = sectionRef.current.querySelectorAll('.gs');
      els.forEach(el => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto',
        });
      });
    });
    return () => ScrollTrigger?.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section id="cta" ref={sectionRef}>
      <div className="cta-left">
        <h2 className="cta-title gs">
          If your next initiative depends on<br />
          knowing how operations work,<br />
          talk to us first.
        </h2>
        <p className="cta-sub gs">Start measuring results within a week</p>
      </div>
      <div className="cta-right">
        <BookingModal className="cta-link gs">Request a deployment</BookingModal>
        <p className="cta-note gs">We respond within 24 hours.<br />No sales process, just one direct conversation.</p>
      </div>
    </section>
  );
}
