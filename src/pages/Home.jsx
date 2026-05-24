import React, { useState, useEffect, useRef } from 'react';
import { MapPin, X, Calendar, CheckCircle2, Quote, ArrowRight, ChevronRight, Play, BarChart3, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { supabase } from '../services/supabase';
import { useBranding } from '../context/BrandingContext';
import QuotationModal from '../components/Locais/QuotationModal';

// --- MODALS & REUSABLE ---
const AssetModal = ({ asset, onClose, onQuotationRequest }) => {
  if (!asset) return null;
  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/40 backdrop-blur-md"
      >
        <motion.div 
          initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
          className="bg-white/90 backdrop-blur-xl border border-white/40 w-full max-w-5xl rounded-[40px] overflow-hidden shadow-2xl relative"
        >
          <button onClick={onClose} className="absolute top-6 right-6 z-10 bg-white/50 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition-colors border border-white/40">
            <X size={20} className="text-zinc-800" />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-square md:aspect-auto bg-zinc-100 relative overflow-hidden">
               <img src={asset.resolvedImage || 'https://via.placeholder.com/800'} className="w-full h-full object-cover" alt={asset.title} />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-blue-600 font-sora font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Detalhes do Ativo</span>
              <h2 className="text-4xl font-sora font-black tracking-tighter text-zinc-900 mb-6 uppercase leading-[0.9]">{asset.title}</h2>
              <div className="flex items-center gap-2 text-zinc-500 font-medium mb-10 uppercase tracking-widest text-xs">
                 <MapPin size={16} className="text-blue-600" /> {asset.city}
              </div>
              <div className="space-y-6 mb-12">
                 <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
                    <span className="text-zinc-500 font-medium text-xs uppercase tracking-widest">Status</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Disponível</span>
                 </div>
                 <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
                    <span className="text-zinc-500 font-medium text-xs uppercase tracking-widest">Tipo</span>
                    <span className="text-zinc-900 font-bold text-sm uppercase tracking-tight">{asset.type || 'Mídia OOH Premium'}</span>
                 </div>
              </div>
              <button 
                onClick={() => onQuotationRequest(asset)}
                className="bg-blue-600 text-white w-full uppercase tracking-[0.2em] text-xs font-bold py-6 rounded-2xl hover:bg-blue-700 transition-colors shadow-xl shadow-blue-600/20"
              >
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-6 px-6 flex justify-between items-center text-left hover:text-blue-600 transition-colors">
        <span className="text-lg font-sora font-black text-zinc-900 uppercase tracking-tighter">{question}</span>
        {isOpen ? <span className="text-2xl font-light text-zinc-400">-</span> : <span className="text-2xl font-light text-blue-600">+</span>}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-8 px-6 text-zinc-500 leading-relaxed max-w-3xl font-medium">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- MAIN PAGE ---
const Home = () => {
  const { settings } = useBranding();
  const [recentPanels, setRecentPanels] = useState([]);
  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuotationModalOpen, setIsQuotationModalOpen] = useState(false);
  const [quotationAsset, setQuotationAsset] = useState(null);

  const navLinks = [
    { name: 'Locais', path: '/locais' },
    { name: 'Mídia Física', path: '/midia-indoor-outdoor' },
    { name: 'Mídia Online', path: '/midias-online' },
    { name: 'Sobre Nós', path: '/sobre' },
    { name: 'Orçamento', path: '/orcamento' },
    { name: 'Contato', path: '/contato' },
  ];

  const carouselRef = useRef(null);
  const sliderRef = useRef(null);
  const [dragWidth, setDragWidth] = useState(0);

  const formatArticleDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
    } catch (e) {
      return '';
    }
  };

  const SUPABASE_STORAGE_URL = "https://ckeqsxkyhrygbhviufkt.supabase.co/storage/v1/object/public/panels/";

  // Helper robusto para tratar imagens (Array, JSON, String, URL Relativa)
  const getPanelImage = (panel) => {
    if (!panel) return null;
    let rawImg = null;
    
    // 1. Tenta pegar do array images
    if (Array.isArray(panel.images) && panel.images.length > 0) {
      rawImg = panel.images[0];
    } 
    // 2. Tenta parse de string JSON
    else if (typeof panel.images === 'string' && panel.images.startsWith('[')) {
      try {
        const parsed = JSON.parse(panel.images);
        if (parsed && parsed.length > 0) rawImg = parsed[0];
      } catch (e) {}
    }
    // 3. Tenta string simples ou image_url
    else if (typeof panel.images === 'string' && panel.images.trim() !== '') {
      rawImg = panel.images;
    } else if (panel.image_url) {
      rawImg = panel.image_url;
    }

    if (!rawImg) return null;

    // Se for um link completo (http/https), retorna direto
    if (rawImg.startsWith('http')) return rawImg;

    // Se for um link relativo (apenas o nome do arquivo), monta com o bucket do Supabase
    return `${SUPABASE_STORAGE_URL}${rawImg}`;
  };

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] }
    }
  };
  
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Busca os painéis ativos no banco
        const panelsRes = await supabase.from('panels').select('*').eq('status', 'ativo').order('created_at', { ascending: false });
        const newsRes = await supabase.from('news').select('*').order('created_at', { ascending: false }).limit(2);
        
        let panelsData = panelsRes.data || [];
        
        // Mapeia e filtra apenas painéis com foto cadastrada válida
        panelsData = panelsData.map(p => {
          const img = getPanelImage(p);
          return { ...p, resolvedImage: img };
        }).filter(p => p.resolvedImage !== null);

        setRecentPanels(panelsData);

        const fallbackNews = [
          { 
            id: 'fallback-1', 
            title: 'O Fim dos Cookies e a Ascensão do OOH', 
            slug: 'fim-dos-cookies-e-a-ascensao-do-ooh', 
            created_at: new Date('2026-05-18T10:00:00Z').toISOString(),
            category: 'Insights 2026',
            image_url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'
          },
          { 
            id: 'fallback-2', 
            title: 'Formatos que convertem no varejo', 
            slug: 'formatos-que-convertem-no-varejo', 
            created_at: new Date('2026-05-12T10:00:00Z').toISOString(),
            category: 'Tendências'
          }
        ];

        let finalNews = newsRes.data || [];
        if (finalNews.length === 0) {
          finalNews = fallbackNews;
        } else if (finalNews.length === 1) {
          finalNews = [finalNews[0], fallbackNews[1]];
        }
        setRecentNews(finalNews);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Atualiza as restrições de arrasto dinamicamente ao redimensionar ou carregar dados
  useEffect(() => {
    const updateConstraints = () => {
      if (carouselRef.current && sliderRef.current) {
        const carouselWidth = carouselRef.current.offsetWidth;
        const sliderWidth = sliderRef.current.scrollWidth;
        const computed = sliderWidth - carouselWidth;
        setDragWidth(computed > 0 ? computed : 0);
      }
    };
    
    // Pequeno delay para garantir renderização das dimensões dos cards no DOM
    const timer = setTimeout(updateConstraints, 400);
    window.addEventListener('resize', updateConstraints);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateConstraints);
    };
  }, [recentPanels]);

  const tabs = [
    {
      id: 0,
      title: 'OOH Tradicional',
      subtitle: 'Presença Física Monumental',
      desc: 'Outdoors e Frontlights estratégicos posicionados em rodovias, avenidas de grande fluxo e pontos de parada obrigatórios, garantindo alta fixação de marca e cobertura em massa.',
      metrics: 'Grande Impacto Visual • Longa Distância • Frequência Constante',
      specs: ['Frontlights Premium (9x3m)', 'Outdoors Duplos e Simples', 'Empenas Monumentais Urbanas', 'Cobertura em Principais Rodovias']
    },
    {
      id: 1,
      title: 'Digital OOH / DOOH',
      subtitle: 'Dinamismo, Agilidade e Interatividade',
      desc: 'Painéis de LED de alta definição localizados nas esquinas mais movimentadas e em shoppings premium. Permitem alteração dinâmica de criativos e veiculações geolocalizadas.',
      metrics: 'Troca de Arte Instantânea • Veiculação por Clima/Hora • Alto Brilho e Contraste',
      specs: ['Painéis de LED Urbanos', 'Telas Digitais em Shoppings', 'Formatos Digitais Interativos', 'Mídia Programática (pDOOH)']
    },
    {
      id: 2,
      title: 'Serviços Digitais',
      subtitle: 'Estrutura Completa para o seu Negócio',
      desc: 'Desenvolvimento e otimização de presença digital completa, com criação de sites institucionais modernos, landing pages de alta conversão, lojas virtuais robustas e integrações de marketing.',
      metrics: 'Design Premium • Código Otimizado SEO • UX/UI Focado em Conversão',
      specs: ['Desenvolvimento Web (React / Next.js)', 'Sites Institucionais & Landing Pages', 'E-commerce Completo', 'Consultoria de SEO & Analytics']
    },
    {
      id: 3,
      title: 'Lojas & Varejo',
      subtitle: 'Conversão Direta no Ponto de Venda',
      desc: 'Circuitos integrados de telas internas que capturam a atenção do consumidor no momento mais decisivo da jornada de compra, estimulando a compra imediata e o recall da marca.',
      metrics: 'Proximidade com o Carrinho • Audiência Altamente Qualificada • Recall Imediato',
      specs: ['Telas em Supermercados e Lojas', 'Ativações no Ponto de Venda', 'Circuitos Promocionais de Varejo', 'Formatos Especiais de Gondola']
    },
    {
      id: 4,
      title: 'E-commerce',
      subtitle: 'A Ponte Perfeita entre o Físico e o Online',
      desc: 'Soluções exclusivas que conectam a exposição nas ruas às vendas no seu e-commerce. Através de atribuição mobile, QR codes inteligentes e inteligência geográfica.',
      metrics: 'Retargeting Georreferenciado • Mensuração de Conversão • Atribuição Direct-to-Web',
      specs: ['QR Codes Dinâmicos & UTMs', 'Atribuição de Tráfego por CEP', 'Sincronização com Campanhas Online', 'Mensuração de ROI']
    },
    {
      id: 5,
      title: 'Institucional',
      subtitle: 'Posicionamento e Brand Equity Elevados',
      desc: 'Ações de grande impacto e projetos especiais que colocam sua marca no cotidiano e na cultura urbana, ideal para grandes anúncios, reposicionamentos e lançamentos inovadores.',
      metrics: 'Status de Liderança de Mercado • Dominação Completa de Praças • Máxima Visibilidade',
      specs: ['Projetos Especiais de Dominação', 'Formatos customizados e 3D', 'Circuitos Exclusivos de Cobertura', 'Assessoria de Posicionamento OOH']
    }
  ];

  const Logo = () => (
    <Link to="/" className="flex items-center">
      {settings?.logo_url ? (
        <img src={settings.logo_url} alt="Logo" className="h-6 w-auto object-contain" />
      ) : (
        <span className="text-xl font-sora font-black tracking-tighter text-zinc-900 flex items-center uppercase">
          E<span className="text-blue-600">X</span>TERNA<span className="text-blue-600">.</span>
        </span>
      )}
    </Link>
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-inter text-zinc-900 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      <AssetModal 
        asset={selectedAsset} 
        onClose={() => setSelectedAsset(null)} 
        onQuotationRequest={(asset) => {
          setSelectedAsset(null);
          setQuotationAsset(asset);
          setIsQuotationModalOpen(true);
        }} 
      />
      <QuotationModal 
        isOpen={isQuotationModalOpen} 
        onClose={() => setIsQuotationModalOpen(false)} 
        asset={quotationAsset} 
      />

      <motion.header 
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-0 right-0 z-[100] px-6 md:px-12 w-full max-w-[1440px] mx-auto pointer-events-none"
      >
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl shadow-black/5 rounded-full px-8 py-3 flex items-center justify-between w-full pointer-events-auto relative">
          <Logo />
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-900 hover:text-blue-600 transition-colors hidden sm:block">Admin</Link>
            <Link to="/contato" className="bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-[0.15em] px-6 py-3 rounded-full hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 hidden sm:block">Contato</Link>
            
            {/* Mobile Toggle */}
            <button 
              className="md:hidden text-zinc-900 font-black text-xs uppercase cursor-pointer" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? 'Fechar' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 right-0 z-[99] bg-white/95 backdrop-blur-xl border border-zinc-200/80 p-8 flex flex-col gap-6 md:hidden shadow-2xl rounded-[32px] pointer-events-auto mx-4 sm:mx-8"
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="text-lg font-bold text-zinc-900 italic uppercase tracking-tighter hover:text-blue-600 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-zinc-100" />
              <Link 
                to="/login" 
                className="text-center text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-blue-600 transition-colors" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Acesso Admin
              </Link>
              <Link 
                to="/contato" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="bg-blue-600 text-white text-xs font-black uppercase tracking-widest py-5 rounded-2xl shadow-xl shadow-blue-600/20 text-center hover:bg-blue-700 transition-all"
              >
                Fale Conosco
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-between pt-32 pb-16 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/20 mix-blend-multiply filter blur-[100px] opacity-70 animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-400/20 mix-blend-multiply filter blur-[100px] opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-blue-200/30 mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-[1440px] mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 px-6 md:px-12">
          
          {/* TEXT CONTENT (Left Aligned, smaller typography) */}
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="lg:w-1/2 flex flex-col items-start text-left relative z-20">
            <motion.div 
              initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <span className="inline-block py-2 px-4 rounded-full border border-blue-600/20 bg-blue-600/5 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                OOH Intelligence Layer
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-sora font-black tracking-tighter leading-[0.85] uppercase text-zinc-900">
                O JEITO <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 italic">INTELIGENTE</span> <br /> DE ANUNCIAR.
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg text-zinc-500 max-w-lg mb-8 font-medium leading-relaxed"
            >
              Conectamos marcas a pessoas através de um inventário estratégico georreferenciado e dados precisos de tráfego.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link to="/locais" className="bg-blue-600 text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3">
                Explorar Mapa <ArrowRight size={14} />
              </Link>
              <button className="bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all hover:scale-105 flex items-center justify-center gap-3">
                Ver Cases <Play size={12} className="fill-zinc-900" />
              </button>
            </motion.div>
          </motion.div>

          {/* DENSE CITY SKETCH (Right Half) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 0.95, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute right-0 top-[15%] w-[85%] lg:w-[52%] h-[80%] pointer-events-none z-10 hidden sm:block"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <svg viewBox="0 0 800 600" className="w-full h-full drop-shadow-[0_0_30px_rgba(30,109,255,0.35)]" fill="none" stroke="#1E6DFF" strokeWidth="1.8">
                {/* Foreground Buildings */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M100,600 L100,300 L200,300 L200,600" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M120,330 L180,330 M120,370 L180,370 M120,410 L180,410 M120,450 L180,450" strokeWidth="0.8" />
                
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M220,600 L220,150 L320,150 L320,600" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M270,150 L270,80 M260,100 L280,100" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M240,200 L300,200 M240,250 L300,250 M240,300 L300,300 M240,350 L300,350 M240,400 L300,400" strokeWidth="0.8" />
                
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M340,600 L340,250 L460,250 L460,600" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M370,280 L430,280 M370,330 L430,330 M370,380 L430,380 M370,430 L430,430 M370,480 L430,480" strokeWidth="0.8" />
                
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M480,600 L480,100 L580,100 L580,600" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M530,100 L530,40" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M500,150 L560,150 M500,210 L560,210 M500,270 L560,270 M500,330 L560,330 M500,390 L560,390" strokeWidth="0.8" />
                
                {/* Background layer */}
                <g opacity="0.4" strokeWidth="1">
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,600 L50,350 L120,350 L120,600" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M180,600 L180,200 L250,200 L250,600" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M300,600 L300,180 L380,180 L380,600" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M430,600 L430,220 L510,220 L510,600" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M560,600 L560,120 L650,120 L650,600" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M605,120 L605,70" />
                  <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M670,600 L670,280 L750,280 L750,600" />
                </g>
                
                {/* Cranes / Construction */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M620,300 L620,150 L680,100 M620,150 L580,180" opacity="0.6" strokeWidth="1" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PARCEIROS (Marquee Ticker) */}
      <section className="py-8 bg-white overflow-hidden relative z-20">
         <div className="flex w-full items-center">
            <div className="flex gap-16 items-center whitespace-nowrap animate-[marquee_30s_linear_infinite] px-8">
               {/* Parceiros Duplicados para o loop infinito */}
               {[1,2].map((group) => (
                 <React.Fragment key={group}>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Netflix</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Amazon Prime</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Nubank</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Mercado Livre</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Ifood</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Itaú</h3>
                    <h3 className="text-2xl font-sora font-black tracking-tighter text-zinc-300 italic uppercase">Coca-Cola</h3>
                 </React.Fragment>
               ))}
            </div>
         </div>
      </section>



      {/* 2. INVENTÁRIO (Carousel Draggable Edge-to-Edge) */}
      <section className="py-24 overflow-hidden bg-white relative z-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter uppercase mb-2">Inventário <span className="text-blue-600">Premium</span></h2>
            <p className="text-zinc-500 font-medium max-w-md">Arraste para explorar os pontos de maior impacto visual nas principais vias.</p>
          </div>
          <Link to="/locais" className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2 group">
            Ver Cobertura Completa <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {/* Draggable Carousel - Começa alinhado com o contêiner esquerdo, mas transborda no limite direito */}
        <div ref={carouselRef} className="w-full pb-10 overflow-hidden">
          <motion.div 
            ref={sliderRef}
            drag="x" 
            dragConstraints={{ right: 0, left: -dragWidth }} 
            className="flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing pr-[max(1.5rem,calc((100vw-1440px)/2))] pl-[max(1.5rem,calc((100vw-1440px)/2))] w-max"
          >
            {recentPanels.length > 0 ? (
              recentPanels.map((panel, i) => (
                <motion.div 
                  key={panel.id}
                  initial={{ opacity: 0, scale: 0.9 }} 
                  whileInView={{ opacity: 1, scale: 1 }} 
                  transition={{ delay: i * 0.05, duration: 0.4 }} 
                  viewport={{ once: true, margin: "-50px" }}
                  onClick={() => setSelectedAsset(panel)}
                  className="w-[280px] md:w-[360px] h-[360px] md:h-[460px] bg-zinc-100 rounded-[32px] overflow-hidden relative group shrink-0 shadow-lg hover:shadow-xl transition-shadow duration-500"
                >
                  <img 
                    src={panel.resolvedImage} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    alt={panel.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="bg-white/20 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-4 inline-block">Disponível</span>
                    <h3 className="text-2xl font-sora font-black text-white uppercase tracking-tighter mb-2 leading-tight">{panel.title}</h3>
                    <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-widest">
                      <MapPin size={14} className="text-blue-400" /> {panel.city}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="px-6 py-12 text-zinc-400 font-medium text-sm">Carregando inventário ativo...</div>
            )}
          </motion.div>
        </div>
      </section>

      {/* SOBRE NÓS */}
      <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border border-zinc-100 relative group">
             <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Sobre a Externa" />
             <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
          </div>
          <div>
             <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Sobre a Externa</span>
             <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 mb-6 uppercase leading-tight">Presença real <br /> Onde <span className="text-brand-blue">Importa.</span></h2>
             <p className="text-base text-zinc-500 mb-8 leading-relaxed font-medium">A Externa nasceu para romper a barreira entre o digital e o físico. Oferecemos visibilidade real nos principais pontos de fluxo das cidades, conectando campanhas online ao mundo offline.</p>
             <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[9px]"><CheckCircle2 className="text-blue-600" size={16} /> Suporte Especializado</div>
                <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[9px]"><CheckCircle2 className="text-blue-600" size={16} /> Inteligência Geográfica</div>
             </div>
             <button className="border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all flex items-center justify-center gap-3">
                Conheça Nossa História
             </button>
          </div>
        </div>
      </section>

      {/* 3. SOLUÇÕES (Interactive Tabs Bento - FULL WIDTH BENTO DECK) */}
      <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
        <header className="mb-16">
           <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Ecossistema OOH & Digital</span>
           <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-none">Multi <span className="text-blue-600">Plataforma</span></h2>
        </header>
        
        <div className="flex flex-col gap-10">
          {/* Futuristic Tab Selector Header */}
          <div className="flex gap-6 overflow-x-auto scrollbar-none border-b border-zinc-200">
            {tabs.map((tab) => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-4 px-4 font-sora font-black uppercase text-xs tracking-wider transition-all duration-300 flex-shrink-0 -mb-[1px] ${activeTab === tab.id ? 'text-brand-blue z-10' : 'text-zinc-400 hover:text-zinc-700 bg-transparent'}`}
              >
                {tab.title}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTabIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-blue rounded-t-full" 
                  />
                )}
              </button>
            ))}
          </div>

          {/* Interactive Specification Bento Deck */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in"
            >
              {/* Card 1: Descritivo Principal */}
              <div className="lg:col-span-8 bg-white/70 backdrop-blur-xl border border-zinc-200 p-10 md:p-12 rounded-[32px] flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-3 block font-sora">
                    {tabs[activeTab].subtitle}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9] mb-6">
                    {tabs[activeTab].title}
                  </h3>
                  <p className="text-zinc-600 text-base sm:text-lg leading-relaxed font-medium">
                    {tabs[activeTab].desc}
                  </p>
                </div>
                
                <div className="mt-8 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div>
                    <span className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest block mb-1">Métricas-Chave</span>
                    <p className="text-zinc-800 text-xs font-bold uppercase tracking-wider">{tabs[activeTab].metrics}</p>
                  </div>
                  <Link to="/locais" className="bg-blue-600 text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/10 flex-shrink-0 text-center">
                    Cote Este Formato
                  </Link>
                </div>
              </div>

              {/* Card 2: Especificações Técnicas */}
              <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 p-10 md:p-12 rounded-[32px] text-white flex flex-col justify-between shadow-2xl">
                <div>
                  <span className="text-blue-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block font-sora">Formatos & Modelos</span>
                  <h4 className="text-xl font-sora font-black tracking-tighter uppercase mb-6 text-zinc-200">Especificações</h4>
                  <ul className="space-y-4">
                    {tabs[activeTab].specs.map((spec, index) => (
                      <li key={index} className="flex items-center gap-3 text-zinc-300 font-medium text-xs uppercase tracking-wider">
                        <CheckCircle2 size={16} className="text-blue-400 flex-shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-6">
                  <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                    Precisa de uma solução customizada para sua marca? Desenvolvemos formatos especiais sob demanda.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. BLUE SECTION (Anunciar Nunca foi tão fácil) */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 my-10 relative z-20">
        <div className="relative py-24 px-8 sm:px-16 lg:px-24 overflow-hidden bg-blue-600 rounded-[40px] shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
          <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-white/20 filter blur-[100px] pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
              className="lg:w-[50%] flex flex-col items-start text-left"
            >
              <h2 className="text-4xl sm:text-5xl font-sora font-black tracking-tighter uppercase text-white/90 leading-tight mb-4">
                Anunciar <span className="text-white">nunca ficou tão fácil.</span>
              </h2>
              <p className="text-white/80 text-base sm:text-lg mb-8 max-w-md leading-relaxed font-medium">
                Cruzamos dados de tráfego com inteligência geográfica para garantir o melhor ROI para sua campanha.
              </p>
              <Link to="/locais" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white hover:text-blue-600 transition-all">
                SIMULAR CAMPANHA <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}
              className="lg:w-[50%] flex justify-end w-full"
            >
               <div className="relative p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl w-full max-w-md lg:max-w-none">
                 <img src="/images/anunciar-image.png" alt="Anunciar" className="w-full max-w-md lg:max-w-none object-contain rounded-[20px]" />
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION - REDESIGNED TRANSITIONAL SHOWCASE */}
      <section className="py-24 bg-[#FAF9F6] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {[
              { label: 'Pontos de Impacto OOH', value: '+200', desc: 'Ativos premium georreferenciados nas principais rodovias e avenidas.' },
              { label: 'Cidades Cobertas', value: '08', desc: 'Presença dominante nos maiores polos de consumo regionais.' },
              { label: 'Impactos Mensais', value: '+5M', desc: 'Audiência real estimada via fluxos de tráfego validados.' },
              { label: 'Disponibilidade Real', value: '99%', desc: 'Infraestrutura e manutenção ágil para garantir veiculação contínua.' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="flex flex-col items-start border-l border-zinc-200/80 pl-8 relative group animate-fade-in"
              >
                <div className="absolute top-0 left-0 w-[2px] h-0 bg-blue-600 transition-all duration-700 group-hover:h-full"></div>
                <div className="text-5xl md:text-6xl xl:text-7xl font-sora font-black tracking-tighter text-zinc-900 leading-none mb-3 flex items-baseline select-none">
                  {stat.value}
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2">{stat.label}</h4>
                <p className="text-zinc-500 text-xs font-medium leading-relaxed max-w-[220px]">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMPACT SECTION (Netflix Billboard) */}
      <section className="bg-zinc-950 text-white py-32 px-6 sm:px-12 lg:px-24 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, margin: "-100px" }}
          className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10 px-6 md:px-12"
        >
           <div className="lg:w-[45%] order-2 lg:order-1">
             <span className="text-red-500 font-bold text-[10px] uppercase tracking-[0.3em] mb-6 block flex items-center gap-4">
                <div className="w-8 h-[1px] bg-red-500"></div> Presença Dominante
             </span>
             <h2 className="text-4xl sm:text-6xl font-sora font-black leading-[0.85] tracking-tighter uppercase mb-8 text-white">
               Marcas que <br/><span className="text-zinc-500">ditam regras.</span>
             </h2>
             <p className="text-zinc-400 text-base mb-10 max-w-md">Enquanto a maioria disputa cliques, líderes de mercado dominam a paisagem física e o subconsciente do consumidor.</p>
             <Link to="/locais" className="inline-flex text-white border-b border-white/30 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] items-center gap-3 hover:border-white transition-all">
                CRIAR IMPACTO AGORA <ChevronRight size={14} />
             </Link>
           </div>
           <div className="lg:w-[55%] w-full order-1 lg:order-2">
             <div className="w-full aspect-square sm:aspect-video bg-zinc-900 rounded-[32px] overflow-hidden relative shadow-2xl shadow-black/50 group">
               <motion.img 
                  whileHover={{ scale: 1.05 }} transition={{ duration: 1.5, ease: "easeOut" }}
                  src="/images/netflix-billboard.jpg" 
                  alt="Impacto Urbano Netflix" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
               />
               <div className="absolute inset-0 border-[1px] border-white/10 rounded-[32px] pointer-events-none"></div>
             </div>
           </div>
        </motion.div>
      </section>

      {/* 6. BENTO GRID: BLOG & DEPOIMENTOS */}
      <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
        <header className="mb-12 flex justify-between items-end">
           <div>
             <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter uppercase mb-2 text-zinc-900">Visão & <span className="text-blue-600">Vozes</span></h2>
           </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Big Blog Card */}
          {recentNews[0] && (
            <div className="md:col-span-2 bg-zinc-100 rounded-[32px] overflow-hidden relative group aspect-square md:aspect-auto md:h-[500px]">
               <img 
                 src={recentNews[0].image_url || "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"} 
                 className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                 alt={recentNews[0].title} 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
               <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-4 inline-block">
                    {recentNews[0].category || 'Insights'}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-sora font-black uppercase text-white tracking-tighter leading-tight mb-4 max-w-xl">
                    {recentNews[0].title}
                  </h3>
                  <Link 
                    to={`/noticias/${recentNews[0].slug}`} 
                    className="text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all"
                  >
                    Ler Artigo Completo <ArrowRight size={14}/>
                  </Link>
               </div>
            </div>
          )}
          
          {/* Testimonial & Small Blog */}
          <div className="flex flex-col gap-6">
             {/* Testimonial Card */}
             <div className="bg-blue-600 text-white p-8 rounded-[32px] flex-1 flex flex-col justify-between relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                 <Quote className="text-white/20 mb-4" size={32} />
                 <p className="text-base font-medium leading-relaxed mb-6">"O georreferenciamento da Externa mudou o jogo. Impactamos nossa persona exatamente onde ela toma decisões."</p>
                 <div>
                    <h4 className="font-sora font-black uppercase tracking-tighter">Ana Oliveira</h4>
                    <p className="text-[9px] uppercase font-bold tracking-widest text-white/60">CMO, TechRetail</p>
                 </div>
             </div>
             
             {/* Small Blog Card */}
             {recentNews[1] && (
               <Link 
                 to={`/noticias/${recentNews[1].slug}`}
                 className="bg-zinc-100 p-6 rounded-[32px] group cursor-pointer hover:bg-zinc-200 transition-colors block text-left"
               >
                  <span className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] mb-3 block">
                    <Calendar size={12} className="inline mr-1 -mt-0.5"/> {formatArticleDate(recentNews[1].created_at)}
                  </span>
                  <h3 className="text-xl font-sora font-black uppercase tracking-tighter leading-tight text-zinc-900 group-hover:text-blue-600 transition-colors line-clamp-3">
                    {recentNews[1].title}
                  </h3>
               </Link>
             )}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-24 px-6 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 text-center mb-12 uppercase">Dúvidas Frequentes</h2>
          <div className="space-y-4">
            {[
              { q: 'Como funciona a reserva de pontos?', a: 'Escolha as localizações na nossa plataforma interativa, solicite um orçamento direto pelo carrinho e nossa equipe especializada cuidará de toda a logística e liberação.' },
              { q: 'Quais as dimensões padrão dos painéis?', a: 'Operamos majoritariamente com Frontlights premium formato 9x3 metros, garantindo padronização e impacto visual máximo nas vias selecionadas.' },
              { q: 'Vocês oferecem métricas de impacto?', a: 'Sim. Cruzamos a localização dos painéis com bancos de dados de tráfego rodoviário e municipal para entregar uma estimativa sólida de impressões e alcance da sua campanha.' }
            ].map((f, i) => (
              <div key={i} className="border border-zinc-300/60 rounded-[24px] p-2">
                <FAQItem question={f.q} answer={f.a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 pt-20 pb-10 px-6 rounded-t-[40px] mt-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 px-6 md:px-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-sora font-black tracking-tighter text-white flex items-center uppercase mb-4">
              E<span className="text-blue-500">X</span>TERNA<span className="text-blue-500">.</span>
            </span>
            <p className="text-zinc-400 text-xs max-w-sm font-medium uppercase tracking-tight leading-relaxed">
              Ooh Intelligence Layer. Transformando o movimento das cidades em presença dominante para marcas líderes.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-white/40">Plataforma</h4>
            <div className="flex flex-col gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
              <Link to="/locais" className="hover:text-white transition-colors">Inventário</Link>
              <Link to="/orcamento" className="hover:text-white transition-colors">Orçamento</Link>
              <Link to="/contato" className="hover:text-white transition-colors">Contato</Link>
              <Link to="/login" className="hover:text-blue-500 transition-colors">Acesso Admin</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-white/40">Fale Conosco</h4>
            <div className="flex flex-col gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
              <span>contato@externamidia.com.br</span>
              <span>Taboão da Serra - SP</span>
            </div>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-12">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-600">
             Externa OOH Group © {new Date().getFullYear()}
          </p>
          <div className="flex gap-4">
             <Link to="#" className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600 hover:text-white">Termos</Link>
             <Link to="#" className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600 hover:text-white">Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
