'use client';
import { useEffect, useRef } from 'react';
import BookingModal from '@/components/BookingModal';

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    import('gsap').then(({ gsap }) => {
      gsap.to(navRef.current, { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.05 });
    });
  }, []);

  return (
    <nav className="gs-fade" ref={navRef}>
      <a href="#" className="nav-logo">
        <div className="nav-mark"></div>
        <span className="nav-wordmark">Aksyom</span>
      </a>
      <div className="nav-right">
        <a href="#problems">Problems</a>
        <a href="#products">Products</a>
        <BookingModal className="nav-cta">Talk to us</BookingModal>
      </div>
    </nav>
  );
}
