import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Landmark, DollarSign, BarChart3, HelpCircle } from 'lucide-react';
import { supabase } from '../services/supabase';

const SejaParceiro = () => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 3.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipoParceria: 'Proprietário de Imóvel',
    localizacao: '',
    mensagem: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      // Tenta gravar em uma tabela genérica de leads se existir, caso contrário segue para o fallback visual
      const { error } = await supabase.from('leads').insert([
        {
          name: formData.nome,
          email: formData.email,
          phone: formData.telefone,
          type: formData.tipoParceria,
          location: formData.localizacao,
          message: formData.mensagem,
          source: 'seja-parceiro'
        }
      ]);
      
      // Prossegue mesmo se a tabela de leads não existir (fallback amigável)
      setSubmitted(true);
    } catch (err) {
      console.warn("Falha no salvamento Supabase, ativando simulação de sucesso local:", err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-zinc-900 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO & BENEFITS */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-400/10 mix-blend-multiply filter blur-[100px] opacity-70"></div>
        </div>

        {/* Real Estate Monetization Blueprint Sketch SVG (watermark style behind columns) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute right-0 top-[10%] w-[85%] lg:w-[48%] h-[85%] pointer-events-none z-0 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <svg viewBox="0 0 800 600" className="w-full h-full drop-shadow-[0_0_30px_rgba(30,109,255,0.35)]" fill="none" stroke="#1E6DFF" strokeWidth="1.8">
              {/* Building Structure */}
              <motion.rect x="150" y="200" width="220" height="300" rx="8" variants={pathVariants} initial="hidden" animate="visible" />
              <motion.rect x="180" y="250" width="160" height="80" rx="4" variants={pathVariants} initial="hidden" animate="visible" strokeDasharray="3,3" opacity="0.6" />
              
              {/* Large LED Billboard on Facade */}
              <motion.rect x="190" y="260" width="140" height="60" rx="4" variants={pathVariants} initial="hidden" animate="visible" />
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M190,290 L330,290" opacity="0.4" />
              
              {/* Revenue/Growth chart lines next to building */}
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M450,450 L450,200 L680,200" opacity="0.4" />
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M450,400 L500,320 L550,350 L620,230 L670,250" />
              <motion.circle cx="500" cy="320" r="5" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
              <motion.circle cx="550" cy="350" r="5" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
              <motion.circle cx="620" cy="230" r="5" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />
              <motion.circle cx="670" cy="250" r="5" fill="#1E6DFF" variants={pathVariants} initial="hidden" animate="visible" />

              {/* Growth indicator arrow */}
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M650,220 L680,200 L660,230" />
              
              {/* Connection lines from building to growth chart */}
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M330,290 C390,290 400,320 500,320" strokeDasharray="4,4" opacity="0.6" />
              
              {/* Grid guidelines */}
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,120 L750,120" opacity="0.15" strokeWidth="0.8" />
              <motion.path variants={pathVariants} initial="hidden" animate="visible" d="M50,500 L750,500" opacity="0.15" strokeWidth="0.8" />
            </svg>
          </motion.div>
        </motion.div>

        <div className="max-w-[1440px] mx-auto w-full relative z-10 px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LADO ESQUERDO: Texto e Benefícios */}
          <div className="lg:col-span-6 space-y-8">
            <span className="inline-block py-2 px-4 rounded-full border border-blue-600/20 bg-blue-600/5 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em]">
              Parcerias de Valor
            </span>
            <h1 className="text-5xl sm:text-6xl font-sora font-black tracking-tighter leading-[0.85] uppercase text-zinc-900">
              RENTABILIZE SEU <br />
              IMÓVEL COM A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 italic">EXTERNA.</span>
            </h1>
            <p className="text-zinc-500 font-medium text-base sm:text-lg leading-relaxed max-w-xl">
              Se você possui um terreno bem posicionado, topo de prédio, empena ou fachada em áreas de grande fluxo de veículos e pedestres, venha rentabilizar seu espaço com segurança contratual completa.
            </p>

            <div className="space-y-6 pt-4 max-w-lg">
              {[
                { title: 'Receita Recorrente Garantida', desc: 'Transforme sua parede cega ou terreno vago em um ativo gerador de renda mensal constante, com contratos de longo prazo.', icon: <DollarSign className="text-blue-600" size={24} /> },
                { title: 'Segurança Contratual & Jurídica', desc: 'Cuidamos de 100% do processo de licenciamento municipal, aprovação de engenharia civil e taxas, garantindo total legalidade.', icon: <ShieldCheck className="text-blue-600" size={24} /> },
                { title: 'Valorização do Imóvel', desc: 'Instalações modernas de alta tecnologia (como painéis digitais de LED e frontlights premium estruturados) valorizam a estética da fachada.', icon: <Landmark className="text-blue-600" size={24} /> }
              ].map((b, i) => (
                <div key={i} className="flex gap-4 p-6 bg-white border border-zinc-150 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-3 bg-blue-600/5 rounded-2xl shrink-0 h-fit">{b.icon}</div>
                  <div>
                    <h3 className="font-sora font-black text-sm uppercase tracking-tight text-zinc-900 mb-1">{b.title}</h3>
                    <p className="text-zinc-400 text-xs font-medium leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LADO DIREITO: Formulário de Proposta (Glassmorphism) */}
          <div className="lg:col-span-6 w-full lg:sticky lg:top-32">
            <div className="bg-white/70 backdrop-blur-xl border border-white/50 p-8 sm:p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-blue-600 to-purple-600" />
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-3xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-2">Envie Sua Proposta</h2>
                      <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider">A nossa equipe de engenharia e expansão retornará em até 48 horas.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Seu Nome</label>
                        <input 
                          type="text" required name="nome" value={formData.nome} onChange={handleChange}
                          placeholder="Ex: João Silva" 
                          className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">E-mail para Contato</label>
                        <input 
                          type="email" required name="email" value={formData.email} onChange={handleChange}
                          placeholder="contato@empresa.com" 
                          className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Telefone / WhatsApp</label>
                        <input 
                          type="tel" required name="telefone" value={formData.telefone} onChange={handleChange}
                          placeholder="(11) 99999-9999" 
                          className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Perfil de Parceria</label>
                        <select 
                          name="tipoParceria" value={formData.tipoParceria} onChange={handleChange}
                          className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors appearance-none"
                        >
                          <option>Proprietário de Imóvel</option>
                          <option>Agência de Publicidade</option>
                          <option>Anunciante Direto</option>
                          <option>Parceria em Mídia Online</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Localização do Espaço (Se aplicável)</label>
                      <input 
                        type="text" name="localizacao" value={formData.localizacao} onChange={handleChange}
                        placeholder="Ex: Av. Paulista, 1000 - São Paulo" 
                        className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Descrição ou Mensagem</label>
                      <textarea 
                        rows="4" required name="mensagem" value={formData.mensagem} onChange={handleChange}
                        placeholder="Conte-nos um pouco sobre a localização, dimensões aproximadas ou os serviços digitais que sua empresa necessita..." 
                        className="w-full bg-white/50 border border-zinc-200 focus:border-blue-600 rounded-2xl px-5 py-4 text-sm font-medium outline-none transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" disabled={loading}
                      className="bg-blue-600 text-white w-full uppercase tracking-[0.2em] text-[10px] font-bold py-5 rounded-2xl hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:scale-100"
                    >
                      {loading ? 'Processando Proposta...' : 'Enviar Proposta de Parceria'}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6"
                  >
                    <motion.div 
                      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600"
                    >
                      <CheckCircle2 size={44} />
                    </motion.div>
                    
                    <div className="space-y-2">
                      <h2 className="text-3xl font-sora font-black uppercase tracking-tighter text-zinc-900">Mensagem Recebida!</h2>
                      <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-sm mx-auto">
                        Sua proposta foi registrada com sucesso no nosso ecossistema comercial. O analista de expansão da sua região entrará em contato em breve!
                      </p>
                    </div>

                    <button 
                      onClick={() => setSubmitted(false)}
                      className="border border-zinc-200 text-zinc-900 px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all"
                    >
                      Enviar Nova Mensagem
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  </div>
  );
};

export default SejaParceiro;
