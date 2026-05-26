'use client';
import BookingModal from '@/components/BookingModal';

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="foot-cols">
          <div className="foot-col">
            <span className="foot-col-label">Pages</span>
            <a href="#problems" className="foot-col-link">Problems</a>
            <a href="#products" className="foot-col-link">Products</a>
          </div>
          <div className="foot-col">
            <span className="foot-col-label">Contact</span>
            <a href="mailto:pl.franco@aksyom.com" className="foot-col-link">pl.franco@aksyom.com</a>
            <BookingModal className="foot-col-link foot-col-link--btn">Book a meeting</BookingModal>
            <a href="#" className="foot-col-link">LinkedIn</a>
          </div>
        </div>
        <span className="foot-legal">© 2026 Aksyom — Process intelligence</span>
      </div>
    </footer>
  );
}
