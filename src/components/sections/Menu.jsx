import { useState } from 'react';
import Sticker from '../ui/Sticker.jsx';
import { CATEGORIES, PRODUCTS } from '../../data/products.js';
import ProductCard from '../product/ProductCard.jsx';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const list = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="menu" className="has-sticker-layer" style={{ background: 'var(--cream)' }}>
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="male_ooh"
          animation="wiggle"
          size={135}
          className="sticker-menu-float"
          alt="Male ooh surprised sticker"
        />

        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">The full menu</div>
            <h2>Pick your side</h2>
          </div>
          <p>Every item is customizable — tap a card to see ingredients, allergens, and sizing before you order.</p>
        </div>
        <div className="menu-tabs reveal">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`menu-tab${activeCategory === c.id ? ' active' : ''}`}
              onClick={() => setActiveCategory(c.id)}
              type="button"
              aria-pressed={activeCategory === c.id}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="menu-grid menu-grid-filtered">
          {list.map((product, idx) => (
            <ProductCard
              key={`${activeCategory}-${product.id}`}
              product={product}
              index={idx}
              animated
            />
          ))}
        </div>
      </div>
    </section>
  );
}


