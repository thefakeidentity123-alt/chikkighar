'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CONFIG, HERO_PROPS, PRODUCTS } from '../data/chikkiData';
import {
  IconArrowDown,
  IconBrandWhatsapp,
  IconPlus,
  IconSparkles,
  IconStar,
} from './Icons';

export default function HeroDiorama({
  activeFlavorIdx,
  onSelectFlavor,
  onQuickOrder,
  onAddToCart,
}) {
  const [displayIdx, setDisplayIdx] = useState(activeFlavorIdx);
  const [isSwitching, setIsSwitching] = useState(false);

  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const viewportRef = useRef(null);
  const sceneRef = useRef(null);

  const activeProduct = PRODUCTS[activeFlavorIdx] || PRODUCTS[0];
  const displayProduct = PRODUCTS[displayIdx] || PRODUCTS[0];

  // Smooth 170ms cutout transition whenever the active flavor changes
  useEffect(() => {
    if (activeFlavorIdx === displayIdx) return undefined;
    setIsSwitching(true);
    const timer = setTimeout(() => {
      setDisplayIdx(activeFlavorIdx);
      setIsSwitching(false);
    }, 170);
    return () => clearTimeout(timer);
  }, [activeFlavorIdx, displayIdx]);

  // 5-Layer inertial spring parallax + scroll tilt
  useEffect(() => {
    const viewport = viewportRef.current;
    const sceneEl = sceneRef.current;
    if (!viewport || !sceneEl) return undefined;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    function handlePointerMove(e) {
      if (e.pointerType === 'touch') return;
      const rect = viewport.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetY = nx * 13;
      targetX = -ny * 10;
    }

    function handlePointerLeave() {
      targetX = 0;
      targetY = 0;
    }

    viewport.addEventListener('pointermove', handlePointerMove);
    viewport.addEventListener('pointerleave', handlePointerLeave);

    function tick() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const scrollShift = Math.min(window.scrollY * 0.015, 8);
      sceneEl.style.transform = `rotateX(${(curX - scrollShift * 0.4).toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      viewport.removeEventListener('pointermove', handlePointerMove);
      viewport.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // Subtle Three.js 140-particle golden ambient dust overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return undefined;
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let renderer;
    let geo;
    let mat;
    let observer;
    let rafId = 0;
    let handleResize;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(hero.clientWidth, hero.clientHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        hero.clientWidth / Math.max(hero.clientHeight, 1),
        0.1,
        40
      );
      camera.position.z = 8;

      const count = 140;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        pos[i * 3] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }

      geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      mat = new THREE.PointsMaterial({
        color: 0xe8c972,
        size: 0.055,
        transparent: true,
        opacity: 0.55,
      });
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);

      let visible = true;
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(
          (entries) => {
            visible = entries[0].isIntersecting;
          },
          { threshold: 0.05 }
        );
        observer.observe(hero);
      }

      handleResize = () => {
        if (!hero) return;
        camera.aspect = hero.clientWidth / Math.max(hero.clientHeight, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(hero.clientWidth, hero.clientHeight, false);
      };
      window.addEventListener('resize', handleResize);

      const startMs = performance.now();
      const loop = (now) => {
        rafId = requestAnimationFrame(loop);
        if (!visible) return;
        const t = (now - startMs) * 0.001;
        pts.rotation.y = t * 0.025;
        pts.position.y = Math.sin(t * 0.45) * 0.22;
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(loop);
    } catch {
      // Graceful fallback if WebGL is unavailable
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
      if (geo) geo.dispose();
      if (mat) mat.dispose();
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <section className="hero-luxury" id="top" ref={heroRef}>
      <canvas id="ambientParticlesCanvas" ref={canvasRef} aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <div className="hero-motto-tag">
            <IconSparkles size={16} /> {CONFIG.slogan}
          </div>
          <h1 className="hero-title-hi">{CONFIG.heroHindiTitle}</h1>
          <p className="hero-title-en">{CONFIG.heroEnglishTitle}</p>
          <p className="hero-copy">
            Handcrafted small-batch peanut, roasted sesame &amp; luxury dry-fruit chikki in Narol, Ahmedabad.
            Move across the 3D showcase, pick your flavor, and order in one tap on WhatsApp.
          </p>

          <div className="flavor-selector-label">Switch Signature Flavor:</div>
          <div className="diorama-tabs" id="dioramaTabs">
            {PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`diorama-tab${idx === activeFlavorIdx ? ' active' : ''}`}
                onClick={() => onSelectFlavor(idx)}
              >
                {p.short} • ₹{p.price}
              </button>
            ))}
          </div>

          <div className="hero-ctas">
            <button
              type="button"
              className="btn btn-wa"
              id="heroDirectWaBtn"
              onClick={() => onQuickOrder(activeProduct)}
            >
              <IconBrandWhatsapp size={19} />
              1-Click Order on WhatsApp
            </button>
            <a href="#menu" className="btn btn-ghost-light">
              Explore Collection
              <IconArrowDown size={16} />
            </a>
          </div>

          <div className="hero-footnote">
            <span><IconStar size={14} /> 100% Pure Desi Gud</span>
            <span><IconStar size={14} /> Free Delivery Above ₹499</span>
            <span><IconStar size={14} /> Free Evening Tasting</span>
          </div>
        </div>

        {/* 5-Layer Real Transparent-Cutout 3D Photo Diorama */}
        <div className="diorama-viewport" id="dioramaViewport" ref={viewportRef}>
          <div className="diorama-scene" id="dioramaScene" ref={sceneRef}>
            <div className="tilt-hint">Move Cursor / Tilt to Feel 3D Depth</div>
            <div className="layer-glow" />
            <div className="layer-ring" />
            <div className="layer-shadow" />

            {/* Layer 3: Real Floating Transparent Chikki Cutout Stack */}
            <div className="layer-hero-chikki">
              <img
                id="heroCutoutImg"
                className={`hero-cutout-img${isSwitching ? ' switching' : ''}`}
                src={displayProduct.img}
                alt={`${displayProduct.name} Floating Stack`}
                width={640}
                height={640}
              />
            </div>

            {/* Layer 4: Multi-Z Floating Transparent Ingredients */}
            {HERO_PROPS.map((prop) => (
              <img
                key={prop.className}
                src={prop.src}
                alt=""
                className={prop.className}
                aria-hidden="true"
              />
            ))}

            {/* Layer 5: Floating Spec Bar */}
            <div className="diorama-spec-bar">
              <div className="spec-meta">
                <strong id="specTitle">{activeProduct.name}</strong>
                <span id="specSub">
                  {activeProduct.weight} Gold-Sealed Pack • ₹{activeProduct.price} • {activeProduct.badge}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-gold btn-sm"
                id="specAddBtn"
                onClick={() => onAddToCart(activeProduct)}
              >
                <IconPlus size={15} />
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
