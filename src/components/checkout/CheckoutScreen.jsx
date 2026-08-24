import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';
import { formatPeso } from '../../utils/format.js';

const ORDER_TYPES = [
  { id: 'Pick Up', label: 'Pick Up', desc: 'Ready at the counter' },
  { id: 'Dine In', label: 'Dine In', desc: 'Served at your table' },
  { id: 'Delivery', label: 'Delivery', desc: 'Within Sorsogon area' }
];

const PAYMENT_METHODS = [
  { id: 'Cash on Pickup', label: 'Cash', desc: 'Pay on pickup / arrival' },
  { id: 'GCash', label: 'GCash', desc: 'Scan to pay' },
  { id: 'Card', label: 'Card', desc: 'Debit / Credit' }
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  orderType: 'Pick Up',
  payment: 'Cash on Pickup',
  notes: ''
};

export default function CheckoutScreen({ onPlaceOrder }) {
  const { items, subtotal, findProduct, lineTotal } = useCart();
  const { checkoutOpen, closeCheckout, openCart, showToast } = useUI();
  const [form, setForm] = useState(initialForm);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function backToCart() {
    closeCheckout();
    openCart();
  }

  function handlePlaceOrder() {
    if (!form.name.trim() || !form.phone.trim()) {
      showToast('Please provide your name and contact number');
      return;
    }
    onPlaceOrder(form);
    setForm(initialForm);
  }

  return (
    <div className={`flow-screen ${checkoutOpen ? 'show' : ''}`}>
      <div className="flow-top">
        <div className="flow-top-inner">
          <button className="flow-back" onClick={backToCart} aria-label="Back to cart">
            <ArrowLeft />
            <span>Back to Cart</span>
          </button>
          <div className="flow-steps">
            CART → <b>CHECKOUT</b> → CONFIRMATION
          </div>
          <button className="close-x flow-close" onClick={closeCheckout} aria-label="Close checkout">
            <span style={{ fontSize: 20, lineHeight: 1 }}>&times;</span>
          </button>
        </div>
      </div>

      <div className="flow-body checkout-layout">
        <div className="checkout-main">
          <h2 style={{ marginBottom: 4 }}>Checkout</h2>
          <p style={{ color: 'var(--mocha)', marginBottom: 24 }}>Almost there — just a few details for your order.</p>

          <div className="section-title-sm">1. Customer Information</div>
          <div className="field-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Juan Dela Cruz"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
            />
          </div>
          <div className="field-row">
            <div className="field-group">
              <label>Contact Number *</label>
              <input
                type="tel"
                placeholder="09xx xxx xxxx"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label>Email (Optional)</label>
              <input
                type="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>
          </div>

          <div className="section-title-sm">2. Order Type</div>
          <div className="option-tiles">
            {ORDER_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tile ${form.orderType === t.id ? 'active' : ''}`}
                onClick={() => updateField('orderType', t.id)}
              >
                <b>{t.label}</b>
                <span>{t.desc}</span>
              </button>
            ))}
          </div>

          <div className="section-title-sm">3. Payment Method</div>
          <div className="option-tiles">
            {PAYMENT_METHODS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`tile ${form.payment === p.id ? 'active' : ''}`}
                onClick={() => updateField('payment', p.id)}
              >
                <b>{p.label}</b>
                <span>{p.desc}</span>
              </button>
            ))}
          </div>

          <div className="section-title-sm">4. Order Notes &amp; Requests</div>
          <div className="field-group">
            <textarea
              placeholder="Anything else we should know? (e.g. cutlery, specific pickup time)"
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
            />
          </div>
        </div>

        <div className="checkout-sidebar">
          <div className="summary-box sticky-summary">
            <div className="section-title-sm" style={{ marginTop: 0 }}>Order Summary</div>
            <div className="summary-items">
              {items.map((item) => {
                const product = findProduct(item.productId);
                const optsList = [];
                if (item.size) optsList.push(item.size);
                if (item.selectedOptions) {
                  Object.values(item.selectedOptions).forEach((v) => {
                    if (Array.isArray(v)) optsList.push(...v);
                    else if (v) optsList.push(v);
                  });
                }
                return (
                  <div className="summary-line-item" key={item.cartId}>
                    <div className="sli-info">
                      <span className="sli-name">{product?.name || 'Item'} × {item.qty}</span>
                      <span className="sli-opts">{optsList.join(' · ')}</span>
                    </div>
                    <span className="sli-price">{formatPeso(lineTotal(item))}</span>
                  </div>
                );
              })}
            </div>
            <div className="summary-line">
              <span>Subtotal</span>
              <span>{formatPeso(subtotal)}</span>
            </div>
            <div className="summary-line total">
              <span>Total</span>
              <span>{formatPeso(subtotal)}</span>
            </div>
            <p className="prototype-disclaimer">
              <i>Front-end prototype — live API &amp; payment gateway ready.</i>
            </p>
            <button className="btn btn-primary btn-place-order" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

