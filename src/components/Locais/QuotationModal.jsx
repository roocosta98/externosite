import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail, Phone, Building2, Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '../../services/supabase';

const QuotationModal = ({ isOpen, onClose, asset }) => {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    clientType: 'comum', // 'comum' | 'agencia'
    name: '',
    email: '',
    phone: '',
  });

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateError, setDateError] = useState('');
  const [availabilityError, setAvailabilityError] = useState('');

  // Reset form and errors when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        startDate: '',
        endDate: '',
        clientType: 'comum',
        name: '',
        email: '',
        phone: '',
      });
      setDateError('');
      setAvailabilityError('');
      setReservations([]);

      if (asset?.id) {
        setLoading(true);
        supabase.from('reservations')
          .select('start_date, end_date')
          .eq('panel_id', asset.id)
          .in('status', ['occupied', 'pending'])
          .then(({ data, error }) => {
            if (error) {
              console.error('Erro ao buscar reservas do painel:', error);
            } else {
              setReservations(data || []);
            }
            setLoading(false);
          });
      }
    }
  }, [isOpen, asset?.id]);

  // Validate dates and availability
  useEffect(() => {
    if (!formData.startDate || !formData.endDate) {
      setDateError('');
      setAvailabilityError('');
      return;
    }

    const start = new Date(formData.startDate + 'T00:00:00');
    const end = new Date(formData.endDate + 'T00:00:00');

    if (start >= end) {
      setDateError('A data final deve ser posterior à data inicial.');
      setAvailabilityError('');
      return;
    }

    // Minimum duration of 1 month (30 days)
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 30) {
      setDateError(`O período mínimo para veiculação é de 1 mês (30 dias). Selecionado: ${diffDays} dias.`);
      setAvailabilityError('');
      return;
    } else {
      setDateError('');
    }

    // Check availability (overlap check)
    const isOverlapping = reservations.some(res => {
      const resStart = new Date(res.start_date + 'T00:00:00');
      const resEnd = new Date(res.end_date + 'T00:00:00');
      
      return (start <= resEnd && end >= resStart);
    });

    if (isOverlapping) {
      setAvailabilityError('Este painel já está reservado no período selecionado. Por favor, escolha outra data.');
    } else {
      setAvailabilityError('');
    }
  }, [formData.startDate, formData.endDate, reservations]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClientTypeChange = (type) => {
    setFormData((prev) => ({ ...prev, clientType: type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (dateError || availabilityError) return;

    const formattedStart = new Date(formData.startDate + 'T00:00:00').toLocaleDateString('pt-BR');
    const formattedEnd = new Date(formData.endDate + 'T00:00:00').toLocaleDateString('pt-BR');

    // Format WhatsApp message
    const message = `Olá, gostaria de solicitar um orçamento para veiculação no painel:
  
📌 *Painel:* ${asset?.title || 'Não informado'}
🆔 *Ref:* ${asset?.id ? asset.id.split('-')[0] : 'Não informada'}
📍 *Localização:* ${asset?.address || ''}, ${asset?.city || ''}
📅 *Período de Divulgação:* de ${formattedStart} a ${formattedEnd}
👤 *Tipo de Cliente:* ${formData.clientType === 'agencia' ? 'Agência' : 'Comum'}
👤 *Nome:* ${formData.name}
📧 *E-mail:* ${formData.email}
📞 *Telefone:* ${formData.phone}`;

    const whatsappUrl = `https://wa.me/5511999062509?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  const hasErrors = !!(dateError || availabilityError);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[6000] flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-[#FAF9F6] w-full max-w-lg rounded-[32px] md:rounded-[40px] shadow-2xl overflow-hidden flex flex-col border border-zinc-100 relative"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-zinc-100 flex justify-between items-center bg-white">
            <div className="flex flex-col">
              <span className="text-blue-600 text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] italic mb-1">
                Solicitar Reserva
              </span>
              <h2 className="text-lg md:text-xl font-sora font-black italic tracking-tighter text-zinc-900 uppercase">
                Orçamento de Painel
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-zinc-100 transition-all text-zinc-400 hover:text-zinc-600"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5 overflow-y-auto max-h-[75vh] scrollbar-hide">
            {/* Info panel badge */}
            {asset && (
              <div className="bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 font-sora font-black text-xs italic uppercase">
                  OOH
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[8px] font-black text-zinc-400 uppercase tracking-wider">
                    Ref: {asset.id.split('-')[0]}
                  </span>
                  <span className="block text-xs font-black text-zinc-900 uppercase italic truncate">
                    {asset.title}
                  </span>
                  <span className="block text-[9px] font-bold text-zinc-400 truncate">
                    {asset.city} - {asset.address}
                  </span>
                </div>
              </div>
            )}

            {/* Date Pickers */}
            <div className="space-y-3">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                Período Desejado de Divulgação (Mínimo 1 mês)
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[8px] font-bold text-zinc-400 ml-2 uppercase">Data Inicial</span>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                    <input
                      required
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full bg-white border border-zinc-200/80 rounded-[20px] py-4 pl-12 pr-4 text-xs font-bold outline-none focus:border-blue-600 transition-all text-zinc-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-bold text-zinc-400 ml-2 uppercase">Data Final</span>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                    <input
                      required
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="w-full bg-white border border-zinc-200/80 rounded-[20px] py-4 pl-12 pr-4 text-xs font-bold outline-none focus:border-blue-600 transition-all text-zinc-800"
                    />
                  </div>
                </div>
              </div>

              {/* Loader during database availability checks */}
              {loading && (
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 italic px-2 animate-pulse">
                  <Loader2 size={12} className="animate-spin text-blue-600" />
                  Consultando disponibilidade do painel...
                </div>
              )}

              {/* Availability or Date Errors */}
              <AnimatePresence>
                {dateError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl text-[10px] font-bold flex items-start gap-2"
                  >
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>{dateError}</span>
                  </motion.div>
                )}

                {availabilityError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-[10px] font-bold flex items-start gap-2"
                  >
                    <AlertCircle size={14} className="shrink-0 mt-0.5 animate-bounce" />
                    <span>{availabilityError}</span>
                  </motion.div>
                )}

                {!hasErrors && formData.startDate && formData.endDate && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-[10px] font-bold flex items-center gap-2"
                  >
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>Painel disponível neste período!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Client Type Toggle */}
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                Tipo de Cliente
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleClientTypeChange('comum')}
                  className={`p-4 rounded-[20px] border flex flex-col items-center gap-2 transition-all ${
                    formData.clientType === 'comum'
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                      : 'bg-white border-zinc-200/80 hover:border-zinc-300 text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  <User size={18} />
                  <span className="text-[9px] font-black uppercase tracking-wider">Cliente Comum</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleClientTypeChange('agencia')}
                  className={`p-4 rounded-[20px] border flex flex-col items-center gap-2 transition-all ${
                    formData.clientType === 'agencia'
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/10'
                      : 'bg-white border-zinc-200/80 hover:border-zinc-300 text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  <Building2 size={18} />
                  <span className="text-[9px] font-black uppercase tracking-wider">Agência</span>
                </button>
              </div>
            </div>

            {/* Nome */}
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                Seu Nome
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Nome completo..."
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white border border-zinc-200/80 rounded-[20px] py-4 pl-12 pr-6 text-xs font-bold outline-none focus:border-blue-600 transition-all text-zinc-800 placeholder:text-zinc-400"
                />
              </div>
            </div>

            {/* Email & Telefone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="email@dominio.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-zinc-200/80 rounded-[20px] py-4 pl-12 pr-6 text-xs font-bold outline-none focus:border-blue-600 transition-all text-zinc-800 placeholder:text-zinc-400"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2 block">
                  Telefone / WhatsApp
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="(11) 99999-9999"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-zinc-200/80 rounded-[20px] py-4 pl-12 pr-6 text-xs font-bold outline-none focus:border-blue-600 transition-all text-zinc-800 placeholder:text-zinc-400"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={hasErrors || loading}
              className={`w-full text-white rounded-[24px] py-5 font-sora font-black uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 transition-all mt-4 ${
                hasErrors || loading
                  ? 'bg-zinc-300 cursor-not-allowed opacity-60'
                  : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/10 active:scale-95'
              }`}
            >
              <Send size={14} /> Enviar Solicitação via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuotationModal;
