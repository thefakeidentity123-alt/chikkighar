'use client';

import { CONFIG } from '../data/chikkiData';
import { useIstStallStatus } from '../hooks/useIstStallStatus';
import { IconShoppingBag } from './Icons';

export default function Header() {
  const { isOpen, label } = useIstStallStatus();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link">
          <span className="brand-logo-wrap">
            <img
              src={CONFIG.logoPath}
              alt="Chikki Ghar Logo"
              className="brand-logo"
              width={50}
              height={50}
            />
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#top">Showcase</a>
          <a href="#menu">Collection</a>
          <a href="#gifting">Festive Combos</a>
          <a href="#stall">Stall &amp; Map</a>
        </nav>

        <div className="header-actions">
          <div className="ist-badge">
            <span className={`ist-dot${isOpen ? '' : ' closed'}`} id="istDot" />
            <span id="istText">{label}</span>
          </div>
          <a href="#menu" className="btn btn-wa btn-sm">
            <IconShoppingBag size={16} />
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
