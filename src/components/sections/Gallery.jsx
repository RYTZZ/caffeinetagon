import { GALLERY } from '../../data/gallery.js';

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">A place worth staying</div>
            <h2>Sip. Stay. Repeat.</h2>
          </div>
          <p>A few frames from around the café — tag us in yours.</p>
        </div>
        <div className="gallery-grid reveal-stagger">
          {GALLERY.map((item, idx) => (
            <div
              className="gallery-item reveal-card"
              key={item.img}
              style={{ '--card-idx': idx }}
            >
              <div className="gallery-img-wrap">
                <img src={item.img} alt={item.caption} loading="lazy" />
              </div>
              <div className="gallery-caption">
                <span>{item.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

