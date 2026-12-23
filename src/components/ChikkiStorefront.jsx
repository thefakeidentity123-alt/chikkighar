'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_ITEMS, PRODUCTS, TRUST_ITEMS } from '../data/chikkiData';
import Header from './Header';
import HeroDiorama from './HeroDiorama';
import { IconAward, IconLeaf, IconShieldCheck, IconTruck } from './Icons';
import MenuSection from './MenuSection';

const TRUST_ICONS = [IconLeaf, IconShieldCheck, IconAward, IconTruck];
import GiftingSection from './GiftingSection';
import StallMapSection from './StallMapSection';
import Footer from './Footer';
import OrderDialog from './OrderDialog';

function createInitialCart() {
  const initial = {};
  ALL_ITEMS.forEach((item) => {
    initial[item.id] = 0;
  });
  return initial;
}

export default function ChikkiStorefront({ craftSlot }) {
  const [cart, setCart] = useState(createInitialCart);
  const [activeFlavorIdx, setActiveFlavorIdx] = useState(0);
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    quickItem: null,
  });
  const [toast, setToast] = useState({ message: 'Done!', visible: false });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast({ message: msg, visible: true });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2100);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleUpdateQty = useCallback((id, delta) => {
    setCart((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  }, []);

  const handleAddFromHero = useCallback(
    (product) => {
      setCart((prev) => ({
        ...prev,
        [product.id]: (prev[product.id] || 0) + 1,
      }));
      showToast(`Added ${product.short} (₹${product.price}) to Cart`);
    },
    [showToast]
  );

  const handleInspectInHero = useCallback(
    (idx) => {
      setActiveFlavorIdx(idx);
      const topEl = document.getElementById('top');
      if (topEl) topEl.scrollIntoView({ behavior: 'smooth' });
      showToast(`${PRODUCTS[idx].short} loaded in 3D Showcase`);
    },
    [showToast]
  );

  const handleOpenQuickOrder = useCallback((item) => {
    setDialogState({ isOpen: true, quickItem: item });
  }, []);

  const handleOpenCartDialog = useCallback(() => {
    setDialogState({ isOpen: true, quickItem: null });
  }, []);

  const handleCloseDialog = useCallback(() => {
    setDialogState({ isOpen: false, quickItem: null });
  }, []);

  return (
    <>
      <Header />

      <HeroDiorama
        activeFlavorIdx={activeFlavorIdx}
        onSelectFlavor={setActiveFlavorIdx}
        onQuickOrder={handleOpenQuickOrder}
        onAddToCart={handleAddFromHero}
      />

      {/* Trust Ribbon */}
      <div className="trust-ribbon">
        <div className="container trust-grid">
          {TRUST_ITEMS.map((item, idx) => {
            const TrustIcon = TRUST_ICONS[idx] || IconShieldCheck;
            return (
              <div className="trust-cell" key={item}>
                <TrustIcon size={16} className="trust-icon" /> {item}
              </div>
            );
          })}
        </div>
      </div>

      <MenuSection
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onInspectInHero={handleInspectInHero}
        onQuickOrder={handleOpenQuickOrder}
      />

      <GiftingSection
        comboQty={cart.uttarayan_combo || 0}
        onUpdateQty={handleUpdateQty}
        onQuickOrder={handleOpenQuickOrder}
      />

      {craftSlot}

      <StallMapSection />

      <Footer />

      <OrderDialog
        cart={cart}
        isOpen={dialogState.isOpen}
        quickItem={dialogState.quickItem}
        onOpenCartDialog={handleOpenCartDialog}
        onCloseDialog={handleCloseDialog}
        onToast={showToast}
      />

      <div
        className={`toast${toast.visible ? ' show' : ''}`}
        id="toastEl"
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </>
  );
}
