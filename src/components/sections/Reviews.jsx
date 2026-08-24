import { Star } from 'lucide-react';
import Sticker from '../ui/Sticker.jsx';
import { REVIEWS } from '../../data/reviews.js';

export default function Reviews() {
  return (
    <section className="has-sticker-layer" style={{ background: 'var(--cream)' }}>
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="female_aah"
          animation="float"
          size={140}
          className="sticker-reviews-corner"
          alt="Female hugging pillow cozy sticker"
        />

        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">What people are saying</div>
            <h2>Kind words from the corner booth</h2>
          </div>
        </div>
        <div className="reviews-grid reveal-stagger">
          {REVIEWS.map((review, idx) => (
            <div
              className="review-card reveal-card"
              key={review.text}
              style={{ '--card-idx': idx }}
            >
              <div className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <p>&ldquo;{review.text}&rdquo;</p>
              <div className="review-name">{review.name}</div>
            </div>
          ))}
        </div>
        <p className="demo-note reveal">
          * Sample / demo testimonials shown for prototype purposes — not verified customer reviews.
        </p>
      </div>
    </section>
  );
}



