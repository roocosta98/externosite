import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { 
  ChevronLeft, 
  Save, 
  Code, 
  Globe, 
  Eye, 
  Loader2, 
  FileCode, 
  Palette, 
  Zap,
  Layout,
  Search,
  Key
} from 'lucide-react';

const LPEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const [activeTab, setActiveTab] = useState('html'); // html, css, js, seo

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    html_content: '',
    css_content: '',
    js_content: '',
    seo_title: '',
    seo_description: '',
    seo_keywords: '',
    status: 'published'
  });

  useEffect(() => {
    if (id) fetchLP();
  }, [id]);

  const fetchLP = async () => {
    setFetching(true);
    try {
      const { data, error } = await supabase
        .from('landing_pages')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      if (data) setFormData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { 
        ...formData, 
        seo_title: formData.seo_title || formData.title 
      };

      if (id) {
        const { error } = await supabase.from('landing_pages').update(payload).eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('landing_pages').insert([payload]);
        if (error) throw error;
      }
      navigate('/admin/lp');
    } catch (error) {
      alert('Erro ao salvar: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (text) => {
    const slug = text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    setFormData(prev => ({ ...prev, title: text, slug: slug }));
  };

  if (fetching) return <div className="p-20 text-center font-black uppercase text-zinc-200 animate-pulse italic">Iniciando Motor de LPs...</div>;

  return (
    <div className="w-full space-y-8 pb-20">
      {/* HEADER ESTRATÉGICO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-zinc-200 mb-8 bg-white/80 backdrop-blur-md sticky top-0 z-50 -mx-10 px-10">
         <div className="flex items-center gap-5">
            <Link to="/admin/lp" className="w-12 h-12 bg-white border border-zinc-200 rounded-2xl text-zinc-400 hover:text-blue-600 flex items-center justify-center transition-all shadow-sm">
               <ChevronLeft size={20} />
            </Link>
            <div>
               <h1 className="text-xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">
                  {id ? 'Editar Landing Page' : 'Nova Landing Page'}
               </h1>
               <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mt-1">Construtor de Código Direto</p>
            </div>
         </div>
         <div className="flex items-center gap-4 mt-4 md:mt-0">
            {id && (
               <a href={`/lp/${formData.slug}`} target="_blank" rel="noopener noreferrer" className="h-14 bg-white border border-zinc-200 text-zinc-600 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-zinc-50 flex items-center gap-3 shadow-sm">
                  <Eye size={18} /> Preview Real
               </a>
            )}
            <button onClick={handleSave} disabled={loading} className="h-14 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3">
               {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
               {loading ? 'Processando...' : 'Publicar LP'}
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
         {/* LADO ESQUERDO: EDITOR DE CÓDIGO */}
         <div className="xl:col-span-3">
            <div className="bg-white border border-zinc-200 rounded-[40px] overflow-hidden shadow-sm">
               {/* TABS DO EDITOR */}
               <div className="flex border-b border-zinc-100 bg-zinc-50/50 p-2 gap-1">
                  {[
                    { id: 'html', label: 'Estrutura (HTML)', icon: <FileCode size={14} /> },
                    { id: 'css', label: 'Estilo (CSS)', icon: <Palette size={14} /> },
                    { id: 'js', label: 'Lógica (JS)', icon: <Zap size={14} /> }
                  ].map(tab => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${activeTab === tab.id ? 'bg-white text-blue-600 shadow-sm border border-zinc-100' : 'text-zinc-400 hover:text-zinc-600'}`}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
               </div>

               {/* ÁREAS DE TEXTO */}
               <div className="p-8">
                  {activeTab === 'html' && (
                    <textarea 
                      value={formData.html_content} 
                      onChange={(e) => setFormData({...formData, html_content: e.target.value})}
                      className="w-full min-h-[600px] bg-zinc-900 text-green-400 p-8 rounded-3xl font-mono text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="<!-- Cole seu HTML aqui -->"
                    />
                  )}
                  {activeTab === 'css' && (
                    <textarea 
                      value={formData.css_content} 
                      onChange={(e) => setFormData({...formData, css_content: e.target.value})}
                      className="w-full min-h-[600px] bg-zinc-900 text-blue-300 p-8 rounded-3xl font-mono text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="/* Cole seu CSS aqui (sem tags <style>) */"
                    />
                  )}
                  {activeTab === 'js' && (
                    <textarea 
                      value={formData.js_content} 
                      onChange={(e) => setFormData({...formData, js_content: e.target.value})}
                      className="w-full min-h-[600px] bg-zinc-900 text-orange-200 p-8 rounded-3xl font-mono text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500/20"
                      placeholder="// Cole seu Javascript aqui (sem tags <script>)"
                    />
                  )}
               </div>
            </div>
         </div>

         {/* LADO DIREITO: CONFIGURAÇÕES */}
         <div className="xl:col-span-1 space-y-8">
            {/* SEO & IDENTIDADE */}
            <div className="bg-white border border-zinc-200 rounded-[32px] p-8 shadow-sm space-y-8">
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Nome da Campanha</label>
                  <input 
                    type="text" 
                    value={formData.title} 
                    onChange={(e) => generateSlug(e.target.value)}
                    className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-6 text-sm font-bold text-zinc-900 outline-none focus:border-blue-600 transition-all"
                    placeholder="Ex: Black Friday 2026"
                  />
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">URL (Slug)</label>
                  <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-100 rounded-2xl px-4 h-14">
                     <span className="text-[10px] font-black text-zinc-300">/lp/</span>
                     <input 
                        type="text" 
                        value={formData.slug} 
                        onChange={(e) => setFormData({...formData, slug: e.target.value})}
                        className="bg-transparent border-none outline-none text-xs font-bold text-blue-600 w-full"
                     />
                  </div>
               </div>
            </div>

            {/* SEO AVANÇADO */}
            <div className="bg-white border border-zinc-200 rounded-[32px] p-8 shadow-sm space-y-8">
               <div className="flex items-center gap-2 border-b border-zinc-50 pb-4">
                  <Search size={16} className="text-blue-600" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-900 italic">SEO Metadados</h3>
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Meta Title</label>
                  <input type="text" value={formData.seo_title} onChange={(e) => setFormData({...formData, seo_title: e.target.value})} className="w-full h-12 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-xs font-bold text-zinc-600 outline-none" />
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Meta Description</label>
                  <textarea value={formData.seo_description} onChange={(e) => setFormData({...formData, seo_description: e.target.value})} className="w-full h-24 bg-zinc-50 border border-zinc-100 rounded-xl p-4 text-xs font-medium text-zinc-500 outline-none resize-none" />
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Palavras-chave</label>
                  <input type="text" value={formData.seo_keywords} onChange={(e) => setFormData({...formData, seo_keywords: e.target.value})} className="w-full h-12 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-xs font-bold text-zinc-600 outline-none" placeholder="landing, oferta, externa..." />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default LPEditor;
