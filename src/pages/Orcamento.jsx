import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Calendar, User, Mail, Phone, Building2, Send, 
  ArrowRight, LayoutGrid, Check, CheckSquare, Square, 
  Globe, Laptop, Printer, Megaphone, Share2, FolderHeart 
} from 'lucide-react';

const Orcamento = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    clientType: 'comum', // 'comum' | 'agencia'
    services: {
      physicalOoh: false,
      digitalOoh: false,
      onlineTraffic: false,
      development: false,
      graphicProduction: false,
      specialProjects: false,
    },
    // Sub-fields for physicalOoh
    physicalOohDetails: {
      cities: '',
      quantity: '1 a 3',
      description: '',
    },
    // Sub-fields for digitalOoh
    digitalOohDetails: {
      frequency: 'Inserção padrão (a cada 2 min)',
      description: '',
    },
    // Sub-fields for onlineTraffic
    onlineTrafficDetails: {
      platforms: [],
      monthlyBudget: 'Até R$ 3.000/mês',
      description: '',
    },
    // Sub-fields for development
    developmentDetails: {
      siteType: 'site', // 'site' | 'lp' | 'ecommerce'
      description: '',
      sitePages: 'Até 5 páginas',
      siteGoal: 'Apresentar Empresa',
      siteCrm: 'Não preciso',
      lpGoal: 'Geração de Leads / Cadastro',
      lpSections: 'Padrão (4 a 6 seções)',
      lpIntegrations: 'WhatsApp / Formulário apenas',
      ecommerceProducts: 'Até 50 produtos',
      ecommerceGateways: 'Mercado Pago',
      ecommerceShipping: 'Correios padrão',
      timeline: 'Padrão (30 a 45 dias)',
    },
    // Sub-fields for graphicProduction
    graphicProductionDetails: {
      materialType: 'Lona para Frontlight',
      needsInstallation: 'Sim, preciso de instalação no local',
      description: '',
    },
    // Sub-fields for specialProjects
    specialProjectsDetails: {
      description: '',
    },
    startDate: '',
    duration: '1 Bi-semana',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubFieldChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleClientTypeChange = (type) => {
    setFormData((prev) => ({ ...prev, clientType: type }));
  };

  const handleServiceToggle = (serviceKey) => {
    setFormData((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [serviceKey]: !prev.services[serviceKey],
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedServicesList = [];
    const detailsText = [];

    // Compile dynamic service details
    if (formData.services.physicalOoh) {
      selectedServicesList.push('Mídia Física (OOH)');
      let txt = `  • *Mídia Física:* Cidades: ${formData.physicalOohDetails.cities || 'Não informado'} | Qtd: ${formData.physicalOohDetails.quantity}`;
      if (formData.physicalOohDetails.description) {
        txt += `\n    _Obs:_ ${formData.physicalOohDetails.description}`;
      }
      detailsText.push(txt);
    }
    if (formData.services.digitalOoh) {
      selectedServicesList.push('Mídia Digital (OOH LED)');
      let txt = `  • *Mídia Digital:* Frequência: ${formData.digitalOohDetails.frequency}`;
      if (formData.digitalOohDetails.description) {
        txt += `\n    _Obs:_ ${formData.digitalOohDetails.description}`;
      }
      detailsText.push(txt);
    }
    if (formData.services.onlineTraffic) {
      selectedServicesList.push('Tráfego Pago');
      let txt = `  • *Tráfego Pago:* Budget: ${formData.onlineTrafficDetails.monthlyBudget} | Canais: ${formData.onlineTrafficDetails.platforms.join(', ') || 'Não especificados'}`;
      if (formData.onlineTrafficDetails.description) {
        txt += `\n    _Obs:_ ${formData.onlineTrafficDetails.description}`;
      }
      detailsText.push(txt);
    }
    if (formData.services.development) {
      selectedServicesList.push('Desenvolvimento Web');
      let webTypeLabel = '';
      let subDetails = '';
      if (formData.developmentDetails.siteType === 'site') {
        webTypeLabel = 'Site Institucional';
        subDetails = `Páginas: ${formData.developmentDetails.sitePages} | Objetivo: ${formData.developmentDetails.siteGoal} | CRM: ${formData.developmentDetails.siteCrm}`;
      } else if (formData.developmentDetails.siteType === 'lp') {
        webTypeLabel = 'Landing Page';
        subDetails = `Objetivo: ${formData.developmentDetails.lpGoal} | Seções: ${formData.developmentDetails.lpSections} | Integrações: ${formData.developmentDetails.lpIntegrations}`;
      } else if (formData.developmentDetails.siteType === 'ecommerce') {
        webTypeLabel = 'E-commerce';
        subDetails = `Qtd Produtos: ${formData.developmentDetails.ecommerceProducts} | Gateways: ${formData.developmentDetails.ecommerceGateways} | Envio: ${formData.developmentDetails.ecommerceShipping}`;
      }
      let txt = `  • *Web & Loja Virtual:* ${webTypeLabel} | Prazo: ${formData.developmentDetails.timeline}\n    _Especificações:_ ${subDetails}`;
      if (formData.developmentDetails.description) {
        txt += `\n    _Obs:_ ${formData.developmentDetails.description}`;
      }
      detailsText.push(txt);
    }
    if (formData.services.graphicProduction) {
      selectedServicesList.push('Produção Gráfica');
      let txt = `  • *Produção Gráfica:* Material: ${formData.graphicProductionDetails.materialType} | Instalação: ${formData.graphicProductionDetails.needsInstallation}`;
      if (formData.graphicProductionDetails.description) {
        txt += `\n    _Obs:_ ${formData.graphicProductionDetails.description}`;
      }
      detailsText.push(txt);
    }
    if (formData.services.specialProjects) {
      selectedServicesList.push('Projetos Especiais');
      let txt = `  • *Projetos Especiais:* ${formData.specialProjectsDetails.description || 'Não especificado'}`;
      detailsText.push(txt);
    }

    const formattedDate = formData.startDate
      ? new Date(formData.startDate + 'T00:00:00').toLocaleDateString('pt-BR')
      : 'A definir';

    // Format fields for WhatsApp message
    const message = `Olá Externa Public, gostaria de solicitar um orçamento para serviços através do portal:

🏢 *Empresa:* ${formData.company || 'Não informada'}
👤 *Contato:* ${formData.name}
📧 *E-mail:* ${formData.email}
📞 *Telefone / WhatsApp:* ${formData.phone}
👤 *Tipo de Cliente:* ${formData.clientType === 'agencia' ? 'Agência' : 'Comum'}

🛠 *Serviços de Interesse:*
${selectedServicesList.join('\n') || 'Nenhum selecionado'}

📋 *Briefing Detalhado:*
${detailsText.length > 0 ? detailsText.join('\n\n') : 'Sem dados adicionais'}

📅 *Data Prevista de Início:* ${formattedDate}
⏳ *Duração da Campanha:* ${formData.duration}
💬 *Detalhes Finais:* ${formData.description || 'Sem observações adicionais'}`;

    const whatsappUrl = `https://wa.me/5511999062509?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      window.open(whatsappUrl, '_blank');
      
      // Reset form
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        clientType: 'comum',
        services: {
          physicalOoh: false,
          digitalOoh: false,
          onlineTraffic: false,
          development: false,
          graphicProduction: false,
          specialProjects: false,
        },
        physicalOohDetails: { cities: '', quantity: '1 a 3', description: '' },
        digitalOohDetails: { frequency: 'Inserção padrão (a cada 2 min)', description: '' },
        onlineTrafficDetails: { platforms: [], monthlyBudget: 'Até R$ 3.000/mês', description: '' },
        developmentDetails: {
          siteType: 'site',
          description: '',
          sitePages: 'Até 5 páginas',
          siteGoal: 'Apresentar Empresa',
          siteCrm: 'Não preciso',
          lpGoal: 'Geração de Leads / Cadastro',
          lpSections: 'Padrão (4 a 6 seções)',
          lpIntegrations: 'WhatsApp / Formulário apenas',
          ecommerceProducts: 'Até 50 produtos',
          ecommerceGateways: 'Mercado Pago',
          ecommerceShipping: 'Correios padrão',
          timeline: 'Padrão (30 a 45 dias)',
        },
        graphicProductionDetails: { materialType: 'Lona para Frontlight', needsInstallation: 'Sim, preciso de instalação no local', description: '' },
        specialProjectsDetails: { description: '' },
        startDate: '',
        duration: '1 Bi-semana',
        description: '',
      });
      setTimeout(() => setIsSent(false), 5000);
    }, 1000);
  };

  const serviceOptions = [
    { key: 'physicalOoh', label: 'Mídia Física OOH', desc: 'Frontlights, Outdoors e Painéis Rodoviários.', icon: <Megaphone size={18} /> },
    { key: 'digitalOoh', label: 'Mídia Digital OOH', desc: 'Painéis e Telas de LED de alta definição.', icon: <Sparkles size={18} /> },
    { key: 'onlineTraffic', label: 'Tráfego Pago / Mídia Online', desc: 'Google, Facebook, Instagram e TikTok Ads.', icon: <Share2 size={18} /> },
    { key: 'development', label: 'Web & Loja Virtual', desc: 'Lojas Virtuais, Landing Pages e Sites de Alto Padrão.', icon: <Laptop size={18} /> },
    { key: 'graphicProduction', label: 'Produção Gráfica', desc: 'Impressão de lonas e adesivos de alta qualidade.', icon: <Printer size={18} /> },
    { key: 'specialProjects', label: 'Projetos Especiais', desc: 'Ações inovadoras, formatos especiais e envelopamento.', icon: <FolderHeart size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 font-inter pt-28 md:pt-36 pb-24 overflow-x-hidden relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        {/* Background elements */}
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-100/40 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-[160px] pointer-events-none z-0"></div>

        <div className="max-w-4xl mx-auto space-y-12 relative z-10">
          {/* Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] block">
              Proposta sob Medida
            </span>
            <h1 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">
              Solicitar <span className="text-blue-600">Orçamento</span>
            </h1>
            <p className="text-zinc-500 font-medium text-sm leading-relaxed">
              Diga-nos quais soluções sua marca precisa. Exibiremos os campos ideias e compilaremos o briefing ideal para nosso time comercial te enviar a melhor proposta.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white border border-zinc-200/60 rounded-[32px] md:rounded-[48px] p-6 md:p-16 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Section 1: Cliente */}
              <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400 border-b border-zinc-100 pb-3 flex items-center gap-2">
                  <User size={14} className="text-blue-600" /> 1. Dados do Solicitante
                </h3>

                {/* Client Type Toggle */}
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                    Você representa uma marca direta ou uma agência?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleClientTypeChange('comum')}
                      className={`p-5 rounded-[24px] border flex items-center gap-4 transition-all ${
                        formData.clientType === 'comum'
                          ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                          : 'bg-zinc-50 border-zinc-100 hover:border-zinc-200 text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      <User size={20} />
                      <div className="text-left">
                        <span className="block text-[10px] font-black uppercase tracking-wider leading-none">Anunciante Comum</span>
                        <span className="text-[9px] opacity-75 font-medium block mt-1">Quero anunciar minha própria empresa</span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleClientTypeChange('agencia')}
                      className={`p-5 rounded-[24px] border flex items-center gap-4 transition-all ${
                        formData.clientType === 'agencia'
                          ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                          : 'bg-zinc-50 border-zinc-100 hover:border-zinc-200 text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      <Building2 size={20} />
                      <div className="text-left">
                        <span className="block text-[10px] font-black uppercase tracking-wider leading-none">Agência de Publicidade</span>
                        <span className="text-[9px] opacity-75 font-medium block mt-1">Busco ativos e soluções para meus clientes</span>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nome */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      Nome do Contato
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Nome completo..."
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800"
                    />
                  </div>

                  {/* Empresa */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      Nome da Empresa / Marca
                    </label>
                    <input
                      required
                      type="text"
                      name="company"
                      placeholder="Razão social ou fantasia..."
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      E-mail Comercial
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="contato@empresa.com.br"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800"
                    />
                  </div>

                  {/* Telefone */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      Telefone / WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Serviços */}
              <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400 border-b border-zinc-100 pb-3 flex items-center gap-2">
                  <LayoutGrid size={14} className="text-blue-600" /> 2. Selecione os Serviços de Interesse
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {serviceOptions.map((opt) => {
                    const isSelected = formData.services[opt.key];
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleServiceToggle(opt.key)}
                        className={`p-5 rounded-[24px] border text-left flex items-start gap-4 transition-all ${
                          isSelected
                            ? 'bg-blue-50/80 border-blue-600 shadow-sm'
                            : 'bg-zinc-50 border-zinc-100 hover:border-zinc-200'
                        }`}
                      >
                        <div className={`mt-0.5 shrink-0 ${isSelected ? 'text-blue-600' : 'text-zinc-400'}`}>
                          {opt.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="block text-[10px] font-black uppercase tracking-wider text-zinc-900 flex items-center justify-between">
                            {opt.label}
                            {isSelected && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
                          </span>
                          <span className="text-[9px] text-zinc-400 font-medium block mt-1 leading-snug">
                            {opt.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Dynamic Inputs for selected services */}
              <AnimatePresence>
                {(Object.values(formData.services).some(Boolean)) && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden"
                  >
                    <h3 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400 border-b border-zinc-100 pb-3 flex items-center gap-2">
                      <Sparkles size={14} className="text-blue-600 animate-pulse" /> 3. Detalhar Serviços Selecionados
                    </h3>

                    {/* physicalOoh Details */}
                    {formData.services.physicalOoh && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <Megaphone size={14} className="text-blue-600" /> Mídia Física OOH
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Cidades de Interesse</label>
                            <input 
                              type="text" 
                              placeholder="Ex: Taboão da Serra, Embu das Artes..." 
                              value={formData.physicalOohDetails.cities}
                              onChange={(e) => handleSubFieldChange('physicalOohDetails', 'cities', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Quantidade Estimada de Pontos</label>
                            <select 
                              value={formData.physicalOohDetails.quantity}
                              onChange={(e) => handleSubFieldChange('physicalOohDetails', 'quantity', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                            >
                              <option value="1 a 3">1 a 3 painéis</option>
                              <option value="4 a 10">4 a 10 painéis</option>
                              <option value="Mais de 10">Mais de 10 painéis</option>
                            </select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Observações / Detalhes para Mídia Física</label>
                          <textarea 
                            rows="2"
                            placeholder="Descreva detalhes específicos da localização ou formato desejado..." 
                            value={formData.physicalOohDetails.description || ''}
                            onChange={(e) => handleSubFieldChange('physicalOohDetails', 'description', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* digitalOoh Details */}
                    {formData.services.digitalOoh && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <Sparkles size={14} className="text-blue-600" /> Mídia Digital OOH (LED)
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Frequência Desejada no Painel</label>
                          <select 
                            value={formData.digitalOohDetails.frequency}
                            onChange={(e) => handleSubFieldChange('digitalOohDetails', 'frequency', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                          >
                            <option value="Inserção padrão (a cada 2 min)">Inserção padrão (a cada 2 min)</option>
                            <option value="Alta frequência (a cada 1 min)">Alta frequência (a cada 1 min)</option>
                            <option value="Exclusividade / Dominação total">Exclusividade / Dominação total (100% da cota)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Observações / Detalhes para Mídia Digital</label>
                          <textarea 
                            rows="2"
                            placeholder="Descreva detalhes adicionais ou locais de preferência das telas digitais..." 
                            value={formData.digitalOohDetails.description || ''}
                            onChange={(e) => handleSubFieldChange('digitalOohDetails', 'description', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* onlineTraffic Details */}
                    {formData.services.onlineTraffic && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <Share2 size={14} className="text-blue-600" /> Tráfego Pago / Mídia Online
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Investimento de Mídia Mensal</label>
                            <select 
                              value={formData.onlineTrafficDetails.monthlyBudget}
                              onChange={(e) => handleSubFieldChange('onlineTrafficDetails', 'monthlyBudget', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                            >
                              <option value="Até R$ 3.000/mês">Até R$ 3.000 / mês</option>
                              <option value="R$ 3.000 a R$ 10.000/mês">R$ 3.000 a R$ 10.000 / mês</option>
                              <option value="Acima de R$ 10.000/mês">Acima de R$ 10.000 / mês</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Canais de Anúncio Preferenciais</label>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {['Google Ads', 'Instagram / Facebook', 'TikTok Ads', 'LinkedIn Ads'].map(plat => {
                                const isSelected = formData.onlineTrafficDetails.platforms.includes(plat);
                                return (
                                  <button
                                    key={plat}
                                    type="button"
                                    onClick={() => {
                                      const current = formData.onlineTrafficDetails.platforms;
                                      const next = current.includes(plat)
                                        ? current.filter(p => p !== plat)
                                        : [...current, plat];
                                      handleSubFieldChange('onlineTrafficDetails', 'platforms', next);
                                    }}
                                    className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider transition-all ${
                                      isSelected ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-300'
                                    }`}
                                  >
                                    {plat}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Observações / Detalhes para Anúncios</label>
                          <textarea 
                            rows="2"
                            placeholder="Descreva seu público-alvo ou algum objetivo de tráfego (ex: leads, vendas, visitas no site)..." 
                            value={formData.onlineTrafficDetails.description || ''}
                            onChange={(e) => handleSubFieldChange('onlineTrafficDetails', 'description', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* development Details */}
                    {formData.services.development && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-6"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <Laptop size={14} className="text-blue-600" /> Desenvolvimento Web & Loja Virtual
                        </div>

                        {/* Segment Buttons for Web Type Selection */}
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">
                            Qual tipo de solução web você precisa?
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {[
                              { key: 'site', label: 'Site Institucional', desc: 'Presença Corporativa' },
                              { key: 'lp', label: 'Landing Page', desc: 'Foco em Conversão' },
                              { key: 'ecommerce', label: 'E-commerce', desc: 'Loja Virtual Completa' }
                            ].map((item) => {
                              const isSelected = formData.developmentDetails.siteType === item.key;
                              return (
                                <button
                                  key={item.key}
                                  type="button"
                                  onClick={() => handleSubFieldChange('developmentDetails', 'siteType', item.key)}
                                  className={`p-4 rounded-2xl border text-center transition-all ${
                                    isSelected
                                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                                      : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300'
                                  }`}
                                >
                                  <span className="block text-[10px] font-black uppercase tracking-wider leading-none">{item.label}</span>
                                  <span className="text-[8px] opacity-75 font-medium block mt-1">{item.desc}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Conditional Micro-forms */}
                        {formData.developmentDetails.siteType === 'site' && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-2xl border border-zinc-100"
                          >
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Páginas Estimadas</label>
                              <select 
                                value={formData.developmentDetails.sitePages}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'sitePages', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Até 5 páginas">Até 5 páginas</option>
                                <option value="6 a 10 páginas">6 a 10 páginas</option>
                                <option value="Mais de 10 páginas">Mais de 10 páginas</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Objetivo Principal</label>
                              <select 
                                value={formData.developmentDetails.siteGoal}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'siteGoal', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Apresentar Empresa">Apresentar Empresa</option>
                                <option value="Gerar Leads/Contatos">Gerar Leads / Contatos</option>
                                <option value="Portfólio/Exposição">Portfólio / Exposição de Projetos</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Integração CRM</label>
                              <select 
                                value={formData.developmentDetails.siteCrm}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'siteCrm', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Não preciso">Não preciso de integração</option>
                                <option value="RD Station">RD Station CRM</option>
                                <option value="Hubspot">Hubspot CRM</option>
                                <option value="Outros / Não decidi">Outros / Não decidi</option>
                              </select>
                            </div>
                          </motion.div>
                        )}

                        {formData.developmentDetails.siteType === 'lp' && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-2xl border border-zinc-100"
                          >
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Objetivo da LP</label>
                              <select 
                                value={formData.developmentDetails.lpGoal}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'lpGoal', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Geração de Leads / Cadastro">Geração de Leads / Cadastro</option>
                                <option value="Venda de Produto Único">Venda de Produto Único</option>
                                <option value="Lançamento de Infoproduto/Serviço">Lançamento de Serviço/Curso</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Estrutura de Seções</label>
                              <select 
                                value={formData.developmentDetails.lpSections}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'lpSections', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Padrão (4 a 6 seções)">Padrão (4 a 6 seções)</option>
                                <option value="Completa (mais de 6 seções)">Completa (mais de 6 seções)</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Integrações de Lead</label>
                              <select 
                                value={formData.developmentDetails.lpIntegrations}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'lpIntegrations', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="WhatsApp / Formulário apenas">WhatsApp / Formulário apenas</option>
                                <option value="ActiveCampaign / RD Station">E-mail Marketing (Active/RD)</option>
                                <option value="Pixel Facebook / Google Ads">Pixel e Tags de Rastreamento</option>
                              </select>
                            </div>
                          </motion.div>
                        )}

                        {formData.developmentDetails.siteType === 'ecommerce' && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-2xl border border-zinc-100"
                          >
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Produtos Estimados</label>
                              <select 
                                value={formData.developmentDetails.ecommerceProducts}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'ecommerceProducts', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Até 50 produtos">Até 50 produtos</option>
                                <option value="51 a 200 produtos">51 a 200 produtos</option>
                                <option value="Mais de 200 produtos">Mais de 200 produtos</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Meio de Pagamento</label>
                              <select 
                                value={formData.developmentDetails.ecommerceGateways}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'ecommerceGateways', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Mercado Pago">Mercado Pago</option>
                                <option value="Asaas">Asaas</option>
                                <option value="Pagar.me / Stripe">Pagar.me / Stripe</option>
                                <option value="Outros / A combinar">Outros / A combinar</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Métodos de Envio</label>
                              <select 
                                value={formData.developmentDetails.ecommerceShipping}
                                onChange={(e) => handleSubFieldChange('developmentDetails', 'ecommerceShipping', e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2 px-3 text-xs font-bold outline-none text-zinc-800 cursor-pointer"
                              >
                                <option value="Correios padrão">Correios padrão</option>
                                <option value="Melhor Envio / Frenet">Melhor Envio / Frenet (Múltiplos)</option>
                                <option value="Transportadoras / Retirada">Transportadoras / Retirada Física</option>
                              </select>
                            </div>
                          </motion.div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Prazo de Lançamento</label>
                            <select 
                              value={formData.developmentDetails.timeline}
                              onChange={(e) => handleSubFieldChange('developmentDetails', 'timeline', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                            >
                              <option value="Urgente (menos de 15 dias)">Urgente (menos de 15 dias)</option>
                              <option value="Padrão (30 a 45 dias)">Padrão (30 a 45 dias)</option>
                              <option value="Sem pressa">Sem pressa / Planejamento estruturado</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Observações / Detalhes de Funcionalidades</label>
                            <textarea 
                              rows="2"
                              placeholder="Fale um pouco mais sobre o que seu site/landing page/loja precisa ter..." 
                              value={formData.developmentDetails.description || ''}
                              onChange={(e) => handleSubFieldChange('developmentDetails', 'description', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* graphicProduction Details */}
                    {formData.services.graphicProduction && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <Printer size={14} className="text-blue-600" /> Produção Gráfica
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Tipo de Material</label>
                            <select 
                              value={formData.graphicProductionDetails.materialType}
                              onChange={(e) => handleSubFieldChange('graphicProductionDetails', 'materialType', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                            >
                              <option value="Lona para Frontlight">Lona para Frontlight (com acabamento em ilhós)</option>
                              <option value="Lona para Outdoor">Lona para Outdoor comum</option>
                              <option value="Adesivos Vinílicos (Envelopamento)">Adesivos Vinílicos (Envelopamento)</option>
                              <option value="Placas Rígidas / Outros">Placas Rígidas / Outros</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Serviço de Instalação e Aplicação?</label>
                            <select 
                              value={formData.graphicProductionDetails.needsInstallation}
                              onChange={(e) => handleSubFieldChange('graphicProductionDetails', 'needsInstallation', e.target.value)}
                              className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 cursor-pointer"
                            >
                              <option value="Sim, preciso de instalação no local">Sim, preciso de instalação no local</option>
                              <option value="Não, apenas a impressão do material">Não, apenas a impressão do material</option>
                            </select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Observações / Detalhes de Produção</label>
                          <textarea 
                            rows="2"
                            placeholder="Descreva tamanhos, quantidades extras ou detalhes da aplicação..." 
                            value={formData.graphicProductionDetails.description || ''}
                            onChange={(e) => handleSubFieldChange('graphicProductionDetails', 'description', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* specialProjects Details */}
                    {formData.services.specialProjects && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4"
                      >
                        <div className="text-xs font-black uppercase tracking-wider text-zinc-800 flex items-center gap-2">
                          <FolderHeart size={14} className="text-blue-600" /> Projetos Especiais & Customizados
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-zinc-400 block ml-2">Descreva a Ação / Ideia</label>
                          <textarea 
                            rows="4"
                            placeholder="Descreva detalhes como formatos, materiais ou ações inovadoras..."
                            value={formData.specialProjectsDetails.description || ''}
                            onChange={(e) => handleSubFieldChange('specialProjectsDetails', 'description', e.target.value)}
                            className="w-full bg-white border border-zinc-200/80 rounded-2xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-600 text-zinc-800 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>

              {/* Section 4: Detalhes Gerais da Campanha */}
              <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-400 border-b border-zinc-100 pb-3 flex items-center gap-2">
                  <Calendar size={14} className="text-blue-600" /> 4. Detalhes Cronológicos e Adicionais
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Data Início */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      Data Prevista de Início
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800 cursor-pointer"
                    />
                  </div>

                  {/* Duração */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                      Período Estimado da Campanha / Projeto
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800 cursor-pointer"
                    >
                      <option value="1 Bi-semana">1 Bi-semana (14 dias)</option>
                      <option value="2 Bi-semanas">2 Bi-semanas (28 dias)</option>
                      <option value="1 Mês">1 Mês</option>
                      <option value="3 Meses">3 Meses (Trimestral)</option>
                      <option value="Semestral / Contínuo">Semestral / Contínuo</option>
                      <option value="A definir">A definir / Outro período</option>
                    </select>
                  </div>
                </div>

                {/* Briefing */}
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                    Observações e Objetivos Gerais da Marca
                  </label>
                  <textarea
                    name="description"
                    rows="4"
                    placeholder="Quais são os objetivos de marketing ou vendas dessa ação?"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-[24px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800 placeholder:text-zinc-400 resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-zinc-900 hover:bg-blue-600 text-white rounded-[24px] py-5 font-sora font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 mt-4"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : isSent ? (
                  <>
                    <Check size={14} /> Solicitação Enviada!
                  </>
                ) : (
                  <>
                    <Send size={14} /> Solicitar Orçamento via WhatsApp <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orcamento;
