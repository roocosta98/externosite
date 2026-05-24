import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, ArrowRight } from 'lucide-react';

const Contato = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Geral',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format fields for WhatsApp
    const whatsappMsg = `Olá Externa Public, recebi uma nova mensagem de contato através do portal:

👤 *Nome:* ${formData.name}
📧 *E-mail:* ${formData.email}
📞 *Telefone:* ${formData.phone}
🎯 *Assunto:* ${formData.subject}
💬 *Mensagem:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/5511999062509?text=${encodeURIComponent(whatsappMsg)}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      window.open(whatsappUrl, '_blank');
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Geral',
        message: '',
      });
      setTimeout(() => setIsSent(false), 5000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Telefone / WhatsApp",
      detail: "(11) 99906-2509",
      subDetail: "Segunda a Sexta, das 9h às 18h",
      link: "https://wa.me/5511999062509"
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "E-mail de Contato",
      detail: "contato@externamidia.com.br",
      subDetail: "Respostas em até 24 horas úteis",
      link: "mailto:contato@externamidia.com.br"
    },
    {
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      title: "Nosso Escritório",
      detail: "Taboão da Serra - SP",
      subDetail: "Atendimento nacional",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 font-inter pt-28 md:pt-36 pb-24 overflow-x-hidden relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-amber-50/40 rounded-full blur-[150px] pointer-events-none z-0"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Column 1: Info & Pitch */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] block">
                Fale Conosco
              </span>
              <h1 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">
                Vamos iniciar uma <span className="text-blue-600">Parceria?</span>
              </h1>
              <p className="text-zinc-500 font-medium text-sm leading-relaxed max-w-md">
                Pronto para destacar sua marca nas ruas ou estruturar uma grande parceria? Entre em contato agora mesmo com nossa equipe especializada.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={idx}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="block bg-white border border-zinc-200/60 p-6 rounded-[24px] shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                        {info.title}
                      </h4>
                      <p className="text-sm font-black text-zinc-900 uppercase italic mt-1 leading-none">
                        {info.detail}
                      </p>
                      <span className="block text-[10px] text-zinc-400 mt-1.5 font-medium">
                        {info.subDetail}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200/60 rounded-[32px] md:rounded-[48px] p-8 md:p-12 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <MessageSquare size={18} />
              </div>
              <h2 className="text-xl md:text-2xl font-sora font-black italic tracking-tighter text-zinc-900 uppercase">
                Enviar Mensagem
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome */}
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                  Seu Nome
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

              {/* Email & Telefone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                    Seu E-mail
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="exemplo@dominio.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800"
                  />
                </div>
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

              {/* Assunto */}
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                  Qual é o Assunto?
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800 cursor-pointer"
                >
                  <option value="Quero Anunciar">Quero Anunciar (Mídia OOH/Física/Online)</option>
                  <option value="Ser Parceiro">Ser Parceiro (Disponibilizar Imóvel/Espaço)</option>
                  <option value="Dúvidas Gerais">Dúvidas Gerais / Suporte</option>
                  <option value="Outros">Outros Assuntos</option>
                </select>
              </div>

              {/* Mensagem */}
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                  Sua Mensagem
                </label>
                <textarea
                  required
                  name="message"
                  rows="4"
                  placeholder="Escreva sua mensagem aqui..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-zinc-50 border border-zinc-100 rounded-[24px] py-4 px-6 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all text-zinc-800 placeholder:text-zinc-400 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-zinc-900 hover:bg-blue-600 text-white rounded-[24px] py-5 font-sora font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : isSent ? (
                  <>
                    <Check size={14} /> Enviado com Sucesso!
                  </>
                ) : (
                  <>
                    <Send size={14} /> Enviar no WhatsApp <ArrowRight size={14} />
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

export default Contato;
