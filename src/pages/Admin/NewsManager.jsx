import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { 
  Plus, 
  Search, 
  FileEdit, 
  Trash2, 
  Globe, 
  User,
  Clock,
  FileText,
  Tag,
  Layers,
  Eye
} from 'lucide-react';

const NewsManager = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('articles');
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [newCat, setNewCat] = useState({ name: '', slug: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: newsData } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (newsData) setNews(newsData);

      const { data: catData } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      setCategories(catData || []);
    } catch (err) {
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCat.name) return;
    try {
      const slug = newCat.slug || newCat.name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
      const { error } = await supabase.from('categories').insert([{ name: newCat.name, slug }]);
      if (error) throw error;
      setNewCat({ name: '', slug: '' });
      fetchData();
    } catch (err) {
      alert('Erro ao criar categoria: ' + err.message);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Excluir esta categoria?')) {
      await supabase.from('categories').delete().eq('id', id);
      fetchData();
    }
  };

  const handleDeleteArticle = async (id) => {
    if (window.confirm('Deseja realmente excluir este artigo?')) {
      await supabase.from('news').delete().eq('id', id);
      fetchData();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h1 className="text-3xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">Gestão de <span className="text-blue-600">Blog</span></h1>
           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2 italic">Controle total sobre artigos e categorias</p>
        </div>
        <button 
          onClick={() => navigate('/admin/noticias/new')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95"
        >
          <Plus size={18} /> Novo Artigo
        </button>
      </div>

      <div className="flex items-center gap-2 p-1.5 bg-zinc-100 rounded-2xl w-fit border border-zinc-200">
         <button onClick={() => setActiveTab('articles')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'articles' ? 'bg-white text-blue-600 shadow-sm border border-zinc-200' : 'text-zinc-400 hover:text-zinc-600'}`}>Postagens ({news.length})</button>
         <button onClick={() => setActiveTab('categories')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'categories' ? 'bg-white text-blue-600 shadow-sm border border-zinc-200' : 'text-zinc-400 hover:text-zinc-600'}`}>Categorias ({categories.length})</button>
      </div>

      {activeTab === 'articles' ? (
        <div className="bg-white border border-zinc-200 rounded-[32px] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-50/50">
                  <th className="p-6 text-[9px] font-black uppercase tracking-widest text-zinc-400">Título</th>
                  <th className="p-6 text-[9px] font-black uppercase tracking-widest text-zinc-400">Categoria</th>
                  <th className="p-6 text-[9px] font-black uppercase tracking-widest text-zinc-400 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {news.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                         <div className="w-14 h-10 rounded-lg bg-zinc-100 overflow-hidden border border-zinc-200">
                            <img src={item.image_url} className="w-full h-full object-cover" />
                         </div>
                         <p className="text-xs font-black text-zinc-900 italic uppercase truncate">{item.title}</p>
                      </div>
                    </td>
                    <td className="p-6 text-[9px] font-black uppercase text-blue-600">{item.category}</td>
                    <td className="p-6 text-right">
                      <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                         <a 
                           href={`/noticias/${item.slug}`} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="p-2.5 bg-white border border-zinc-200 rounded-xl text-zinc-400 hover:text-green-600 transition-all shadow-sm"
                           title="Visualizar no site"
                         >
                            <Eye size={16} />
                         </a>
                         <button onClick={() => navigate(`/admin/noticias/edit/${item.id}`)} className="p-2.5 bg-white border border-zinc-200 rounded-xl text-zinc-400 hover:text-blue-600 transition-all shadow-sm">
                            <FileEdit size={16} />
                         </button>
                         <button onClick={() => handleDeleteArticle(item.id)} className="p-2.5 bg-white border border-zinc-200 rounded-xl text-zinc-400 hover:text-red-500 transition-all shadow-sm">
                            <Trash2 size={16} />
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-[32px] p-8 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-300 mb-8 italic flex items-center gap-2"><Layers size={16} /> Categorias Registradas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {categories.map((cat, i) => (
                    <div key={i} className="flex items-center justify-between p-5 bg-zinc-50 rounded-2xl border border-zinc-100 group">
                       <div className="flex items-center gap-3">
                          <Tag size={16} className="text-blue-600" />
                          <p className="text-xs font-black text-zinc-900 uppercase italic leading-none">{cat.name}</p>
                       </div>
                       <button onClick={() => handleDeleteCategory(cat.id)} className="p-2 text-zinc-300 hover:text-red-500"><Trash2 size={14} /></button>
                    </div>
                 ))}
              </div>
           </div>
           <div className="bg-white border border-zinc-200 rounded-[32px] p-10 shadow-sm h-fit">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-300 mb-8 italic flex items-center gap-2"><Plus size={16} /> Nova Categoria</h3>
              <form onSubmit={handleAddCategory} className="space-y-6">
                 <div className="space-y-3">
                    <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">Nome da Categoria</label>
                    <input required type="text" value={newCat.name} onChange={(e) => setNewCat({...newCat, name: e.target.value})} className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-5 px-8 text-sm font-bold text-zinc-900 outline-none focus:border-blue-600 transition-all" />
                  </div>
                 <button type="submit" className="w-full bg-zinc-900 hover:bg-black text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95">Criar Categoria</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default NewsManager;
