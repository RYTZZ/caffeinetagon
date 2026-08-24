import Sticker from '../ui/Sticker.jsx';
import { PRODUCTS } from '../../data/products.js';
import { formatPeso } from '../../utils/format.js';
import { useUI } from '../../context/UIContext.jsx';

export default function SignatureFive() {
  const { openProduct } = useUI();
  const five = PRODUCTS.filter((p) => p.signature).sort((a, b) => a.sideNum.localeCompare(b.sideNum));

  return (
    <section className="five-section has-sticker-layer" id="five">
      <div className="five-bg-pentagon reveal-pentagon" aria-hidden="true">
        <svg viewBox="0 0 500 500" className="pentagon-svg-wire">
          <polygon
            points="250,20 480,185 390,460 110,460 20,185"
            className="pentagon-wire-poly"
          />
        </svg>
      </div>
      <div className="wrap" style={{ position: 'relative' }}>
        <Sticker
          id="male_mmm"
          animation="pulse"
          size={140}
          className="sticker-five-badge"
          alt="Male drinking coffee sticker"
        />

        <div className="sec-head reveal">
          <div>
            <div className="eyebrow">The Pentagon Five</div>
            <h2>Five sides. Five experiences.</h2>
          </div>
          <p>Our five signature drinks each represent one side of the Caffeine-tagon — pick the one that matches your mood.</p>
        </div>
        <div className="pentagon-cluster reveal-stagger">
          {five.map((product, idx) => (
            <button
              key={product.id}
              className="side-card reveal-card"
              style={{ '--card-idx': idx }}
              onClick={() => openProduct(product.id)}
            >
              <div className="side-num">{product.sideNum}</div>
              <div className="side-img-wrap">
                <img src={product.img} alt={product.name} loading="lazy" />
              </div>
              <div className="side-info">
                <div className="side-tag">{product.sideLabel}</div>
                <h4>{product.name}</h4>
              </div>
              <div className="side-price">{formatPeso(product.price)}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}



