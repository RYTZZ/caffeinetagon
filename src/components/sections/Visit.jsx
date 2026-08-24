import { Clock, Coffee, Mail, MapPin, Phone } from 'lucide-react';
import Sticker from '../ui/Sticker.jsx';

export default function Visit() {
  const mapDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=J.+Reyes+St,+Sorsogon+City,+Sorsogon';

  return (
    <section id="visit" className="has-sticker-layer">
      <div className="wrap visit-grid" style={{ position: 'relative' }}>
        <div className="visit-info reveal">
          <div className="eyebrow">Your new favorite corner</div>
          <h2>Visit Caffeine-tagon</h2>
          <div className="visit-row">
            <div className="ic"><MapPin /></div>
            <div>
              <b>Address</b>
              <span>Reyes St., Sorsogon, Philippines, 4700</span>
            </div>
          </div>
          <div className="visit-row">
            <div className="ic"><Clock /></div>
            <div>
              <b>Hours</b>
              <span>Monday – Sunday, 8:00 AM – 9:00 PM</span>
            </div>
          </div>
          <div className="visit-row">
            <div className="ic"><Phone /></div>
            <div>
              <b>Phone</b>
              <span>0910 108 2205</span>
            </div>
          </div>
          <div className="visit-row">
            <div className="ic"><Mail /></div>
            <div>
              <b>Email</b>
              <span>caffeinetagon@email.com</span>
            </div>
          </div>
          <div className="visit-ctas">
            <a
              href={mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Get Directions</span>
            </a>
            <a href="mailto:caffeinetagon@email.com" className="btn btn-outline">
              <span>Contact Us</span>
            </a>
          </div>
        </div>

        <div className="map-frame reveal-scale" style={{ position: 'relative', overflow: 'visible' }}>
          <Sticker
            id="male_woww"
            animation="rotate"
            size={110}
            style={{ position: 'absolute', top: '-60px', left: '-25px', zIndex: 20 }}
            alt="Male wow starry eyes sticker"
          />
          <div className="map-iframe-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.051597242521!2d124.0012185!3d12.968550200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a0ef15942ecc5d%3A0x880dbd86de36d6b!2sJ.%20Reyes%20St%2C%20Sorsogon%20City%2C%20Sorsogon!5e0!3m2!1sen!2sph!4v1787189415283!5m2!1sen!2sph"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Caffeine-tagon Google Maps Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}





