'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CONFIG } from '../data/chikkiData';

export default function NarolLeafletMap({ mode }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const streetLayerRef = useRef(null);
  const satLayerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const map = L.map(el, { scrollWheelZoom: false }).setView(
      [CONFIG.lat, CONFIG.lng],
      15
    );

    const streetLayer = L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles © Esri', maxZoom: 19 }
    ).addTo(map);

    const satLayer = L.tileLayer(
      'https://wi.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Imagery © Esri', maxZoom: 19 }
    );

    const goldPin = L.divIcon({
      className: 'custom-gold-pin',
      html: '<div style="width:22px;height:22px;border-radius:50%;background:#C9A23F;border:3px solid #100D0A;box-shadow:0 4px 12px rgba(0,0,0,0.45);"></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

    L.marker([CONFIG.lat, CONFIG.lng], { icon: goldPin })
      .addTo(map)
      .bindPopup(
        '<strong>Chikki Ghar — Evening Stall</strong><br>Near Narol Circle, Ahmedabad<br>5:30 PM – 10:00 PM Daily'
      )
      .openPopup();

    mapRef.current = map;
    streetLayerRef.current = streetLayer;
    satLayerRef.current = satLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      streetLayerRef.current = null;
      satLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const streetLayer = streetLayerRef.current;
    const satLayer = satLayerRef.current;
    if (!map || !streetLayer || !satLayer) return;

    if (mode === 'satellite') {
      if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
      if (!map.hasLayer(satLayer)) satLayer.addTo(map);
    } else {
      if (map.hasLayer(satLayer)) map.removeLayer(satLayer);
      if (!map.hasLayer(streetLayer)) streetLayer.addTo(map);
    }
  }, [mode]);

  return (
    <div
      id="narolMap"
      ref={containerRef}
      aria-label="Interactive map of Chikki Ghar stall in Narol, Ahmedabad"
    />
  );
}
