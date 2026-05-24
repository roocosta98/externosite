import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, MapPin, BarChart3, Zap, Target, MousePointer2 } from 'lucide-react';
import { useBranding } from '../context/BrandingContext';
import { supabase } from '../services/supabase';

const Home = () => {
  const { settings } = useBranding();
  const [recentPanels, setRecentPanels] = useState([]);
  const [loading, setLoading] = useState(true);

  const SUPABASE_STORAGE_URL = "https://ckeqsxkyhrygbhviufkt.supabase.co/storage/v1/object/public/panels/";

  useEffect(() => {
    const fetchPanels = async () => {
      try {
        const { data } = await supabase
          .from('panels')
          .select('*')
          .eq('status', 'ativo')
          .order('created_at', { ascending: false })
          .limit(4);
        setRecentPanels(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPanels();
  }, []);

  const Logo = () => (
    <Link to="/" className="flex items-center">
      {settings?.logo_url ? (
        <img src={settings.logo_url} alt="Logo" className="h-8 w-auto object-contain" />
      ) : (
        <span className="text-2xl font-black tracking-tighter text-zinc-900 flex items-center uppercase italic">
          E<span className="text-blue-600 font-black">X</span>TERNA<span className="text-blue-600 font-black">.</span>
        </span>
      )}
    </Link>
  );

  // Helper robusto para tratar imagens (Array, JSON, String, URL Relativa)
  const getPanelImage = (panel) => {
    const placeholder = 'https://images.unsplash.com/photo-1610492312686-267926b27076?q=80&w=2070&auto=format&fit=crop';
    if (!panel) return placeholder;

    let rawImg = null;
    
    // 1. Tenta pegar do array images
    if (Array.isArray(panel.images) && panel.images.length > 0) {
      rawImg = panel.images[0];
    } 
    // 2. Tenta parse de string JSON
    else if (typeof panel.images === 'string' && panel.images.startsWith('[')) {
      try {
        const parsed = JSON.parse(panel.images);
        if (parsed.length > 0) rawImg = parsed[0];
      } catch (e) {}
    }
    // 3. Tenta string simples ou image_url
    else if (typeof panel.images === 'string') {
      rawImg = panel.images;
    } else if (panel.image_url) {
      rawImg = panel.image_url;
    }

    if (!rawImg) return placeholder;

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
      transition: { duration: 4, ease: "easeInOut" }
    }
  };

  const titleText = "Outdoor estratÃ©gico nas regiÃµes que mais crescem em SÃ£o Paulo";

  return (
    <div className="min-h-screen bg-white font-sans text-black overflow-x-hidden">
      
      <header className="fixed top-0 left-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="flex items-center justify-between px-6 sm:px-12 lg:px-24 py-5 max-w-[1440px] mx-auto w-full">
          <Logo />
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <Link to="/locais" className="hover:text-blue-600 transition-colors">Locais</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">MÃ­dia Exterior</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">MÃ­dia Online</Link>
            <Link to="#" className="hover:text-blue-600 transition-colors">Sobre nÃ³s</Link>
            <Link to="/login" className="bg-zinc-900 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-all ml-4">Portal Admin</Link>
          </nav>
        </div>
      </header>

      {/* 1. HERO SECTION COM SKETCH DETALHADO E LETRAS ANIMADAS */}
      <section className="relative pt-48 pb-20 px-6 max-w-[1440px] mx-auto min-h-[95vh] flex flex-col lg:flex-row items-center justify-between overflow-hidden">
        
        <div className="z-10 text-left lg:w-[55%] relative">
          <h1 className="text-4xl sm:text-6xl lg:text-[76px] lg:leading-[0.9] font-black text-[#1E6DFF] tracking-tighter mb-8 uppercase italic !not-italic">
            {titleText.split(" ").map((word, i) => (
              <motion.span 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-gray-500 text-lg sm:text-xl max-w-2xl mb-12 leading-relaxed font-medium uppercase tracking-tight"
          >
            Conectamos marcas a milhares de pessoas todos os dias com pontos exclusivos em localizaÃ§Ãµes estratÃ©gicas.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link to="/locais" className="group bg-[#1E6DFF] text-white px-12 py-6 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/30 flex items-center gap-3">
              EXPLORAR MAPA <MousePointer2 size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="#" className="text-black text-[11px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-blue-600 transition-colors italic">
              Nossa Metodologia <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
        
        {/* Imagem de ReferÃªncia do Hero */}
        <div className="absolute right-0 bottom-0 w-full lg:w-[50%] h-[90%] lg:h-full pointer-events-none opacity-80 z-0 flex items-end justify-end">
          <motion.img 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            src="/images/hero-sketch.png" 
            alt="Hero Reference" 
            className="w-full h-full object-contain object-right-bottom mix-blend-multiply" 
          />
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-zinc-50 py-24 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { label: 'PONTOS ATIVOS', value: '+200', icon: <MapPin className="text-blue-600" /> },
            { label: 'CIDADES COBERTAS', value: '08', icon: <Target className="text-blue-600" /> },
            { label: 'IMPACTOS MENSAIS', value: '+5M', icon: <BarChart3 className="text-blue-600" /> },
            { label: 'TECNOLOGIA', value: 'CLOUD', icon: <Zap className="text-blue-600" /> },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="p-5 bg-white rounded-[24px] shadow-sm">{stat.icon}</div>
              <div className="text-4xl font-black tracking-tighter italic text-zinc-900">{stat.value}</div>
              <div className="text-[9px] font-black uppercase tracking-widest text-zinc-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. GRID DE PONTOS DINÃ‚MICO COM TRATAMENTO DE IMAGEM */}
      <section className="py-32 px-6 max-w-[1440px] mx-auto text-center">
        <div className="mb-20">
          <h2 className="text-3xl sm:text-[40px] font-black text-[#1E6DFF] mb-4 tracking-tighter uppercase italic !not-italic">
            LocalizaÃ§Ãµes em Destaque
          </h2>
          <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest italic">
            Visualize os ativos disponÃ­veis em tempo real:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {loading ? (
             [1,2,3,4].map(i => <div key={i} className="aspect-[3/4] bg-zinc-50 animate-pulse rounded-[40px]" />)
          ) : (
            recentPanels.map((panel, i) => (
              <motion.div 
                key={panel.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-zinc-50 rounded-[40px] overflow-hidden border border-zinc-100 hover:shadow-2xl transition-all h-[450px]"
              >
                <div className="h-full w-full overflow-hidden relative">
                  <img 
                    src={getPanelImage(panel)} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    alt={panel.title} 
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1610492312686-267926b27076?q=80&w=2070&auto=format&fit=crop' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent p-10 flex flex-col justify-end text-left text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="text-[10px] font-black uppercase tracking-widest mb-2 flex items-center gap-2 text-blue-400"><MapPin size={12} /> {panel.city}</span>
                    <h3 className="text-xl font-black uppercase italic tracking-tighter mb-6 leading-tight">{panel.title}</h3>
                    <Link to="/locais" className="text-[10px] font-black uppercase bg-blue-600 w-full py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg">
                      SOLICITAR ORÃ‡AMENTO <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* 4. BLUE SECTION */}
      <section className="bg-[#1E6DFF] text-white py-32 px-6 sm:px-12 lg:px-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-20 relative z-10">
          <div className="lg:w-[50%] flex flex-col items-start text-left">
            <h2 className="text-3xl sm:text-5xl font-light mb-2 tracking-tighter uppercase italic !not-italic leading-[0.9]">
              Anunciar nunca foi tÃ£o fÃ¡cil.
            </h2>
            <h2 className="text-3xl sm:text-5xl font-black mb-10 tracking-tighter uppercase italic !not-italic leading-[0.9]">
              Ser notado nunca foi tÃ£o difÃ­cil.
            </h2>
            <p className="text-white/80 text-lg mb-12 max-w-lg leading-relaxed font-medium uppercase tracking-tight">
              Cruzamos dados de trÃ¡fego com geolocalizaÃ§Ã£o para garantir o melhor ROI para sua marca.
            </p>
            <Link to="/locais" className="bg-white text-blue-600 px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-zinc-100 transition-all italic shadow-xl">
              VER MAPA DE COBERTURA <ArrowRight size={16} />
            </Link>
          </div>
          <div className="lg:w-[50%] flex justify-end">
            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="w-full flex justify-end"
            >
               <img 
                 src="/images/anunciar-image.png" 
                 alt="Anunciar nunca foi tÃ£o fÃ¡cil" 
                 className="w-full max-w-lg object-contain rounded-2xl shadow-2xl" 
               />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. IMPACT SECTION (RESTORED) */}
      <section className="bg-black text-white py-32 px-6 sm:px-12 lg:px-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
           <div className="lg:w-[45%]">
             <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block italic">PresenÃ§a de Marca</span>
             <h2 className="text-4xl sm:text-6xl font-black leading-[0.95] tracking-tighter uppercase italic !not-italic mb-10">
               Enquanto todos disputam atenÃ§Ã£o, marcas dominam presenÃ§a.
             </h2>
             <Link to="/locais" className="text-white border border-white/20 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-white hover:text-black transition-all italic">
                EXPLORAR PONTOS DISPONÃVEIS <ChevronRight size={16} />
             </Link>
           </div>
           
           <div className="lg:w-[50%] w-full">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="w-full aspect-[4/3] sm:aspect-video bg-zinc-900 rounded-[32px] overflow-hidden border-8 border-white/10 relative shadow-2xl"
             >
               <img 
                  src="/images/netflix-billboard.jpg" 
                  alt="Impacto Urbano Netflix" 
                  className="w-full h-full object-cover" 
               />
             </motion.div>
           </div>
        </div>
      </section>

      <footer className="bg-zinc-50 py-24 px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Logo />
            <p className="text-zinc-500 text-xs mt-6 max-w-sm font-medium uppercase tracking-tight leading-relaxed">
              Transformando o movimento das cidades em impacto estratÃ©gico para marcas que pensam Ã  frente.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-zinc-900">Plataforma</h4>
            <div className="flex flex-col gap-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <Link to="/locais" className="hover:text-blue-600 transition-colors">InventÃ¡rio</Link>
              <Link to="#" className="hover:text-blue-600 transition-colors">Sobre NÃ³s</Link>
              <Link to="/login" className="hover:text-blue-600 transition-colors">Admin</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-zinc-900">Contato</h4>
            <div className="flex flex-col gap-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              <span>contato@externa.com.br</span>
              <span>SÃ£o Paulo - Brasil</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-zinc-200 flex justify-between items-center">
          <p className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-300">
             Externa Group Â© {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
