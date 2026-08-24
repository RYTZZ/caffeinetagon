import { Facebook, Instagram, Music2 } from 'lucide-react';
import Sticker from '../ui/Sticker.jsx';

export default function Footer() {
  return (
    <footer className="has-sticker-layer">
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="male_aah"
          animation="float"
          size={120}
          className="sticker-footer-brand"
          alt="Male holding mug cozy sticker"
        />

        <div className="foot-grid">
          <div className="foot-brand">
            <div className="logo foot-logo">
              <img src="/image0.jpeg" alt="Caffeine-tagon logo" className="logo-img logo-img-light" />
              <span>CAFFEINE-TAGON</span>
            </div>
            <p>Five Sides. One Perfect Brew.</p>
          </div>
          <div>
            <h5>Quick Links</h5>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#five">The Five</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#visit">Visit</a></li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><span>Reyes St., Sorsogon, PH 4700</span></li>
              <li><span>0910 108 2205</span></li>
              <li><span>caffeinetagon@email.com</span></li>
            </ul>
          </div>
          <div>
            <h5>Social</h5>
            <ul>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Instagram size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Facebook size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <Music2 size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">© 2026 Caffeine-tagon. All Rights Reserved.</div>
      </div>
    </footer>
  );
}


