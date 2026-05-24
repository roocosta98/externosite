import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Globe, ShoppingCart, Share2, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const MidiaOnline = () => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const services = [
    {
      title: 'Desenvolvimento Web',
      subtitle: 'Velocidade, SEO & UX de Alta Performance',
      icon: <Globe className="text-blue-600" size={32} />,
      desc: 'Desenvolvemos sites institucionais modernos e landing pages de conversão cirúrgica utilizando as tecnologias de ponta mais cobiçadas (como React e Next.js). Garantimos excelente rankeamento no Google.',
      techs: ['React.js / Next.js', 'Código Otimizado para SEO', 'Velocidade de Carregamento Imbatível', 'Design Exclusivo Responsivo']
    },
    {
      title: 'Lojas Virtuais / E-commerce',
      subtitle: 'Funis de Venda e Arquiteturas Robustas',
      icon: <ShoppingCart className="text-blue-600" size={32} />,
      desc: 'Criação de e-commerces completos focados em conversão e experiência de compra fluida. Integrações completas com os melhores gateways de pagamento, APIs logísticas e sistemas internos de ERP.',
      techs: ['Gateways de Pagamento (Pix, Cartão)', 'Cálculo de Frete Automatizado', 'Painel Admin Simples de Gerenciamento', 'Otimização de Checkout de 1-Clique']
    },
    {
      title: 'Gestão de Redes Sociais',
      subtitle: 'Design de Marca e Audiência de Valor',
      icon: <Share2 className="text-blue-600" size={32} />,
      desc: 'Planejamento estratégico, criação de conteúdo e copywriting focado na atração de clientes orgânicos e campanhas de tráfego pago integradas (Meta Ads e Google Ads) para acelerar seus resultados.',
      techs: ['Design Gráfico de Elite', 'Copywriting & Roteiros Inteligentes', 'Gestão de Campanhas de Tráfego Pago', 'Relatórios Mensais de Crescimento']
    }
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-zinc-900 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
        </div>

        <div className="max-w-[1440px] mx-auto w-full relative z-10 px-6 md:px-12 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl relative z-20"
          >
            <span className="inline-block py-2 px-4 rounded-full border border-blue-600/20 bg-blue-600/5 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Mídia Digital & Desenvolvimento
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-black tracking-tighter leading-[0.85] uppercase text-zinc-900 mb-8">
              PRESENÇA DIGITAL <br />
              IMPECÁVEL E DE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 italic">ALTA PERFORMANCE.</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 font-medium leading-relaxed max-w-2xl">
              Unimos design estético inovador, tecnologia de última geração em programação e estratégias de copywriting persuasivo para fazer sua empresa decolar no ambiente online.
            </p>
          </motion.div>

          {/* DIGITAL ECOSYSTEM TECHNICAL SKETCH (Right Half) */}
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
                {/* 1. BROWSER FRAME (Web & E-commerce) */}
                {/* Window Outer */}
                <motion.rect x="120" y="140" width="380" height="260" rx="12" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Window header dots */}
                <motion.circle cx="150" cy="165" r="4" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="165" cy="165" r="4" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="180" cy="165" r="4" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Window address bar */}
                <motion.rect x="210" y="155" width="260" height="20" rx="6" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Window interior layout mock lines */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M140,210 L300,210 M140,240 L240,240 M140,270 L260,270 M140,300 L200,300" opacity="0.6" strokeWidth="1.2" />
                <motion.rect x="330" y="210" width="140" height="120" rx="8" variants={pathVariants} initial="hidden" animate="visible" strokeDasharray="4,4" />
                
                {/* 2. SMARTPHONE FRAME (Mobile Responsive) */}
                {/* Outer Phone */}
                <motion.rect x="470" y="220" width="140" height="250" rx="20" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Screen Inner */}
                <motion.rect x="480" y="240" width="120" height="200" rx="8" variants={pathVariants} initial="hidden" animate="visible" />
                {/* Speaker & Home button mockup */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M520,230 L560,230" />
                <motion.circle cx="540" cy="452" r="6" variants={pathVariants} initial="hidden" animate="visible" />
                
                {/* 3. CLOUD / DATA NETWORK NODES */}
                <motion.circle cx="200" cy="460" r="10" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="340" cy="480" r="6" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="620" cy="160" r="8" variants={pathVariants} initial="hidden" animate="visible" />
                
                {/* Flow lines between phone, browser, and data nodes */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M380,400 L380,480 L346,480" strokeDasharray="3,3" opacity="0.6" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M500,220 L500,160 L612,160" strokeDasharray="3,3" opacity="0.6" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M200,400 L200,450" opacity="0.5" />
                
                {/* Technical grids in background */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,100 L750,100" opacity="0.15" strokeWidth="0.8" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,500 L750,500" opacity="0.15" strokeWidth="0.8" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES DECK */}
      <section className="py-24 px-6 bg-white relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-24">
          
          <header className="max-w-xl">
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Nossas Especialidades</span>
            <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">Tecnologia <br/><span className="text-zinc-400">Digital</span></h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((s, index) => (
              <div 
                key={index}
                className="bg-zinc-50 border border-zinc-100 p-8 sm:p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-4 bg-blue-600/5 rounded-2xl w-fit">{s.icon}</div>
                    <Flame className="text-orange-500" size={20} />
                  </div>
                  
                  <span className="text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block font-sora">{s.subtitle}</span>
                  <h3 className="text-2xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-6">{s.title}</h3>
                  <p className="text-zinc-500 text-xs font-medium leading-relaxed mb-8">{s.desc}</p>
                  
                  <hr className="border-zinc-200 mb-6" />
                  
                  <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Recursos Inclusos</h4>
                  <ul className="space-y-3 mb-8">
                    {s.techs.map((t, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-zinc-800 font-bold text-xs uppercase tracking-tight">
                        <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link 
                  to="/orcamento" 
                  className="bg-zinc-900 text-white w-full uppercase tracking-[0.2em] text-[10px] font-bold py-5 rounded-2xl hover:bg-blue-600 transition-all hover:scale-[1.02] flex items-center justify-center gap-3"
                >
                  Solicitar Orçamento Digital <ChevronRight size={14} />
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
                Impulsione seu faturamento online
              </h2>
              <p className="text-white/80 text-sm leading-relaxed font-medium">
                Conecte sua audiência física de OOH ao ecossistema do seu site ou e-commerce estruturado.
              </p>
            </div>
            <Link to="/contato" className="bg-white text-blue-600 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-zinc-50 transition-all hover:scale-105 active:scale-95 shrink-0">
              Falar com um Especialista Digital <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MidiaOnline;
