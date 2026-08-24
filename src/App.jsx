import { useEffect, useState } from 'react';
import Header from './components/layout/Header.jsx';
import MobileDrawer from './components/layout/MobileDrawer.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/layout/ScrollProgress.jsx';
import Hero from './components/sections/Hero.jsx';
import Popular from './components/sections/Popular.jsx';
import About from './components/sections/About.jsx';
import MissionVision from './components/sections/MissionVision.jsx';
import Menu from './components/sections/Menu.jsx';
import SignatureFive from './components/sections/SignatureFive.jsx';
import Gallery from './components/sections/Gallery.jsx';
import Reviews from './components/sections/Reviews.jsx';
import Visit from './components/sections/Visit.jsx';
import Social from './components/sections/Social.jsx';
import ProductModal from './components/product/ProductModal.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import CheckoutScreen from './components/checkout/CheckoutScreen.jsx';
import ConfirmScreen from './components/checkout/ConfirmScreen.jsx';
import Toast from './components/ui/Toast.jsx';
import OverlayBackdrop from './components/ui/OverlayBackdrop.jsx';
import { useCart } from './context/CartContext.jsx';
import { useUI } from './context/UIContext.jsx';
import { useScrollReveal } from './hooks/useScrollReveal.js';

export default function App() {
  const { items, subtotal, clearCart, nextOrderNumber, findProduct } = useCart();
  const { openConfirm, closeAllOverlays } = useUI();
  const [lastOrder, setLastOrder] = useState(null);

  // Initialize luxury scroll reveal observer
  useScrollReveal();

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') closeAllOverlays();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAllOverlays]);

  function handlePlaceOrder(form) {
    const snapshot = items.map((item) => {
      const product = findProduct(item.productId);
      return {
        ...item,
        productName: product?.name || 'Item',
        lineTotal: (product?.price ?? 0) * item.qty
      };
    });
    setLastOrder({ form, items: snapshot, number: nextOrderNumber(), total: subtotal });
    clearCart();
    openConfirm();
  }

  return (
    <>
      <ScrollProgress />
      <Header />
      <MobileDrawer />
      <main>
        <Hero />
        <Popular />
        <About />
        <MissionVision />
        <Menu />
        <SignatureFive />
        <Gallery />
        <Reviews />
        <Visit />
        <Social />
      </main>
      <Footer />

      <OverlayBackdrop />
      <CartDrawer />
      <ProductModal />
      <CheckoutScreen onPlaceOrder={handlePlaceOrder} />
      <ConfirmScreen order={lastOrder} />
      <Toast />
    </>
  );
}

