'use client';

import { COMBO, CONFIG } from '../data/chikkiData';
import {
  IconBrandWhatsapp,
  IconCheck,
  IconMinus,
  IconPlus,
  IconSparkles,
} from './Icons';

export default function GiftingSection({
  comboQty,
  onUpdateQty,
  onQuickOrder,
}) {
  function handleBulkInquiry() {
    const txt = `Namaste Chikki Ghar! 🙏\n“${CONFIG.slogan}”\nI want bulk gifting rates for 20+ boxes in Ahmedabad.`;
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(txt)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <section id="gifting" className="gifting-section">
      <div className="container">
        <div className="slogan-monument">
          <h3>“{CONFIG.slogan}”</h3>
          <p>
            Elevate any winter gift with our matte-black &amp; antique-gold festive sleeve — designed for Makar Sankranti family visits, residential societies, and corporate gifting across Ahmedabad.
          </p>
        </div>

        <div className="gifting-grid">
          <div className="combo-luxury-card">
            <div>
              <span className="combo-pill">Save ₹{COMBO.savings} • Most Gifted</span>
              <h3 style={{ marginTop: '14px' }}>{COMBO.title}</h3>
              <p
                style={{
                  color: 'rgba(250,246,239,0.78)',
                  margin: '8px 0 16px',
                  fontSize: '0.93rem',
                }}
              >
                Three full 250g sealed packs curated for terrace kite-flying mornings and family sharing.
              </p>
              <ul className="combo-bullets">
                {COMBO.bullets.map((bullet) => (
                  <li key={bullet}>
                    <IconSparkles size={15} className="combo-bullet-icon" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="combo-foot">
              <div className="combo-price">
                <strong>₹{COMBO.price}</strong>
                <del>₹{COMBO.originalPrice}</del>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <div className="combo-stepper">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease combo"
                    onClick={() => onUpdateQty(COMBO.id, -1)}
                  >
                    <IconMinus size={16} />
                  </button>
                  <span className="qty-num" id="qty-uttarayan_combo">
                    {comboQty}
                  </span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase combo"
                    onClick={() => onUpdateQty(COMBO.id, 1)}
                  >
                    <IconPlus size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-wa btn-sm"
                  id="comboDirectWaBtn"
                  onClick={() => onQuickOrder(COMBO)}
                >
                  <IconBrandWhatsapp size={17} />
                  1-Click WhatsApp
                </button>
              </div>
            </div>
          </div>

          <div className="bulk-luxury-card">
            <div>
              <div className="eyebrow">Corporate &amp; Society Orders</div>
              <h3>Bulk Gift Boxes (20+ Packs)</h3>
              <p style={{ margin: '10px 0 16px' }}>
                Flat <strong>15% bulk privilege</strong> for Ahmedabad offices, factories, and societies — finished with our <em>“{CONFIG.slogan}”</em> festive sleeve.
              </p>
              <ul className="bulk-list">
                <li>
                  <IconCheck size={16} className="bulk-check-icon" />
                  Assorted 250g / 500g curated gift sets
                </li>
                <li>
                  <IconCheck size={16} className="bulk-check-icon" />
                  Freshly batch-stamped within 24 hours
                </li>
                <li>
                  <IconCheck size={16} className="bulk-check-icon" />
                  Free direct Ahmedabad delivery
                </li>
              </ul>
            </div>
            <button
              type="button"
              className="btn btn-ghost-dark"
              id="bulkWaBtn"
              onClick={handleBulkInquiry}
            >
              <IconBrandWhatsapp size={18} />
              Request 20+ Box Rate on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
