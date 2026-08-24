import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../../data/products.js';
import { formatPeso } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import { useUI } from '../../context/UIContext.jsx';

export default function ProductModal() {
  const { activeProductId, editingCartItem, closeProduct, showToast, openCart, openCheckout } = useUI();
  const { addItem, updateItem } = useCart();
  const product = PRODUCTS.find((p) => p.id === activeProductId) ?? null;

  const [size, setSize] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [notes, setNotes] = useState('');
  const [qty, setQty] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (product) {
      if (editingCartItem && editingCartItem.productId === product.id) {
        setSize(editingCartItem.size || product.sizes[0]);
        setSelectedOptions(editingCartItem.selectedOptions || {});
        setNotes(editingCartItem.notes || '');
        setQty(editingCartItem.qty || 1);
      } else {
        setSize(product.sizes ? product.sizes[0] : 'Standard');
        const defaults = {};
        if (product.optionGroups) {
          Object.entries(product.optionGroups).forEach(([key, grp]) => {
            defaults[key] = grp.default;
          });
        }
        setSelectedOptions(defaults);
        setNotes('');
        setQty(1);
      }
      setIsAdding(false);
    }
  }, [product, editingCartItem]);

  function handleSingleChoice(groupKey, optVal) {
    setSelectedOptions((prev) => ({ ...prev, [groupKey]: optVal }));
  }

  function handleMultiChoice(groupKey, optVal) {
    setSelectedOptions((prev) => {
      const currentList = Array.isArray(prev[groupKey]) ? prev[groupKey] : [];
      const updated = currentList.includes(optVal)
        ? currentList.filter((item) => item !== optVal)
        : [...currentList, optVal];
      return { ...prev, [groupKey]: updated };
    });
  }

  function handleSave(goToCheckoutAfter = false) {
    setIsAdding(true);
    setTimeout(() => {
      if (editingCartItem) {
        updateItem(editingCartItem.cartId, { size, selectedOptions, notes, qty });
        showToast(`Updated ${product.name} in cart`);
      } else {
        addItem({ productId: product.id, size, selectedOptions, notes, qty });
        showToast(`${product.name} added to cart`);
      }

      closeProduct();
      setIsAdding(false);

      if (goToCheckoutAfter) {
        openCart();
        openCheckout();
      } else {
        openCart();
      }
    }, 400);
  }

  return (
    <div className={`product-modal ${product ? 'show' : ''}`}>
      {product && (
        <>
          <div className="pm-img">
            <button className="pm-close" onClick={closeProduct} aria-label="Close product view">
              <X />
            </button>
            <img src={product.img} alt={product.name} />
          </div>
          <div className="pm-body">
            <div className="eyebrow">{CATEGORIES.find((c) => c.id === product.category)?.label}</div>
            <h3>{product.name}</h3>
            <div className="pm-price">{formatPeso(product.price * qty)}</div>
            <p className="pm-desc">{product.desc}</p>

            {product.flavorProfile && (
              <div className="pm-block flavor-box">
                <h6>Flavor Profile</h6>
                <p className="pm-flavor">{product.flavorProfile}</p>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="pm-block">
                <h6>Size</h6>
                <div className="pm-tags">
                  {product.sizes.map((s) => (
                    <span
                      key={s}
                      className={`pm-tag selectable ${size === s ? 'active' : ''}`}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.optionGroups &&
              Object.entries(product.optionGroups).map(([groupKey, group]) => {
                const isMulti = Array.isArray(group.default);
                const currentValue = selectedOptions[groupKey] ?? group.default;
                return (
                  <div className="pm-block" key={groupKey}>
                    <h6>{group.label}</h6>
                    <div className="pm-tags">
                      {group.options.map((opt) => {
                        const isSelected = isMulti
                          ? Array.isArray(currentValue) && currentValue.includes(opt)
                          : currentValue === opt;
                        return (
                          <span
                            key={opt}
                            className={`pm-tag selectable ${isSelected ? 'active' : ''}`}
                            onClick={() =>
                              isMulti ? handleMultiChoice(groupKey, opt) : handleSingleChoice(groupKey, opt)
                            }
                          >
                            {opt}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            <div className="pm-block">
              <h6>Special Instructions</h6>
              <textarea
                className="pm-textarea"
                placeholder="e.g. extra napkins, light ice..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="pm-block">
              <h6>Ingredients &amp; Dietary Information</h6>
              <div className="pm-note">
                <p style={{ marginBottom: 4 }}><b>Ingredients:</b> {product.ingredients}</p>
                <p style={{ marginBottom: 4 }}><b>Allergens:</b> {product.allergens}</p>
                {product.dietary && <p style={{ marginBottom: 4 }}><b>Dietary:</b> {product.dietary}</p>}
                <p style={{ marginBottom: 6 }}><b>Availability:</b> {product.availability}</p>
                <div className="allergen-disclaimer">
                  <i>* Please verify allergen information with the café before consumption.</i>
                </div>
              </div>
            </div>

            <div className="pm-foot">
              <div className="pm-qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                  <Plus />
                </button>
              </div>
              <button
                className={`btn btn-outline btn-add-anim ${isAdding ? 'added' : ''}`}
                onClick={() => handleSave(false)}
                disabled={isAdding}
              >
                {isAdding ? (
                  <>
                    <Check className="icon-check" /> Added
                  </>
                ) : editingCartItem ? (
                  'Save Changes'
                ) : (
                  'Add to Cart'
                )}
              </button>
              <button className="btn btn-primary" onClick={() => handleSave(true)} disabled={isAdding}>
                Order Now
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

