'use client';

import { CONFIG } from '../data/chikkiData';
import { IconBrandWhatsapp } from './Icons';

export default function Footer() {
  function handleFooterWhatsApp(e) {
    e.preventDefault();
    const txt = `Namaste Chikki Ghar! 🙏 I'd like to check today's fresh chikki availability.`;
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(txt)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-logo-wrap brand-logo-wrap--lg">
              <img
                src={CONFIG.logoPath}
                alt="Chikki Ghar Logo"
                className="brand-logo"
                width={64}
                height={64}
                loading="lazy"
              />
            </span>
            <div>
              <strong
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  letterSpacing: '0.12em',
                  color: 'var(--gold-bright)',
                }}
              >
                {CONFIG.brandName}
              </strong>{' '}
              — {CONFIG.brandSubtitle}, Ahmedabad
              <br />
              <span
                style={{
                  color: 'var(--gold-bright)',
                  fontFamily: "var(--font-devanagari), 'Noto Sans Devanagari', sans-serif",
                }}
              >
                {CONFIG.slogan}
              </span>{' '}
              &nbsp;|&nbsp;{' '}
              <span>
                FSSAI Lic No: <span id="fssaiDisplay">{CONFIG.fssai}</span>
              </span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#top">3D Showcase</a>
            <a href="#menu">Collection</a>
            <a href="#gifting">Combos</a>
            <a href="#" id="footerWaBtn" onClick={handleFooterWhatsApp}>
              <IconBrandWhatsapp size={16} />
              WhatsApp Order
            </a>
          </div>
        </div>

        <div className="colophon">
          <span>
            © 2026–2027 Chikki Ghar, Ahmedabad. Small-Batch Pure Jaggery Craft.
          </span>
          <span>
            Crafted by{' '}
            <a
              href="https://nandlab.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              NAND Lab
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
