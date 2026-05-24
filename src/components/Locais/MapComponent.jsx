import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Info, ArrowRight } from 'lucide-react';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const MapComponent = ({ panels, selectedPanel, onSelectPanel }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markers = useRef([]);

  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-43.9378, -19.9208], // Default to BH area
      zoom: 11,
      attributionControl: false
    });

    map.current.on('load', () => {
      map.current.resize();
    });

    return () => map.current?.remove();
  }, []);

  // Update Markers
  useEffect(() => {
    if (!map.current || !panels) return;

    // Clear existing markers
    markers.current.forEach(m => m.remove());
    markers.current = [];

    panels.forEach(panel => {
      if (!panel.lat || !panel.lng) return;

      const el = document.createElement('div');
      el.className = 'custom-marker';
      el.style.width = '30px';
      el.style.height = '30px';
      el.style.backgroundColor = 'var(--brand-orange)';
      el.style.borderRadius = '10px';
      el.style.border = '3px solid white';
      el.style.cursor = 'pointer';
      el.style.boxShadow = '0 10px 20px rgba(255, 75, 30, 0.4)';
      el.style.transform = 'rotate(45deg)';

      const marker = new mapboxgl.Marker(el)
        .setLngLat([panel.lng, panel.lat])
        .addTo(map.current);

      el.addEventListener('click', () => {
        onSelectPanel(panel);
        map.current.easeTo({
          center: [panel.lng, panel.lat],
          zoom: 15,
          duration: 1000
        });
      });

      markers.current.push(marker);
    });

    // Fit bounds if markers exist
    if (panels.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      panels.forEach(p => {
        if (p.lat && p.lng) bounds.extend([p.lng, p.lat]);
      });
      map.current.fitBounds(bounds, { padding: 100, maxZoom: 15 });
    }
  }, [panels]);

  // Focus on selected panel from sidebar
  useEffect(() => {
    if (selectedPanel && map.current) {
      map.current.easeTo({
        center: [selectedPanel.lng, selectedPanel.lat],
        zoom: 16,
        duration: 1000
      });
    }
  }, [selectedPanel]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* Quick Info Overlay */}
      <AnimatePresence>
        {selectedPanel && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-10 left-10 right-10 md:left-auto md:right-10 md:w-96 glass p-6 rounded-[32px] z-50"
          >
            <button 
              onClick={() => onSelectPanel(null)}
              className="absolute top-4 right-4 p-2 text-[var(--text-secondary)] hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex gap-4">
              <img 
                src={selectedPanel.images?.[0]} 
                className="w-24 h-24 rounded-2xl object-cover" 
                alt={selectedPanel.title} 
              />
              <div className="flex-1">
                <h4 className="text-lg font-black italic tracking-tighter leading-tight">{selectedPanel.title}</h4>
                <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase mt-1 flex items-center gap-1">
                  <MapPin size={10} className="text-[var(--brand-orange)]" /> {selectedPanel.city}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-widest bg-[var(--brand-orange)]/20 text-[var(--brand-orange)] px-2 py-1 rounded">
                    {selectedPanel.type}
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-widest bg-white/10 text-white px-2 py-1 rounded">
                    {selectedPanel.dimensions}
                  </span>
                </div>
              </div>
            </div>
            <button className="w-full mt-4 py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[var(--brand-orange)] hover:text-white transition-all">
              Ver Detalhes Completos <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapComponent;
