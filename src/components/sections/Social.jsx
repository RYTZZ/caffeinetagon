import { Facebook, Instagram, Music2 } from 'lucide-react';
import Sticker from '../ui/Sticker.jsx';

export default function Social() {
  return (
    <section className="social-section has-sticker-layer">
      <div className="wrap reveal" style={{ position: 'relative' }}>
        <Sticker
          id="female_ooh"
          animation="wiggle"
          size={120}
          className="sticker-mv-center"
          alt="Female ooh discovery sticker"
        />

        <h2>Stay in the loop</h2>
        <p>Tag us in your Caffeine-tagon moments. ☕</p>
        <div className="social-icons">
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" title="@caffeinetagon">
            <Instagram />
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook" title="Caffeine-tagon">
            <Facebook />
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="TikTok" title="@caffeinetagon">
            <Music2 />
          </a>
        </div>
      </div>
    </section>
  );
}


