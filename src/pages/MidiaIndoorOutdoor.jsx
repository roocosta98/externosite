import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Layout, Monitor, MapPin, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const MidiaIndoorOutdoor = () => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const formats = [
    {
      title: 'Frontlights Premium',
      subtitle: 'Iluminação & Destaque Absoluto',
      icon: <Layout className="text-blue-600" size={32} />,
      desc: 'Painéis estruturados com focos de luz frontais em LED de alta potência. Garantem excelente visualização mesmo durante a noite em locais com grande circulação rodoviária e urbana.',
      specs: [
        { label: 'Dimensão Padrão', val: '9.00 x 3.00 metros' },
        { label: 'Ciclo Mínimo', val: 'Bi-semana (14 dias)' },
        { label: 'Iluminação', val: 'Refletores LED 150W Frontais' },
        { label: 'Localizações', val: 'Vias expressas e grandes avenidas' }
      ]
    },
    {
      title: 'Painéis de LED (DOOH)',
      subtitle: 'Dinamismo e Alta Definição',
      icon: <Monitor className="text-blue-600" size={32} />,
      desc: 'Telas digitais dinâmicas de altíssima definição de imagem. Permitem veiculações programáticas flexíveis, trocas rápidas de criativos e campanhas contextuais orientadas pelo horário.',
      specs: [
        { label: 'Formatos Suportados', val: 'Vídeos (MP4) e Imagens estáticas' },
        { label: 'Resolução Típica', val: 'P4 / P6 Outdoor High-Contrast' },
        { label: 'Exposição', val: 'Loops de 10s a 15s compartilhados' },
        { label: 'Destaques', val: 'Gargalos urbanos de alta retenção de tráfego' }
      ]
    },
    {
      title: 'Outdoors Convencionais',
      subtitle: 'Cobertura Massiva e Foco Regional',
      icon: <MapPin className="text-blue-600" size={32} />,
      desc: 'Mídia urbana tradicional por excelência. Excelente custo-benefício para fixar a marca localmente de forma imponente e criar frequência de repetição no trajeto diário do público.',
      specs: [
        { label: 'Dimensão Padrão', val: '9.00 x 3.00 metros' },
        { label: 'Produção', val: 'Lona vinílica ou papel bilhete' },
        { label: 'Ciclo Mínimo', val: 'Bi-semana (14 dias)' },
        { label: 'Diferencial', val: 'Grande penetração local a baixo custo' }
      ]
    },
    {
      title: 'Mídias Indoor & Mall',
      subtitle: 'Hiper-segmentação Perto do Consumo',
      icon: <Layers className="text-blue-600" size={32} />,
      desc: 'Formatos digitais e analógicos hiper-segmentados posicionados dentro de shoppings, academias de grande porte e supermercados. Impactam a audiência próxima do momento de compra.',
      specs: [
        { label: 'Ativos', val: 'Telas Digitais, Totens e Circuitos Varejo' },
        { label: 'Segmentação', val: 'Poder aquisitivo, estilo de vida e região' },
        { label: 'Exposição', val: 'Ambientes climatizados de longo tempo de permanência' },
        { label: 'Pós-Venda', val: 'Relatório completo de veiculação e tráfego interno' }
      ]
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-zinc-900 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
        </div>

        <div className="max-w-[1440px] mx-auto w-full relative z-10 px-6 md:px-12 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl relative z-20"
          >
            <span className="inline-block py-2 px-4 rounded-full border border-blue-600/20 bg-blue-600/5 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Mídia Física / OOH & DOOH
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-black tracking-tighter leading-[0.85] uppercase text-zinc-900 mb-8">
              FORMATOS DE <br />
              MÁXIMO IMPACTO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 italic">URBANO.</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 font-medium leading-relaxed max-w-2xl">
              Nossos ativos físicos são desenhados para dominar a paisagem das cidades. Oferecemos soluções estruturadas para campanhas de massa e hiper-segmentações locais com o mais alto padrão estético.
            </p>
          </motion.div>

          {/* OOH & DOOH TECHNICAL SKETCH (Right Half) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 0.95, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute right-0 top-[10%] w-[85%] lg:w-[48%] h-[85%] pointer-events-none z-10 hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <svg viewBox="0 0 800 600" className="w-full h-full drop-shadow-[0_0_30px_rgba(30,109,255,0.35)]" fill="none" stroke="#1E6DFF" strokeWidth="1.8">
                {/* 1. FRONT-LIGHT BILLBOARD (Left of SVG) */}
                {/* Board Frame */}
                <motion.rect x="100" y="150" width="280" height="150" rx="12" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Inner Screen Area */}
                <motion.rect x="110" y="160" width="260" height="130" rx="6" variants={pathVariants} initial="hidden" animate="visible" strokeDasharray="3,3" opacity="0.6" />
                {/* Reflector LED lamps on top */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M150,150 L150,120 L170,120 M240,150 L240,120 L260,120 M330,150 L330,120 L350,120" />
                <motion.circle cx="170" cy="120" r="3" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="260" cy="120" r="3" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="350" cy="120" r="3" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Heavy Support Pole */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M230,300 L230,500 M250,300 L250,500" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M210,500 L270,500" strokeWidth="3" />
                
                {/* 2. DOOH VERTICAL LED TOTEM (Right of SVG) */}
                {/* Totem Frame */}
                <motion.rect x="480" y="100" width="160" height="340" rx="16" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Inner LED Screen */}
                <motion.rect x="495" y="115" width="130" height="280" rx="8" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Stand Support */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M530,440 L530,480 M590,440 L590,480" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M510,480 L610,480" strokeWidth="3" />
                
                {/* Connection/Data rays between panels representing our network sync */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M380,225 L480,225" strokeDasharray="5,5" opacity="0.8" />
                <motion.polygon points="435,220 445,225 435,230" fill="#1E6DFF" opacity="0.8" />
                
                {/* Tech specifications watermark lines */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,80 L750,80" opacity="0.15" strokeWidth="0.8" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,520 L750,520" opacity="0.15" strokeWidth="0.8" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. FORMATS DECK */}
      <section className="py-24 px-6 bg-white relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-24">
          
          <header className="max-w-xl">
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Portfólio de Ativos</span>
            <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">Catálogo de <br/><span className="text-zinc-400">Soluções</span></h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {formats.map((f, index) => (
              <div 
                key={index}
                className="bg-zinc-50 border border-zinc-100 p-8 sm:p-12 rounded-[40px] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-4 bg-blue-600/5 rounded-2xl w-fit">{f.icon}</div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest border border-zinc-200 px-3 py-1 rounded-full">Disponível</span>
                  </div>
                  
                  <span className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">{f.subtitle}</span>
                  <h3 className="text-2xl sm:text-3xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-6">{f.title}</h3>
                  <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-10">{f.desc}</p>
                  
                  <hr className="border-zinc-250 mb-8" />
                  
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Especificações Técnicas</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {f.specs.map((s, idx) => (
                      <li key={idx} className="flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1">{s.label}</span>
                        <span className="text-zinc-900 text-xs font-bold uppercase tracking-tight">{s.val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link 
                  to="/locais" 
                  className="bg-zinc-900 text-white w-full uppercase tracking-[0.2em] text-[10px] font-bold py-5 rounded-2xl hover:bg-blue-600 transition-all hover:scale-[1.02] flex items-center justify-center gap-3 shadow-xl"
                >
                  Consultar Disponibilidade Mapa <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. SIMULATE BANNER */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 my-16 relative z-20">
        <div className="relative py-20 px-8 sm:px-16 lg:px-24 overflow-hidden bg-blue-600 rounded-[40px] shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="text-left max-w-xl">
              <h2 className="text-3xl sm:text-5xl font-sora font-black tracking-tighter uppercase text-white leading-none mb-4">
                Planeje sua campanha geográfica
              </h2>
              <p className="text-white/80 text-sm leading-relaxed font-medium">
                Utilize nossa tecnologia de georreferenciamento para selecionar as vias ideais e atingir a persona certa.
              </p>
            </div>
            <Link to="/locais" className="bg-white text-blue-600 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-zinc-50 transition-all hover:scale-105 active:scale-95 shrink-0">
              Explorar Roteiros OOH <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MidiaIndoorOutdoor;
