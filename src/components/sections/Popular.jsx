import Sticker from '../ui/Sticker.jsx';
import { PRODUCTS } from '../../data/products.js';
import ProductCard from '../product/ProductCard.jsx';

export default function Popular() {
  const picks = PRODUCTS.filter((p) => p.signature).slice(0, 3);

  return (
    <section id="popular" className="has-sticker-layer">
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="female_yum_yum"
          animation="float"
          size={135}
          className="sticker-hero-top-right"
          alt="Female yum yum frappe sticker"
        />

        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">Fan favorites</div>
            <h2>What everyone orders</h2>
          </div>
          <p>The cups and plates that keep our regulars coming back — pulled from all five corners of the menu.</p>
        </div>
        <div className="menu-grid reveal-stagger">
          {picks.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}


