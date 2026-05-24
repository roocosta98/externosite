import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../services/supabase';

const BrandingContext = createContext();

const SETTINGS_ID = '00000000-0000-0000-0000-000000000000';
const CACHE_KEY = 'externa_branding_cache';

export const BrandingProvider = ({ children }) => {
  // Inicializa com o cache local para evitar o "pulo" de fonte (FOUT)
  const [settings, setSettings] = useState(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : {
      brand_name: 'Externa',
      site_title_text: 'Externa',
      logo_url: '',
      favicon_url: '',
      site_font: 'Inter',
      logo_width: 150,
      admin_title_size: 'text-5xl',
      admin_title_italic: true,
      admin_title_weight: 'font-black'
    };
  });

  const applySettings = useCallback((data) => {
    if (!data) return;
    
    // Atualiza Título e Favicon
    if (data.site_title_text) document.title = data.site_title_text;
    if (data.favicon_url) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = data.favicon_url;
    }

    // Injeção de Fonte Robusta
    if (data.site_font) {
      const fontName = data.site_font;
      const fontFamilySlug = fontName.replace(/\s+/g, '+');
      const styleId = 'dynamic-branding-styles';
      
      let styleTag = document.getElementById(styleId);
      if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = styleId;
        document.head.appendChild(styleTag);
      }
      
      // Aplicamos a fonte em todos os seletores possíveis para evitar sobrescritas de bibliotecas
      styleTag.innerHTML = `
        @import url('https://fonts.googleapis.com/css2?family=${fontFamilySlug}:ital,wght@0,300;0,400;0,500;0,700;0,900;1,300;1,400;1,500;1,700;1,900&display=swap');
        
        :root {
          --site-font: '${fontName}', sans-serif;
          --logo-width: ${data.logo_width || 150}px;
        }
        
        html, body, #root, .app-container {
          font-family: var(--site-font) !important;
        }

        h1, h2, h3, h4, h5, h6, p, span, a, button, input, textarea, select {
          font-family: var(--site-font) !important;
        }
      `;
    }
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', SETTINGS_ID)
        .single();
      
      if (data) {
        setSettings(data);
        localStorage.setItem(CACHE_KEY, JSON.stringify(data)); // Salva no cache
        applySettings(data);
      }
    } catch (err) {
      console.error('Erro ao carregar branding:', err);
    }
  };

  // Aplica as configurações iniciais do cache imediatamente
  useEffect(() => {
    applySettings(settings);
    fetchSettings();
  }, [applySettings]);

  return (
    <BrandingContext.Provider value={{ settings, refreshSettings: fetchSettings }}>
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => useContext(BrandingContext);
