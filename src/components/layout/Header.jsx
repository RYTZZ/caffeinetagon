import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#five', label: 'The Five' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' }
];

export default function Header() {
  const { totalQty } = useCart();
  const { openCart, mobileOpen, toggleMobile } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [cartBump, setCartBump] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (totalQty === 0) return;
    setCartBump(true);
    const timer = setTimeout(() => setCartBump(false), 400);
    return () => clearTimeout(timer);
  }, [totalQty]);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="nav">
        <a href="#home" className="logo">
          <img src="/image0.jpeg" alt="Caffeine-tagon logo" className="logo-img" />
          <span>CAFFEINE-TAGON</span>
        </a>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a href="#menu" className="btn btn-primary btn-sm nav-order-btn">
            Order Now
          </a>
          <button
            className={`cart-btn ${cartBump ? 'bump' : ''}`}
            onClick={openCart}
            aria-label={`Open shopping cart with ${totalQty} items`}
          >
            <ShoppingBag />
            <span className={`cart-count ${cartBump ? 'pop' : ''}`}>{totalQty}</span>
          </button>
          <button
            className="hamburger"
            onClick={toggleMobile}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

