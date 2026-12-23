'use client';

import { useEffect, useRef, useState } from 'react';
import { ALL_ITEMS, CONFIG } from '../data/chikkiData';
import {
  IconArrowRight,
  IconBrandWhatsapp,
  IconCopy,
  IconSparkles,
  IconX,
} from './Icons';

function computeTotals(cart, singleQuickItem, sleeve) {
  let count = 0;
  let subtotal = 0;
  const lines = [];

  if (singleQuickItem) {
    count = 1;
    subtotal = singleQuickItem.price;
    lines.push(
      `• ${singleQuickItem.name} (${singleQuickItem.weight}) × 1 = ₹${singleQuickItem.price}`
    );
  } else {
    ALL_ITEMS.forEach((item) => {
      const q = cart[item.id] || 0;
      if (q > 0) {
        count += q;
        subtotal += q * item.price;
        lines.push(`• ${item.name} × ${q} = ₹${q * item.price}`);
      }
    });
  }

  const sleeveCost = count > 0 && sleeve ? CONFIG.sleeveFee : 0;
  const freeDel = subtotal >= CONFIG.freeDeliveryMin;
  const delCost = count === 0 ? 0 : freeDel ? 0 : CONFIG.deliveryFee;
  const total = subtotal + sleeveCost + delCost;
  return { count, subtotal, sleeveCost, freeDel, delCost, total, lines };
}

export default function OrderDialog({
  cart,
  isOpen,
  quickItem,
  onOpenCartDialog,
  onCloseDialog,
  onToast,
}) {
  const [buyerName, setBuyerName] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [sleeve, setSleeve] = useState(false);
  const [buyerNote, setBuyerNote] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (isOpen) {
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', 'open');
      }
    } else if (dlg.open || dlg.hasAttribute('open')) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
  }, [isOpen]);

  const cartSummary = computeTotals(cart, null, false);
  const dialogTotals = computeTotals(cart, quickItem, sleeve);

  const message = (() => {
    const { subtotal, sleeveCost, freeDel, delCost, total, lines } =
      dialogTotals;
    const name = buyerName.trim();
    const addr = buyerAddress.trim();
    const note = buyerNote.trim();

    let msg = `Namaste Chikki Ghar! 🙏\n“${CONFIG.slogan}”\n\nI'd like to order:\n\n`;
    msg += `${lines.join('\n')}\n\n`;
    msg += `Subtotal: ₹${subtotal}\n`;
    if (sleeve) {
      msg += `Gold Festive Sleeve: ₹${sleeveCost}\n`;
      if (note) msg += `Gift Note: "${note}"\n`;
    }
    msg += `Delivery: ${freeDel ? `FREE (Above ₹${CONFIG.freeDeliveryMin})` : `₹${delCost}`}\n`;
    msg += `*Total Payable: ₹${total}*\n\n`;
    if (name) msg += `Name: ${name}\n`;
    msg += `Delivery Address (Ahmedabad): ${addr || '[Please type your society/area here]'}`;
    return msg;
  })();

  const waHref = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onToast('Order text copied!');
    } catch {
      // Ignore copy failure
    }
    document.body.removeChild(ta);
  }

  function handleCopyOrder() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(message)
        .then(() => onToast('Order text copied!'))
        .catch(() => fallbackCopy(message));
    } else {
      fallbackCopy(message);
    }
  }

  return (
    <>
      {/* Floating Multi-Pack Checkout Bar */}
      <div
        className={`checkout-bar${cartSummary.count > 0 ? ' visible' : ''}`}
        id="checkoutBar"
        role="region"
        aria-label="Cart Summary"
      >
        <div className="checkout-inner">
          <div>
            <div className="checkout-total" id="barTotal">
              {cartSummary.count}{' '}
              {cartSummary.count === 1 ? 'pack' : 'packs'} • ₹
              {cartSummary.subtotal}
            </div>
            <div className="checkout-sub" id="barHint">
              {cartSummary.freeDel ? (
                <>
                  <IconSparkles size={14} /> FREE same-day Ahmedabad delivery unlocked!
                </>
              ) : (
                `Add ₹${CONFIG.freeDeliveryMin - cartSummary.subtotal} more for FREE Ahmedabad delivery`
              )}
            </div>
          </div>
          <button
            type="button"
            className="btn btn-wa btn-sm"
            id="openCartDialogBtn"
            onClick={onOpenCartDialog}
          >
            <IconBrandWhatsapp size={18} />
            Send Order on WhatsApp
            <IconArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Zero-Dependency Native <dialog> for Frictionless WhatsApp Checkout */}
      <dialog
        id="orderDialog"
        ref={dialogRef}
        aria-labelledby="dialogHeading"
        onCancel={(e) => {
          e.preventDefault();
          onCloseDialog();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) onCloseDialog();
        }}
      >
        <div className="dialog-head">
          <h3 id="dialogHeading">
            {quickItem
              ? `1-Click Order: ${quickItem.short}`
              : 'Confirm WhatsApp Order'}
          </h3>
          <button
            type="button"
            className="dialog-close"
            id="closeDialogBtn"
            aria-label="Close"
            onClick={onCloseDialog}
          >
            <IconX size={20} />
          </button>
        </div>

        <div className="field-group">
          <label htmlFor="buyerName">Full Name (Optional)</label>
          <input
            type="text"
            id="buyerName"
            autoComplete="name"
            placeholder="e.g. Rajesh Patel"
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="buyerAddress">
            Ahmedabad Delivery Address / Society
          </label>
          <textarea
            id="buyerAddress"
            rows={2}
            autoComplete="street-address"
            placeholder="e.g. B-204, Shivam Residency, Narol, Ahmedabad"
            value={buyerAddress}
            onChange={(e) => setBuyerAddress(e.target.value)}
          />
        </div>

        <label className="sleeve-opt">
          <input
            type="checkbox"
            id="sleeveToggle"
            checked={sleeve}
            onChange={(e) => setSleeve(e.target.checked)}
          />
          <span>
            Add Gold Festive Sleeve “{CONFIG.slogan}” (+₹{CONFIG.sleeveFee})
          </span>
        </label>

        {sleeve && (
          <div className="field-group" id="noteGroup">
            <label htmlFor="buyerNote">Personal Gift Note (Optional)</label>
            <input
              type="text"
              id="buyerNote"
              placeholder="e.g. Happy Uttarayan from Patel Family!"
              value={buyerNote}
              onChange={(e) => setBuyerNote(e.target.value)}
            />
          </div>
        )}

        <div className="field-group">
          <label>WhatsApp Order Preview</label>
          <div className="wa-msg-box" id="waPreviewBox">
            {message}
          </div>
        </div>

        <div className="dialog-actions">
          <button
            type="button"
            className="btn btn-ghost-dark btn-sm"
            id="copyOrderBtn"
            onClick={handleCopyOrder}
          >
            <IconCopy size={16} />
            Copy Text
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm"
            id="launchWaLink"
          >
            <IconBrandWhatsapp size={18} />
            Open WhatsApp
          </a>
        </div>
      </dialog>
    </>
  );
}
