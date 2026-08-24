import { useUI } from '../../context/UIContext.jsx';

export default function OverlayBackdrop() {
  const { cartOpen, activeProductId, closeAllOverlays } = useUI();
  const show = cartOpen || activeProductId;

  return <div className={`overlay-bg ${show ? 'show' : ''}`} onClick={closeAllOverlays} />;
}
