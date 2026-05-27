'use client';
import { useEffect, useRef } from 'react';
import BookingModal from '@/components/BookingModal';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    let gsap, ScrollTrigger, animTimeout;

    import('gsap').then(async (mod) => {
      gsap = mod.gsap;
      const st = await import('gsap/ScrollTrigger');
      ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // ── SVG aspect ratio: fill width on mobile, fit on desktop ──
      function updateSvgAspect() {
        const svg = document.getElementById('anim-svg');
        if (svg) svg.setAttribute('preserveAspectRatio', window.innerWidth <= 430 ? 'xMidYMid slice' : 'xMidYMid meet');
      }
      updateSvgAspect();
      window.addEventListener('resize', updateSvgAspect);

      // ── sync anim label to hero label ──
      function syncAnimLabelPos() {
        if (window.innerWidth <= 960) return;
        const heroLabel = document.querySelector('.hero-label');
        const animLabel = document.getElementById('anim-label');
        if (!heroLabel || !animLabel) return;
        animLabel.style.top = '';
        const heroRect = heroLabel.getBoundingClientRect();
        const animRect = animLabel.getBoundingClientRect();
        const baseCssTop = parseFloat(getComputedStyle(animLabel).top) || 0;
        const delta = (heroRect.top + heroRect.height / 2) - (animRect.top + animRect.height / 2);
        animLabel.style.top = `${baseCssTop + delta}px`;
      }
      document.fonts.ready.then(syncAnimLabelPos);
      window.addEventListener('resize', syncAnimLabelPos);

      // ── hero entrance ──
      const heroTl = gsap.timeline({
        defaults: { ease: 'power2.out', duration: 0.5 },
        onComplete: syncAnimLabelPos,
      });
      heroTl
        .to('#hero .gs:nth-child(1)', { opacity: 1, y: 0 }, 0.1)
        .to('#hero .gs:nth-child(2)', { opacity: 1, y: 0 }, 0.2)
        .to('#hero .gs:nth-child(3)', { opacity: 1, y: 0 }, 0.3)
        .to('#hero .gs:nth-child(4)', { opacity: 1, y: 0 }, 0.38);

      // ── SVG animation ──
      const NS = 'http://www.w3.org/2000/svg';

      const NODES = [
        { x: 45,  y: 310, label: 'Start'    },
        { x: 160, y: 186, label: 'Intake'   },
        { x: 160, y: 434, label: 'Sort'     },
        { x: 280, y: 103, label: 'Validate' },
        { x: 280, y: 310, label: 'Route'    },
        { x: 280, y: 517, label: 'Archive'  },
        { x: 400, y: 186, label: 'AP-01'    },
        { x: 400, y: 434, label: 'Process'  },
        { x: 495, y: 310, label: 'Done'     },
      ];

      const EDGES = [
        [0,1],[0,2],[1,3],[1,4],[2,4],[2,5],
        [3,6],[4,6],[4,7],[5,7],[6,8],[7,8],
      ];

      const BFS_WAVES = [[0],[1,2],[3,4,5],[6,7],[8]];
      const WAVE_EDGES = [
        [],
        [[0,1],[0,2]],
        [[1,3],[1,4],[2,4],[2,5]],
        [[3,6],[4,6],[4,7],[5,7]],
        [[6,8],[7,8]],
      ];

      const HBARS = [
        { label: 'Reports',   pct: 0.38, green: false },
        { label: 'Onboard',   pct: 0.48, green: false },
        { label: 'Approvals', pct: 0.61, green: false },
        { label: 'Invoice',   pct: 0.75, green: true  },
        { label: 'QA Review', pct: 0.91, green: true  },
      ];
      const BAR_X0    = 104;
      const BAR_MAX_W = 400;
      const BAR_H     = 30;
      const BAR_GAP   = 22;
      const BARS_H    = HBARS.length * BAR_H + (HBARS.length - 1) * BAR_GAP;
      const BAR_TOP_Y = Math.round((620 - BARS_H) / 2);
      function barY(i) { return BAR_TOP_Y + (HBARS.length - 1 - i) * (BAR_H + BAR_GAP); }

      const LINES = [
        { t: '$ aksyom/praxis v0.8.1',      c: '#9A9791' },
        { t: '',                              c: null },
        { t: 'scan: invoice_processing...',  c: null },
        { t: '  > 847 task instances',       c: null },
        { t: '  > 12 execution variants',    c: null },
        { t: '  > bottleneck: routing x3.2', c: null },
        { t: '',                              c: null },
        { t: 'deploy agent [AP-01]...',      c: null },
        { t: '  status: online',             c: '#009E6D' },
        { t: 'deploy agent [AP-02]...',      c: null },
        { t: '  status: online',             c: '#009E6D' },
        { t: '',                              c: null },
        { t: 'efficiency delta  +22%',       c: '#009E6D' },
        { t: 'agents active     2/2',        c: '#009E6D' },
      ];

      const gEdges   = document.getElementById('g-edges');
      const gNodes   = document.getElementById('g-nodes');
      const gLabels  = document.getElementById('g-labels');
      const gHbars   = document.getElementById('g-hbars');
      const gAxes    = document.getElementById('g-axes');
      const terminal = document.getElementById('g-terminal');
      const termText = document.getElementById('term-text');
      const animLbl  = document.getElementById('anim-label');

      if (!gEdges) return;

      let built = false;
      let nodeEls = [], labelEls = [];
      let edgeMap = new Map();
      let hbarRects = [], hbarLblEls = [], hbarPctEls = [];

      function mk(tag, attrs) {
        const el = document.createElementNS(NS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
        return el;
      }

      function build() {
        if (built) return;
        built = true;

        for (const [a, b] of EDGES) {
          const n1 = NODES[a], n2 = NODES[b];
          const len = Math.hypot(n2.x - n1.x, n2.y - n1.y);
          const el = mk('line', {
            x1: n1.x, y1: n1.y, x2: n2.x, y2: n2.y,
            stroke: '#D0CCC5', 'stroke-width': 1.5,
            'stroke-dasharray': '5 5', 'stroke-dashoffset': len, opacity: 0,
          });
          gEdges.appendChild(el);
          edgeMap.set(`${a}-${b}`, { el, len });
        }

        for (const n of NODES) {
          const c = mk('circle', { cx: n.x, cy: n.y, r: 6, fill: 'none', stroke: '#C5C1B8', 'stroke-width': 1.5 });
          gsap.set(c, { opacity: 0 });
          gNodes.appendChild(c);
          nodeEls.push(c);

          const lbl = mk('text', {
            x: n.x, y: n.y + 19, 'text-anchor': 'middle',
            'font-family': 'var(--font-mono),ui-monospace,monospace',
            'font-size': 8, fill: '#9A9791',
          });
          lbl.textContent = n.label;
          gsap.set(lbl, { opacity: 0 });
          gLabels.appendChild(lbl);
          labelEls.push(lbl);
        }

        gAxes.appendChild(mk('line', {
          x1: BAR_X0 - 1, y1: BAR_TOP_Y - 14,
          x2: BAR_X0 - 1, y2: BAR_TOP_Y + BARS_H + 14,
          stroke: '#D0CCC5', 'stroke-width': 1,
        }));
        const hdr = mk('text', {
          x: BAR_X0 + BAR_MAX_W / 2, y: BAR_TOP_Y - 22,
          'text-anchor': 'middle',
          'font-family': 'var(--font-mono),ui-monospace,monospace',
          'font-size': 8.5, fill: '#9A9791', 'letter-spacing': '0.12em',
        });
        hdr.textContent = 'AUTOMATION POTENTIAL';
        gAxes.appendChild(hdr);

        for (let i = 0; i < HBARS.length; i++) {
          const b = HBARS[i];
          const y = barY(i);
          const fullW = Math.round(b.pct * BAR_MAX_W);
          const rect = mk('rect', {
            x: BAR_X0, y, width: 0, height: BAR_H,
            fill: b.green ? 'rgba(0,158,109,0.14)' : 'rgba(0,0,0,0.06)',
            stroke: b.green ? '#009E6D' : '#D0CCC5', 'stroke-width': 1,
          });
          gHbars.appendChild(rect);
          hbarRects.push({ el: rect, fullW });

          const lbl = mk('text', {
            x: BAR_X0 - 10, y: y + BAR_H / 2 + 3, 'text-anchor': 'end',
            'font-family': 'var(--font-mono),ui-monospace,monospace',
            'font-size': 9.5, fill: b.green ? '#55534E' : '#9A9791',
          });
          lbl.textContent = b.label;
          gsap.set(lbl, { opacity: 0 });
          gHbars.appendChild(lbl);
          hbarLblEls.push(lbl);

          const pct = mk('text', {
            x: BAR_X0 + fullW + 8, y: y + BAR_H / 2 + 3, 'text-anchor': 'start',
            'font-family': 'var(--font-mono),ui-monospace,monospace',
            'font-size': 9, fill: b.green ? '#009E6D' : '#9A9791',
          });
          pct.textContent = Math.round(b.pct * 100) + '%';
          gsap.set(pct, { opacity: 0 });
          gHbars.appendChild(pct);
          hbarPctEls.push(pct);
        }
      }

      function resetGraph() {
        gsap.set([gEdges, gNodes, gLabels], { opacity: 1 });
        nodeEls.forEach(el => {
          gsap.set(el, { opacity: 0 });
          el.setAttribute('fill', 'none');
          el.setAttribute('stroke', '#C5C1B8');
          el.setAttribute('r', '6');
        });
        labelEls.forEach(el => {
          gsap.set(el, { opacity: 0 });
          el.setAttribute('fill', '#9A9791');
        });
        edgeMap.forEach(({ el, len }) => {
          el.setAttribute('stroke', '#D0CCC5');
          el.setAttribute('stroke-dashoffset', len);
          gsap.set(el, { opacity: 0 });
        });
      }

      function resetBars() {
        gsap.set([gHbars, gAxes], { opacity: 0 });
        hbarRects.forEach(b => b.el.setAttribute('width', 0));
        hbarLblEls.forEach(el => gsap.set(el, { opacity: 0 }));
        hbarPctEls.forEach(el => gsap.set(el, { opacity: 0 }));
      }

      function typeLabel(tl, text, t0, cd) {
        [...text].forEach((ch, i) => {
          tl.call(() => { animLbl.textContent += ch; }, [], t0 + i * cd);
        });
      }

      function deleteLabel(tl, text, t0) {
        const steps = Math.ceil(text.length / 3);
        for (let i = 0; i < steps; i++) {
          tl.call(() => {
            const c = animLbl.textContent;
            animLbl.textContent = c.slice(0, Math.max(0, c.length - 3));
          }, [], t0 + i * 0.09);
        }
        tl.call(() => { animLbl.textContent = ''; }, [], t0 + steps * 0.09);
      }

      function run() {
        build();
        resetGraph();
        resetBars();
        gsap.set(terminal, { opacity: 0 });
        termText.innerHTML = '';
        animLbl.textContent = '';

        const tl = gsap.timeline({ onComplete: () => { animTimeout = setTimeout(run, 700); } });

        // Phase 1: Graph
        const L1 = 'Capture processes';
        typeLabel(tl, L1, 0.05, 0.048);

        tl.to(nodeEls[0], { opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.1);
        tl.to(labelEls[0], { opacity: 1, duration: 0.2 }, 0.28);
        tl.call(() => {
          nodeEls[0].setAttribute('fill', '#009E6D');
          nodeEls[0].setAttribute('stroke', '#009E6D');
          labelEls[0].setAttribute('fill', '#009E6D');
        }, [], 0.42);

        const EDGE_DUR = 0.42;
        const WAVE_DUR = 0.85;
        let wT = 0.5;

        for (let w = 1; w < BFS_WAVES.length; w++) {
          const ws = wT;
          const wEdges = WAVE_EDGES[w];
          const wNodes = BFS_WAVES[w];

          wEdges.forEach(([a, b], ei) => {
            const { el, len } = edgeMap.get(`${a}-${b}`);
            const et = ws + ei * 0.1;
            tl.to(el, { opacity: 1, duration: 0.1 }, et);
            tl.to(el, { attr: { 'stroke-dashoffset': 0 }, duration: EDGE_DUR, ease: 'power2.inOut' }, et);
            tl.call(() => { el.setAttribute('stroke', 'rgba(0,158,109,0.45)'); }, [], et + EDGE_DUR);
          });

          const nT = ws + (wEdges.length > 0 ? (wEdges.length - 1) * 0.1 + EDGE_DUR * 0.65 : 0);
          wNodes.forEach((ni, nj) => {
            const nt = nT + nj * 0.12;
            tl.to(nodeEls[ni], { opacity: 1, duration: 0.22, ease: 'power2.out' }, nt);
            tl.to(labelEls[ni], { opacity: 1, duration: 0.18 }, nt + 0.1);
            tl.call(() => {
              nodeEls[ni].setAttribute('fill', '#009E6D');
              nodeEls[ni].setAttribute('stroke', '#009E6D');
              labelEls[ni].setAttribute('fill', '#009E6D');
            }, [], nt + 0.22);
            tl.to(nodeEls[ni], { attr: { r: 9 }, duration: 0.14, ease: 'power2.out' }, nt + 0.22);
            tl.to(nodeEls[ni], { attr: { r: 6 }, duration: 0.22, ease: 'power2.in'  }, nt + 0.36);
          });

          wT += WAVE_DUR;
        }

        const p1Hold = wT + 0.5;
        deleteLabel(tl, L1, p1Hold - 0.6);
        tl.to([gEdges, gNodes, gLabels], { opacity: 0, duration: 0.42, ease: 'power2.in' }, p1Hold);

        // Phase 2: Bar chart
        const p2 = p1Hold + 0.42;
        const L2 = 'Rank usecases';
        typeLabel(tl, L2, p2, 0.055);
        tl.to([gAxes, gHbars], { opacity: 1, duration: 0.3 }, p2);

        const BAR_S = 0.22;
        for (let i = 0; i < HBARS.length; i++) {
          const bt = p2 + 0.28 + i * BAR_S;
          tl.to(hbarLblEls[i], { opacity: 1, duration: 0.2 }, bt);
          tl.to(hbarRects[i].el, { attr: { width: hbarRects[i].fullW }, duration: 0.52, ease: 'power2.out' }, bt + 0.08);
          tl.to(hbarPctEls[i], { opacity: 1, duration: 0.2 }, bt + 0.44);
        }

        const p2Hold = p2 + 0.28 + HBARS.length * BAR_S + 0.52 + 0.7;
        deleteLabel(tl, L2, p2Hold - 0.6);
        tl.to([gHbars, gAxes], { opacity: 0, duration: 0.42, ease: 'power2.in' }, p2Hold);

        // Phase 3: Terminal
        const p3 = p2Hold + 0.42;
        const L3 = 'Deploy adapted technology';
        typeLabel(tl, L3, p3, 0.044);
        tl.to(terminal, { opacity: 1, duration: 0.32, ease: 'power2.out' }, p3);

        let off = 0.38;
        const CD = 0.022;

        for (const line of LINES) {
          if (line.t === '') {
            tl.call(() => { termText.appendChild(document.createElement('br')); }, [], p3 + off);
            off += 0.06;
            continue;
          }
          const t0 = p3 + off;
          const color = line.c;
          const chars = [...line.t];
          const ref = { el: null };
          tl.call(() => {
            ref.el = document.createElement('span');
            if (color) ref.el.style.color = color;
            termText.appendChild(ref.el);
            termText.appendChild(document.createElement('br'));
          }, [], t0);
          chars.forEach((ch, ci) => {
            tl.call(() => { ref.el.textContent += ch; }, [], t0 + (ci + 1) * CD);
          });
          off += chars.length * CD + 0.08;
        }
      }

      animTimeout = setTimeout(run, 1200);
    });

    return () => {
      clearTimeout(animTimeout);
      window.removeEventListener('resize', () => {});
    };
  }, []);

  return (
    <section id="hero" ref={heroRef}>
      <div className="hero-body">
        <div className="hero-left">
          <div className="hero-label gs">
            Process intelligence
            <span>| Designed for the AI era</span>
          </div>
          <h1 className="hero-headline gs">
            Capture how work gets done.<br />
            Map it. Decide on it.<br />
            <em>Automate it.</em>
          </h1>
          <p className="hero-sub gs">
            Companies make operational decisions from a version of their processes no one has ever actually measured.
          </p>
          <div className="hero-actions gs">
            <BookingModal className="cta-link">Book a meeting</BookingModal>
            <a href="#products" className="ghost-link">See products</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="anim-wrap">
            <div id="anim-label"></div>
            <svg id="anim-svg" viewBox="0 0 560 620" preserveAspectRatio="xMidYMid meet">
              <g id="g-edges"></g>
              <g id="g-nodes"></g>
              <g id="g-labels"></g>
              <g id="g-hbars" opacity="0"></g>
              <g id="g-axes" opacity="0"></g>
            </svg>
            <div className="anim-terminal" id="g-terminal">
              <div className="term-header">
                <span className="term-dot"></span>
                <span className="term-dot"></span>
                <span className="term-dot"></span>
                <span className="term-title">aksyom — process analysis</span>
              </div>
              <div className="term-scroll">
                <div id="term-text"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
