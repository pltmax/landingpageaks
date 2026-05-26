'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

// Replace these with your real Cal.com booking links once accounts are set up
const PEOPLE = [
  {
    id: 'pl',
    name: 'Pierre-Louis Franco',
    role: 'Co-founder, CEO',
    calUrl: 'https://cal.com/pierre-louis-franco-aksyom/intro-call',
  },
  {
    id: 'idris',
    name: 'Idris',
    role: 'Co-founder, CTO',
    calUrl: 'https://cal.com/idris-houir-alami-aksyom/20-min-call',
  },
];

export default function BookingModal({ className, children }) {
  const [open, setOpen] = useState(false);
  const [person, setPerson] = useState(null);

  useEffect(() => {
    if (!open) { setPerson(null); return; }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button className={className} onClick={() => setOpen(true)}>
        {children}
      </button>

      {open && createPortal(
        <div className="bk-overlay" onClick={() => setOpen(false)}>
          <div
            className="bk-card"
            data-step={person ? 'cal' : 'pick'}
            onClick={(e) => e.stopPropagation()}
          >
            {!person ? (
              <div className="bk-pick">
                <div className="bk-pick-top">
                  <p className="bk-tag">Request a deployment</p>
                  <button className="bk-close" onClick={() => setOpen(false)}>✕</button>
                </div>
                <h3 className="bk-title">Book a 30-min intro call</h3>
                <p className="bk-sub">Choose who you&apos;d like to speak with</p>
                <div className="bk-people">
                  {PEOPLE.map((p) => (
                    <button key={p.id} className="bk-person" onClick={() => setPerson(p)}>
                      <div>
                        <span className="bk-person-name">{p.name}</span>
                        <span className="bk-person-role">{p.role}</span>
                      </div>
                      <span className="bk-person-arrow">→</span>
                    </button>
                  ))}
                </div>
                <p className="bk-note">Tell us what you&apos;re trying to fix. We&apos;ll tell you if we can measure it. If you don&apos;t know, you need us even more.</p>
              </div>
            ) : (
              <div className="bk-cal">
                <div className="bk-cal-bar">
                  <button className="bk-back" onClick={() => setPerson(null)}>← Back</button>
                  <span className="bk-cal-name">{person.name}</span>
                  <button className="bk-close" onClick={() => setOpen(false)}>✕</button>
                </div>
                <div className="bk-iframe-wrap">
                  <iframe
                    src={`${person.calUrl}?embed=true`}
                    title={`Book with ${person.name}`}
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
