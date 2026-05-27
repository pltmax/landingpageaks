'use client';
import { useEffect, useRef, useState } from 'react';
import BookingModal from '@/components/BookingModal';

export default function Nav() {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    import('gsap').then(({ gsap }) => {
      gsap.to(navRef.current, { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.05 });
    });
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 960) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <nav className="gs-fade" ref={navRef}>
        <a href="#" className="nav-logo">
          <img src="/favicon.svg" alt="" className="nav-icon" />
          <span className="nav-wordmark">Aksyom</span>
        </a>
        <div className="nav-right">
          <a href="#problems">Problems</a>
          <a href="#products">Products</a>
          <BookingModal className="nav-cta">Talk to us</BookingModal>
          <button
            className="nav-burger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="nav-drawer">
          <a href="#problems" onClick={() => setMenuOpen(false)}>Problems</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
        </div>
      )}
    </>
  );
}
