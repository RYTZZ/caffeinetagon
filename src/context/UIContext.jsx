import { createContext, useContext, useRef, useState } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [activeProductId, setActiveProductId] = useState(null);
  const [editingCartItem, setEditingCartItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });
  const toastTimer = useRef(null);

  function openProduct(id) {
    setEditingCartItem(null);
    setActiveProductId(id);
  }
  function openEditCartItem(cartItem) {
    setEditingCartItem(cartItem);
    setActiveProductId(cartItem.productId);
  }
  function closeProduct() {
    setActiveProductId(null);
    setEditingCartItem(null);
  }
  function openCart() {
    setCartOpen(true);
  }
  function closeCart() {
    setCartOpen(false);
  }
  function openCheckout() {
    setCartOpen(false);
    setCheckoutOpen(true);
  }
  function closeCheckout() {
    setCheckoutOpen(false);
  }
  function openConfirm() {
    setCheckoutOpen(false);
    setConfirmOpen(true);
  }
  function closeConfirm() {
    setConfirmOpen(false);
  }
  function toggleMobile() {
    setMobileOpen((v) => !v);
  }
  function closeMobile() {
    setMobileOpen(false);
  }
  function closeAllOverlays() {
    setCartOpen(false);
    setActiveProductId(null);
    setEditingCartItem(null);
  }
  function showToast(message) {
    setToast({ show: true, message });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast({ show: false, message }), 2400);
  }

  const value = {
    activeProductId,
    editingCartItem,
    openProduct,
    openEditCartItem,
    closeProduct,
    cartOpen,
    openCart,
    closeCart,
    checkoutOpen,
    openCheckout,
    closeCheckout,
    confirmOpen,
    openConfirm,
    closeConfirm,
    mobileOpen,
    toggleMobile,
    closeMobile,
    closeAllOverlays,
    toast,
    showToast
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within a UIProvider');
  return ctx;
}
