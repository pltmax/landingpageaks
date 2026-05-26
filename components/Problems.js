'use client';
import { useEffect, useRef, useState } from 'react';

const TABS_DATA = [
  {
    num: '01',
    title: 'Misaligned tech costs capital & AI momentum',
    body: "Tools are bought for processes that don't match daily operations. In the era of agentic AI, that gap does more than waste software licenses. It bakes in costly errors and kills a company's competitive edge.",
  },
  {
    num: '02',
    title: 'Blind post-merger integration delays synergies',
    body: "You bought the company to operate as one. But every comparison runs on old documents describing how work is supposed to go. Without an objective truth, year-one timelines easily bleed into year two.",
  },
  {
    num: '03',
    title: 'Transformations break when they meet reality',
    body: "Programs are designed in leadership meetings against a picture of operations drawn from interviews and workshops. That picture is already wrong when the consultants leave as the rollout starts.",
  },
];

export default function Problems() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef(null);
  const hovered = useRef(false);
  const barDone = useRef(false);

  function advance() {
    barDone.current = false;
    setCurrent(c => (c + 1) % TABS_DATA.length);
  }

  function handleBarEnd() {
    barDone.current = true;
    if (!hovered.current) advance();
  }

  function handleTabClick(i) {
    barDone.current = false;
    setCurrent(i);
  }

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

  const d = TABS_DATA[current];

  return (
    <section id="problems" ref={sectionRef}
      onMouseEnter={() => { hovered.current = true; }}
      onMouseLeave={() => { hovered.current = false; if (barDone.current) advance(); }}
    >
      <div className="s-header">
        <span className="s-tag gs-left">Where deployment fails</span>
        <h2 className="s-title gs">Three recurring failure modes, same root cause:<br />Lack of operational knowledge.</h2>
      </div>

      <div className="p-tabs">
        {TABS_DATA.map((tab, i) => (
          <button
            key={i}
            className={`p-tab${current === i ? ' active' : ''}`}
            onClick={() => handleTabClick(i)}
          >
            <span className="p-tab-num">{tab.num}</span>
            <span className="p-tab-text">{
              i === 0 ? 'Unadapted tech deployments' :
              i === 1 ? 'Stalled post-merger integration' :
              'Drifting transformation programs'
            }</span>
            <span
              className="p-tab-bar"
              onAnimationEnd={current === i ? handleBarEnd : undefined}
            />
          </button>
        ))}
      </div>

      <div className="p-card">
        <div className="p-card-num">{d.num}</div>
        <div className="p-card-content">
          <h3 className="p-card-title">{d.title}</h3>
          <p className="p-card-body">{d.body}</p>
        </div>
      </div>
    </section>
  );
}
