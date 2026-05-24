import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Cpu, MapPin, Eye, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-zinc-900 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO INSTITUCIONAL */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
        </div>

        <div className="max-w-[1440px] mx-auto w-full relative z-10 px-6 md:px-12 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl relative z-20"
          >
            <span className="inline-block py-2 px-4 rounded-full border border-blue-600/20 bg-blue-600/5 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Quem Somos
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-black tracking-tighter leading-[0.85] uppercase text-zinc-900 mb-8">
              CONECTANDO MARCAS <br />
              AO MOVIMENTO <br />
              DA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 italic">CIDADE.</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 font-medium leading-relaxed max-w-2xl">
              A Externa nasceu com a missão de transformar a mídia exterior física em uma camada inteligente, precisa e de altíssimo impacto. Fundimos dados urbanos reais com localizações estratégicas.
            </p>
          </motion.div>

          {/* GEOMETRIC STRUCTURAL SKETCH (Right Half) */}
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
                {/* Structural network circles and connection rays */}
                <motion.circle cx="400" cy="300" r="120" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="400" cy="300" r="200" variants={pathVariants} initial="hidden" animate="visible" strokeDasharray="6,6" opacity="0.6" />
                <motion.circle cx="400" cy="300" r="50" variants={pathVariants} initial="hidden" animate="visible" strokeWidth="1" />
                
                {/* Organizational network nodes */}
                <motion.circle cx="280" cy="300" r="8" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="520" cy="300" r="8" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="400" cy="180" r="8" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="400" cy="420" r="8" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
                
                {/* Connection lines */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M280,300 L520,300 M400,180 L400,420" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M315,215 L485,385 M315,385 L485,215" strokeDasharray="4,4" opacity="0.5" />
                
                {/* Surrounding tech blueprint grid lines */}
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M100,100 L700,100 L700,500 L100,500 Z" opacity="0.2" strokeWidth="1" />
                <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M100,300 L700,300 M400,100 L400,500" opacity="0.2" strokeWidth="0.8" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. BENTO DIFERENCIAIS (Por que a Externa?) */}
      <section className="py-24 px-6 bg-white relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <header className="mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">DNA Externa</span>
            <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">Nossos <br/><span className="text-zinc-400">Diferenciais</span></h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Tecnologia & Dados */}
            <div className="bg-zinc-50 p-10 rounded-[32px] border border-zinc-100 flex flex-col justify-between h-[300px] hover:shadow-xl hover:shadow-zinc-900/5 transition-all">
              <Cpu className="text-blue-600" size={36} />
              <div>
                <h3 className="text-xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-3">Inteligência de Dados</h3>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">Mensuramos impressões, cruzamos fluxos de tráfego e georreferenciamos cada ponto para máxima assertividade comercial.</p>
              </div>
            </div>

            {/* Card 2: Cobertura Estratégica */}
            <div className="bg-zinc-50 p-10 rounded-[32px] border border-zinc-100 flex flex-col justify-between h-[300px] hover:shadow-xl hover:shadow-zinc-900/5 transition-all">
              <MapPin className="text-blue-600" size={36} />
              <div>
                <h3 className="text-xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-3">Localizações Premium</h3>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">Nossos painéis e telas estão posicionados nos gargalos de tráfego e vias de maior poder aquisitivo.</p>
              </div>
            </div>

            {/* Card 3: Visibilidade Limpa */}
            <div className="bg-zinc-50 p-10 rounded-[32px] border border-zinc-100 flex flex-col justify-between h-[300px] hover:shadow-xl hover:shadow-zinc-900/5 transition-all">
              <Eye className="text-blue-600" size={36} />
              <div>
                <h3 className="text-xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-3">Impacto Sem Ruído</h3>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">Limpamos a poluição visual. Cada ativo da Externa é planejado isoladamente para reter 100% da atenção.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROPÓSITO E VALORES */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border border-zinc-200 relative group">
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Equipe Externa" />
             <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
          </div>
          <div className="space-y-8">
             <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] block">Nossos Compromissos</span>
             <h2 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-tight">Cultura de <br /> Transparência e <span className="text-zinc-400">Foco no ROI.</span></h2>
             <p className="text-base text-zinc-500 leading-relaxed font-medium">Acreditamos que a mídia física não precisa ser analógica. Para nós, cada inserção deve ser auditada e comprovada através de relatórios técnicos, trazendo o rigor métrico do marketing online para a solidez urbana.</p>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex gap-3">
                  <Shield className="text-blue-600 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">Segurança Jurídica</h4>
                    <p className="text-zinc-400 text-xs">Todos os pontos 100% homologados e licenciados junto às prefeituras locais.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Users className="text-blue-600 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1">Parceria Comercial</h4>
                    <p className="text-zinc-400 text-xs">Garantia de atendimento ágil, layouts aprovados e pós-venda minucioso.</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. SEJA PARTE DO FUTURO */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 my-16 relative z-20">
        <div className="relative py-20 px-8 sm:px-16 lg:px-24 overflow-hidden bg-blue-600 rounded-[40px] shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="text-left max-w-xl">
              <h2 className="text-3xl sm:text-5xl font-sora font-black tracking-tighter uppercase text-white leading-none mb-4">
                Quer ver sua marca <br /> dominando as ruas?
              </h2>
              <p className="text-white/80 text-sm leading-relaxed font-medium">
                Converse com um de nossos executivos de conta e monte seu roteiro programático personalizado.
              </p>
            </div>
            <Link to="/contato" className="bg-white text-blue-600 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-zinc-50 transition-all hover:scale-105 active:scale-95 shrink-0">
              Falar com um Especialista <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
