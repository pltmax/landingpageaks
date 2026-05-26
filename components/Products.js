'use client';
import { useEffect, useRef } from 'react';

export default function Products() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ScrollTrigger;
    import('gsap').then(async ({ gsap }) => {
      const st = await import('gsap/ScrollTrigger');
      ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const els = sectionRef.current.querySelectorAll('.gs, .gs-left');
      els.forEach(el => {
        const isLeft = el.classList.contains('gs-left');
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          opacity: 1, ...(isLeft ? { x: 0 } : { y: 0 }),
          duration: 0.5, ease: 'power2.out', overwrite: 'auto',
        });
      });
    });
    return () => ScrollTrigger?.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section id="products" ref={sectionRef}>
      <div className="s-header">
        <span className="s-tag gs-left">Products</span>
        <h2 className="s-title gs">Two type of deployments, built for<br />any of those problems</h2>
      </div>

      <div className="products-intro gs">
        <p className="products-intro-lead">The shared principle</p>
        <p className="products-intro-statement">Analyse <em>the task</em>,<br />not the person describing it.</p>
        <p className="products-intro-sub">The difference between products is scope and depth of intervention.</p>
      </div>

      <div className="products-split">
        <div className="prod-half gs">
          <span className="prod-badge">Diagnostic</span>
          <span className="prod-name">Aletheia</span>
          <p className="prod-body">
            A scoped process diagnostic ran against preidentified workflows. We observe task execution,
            extract the actual sequence, identify where the documented process diverges from the practiced
            one, and deliver a report that updates continuously.
          </p>
          <div className="prod-outputs">
            <div className="prod-out-label">Output</div>
            <div className="prod-out-item">A dynamic and precise map of how work actually runs</div>
            <div className="prod-out-item">Measurable before and after on cost, cycle time, and rework</div>
            <div className="prod-out-item">Every point where practice diverges from the documented process</div>
          </div>
        </div>

        <div className="prod-half gs">
          <span className="prod-badge">Platform</span>
          <span className="prod-name">Praxis</span>
          <p className="prod-body">
            A full operational deployment across a team or department. Surfaces the existing
            process structure across all active workflows, flags divergences between units,
            and identifies where intervention has the clearest return.
          </p>
          <div className="prod-outputs">
            <div className="prod-out-label">Output</div>
            <div className="prod-out-item">Organization-wide process map, navigable by workflow and team</div>
            <div className="prod-out-item">Prioritized intervention points with supporting data</div>
            <div className="prod-out-item">Foundation for AI agent deployment where it fits</div>
          </div>
        </div>
      </div>

      <div className="prod-note gs">
        <div className="prod-note-arrow">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 6h10M7 2l4 4-4 4" stroke="#00c389" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </div>
        <p className="prod-note-text">
          <strong>Deploy Aletheia on one process.</strong> Within days it will surface what you missed. Then Praxis becomes obvious.
        </p>
      </div>
    </section>
  );
}
