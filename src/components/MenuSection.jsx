'use client';

import { useEffect, useState } from 'react';
import { FLAVOR_FILTERS, PRODUCTS } from '../data/chikkiData';
import { IconArrowUp, IconBrandWhatsapp, IconMinus, IconPlus } from './Icons';

const VALID_FILTERS = ['all', 'peanut', 'sesame', 'luxury'];

export default function MenuSection({
  cart,
  onUpdateQty,
  onInspectInHero,
  onQuickOrder,
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const f = params.get('flavor');
      if (f && VALID_FILTERS.includes(f)) {
        setActiveFilter(f);
      }
    } catch {
      // Ignore invalid URL environments
    }
  }, []);

  function handleFilterChange(val) {
    setActiveFilter(val);
    try {
      const url = new URL(window.location.href);
      if (val === 'all') url.searchParams.delete('flavor');
      else url.searchParams.set('flavor', val);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors
    }
  }

  function handleCardPointerMove(e) {
    if (e.pointerType === 'touch') return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.transform = `rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
    card.style.setProperty('--mx', `${Math.round(x * 100)}%`);
    card.style.setProperty('--my', `${Math.round(y * 100)}%`);
  }

  function handleCardPointerLeave(e) {
    e.currentTarget.style.transform = '';
  }

  const list =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section id="menu">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Signature Winter Collection</div>
          <h2 className="section-title">Click Any Chikki for Instant WhatsApp Order</h2>
          <p className="section-sub">
            Every pack is moisture-locked in 250g small batches. Order any single flavor in one tap or combine packs for free Ahmedabad delivery above ₹499.
          </p>
          <div className="luxury-divider">
            <span />
          </div>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter Chikki Collection">
          {FLAVOR_FILTERS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className={`filter-chip${activeFilter === chip.id ? ' active' : ''}`}
              onClick={() => handleFilterChange(chip.id)}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="menu-grid" id="menuGrid">
          {list.map((p) => {
            const idx = PRODUCTS.findIndex((x) => x.id === p.id);
            return (
              <article
                key={p.id}
                className="sku-card"
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <div className="sku-sheen" />
                <div
                  className="sku-stage"
                  onClick={() => onInspectInHero(idx)}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className="sku-cutout"
                    loading="lazy"
                    width={420}
                    height={420}
                  />
                  <span className="sku-badge">{p.badge}</span>
                  <span className="sku-weight">{p.weight}</span>
                  <button
                    type="button"
                    className="sku-inspect-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                    onInspectInHero(idx);
                    }}
                  >
                    View in 3D Hero ↑
                  </button>
                </div>
                <div className="sku-content">
                  <h3 className="sku-name">{p.name}</h3>
                  <p className="sku-desc">{p.desc}</p>
                  <div className="sku-price-bar">
                    <div className="sku-price">
                      ₹{p.price} <small>/ {p.weight}</small>
                    </div>
                    <div className="qty-stepper">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Remove one ${p.name}`}
                        onClick={() => onUpdateQty(p.id, -1)}
                      >
                        <IconMinus size={16} />
                        −
                      </button>
                      <span className="qty-num" id={`qty-${p.id}`}>
                        {cart[p.id] || 0}
                      </span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Add one ${p.name}`}
                        onClick={() => onUpdateQty(p.id, 1)}
                      >
                        <IconPlus size={16} />
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="wa-direct-btn"
                    onClick={() => onQuickOrder(p)}
                  >
                    <IconBrandWhatsapp size={17} />
                    1-Click Order on WhatsApp
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
