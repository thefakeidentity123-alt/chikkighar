'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { CONFIG } from '../data/chikkiData';
import {
  IconClock,
  IconMap,
  IconMapPin,
  IconNavigation,
  IconPhone,
  IconSatellite,
  IconTruck,
} from './Icons';

const NarolLeafletMap = dynamic(() => import('./NarolLeafletMap'), {
  ssr: false,
});

export default function StallMapSection() {
  const [mapMode, setMapMode] = useState('street');

  return (
    <section id="stall" className="stall-section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Offline Stall &amp; Same-Day Delivery</div>
          <h2 className="section-title">Visit Our Evening Stall in Narol, Ahmedabad</h2>
          <div className="luxury-divider">
            <span />
          </div>
        </div>

        <div className="stall-grid">
          <div className="stall-card">
            <div>
              <div className="stall-row-label">
                <IconMapPin size={14} /> Stall Address
              </div>
              <div className="stall-row-val" id="stallAddrDisplay">
                {CONFIG.stallAddress}
              </div>
            </div>
            <div>
              <div className="stall-row-label">
                <IconClock size={14} /> Evening Timings
              </div>
              <div className="stall-row-val">{CONFIG.stallHoursLabel}</div>
            </div>
            <div>
              <div className="stall-row-label">
                <IconTruck size={14} /> Ahmedabad Local Delivery
              </div>
              <div
                className="stall-row-val"
                style={{
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                }}
              >
                Same-day local parcel delivery within 2–4 hours.{' '}
                <strong style={{ color: 'var(--whatsapp-hover)' }}>
                  FREE above ₹{CONFIG.freeDeliveryMin}
                </strong>{' '}
                (₹{CONFIG.deliveryFee} flat below ₹{CONFIG.freeDeliveryMin}). Cash &amp; UPI accepted.
              </div>
            </div>

            <div className="sticker-strip">
              <img
                src={CONFIG.stickerPath}
                alt="Chikki Ghar Official Pack Label"
                className="sticker-thumb"
                width={72}
                height={72}
                loading="lazy"
              />
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--obsidian)', display: 'block' }}>
                  Look for the Gold &amp; Kraft Seal
                </strong>
                Batch-stamped 250g packs with instant WhatsApp Reorder QR.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={`tel:+${CONFIG.whatsappNumber}`}
                className="btn btn-ghost-dark btn-sm"
                id="callStallBtn"
              >
                <IconPhone size={16} />
                Tap to Call Stall
              </a>
              <a
                href={`https://maps.google.com/?q=${CONFIG.lat},${CONFIG.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
                id="gmapsBtn"
              >
                <IconNavigation size={16} />
                Google Maps Directions
              </a>
            </div>
          </div>

          <div className="map-shell">
            <div className="map-layer-toggle" role="group" aria-label="Map view mode">
              <button
                type="button"
                className={`map-mode-btn${mapMode === 'street' ? ' active' : ''}`}
                id="mapStreetBtn"
                onClick={() => setMapMode('street')}
              >
                <IconMap size={14} />
                Street
              </button>
              <button
                type="button"
                className={`map-mode-btn${mapMode === 'satellite' ? ' active' : ''}`}
                id="mapSatBtn"
                onClick={() => setMapMode('satellite')}
              >
                <IconSatellite size={14} />
                Satellite
              </button>
            </div>
            <NarolLeafletMap mode={mapMode} />
          </div>
        </div>
      </div>
    </section>
  );
}
