import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { useUI } from '../../context/UIContext.jsx';
import { formatPeso } from '../../utils/format.js';

export default function ConfirmScreen({ order }) {
  const { confirmOpen, closeConfirm } = useUI();
  const wrapRef = useRef(null);

  // Reset animation when screen opens
  useEffect(() => {
    if (confirmOpen && wrapRef.current) {
      wrapRef.current.classList.remove('confirm-entrance');
      void wrapRef.current.offsetWidth; // reflow
      wrapRef.current.classList.add('confirm-entrance');
    }
  }, [confirmOpen]);

  return (
    <div className={`flow-screen ${confirmOpen ? 'show' : ''}`}>
      <div className="flow-top">
        <div className="flow-top-inner">
          <span className="flow-top-brand">CAFFEINE-TAGON</span>
          <div className="flow-steps">
            CART → CHECKOUT → <b>CONFIRMED</b>
          </div>
          <button className="close-x flow-close" onClick={closeConfirm} aria-label="Close confirmation">
            <span style={{ fontSize: 20, lineHeight: 1 }}>&times;</span>
          </button>
        </div>
      </div>
      <div className="flow-body flow-body-confirm">
        {order && (
          <div className="confirm-wrap confirm-entrance" ref={wrapRef}>

            {/* Animated check mark */}
            <div className="confirm-mark-anim">
              <div className="confirm-mark-pentagon">
                <svg className="confirm-checkmark-svg" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle className="confirm-check-circle" cx="26" cy="26" r="25" fill="none" />
                  <path className="confirm-check-path" d="M14 27l8 8 16-16" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <h2 className="confirm-title">Order Confirmed! ☕</h2>
            <p className="confirm-subtitle">
              Thank you, {order.form.name.split(' ')[0] || 'friend'}. Your order has been received and is being prepared.
            </p>

            <div className="order-num">Order #{order.number}</div>

            <div className="confirm-box">
              <div className="summary-line">
                <span>Customer</span>
                <span>{order.form.name}</span>
              </div>
              {order.form.phone && (
                <div className="summary-line">
                  <span>Contact</span>
                  <span>{order.form.phone}</span>
                </div>
              )}
              <div className="summary-line">
                <span>Order Type</span>
                <span>{order.form.orderType}</span>
              </div>
              <div className="summary-line">
                <span>Payment</span>
                <span>{order.form.payment}</span>
              </div>
              <div className="summary-line">
                <span>Status</span>
                <span className="status-badge">Preparing ☕</span>
              </div>
            </div>

            {/* Order Items */}
            {order.items && order.items.length > 0 && (
              <div className="confirm-box">
                <div className="confirm-box-title">Your Order</div>
                {order.items.map((item) => {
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
                        <span className="sli-name">{item.productName} × {item.qty}</span>
                        {optsList.length > 0 && (
                          <span className="sli-opts">{optsList.join(' · ')}</span>
                        )}
                      </div>
                      <span className="sli-price">{formatPeso(item.lineTotal)}</span>
                    </div>
                  );
                })}
                <div className="summary-line total" style={{ marginTop: 10 }}>
                  <span>Total</span>
                  <span>{formatPeso(order.total)}</span>
                </div>
              </div>
            )}

            {!order.items && (
              <div className="confirm-box">
                <div className="summary-line total">
                  <span>Total</span>
                  <span>{formatPeso(order.total)}</span>
                </div>
              </div>
            )}

            <div className="confirm-ctas">
              <a href="#home" className="btn btn-outline" onClick={closeConfirm}>
                <span>Back to Home</span>
              </a>
              <a href="#menu" className="btn btn-primary" onClick={closeConfirm}>
                <span>Continue Shopping</span>
              </a>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
