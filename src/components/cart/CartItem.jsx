import { Edit2, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { formatPeso } from '../../utils/format.js';

export default function CartItem({ item }) {
  const { findProduct, changeQty, removeItem, lineTotal } = useCart();
  const { openEditCartItem } = useUI();
  const product = findProduct(item.productId);
  if (!product) return null;

  // Build summary string of options
  const optionList = [];
  if (item.size) optionList.push(item.size);
  if (item.selectedOptions) {
    Object.values(item.selectedOptions).forEach((val) => {
      if (Array.isArray(val)) {
        optionList.push(...val);
      } else if (val) {
        optionList.push(val);
      }
    });
  }
  const optsSummary = optionList.filter(Boolean).join(' · ');

  return (
    <div className="cart-item">
      <img src={product.img} alt={product.name} />
      <div className="ci-body">
        <div className="ci-top">
          <h5>{product.name}</h5>
        </div>
        <div className="ci-opts">
          {optsSummary || 'Standard'}
          {item.notes ? ` · Note: ${item.notes}` : ''}
        </div>
        <div className="ci-foot">
          <div className="qty-ctrl">
            <button onClick={() => changeQty(item.cartId, -1)} aria-label="Decrease quantity">
              <Minus />
            </button>
            <span>{item.qty}</span>
            <button onClick={() => changeQty(item.cartId, 1)} aria-label="Increase quantity">
              <Plus />
            </button>
          </div>
          <span className="ci-price">{formatPeso(lineTotal(item))}</span>
        </div>
        <div className="ci-actions">
          <button className="ci-action-btn ci-edit" onClick={() => openEditCartItem(item)}>
            <Edit2 />
            Edit
          </button>
          <button className="ci-action-btn ci-remove" onClick={() => removeItem(item.cartId)}>
            <Trash2 />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

