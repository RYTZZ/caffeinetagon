import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#five', label: 'The Five' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' }
];

export default function MobileDrawer() {
  const { mobileOpen, closeMobile } = useUI();

  // Prevent background body scroll when drawer is open on mobile
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div
        className={`mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />
      <div
        className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
        aria-hidden={!mobileOpen}
        role="dialog"
        aria-label="Navigation Menu"
      >
        <div className="mobile-drawer-header">
          <a href="#home" className="logo" onClick={closeMobile}>
            <img src="/image0.jpeg" alt="Caffeine-tagon logo" className="logo-img" />
            <span>CAFFEINE-TAGON</span>
          </a>
          <button className="close-x" onClick={closeMobile} aria-label="Close navigation menu">
            <X />
          </button>
        </div>
        <div className="mobile-drawer-content">
          <nav className="mobile-nav-links">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMobile} className="mobile-nav-link">
                <span>{link.label}</span>
                <span className="mobile-nav-arrow">→</span>
              </a>
            ))}
          </nav>
          <div className="mobile-drawer-actions">
            <a href="#menu" className="btn btn-primary" onClick={closeMobile} style={{ width: '100%' }}>
              Order Now
            </a>
            <div className="mobile-drawer-info">
              <p>Reyes St., Sorsogon • 8:00 AM – 9:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
