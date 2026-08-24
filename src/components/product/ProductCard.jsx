import { Plus } from 'lucide-react';
import { formatPeso } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';

export default function ProductCard({ product, index = 0, animated = false }) {
  const { addItem } = useCart();
  const { openProduct, showToast, openCart } = useUI();

  function quickAdd(e) {
    e.stopPropagation();
    const defaults = {};
    if (product.optionGroups) {
      Object.entries(product.optionGroups).forEach(([key, group]) => {
        defaults[key] = group.default;
      });
    }
    addItem({
      productId: product.id,
      size: product.sizes ? product.sizes[0] : 'Standard',
      selectedOptions: defaults,
      notes: '',
      qty: 1
    });
    showToast(`${product.name} added to cart`);
    openCart();
  }

  const cardClass = animated ? 'product-card menu-card-item' : 'product-card reveal-card';
  const cardStyle = { '--card-idx': index % 6 };

  return (
    <button
      className={cardClass}
      style={cardStyle}
      onClick={() => openProduct(product.id)}
      type="button"
    >
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        <div className="product-img-overlay" />
      </div>
      <div className="product-body">
        <h4>{product.name}</h4>
        <p className="product-desc">{product.desc}</p>
        <div className="product-foot">
          <span className="price">{formatPeso(product.price)}</span>
          <button className="add-btn" aria-label={`Quick add ${product.name}`} onClick={quickAdd} type="button">
            <Plus />
          </button>
        </div>
      </div>
    </button>
  );
}


