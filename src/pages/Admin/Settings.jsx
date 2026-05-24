import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';
import { useBranding } from '../../context/BrandingContext';
import { 
  Save, 
  Mail, 
  Phone, 
  Globe, 
  Type, 
  Loader2,
  Smartphone,
  Palette,
  Upload,
  Image as ImageIcon,
  MousePointer2,
  CheckCircle2,
  Search,
  MoveHorizontal,
  User,
  AtSign,
  FileText,
  Camera,
  FileCode,
  Italic,
  Bold,
  X // Importação que estava faltando
} from 'lucide-react';

const SETTINGS_ID = '00000000-0000-0000-0000-000000000000';

const SettingsPage = () => {
  const { settings: globalSettings, refreshSettings } = useBranding();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('geral');
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(null);

  const [settings, setSettings] = useState({
    id: SETTINGS_ID,
    brand_name: 'Externa',
    site_title_text: 'Externa',
    site_description: '',
    logo_url: '',
    favicon_url: '',
    logo_width: 150,
    contact_email: '',
    contact_phone: '',
    site_font: 'Inter',
    admin_title_size: 'text-5xl',
    admin_title_italic: true,
    admin_title_weight: 'font-black',
    admin_photo_url: '',
    admin_username: '',
    admin_display_name: '',
    sitemap_url: ''
  });

  useEffect(() => {
    if (globalSettings) {
      // Garante que campos nulos virem strings vazias para o React não reclamar
      setSettings({
        ...globalSettings,
        site_title_text: globalSettings.site_title_text || '',
        site_description: globalSettings.site_description || '',
        contact_email: globalSettings.contact_email || '',
        contact_phone: globalSettings.contact_phone || '',
        admin_username: globalSettings.admin_username || '',
        admin_display_name: globalSettings.admin_display_name || '',
        logo_url: globalSettings.logo_url || '',
        favicon_url: globalSettings.favicon_url || '',
        sitemap_url: globalSettings.sitemap_url || '',
        admin_photo_url: globalSettings.admin_photo_url || ''
      });
    }
  }, [globalSettings]);

  const handleFileUpload = async (event, type) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(type);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${type}_${Math.random()}.${fileExt}`;
      const filePath = `branding/${fileName}`;

      const { error: uploadError } = await supabase.storage.from('assets').upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('assets').getPublicUrl(filePath);
      setSettings(prev => ({ ...prev, [`${type}_url`]: publicUrl }));
    } catch (error) {
      alert('Erro no upload: ' + error.message);
    } finally {
      setUploading(null);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from('site_settings').upsert({
        ...settings,
        id: SETTINGS_ID,
        updated_at: new Date()
      });
      if (error) throw error;
      await refreshSettings();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Erro ao salvar: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fonts = ['Inter', 'Sora', 'Montserrat', 'Roboto', 'Outfit', 'Plus Jakarta Sans'];

  return (
    <div className="max-w-[1400px] mx-auto animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
        <div>
          <h1 className={`${settings.admin_title_size} ${settings.admin_title_weight} ${settings.admin_title_italic ? 'italic' : ''} tracking-tighter text-zinc-900 uppercase leading-none transition-all`}>
            Configurações
          </h1>
          <p className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mt-3 italic">Painel de Controle Externa</p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={loading}
          className="h-16 bg-blue-600 text-white px-12 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95 group"
        >
          {loading ? <Loader2 size={20} className="animate-spin" /> : (saved ? <CheckCircle2 size={20} /> : <Save size={20} />)}
          {saved ? 'Configurações Salvas' : 'Publicar Alterações'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        <div className="xl:col-span-3 space-y-3">
           {[
             { id: 'geral', label: 'Branding & Identidade', icon: <Globe size={20} />, desc: 'Logos e Títulos' },
             { id: 'perfil', label: 'Perfil de Usuário', icon: <User size={20} />, desc: 'Sua conta admin' },
             { id: 'seo', label: 'SEO & Indexação', icon: <Search size={20} />, desc: 'Google e Sitemaps' },
             { id: 'contato', label: 'Canais de Contato', icon: <Smartphone size={20} />, desc: 'Atendimento' },
             { id: 'aparencia', label: 'Design do Painel', icon: <Palette size={20} />, desc: 'Tipografia Admin' }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id)}
               className={`w-full flex items-center gap-5 px-8 py-6 rounded-[32px] transition-all text-left border-2 ${activeTab === tab.id ? 'bg-zinc-900 border-zinc-900 text-white shadow-2xl translate-x-2' : 'bg-white border-zinc-100 text-zinc-400 hover:border-zinc-200 hover:text-zinc-600'}`}
             >
               <div className={`${activeTab === tab.id ? 'text-blue-400' : 'text-zinc-200'}`}>{tab.icon}</div>
               <div>
                  <span className="block text-[11px] font-black uppercase tracking-widest leading-none mb-1">{tab.label}</span>
                  <span className={`block text-[9px] font-bold uppercase tracking-tighter opacity-50 ${activeTab === tab.id ? 'text-blue-200' : 'text-zinc-400'}`}>{tab.desc}</span>
               </div>
             </button>
           ))}
        </div>

        <div className="xl:col-span-9 bg-white border border-zinc-200 rounded-[48px] p-10 md:p-16 shadow-sm min-h-[600px]">
           
           {activeTab === 'perfil' && (
             <div className="space-y-16 animate-in slide-in-from-right-8 duration-500">
                <div className="flex flex-col md:flex-row items-center gap-10">
                   <div className="relative group">
                      <div className="w-40 h-40 bg-zinc-100 rounded-[48px] border-4 border-white shadow-xl overflow-hidden relative">
                         {settings.admin_photo_url ? (
                            <img src={settings.admin_photo_url} className="w-full h-full object-cover" />
                         ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-300 bg-zinc-50">
                               <User size={64} />
                            </div>
                         )}
                      </div>
                      <label className="absolute bottom-2 right-2 w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg cursor-pointer hover:bg-blue-700 transition-all active:scale-95 border-4 border-white">
                         <Camera size={20} />
                         <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'admin_photo')} />
                      </label>
                   </div>
                   <div className="flex-1 space-y-2">
                      <h3 className="text-2xl font-black italic text-zinc-900 uppercase tracking-tighter">Avatar do Administrador</h3>
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-relaxed">Esta foto será exibida na sidebar e nos seus artigos publicados.</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-zinc-100">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2"><AtSign size={14} className="text-blue-600" /> Nome de Usuário</label>
                      <input type="text" value={settings.admin_username} onChange={e => setSettings({...settings, admin_username: e.target.value})} placeholder="ex: joaosilva" className="w-full h-16 bg-zinc-50 border border-zinc-100 rounded-2xl px-8 text-sm font-bold" />
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2"><User size={14} className="text-blue-600" /> Nome de Exibição (Artigos)</label>
                      <input type="text" value={settings.admin_display_name} onChange={e => setSettings({...settings, admin_display_name: e.target.value})} placeholder="ex: João Silva" className="w-full h-16 bg-zinc-50 border border-zinc-100 rounded-2xl px-8 text-sm font-bold" />
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'geral' && (
             <div className="space-y-16 animate-in slide-in-from-right-8 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Logotipo Principal</h3>
                      <div className="h-56 bg-zinc-50 rounded-[32px] border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center p-6 group relative overflow-hidden">
                         {settings.logo_url ? <img src={settings.logo_url} style={{ width: `${settings.logo_width}px` }} className="max-h-full object-contain transition-all" /> : <ImageIcon size={32} className="text-zinc-200" />}
                         <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all">
                            <Upload size={20} className="mr-2" /> Upload Logo
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                         </label>
                      </div>
                      <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4">
                         <div className="flex justify-between items-center">
                            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 italic"><MoveHorizontal size={14} className="text-blue-600" /> Largura do Logo</label>
                            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{settings.logo_width}px</span>
                         </div>
                         <input type="range" min="50" max="300" value={settings.logo_width} onChange={(e) => setSettings({...settings, logo_width: parseInt(e.target.value)})} className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                      </div>
                   </div>
                   <div className="space-y-6">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Favicon</h3>
                      <div className="h-56 bg-zinc-50 rounded-[32px] border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center p-6 group relative overflow-hidden">
                         {settings.favicon_url ? <img src={settings.favicon_url} className="w-16 h-16 object-contain" /> : <MousePointer2 size={32} className="text-zinc-200" />}
                         <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all">
                            <Upload size={20} className="mr-2" /> Upload Favicon
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'favicon')} />
                         </label>
                      </div>
                   </div>
                </div>
                <div className="space-y-10 pt-10 border-t border-zinc-100">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic">Título do Site</label>
                      <input type="text" value={settings.site_title_text} onChange={e => setSettings({...settings, site_title_text: e.target.value})} className="w-full h-16 bg-zinc-50 border border-zinc-100 rounded-2xl px-8 text-sm font-bold" />
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2">Descrição Institucional / Slogan <FileText size={14} className="text-blue-600" /></label>
                      <textarea value={settings.site_description || ''} onChange={e => setSettings({...settings, site_description: e.target.value})} placeholder="Ex: Campanhas de mídia externa de alto impacto com inteligência geográfica." className="w-full h-32 bg-zinc-50 border border-zinc-100 rounded-3xl p-8 text-sm font-medium resize-none outline-none focus:border-blue-600 transition-all" />
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'aparencia' && (
             <div className="space-y-16 animate-in slide-in-from-right-8 duration-500">
                <div className="space-y-8">
                   <div className="flex items-center gap-4"><Type size={24} className="text-blue-600" /><h3 className="text-2xl font-black italic text-zinc-900 uppercase tracking-tighter">Tipografia Global</h3></div>
                   <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {fonts.map(font => (
                        <button key={font} onClick={() => setSettings({...settings, site_font: font})} className={`p-8 rounded-[32px] border-4 transition-all text-left ${settings.site_font === font ? 'border-blue-600 bg-blue-50/20' : 'border-zinc-50 hover:border-zinc-100'}`}>
                           <span className="block text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-2">{font}</span>
                           <span style={{ fontFamily: font }} className="text-3xl font-black italic text-zinc-900 leading-none">Externa.</span>
                        </button>
                      ))}
                   </div>
                </div>

                <div className="pt-12 border-t border-zinc-100 space-y-10">
                   <div className="flex items-center gap-4"><Palette size={24} className="text-blue-600" /><h3 className="text-2xl font-black italic text-zinc-900 uppercase tracking-tighter">Estilo dos Títulos Admin</h3></div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="space-y-4">
                         <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Tamanho do Título</label>
                         <select value={settings.admin_title_size} onChange={e => setSettings({...settings, admin_title_size: e.target.value})} className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-xs font-bold uppercase cursor-pointer">
                            <option value="text-3xl">Pequeno</option>
                            <option value="text-5xl">Médio</option>
                            <option value="text-7xl">Grande</option>
                         </select>
                      </div>
                      <div className="space-y-4">
                         <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Peso da Fonte</label>
                         <select value={settings.admin_title_weight} onChange={e => setSettings({...settings, admin_title_weight: e.target.value})} className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-xs font-bold uppercase cursor-pointer">
                            <option value="font-light">Leve</option>
                            <option value="font-normal">Normal</option>
                            <option value="font-bold">Negrito</option>
                            <option value="font-black">Black</option>
                         </select>
                      </div>
                      <div className="space-y-4">
                         <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Estilo Itálico</label>
                         <div className="flex gap-2">
                            <button onClick={() => setSettings({...settings, admin_title_italic: true})} className={`flex-1 h-14 rounded-xl text-[10px] font-black uppercase border-2 transition-all flex items-center justify-center gap-2 ${settings.admin_title_italic ? 'bg-zinc-900 border-zinc-900 text-white' : 'bg-white border-zinc-100 text-zinc-400'}`}><Italic size={14} /> Ativo</button>
                            <button onClick={() => setSettings({...settings, admin_title_italic: false})} className={`flex-1 h-14 rounded-xl text-[10px] font-black uppercase border-2 transition-all flex items-center justify-center gap-2 ${!settings.admin_title_italic ? 'bg-zinc-900 border-zinc-900 text-white' : 'bg-white border-zinc-100 text-zinc-400'}`}><X size={14} /> Inativo</button>
                         </div>
                      </div>
                   </div>
                   <div className="p-10 bg-zinc-50 rounded-[32px] border border-zinc-100">
                      <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-6 italic">Pré-visualização do Título:</p>
                      <h1 className={`${settings.admin_title_size} ${settings.admin_title_weight} ${settings.admin_title_italic ? 'italic' : ''} text-zinc-900 uppercase leading-none`}>Configurações</h1>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'seo' && (
              <div className="space-y-12 animate-in slide-in-from-right-8 duration-500">
                 <div className="space-y-6">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Google Search Preview</h3>
                    <div className="p-10 bg-white border border-zinc-100 rounded-[32px] shadow-sm space-y-2">
                       <p className="text-[14px] text-zinc-400 font-inter">www.externa.com.br</p>
                       <h4 className="text-[20px] text-[#1a0dab] font-inter">{settings.site_title_text}</h4>
                       <p className="text-[14px] text-[#4d5156] font-inter max-w-2xl leading-relaxed">{settings.site_description || 'Campanhas de mídia externa de alto impacto. Inteligência geográfica e resultados reais.'}</p>
                    </div>
                 </div>
                 <div className="space-y-6 pt-10 border-t border-zinc-100">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic flex items-center gap-2"><FileCode size={16} className="text-blue-600" /> Indexação (Sitemap.xml)</h3>
                    <div className="flex flex-col md:flex-row items-center gap-6">
                       <label className="flex-1 h-20 bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-[32px] flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-white hover:border-blue-600 transition-all group w-full">
                          <Upload size={18} className="text-zinc-300 group-hover:text-blue-600" /> {uploading === 'sitemap' ? 'Enviando...' : 'Fazer Upload do Sitemap'}
                          <input type="file" className="hidden" accept=".xml" onChange={e => handleFileUpload(e, 'sitemap')} />
                       </label>
                       {settings.sitemap_url && (
                          <a href={settings.sitemap_url} target="_blank" rel="noreferrer" className="px-8 py-4 bg-zinc-100 text-zinc-600 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-zinc-200 transition-all shadow-sm">Ver Arquivo</a>
                       )}
                    </div>
                 </div>
              </div>
           )}

           {activeTab === 'contato' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-in slide-in-from-right-8 duration-500">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic">E-mail Público</label>
                    <input type="email" value={settings.contact_email || ''} onChange={e => setSettings({...settings, contact_email: e.target.value})} className="w-full h-16 bg-zinc-50 border border-zinc-100 rounded-2xl px-8 text-sm font-bold" />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic">WhatsApp Comercial</label>
                    <input type="text" value={settings.contact_phone || ''} onChange={e => setSettings({...settings, contact_phone: e.target.value})} className="w-full h-16 bg-zinc-50 border border-zinc-100 rounded-2xl px-8 text-sm font-bold" />
                 </div>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
