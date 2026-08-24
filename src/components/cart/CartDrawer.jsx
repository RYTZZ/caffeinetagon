import { Coffee, X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { formatPeso } from '../../utils/format.js';
import CartItem from './CartItem.jsx';

export default function CartDrawer() {
  const { items, subtotal } = useCart();
  const { cartOpen, closeCart, openCheckout, showToast } = useUI();

  function handleCheckout() {
    if (items.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    openCheckout();
  }

  return (
    <div className={`cart-drawer ${cartOpen ? 'show' : ''}`}>
      <div className="drawer-head">
        <h3>Your Cart</h3>
        <button className="close-x" onClick={closeCart} aria-label="Close cart">
          <X />
        </button>
      </div>
      <div className="cart-items">
        {items.length === 0 ? (
          <div className="empty-state">
            <div className="mark">
              <Coffee />
            </div>
            <p>
              Your cart is empty.
              <br />
              Add something delicious from the menu.
            </p>
          </div>
        ) : (
          items.map((item) => <CartItem key={item.cartId} item={item} />)
        )}
      </div>
      <div className="drawer-foot">
        {items.length === 0 ? (
          <a href="#menu" className="btn btn-primary" onClick={closeCart} style={{ width: '100%', textAlign: 'center' }}>
            Browse Menu
          </a>
        ) : (
          <>
            <div className="dr-row">
              <span>Subtotal</span>
              <span>{formatPeso(subtotal)}</span>
            </div>
            <div className="dr-total">
              <span>Total</span>
              <span>{formatPeso(subtotal)}</span>
            </div>
            <button className="btn btn-primary" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <button className="btn btn-ghost" onClick={closeCart}>
              Continue Shopping
            </button>
          </>
        )}
      </div>
    </div>
  );
}
