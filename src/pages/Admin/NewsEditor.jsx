import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { useBranding } from '../../context/BrandingContext';
import { 
  ChevronLeft, 
  Save, 
  Globe, 
  Image as ImageIcon,
  FileText,
  Upload,
  X,
  Loader2,
  Tag,
  Search,
  Link as LinkIcon,
  Key,
  Eye,
  Calendar,
  User,
  Layout,
  Type
} from 'lucide-react';

const NewsEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { settings } = useBranding();
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [localPreview, setLocalPreview] = useState(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [activeTab, setActiveTab] = useState('editor');
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    summary: '',
    content: '',
    image_url: '',
    author: '', 
    category: '',
    seo_title: '',
    seo_description: '',
    seo_keywords: ''
  });

  useEffect(() => {
    fetchInitialData();
  }, [id]);

  // LÓGICA CORRIGIDA: Só preenche o autor se o campo estiver VAZIO e for um novo artigo
  useEffect(() => {
    if (!id && settings?.admin_display_name && formData.author === '') {
      setFormData(prev => ({ ...prev, author: settings.admin_display_name }));
    }
  }, [settings, id]); // Removi o formData.author da dependência para evitar loops, mas o IF garante a segurança

  const fetchInitialData = async () => {
    setFetching(true);
    try {
      const { data: catData } = await supabase.from('categories').select('*').order('name');
      setCategories(catData || []);

      if (id) {
        const { data: newsData } = await supabase.from('news').select('*').eq('id', id).single();
        if (newsData) {
          setFormData(newsData);
          if (newsData.image_url) setLocalPreview(newsData.image_url);
        }
      } else if (catData && catData.length > 0) {
        setFormData(prev => ({ ...prev, category: catData[0].name }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview(objectUrl);
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `blog/${fileName}`;
      const { error: uploadError } = await supabase.storage.from('assets').upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('assets').getPublicUrl(filePath);
      setFormData(prev => ({ ...prev, image_url: publicUrl }));
    } catch (error) {
      alert('Erro no upload: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const addKeyword = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = keywordInput.trim().replace(',', '');
      if (tag && !formData.seo_keywords.split(',').includes(tag)) {
        const newKeywords = formData.seo_keywords ? `${formData.seo_keywords},${tag}` : tag;
        setFormData({ ...formData, seo_keywords: newKeywords });
        setKeywordInput('');
      }
    }
  };

  const removeKeyword = (tagToRemove) => {
    const newKeywords = formData.seo_keywords.split(',').filter(tag => tag !== tagToRemove).join(',');
    setFormData({ ...formData, seo_keywords: newKeywords });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { 
        ...formData, 
        seo_title: formData.seo_title || formData.title,
        seo_description: formData.seo_description || formData.summary
      };
      if (id) {
        const { error } = await supabase.from('news').update(payload).eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('news').insert([payload]);
        if (error) throw error;
      }
      navigate('/admin/noticias');
    } catch (error) {
      alert('Erro ao salvar: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (text) => {
    const slug = text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    setFormData(prev => ({ ...prev, title: text, slug: id ? prev.slug : slug }));
  };

  if (fetching) return <div className="p-20 text-center font-black uppercase text-zinc-200 animate-pulse italic">Iniciando Editor...</div>;

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500 pb-20">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-zinc-200 mb-8 bg-white/80 backdrop-blur-md sticky top-0 z-50 -mx-10 px-10">
         <div className="flex items-center gap-5">
            <Link to="/admin/noticias" className="w-12 h-12 bg-white border border-zinc-200 rounded-2xl text-zinc-400 hover:text-blue-600 flex items-center justify-center transition-all shadow-sm">
               <ChevronLeft size={20} />
            </Link>
            <div className="flex bg-zinc-100 p-1.5 rounded-2xl gap-1">
               <button onClick={() => setActiveTab('editor')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'editor' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400 hover:text-zinc-600'}`}>Editor</button>
               <button onClick={() => setActiveTab('preview')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'preview' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400 hover:text-zinc-600'}`}>Visualizar</button>
            </div>
         </div>
         <div className="flex items-center gap-4 mt-4 md:mt-0">
            <button onClick={handleSave} disabled={loading || uploading} className="h-14 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3">
               {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
               {loading ? 'Publicando...' : 'Salvar Alterações'}
            </button>
         </div>
      </div>

      {activeTab === 'editor' ? (
         <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
            <div className="xl:col-span-3 space-y-10">
               <div className="bg-white border border-zinc-200 rounded-[40px] p-10 md:p-14 shadow-sm space-y-10">
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2"><Type size={14} className="text-blue-600" /> Título Editorial</label>
                     <input type="text" value={formData.title} onChange={(e) => generateSlug(e.target.value)} className="w-full h-20 bg-zinc-50 border border-zinc-100 rounded-3xl px-8 text-2xl font-black text-zinc-900 outline-none focus:border-blue-600 transition-all shadow-inner" />
                  </div>
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2"><FileText size={14} className="text-blue-600" /> Resumo (Aparece no Card)</label>
                     <textarea value={formData.summary} onChange={(e) => setFormData({...formData, summary: e.target.value})} className="w-full h-32 bg-zinc-50 border border-zinc-100 rounded-3xl p-8 text-sm font-medium text-zinc-600 outline-none focus:border-blue-600 transition-all shadow-inner resize-none" placeholder="Uma breve descrição do que trata este artigo..." />
                  </div>
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-3 italic flex items-center gap-2"><Globe size={14} className="text-blue-600" /> Corpo do Texto</label>
                     <textarea value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} className="w-full min-h-[500px] bg-zinc-50 border border-zinc-100 rounded-[40px] p-10 text-lg font-medium text-zinc-800 outline-none focus:border-blue-600 transition-all leading-relaxed shadow-inner" />
                  </div>
               </div>

               <div className="bg-white border border-zinc-200 rounded-[40px] p-10 md:p-14 shadow-sm space-y-10">
                  <div className="flex items-center gap-3 border-b border-zinc-100 pb-6">
                     <Search size={20} className="text-blue-600" />
                     <h3 className="text-[11px] font-black uppercase tracking-widest text-zinc-900 italic">Otimização de Busca (SEO)</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-2 flex items-center gap-2">Slug da URL <LinkIcon size={12} /></label>
                        <input type="text" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-6 text-xs font-bold text-blue-600 outline-none italic shadow-inner" />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-2 flex items-center gap-2">Palavras-chave <Key size={12} /></label>
                        <div className="min-h-[56px] w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-2 flex flex-wrap gap-2 shadow-inner">
                           {formData.seo_keywords && formData.seo_keywords.split(',').map((tag, index) => tag && (
                              <span key={index} className="flex items-center gap-1.5 bg-blue-600 text-white pl-3 pr-2 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">
                                 {tag}
                                 <button type="button" onClick={() => removeKeyword(tag)} className="p-0.5 hover:bg-white/20 rounded-full transition-colors"><X size={12} /></button>
                              </span>
                           ))}
                           <input type="text" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} onKeyDown={addKeyword} className="flex-1 bg-transparent border-none outline-none text-xs font-bold text-zinc-900 px-4" placeholder="Adicionar tag..." />
                        </div>
                     </div>
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-2">Meta Descrição (Google)</label>
                     <textarea value={formData.seo_description} onChange={(e) => setFormData({...formData, seo_description: e.target.value})} className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl p-6 text-xs font-medium text-zinc-500 outline-none h-24 resize-none shadow-inner" placeholder="Descrição para os resultados de busca..." />
                  </div>
               </div>
            </div>

            <div className="xl:col-span-1 space-y-8">
               <div className="bg-white border border-zinc-200 rounded-[32px] p-8 shadow-sm space-y-8 sticky top-32">
                  <div className="space-y-4">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 italic"><Tag size={14} className="text-blue-600" /> Categoria</label>
                     <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-[11px] font-black uppercase shadow-sm cursor-pointer">
                        {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                     </select>
                  </div>
                  <div className="space-y-4 pt-6 border-t border-zinc-50">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 italic"><ImageIcon size={14} className="text-orange-500" /> Capa do Artigo</label>
                     <div className="relative group">
                        {localPreview ? (
                           <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-100 shadow-inner">
                              <img src={localPreview} className="w-full h-full object-cover" />
                              <button onClick={() => setLocalPreview(null)} className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-all"><X size={14} /></button>
                           </div>
                        ) : (
                           <label className="flex flex-col items-center justify-center aspect-video bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-2xl cursor-pointer hover:bg-blue-50/50 transition-all group">
                              <Upload size={24} className="text-zinc-200 group-hover:text-blue-600 mb-2" />
                              <span className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Enviar Foto</span>
                              <input type="file" className="hidden" onChange={handleImageUpload} />
                           </label>
                        )}
                     </div>
                  </div>
                  <div className="space-y-4 pt-6 border-t border-zinc-50">
                     <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 italic"><User size={14} className="text-blue-600" /> Autor</label>
                     <input 
                       type="text" 
                       value={formData.author} 
                       onChange={e => setFormData({...formData, author: e.target.value})} 
                       className="w-full h-12 bg-zinc-50 border border-zinc-100 rounded-xl px-4 text-xs font-bold focus:bg-white focus:border-blue-600 outline-none transition-all shadow-sm" 
                     />
                  </div>
               </div>
            </div>
         </div>
      ) : (
         <div className="max-w-4xl mx-auto bg-white rounded-[48px] overflow-hidden shadow-2xl border border-zinc-100 animate-in zoom-in-95 duration-500">
            <div className="aspect-video w-full bg-zinc-100 overflow-hidden relative">
               {formData.image_url ? (
                  <img src={formData.image_url} className="w-full h-full object-cover" />
               ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-200"><ImageIcon size={64} /></div>
               )}
            </div>
            <div className="p-16 md:p-24 space-y-10">
               <div className="flex items-center gap-6">
                  <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">{formData.category || 'Mídia OOH'}</span>
                  <div className="flex items-center gap-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">
                     <User size={14} className="text-blue-600" /> {formData.author}
                     <span className="mx-2 text-zinc-200">/</span>
                     <Calendar size={14} className="text-blue-600" /> {new Date().toLocaleDateString('pt-BR')}
                  </div>
               </div>
               <h1 className="text-5xl font-black italic tracking-tighter text-zinc-900 leading-none uppercase">{formData.title || 'Seu Título Aparecerá Aqui'}</h1>
               {formData.summary && <p className="text-xl text-zinc-400 font-bold italic leading-relaxed">{formData.summary}</p>}
               <div className="prose prose-xl max-w-none text-zinc-700 font-medium leading-relaxed border-t border-zinc-100 pt-10">
                  {formData.content ? formData.content.split('\n').map((p, i) => <p key={i} className="mb-6">{p}</p>) : 'Escreva algo no editor para ver o preview...'}
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default NewsEditor;
