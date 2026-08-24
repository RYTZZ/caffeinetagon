import { createContext, useContext, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [orderCounter, setOrderCounter] = useState(1);

  function findProduct(productId) {
    return PRODUCTS.find((p) => p.id === productId);
  }

  function addItem({ productId, size, selectedOptions, notes, qty }) {
    setItems((prev) => [
      ...prev,
      {
        cartId: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        productId,
        size,
        selectedOptions: selectedOptions || {},
        notes: notes || '',
        qty: qty || 1
      }
    ]);
  }

  function updateItem(cartId, { size, selectedOptions, notes, qty }) {
    setItems((prev) =>
      prev.map((item) =>
        item.cartId === cartId
          ? {
              ...item,
              size: size !== undefined ? size : item.size,
              selectedOptions: selectedOptions !== undefined ? selectedOptions : item.selectedOptions,
              notes: notes !== undefined ? notes : item.notes,
              qty: qty !== undefined ? qty : item.qty
            }
          : item
      )
    );
  }

  function changeQty(cartId, delta) {
    setItems((prev) =>
      prev.map((item) =>
        item.cartId === cartId ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }

  function removeItem(cartId) {
    setItems((prev) => prev.filter((item) => item.cartId !== cartId));
  }

  function clearCart() {
    setItems([]);
  }

  function nextOrderNumber() {
    const num = `CT-2026-${String(orderCounter).padStart(3, '0')}`;
    setOrderCounter((n) => n + 1);
    return num;
  }

  const lineTotal = (item) => (findProduct(item.productId)?.price ?? 0) * item.qty;
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + lineTotal(item), 0), [items]);
  const totalQty = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const value = {
    items,
    addItem,
    updateItem,
    changeQty,
    removeItem,
    clearCart,
    findProduct,
    lineTotal,
    subtotal,
    totalQty,
    nextOrderNumber
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
