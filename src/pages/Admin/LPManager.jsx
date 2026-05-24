import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../services/supabase';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Globe, 
  Layout, 
  Loader2, 
  Search,
  ExternalLink,
  ChevronRight,
  Code,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle
} from 'lucide-react';

const LPManager = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [toggleLoading, setToggleLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('landing_pages')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setPages(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePublish = async (id, currentStatus) => {
    setToggleLoading(id);
    try {
      const { error } = await supabase
        .from('landing_pages')
        .update({ is_published: !currentStatus })
        .eq('id', id);
      
      if (error) throw error;
      
      setPages(pages.map(p => p.id === id ? { ...p, is_published: !currentStatus } : p));
    } catch (err) {
      alert('Erro ao atualizar status: ' + err.message);
    } finally {
      setToggleLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta Landing Page?')) return;
    try {
      const { error } = await supabase.from('landing_pages').delete().eq('id', id);
      if (error) throw error;
      setPages(pages.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredPages = pages.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full space-y-10 animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-200 pb-10">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">Landing Pages</h1>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-3 italic">Conversão Direct-to-Code</p>
        </div>
        <Link 
          to="/admin/lp/new"
          className="h-16 bg-blue-600 text-white px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
        >
          <Plus size={20} /> Criar Nova LP
        </Link>
      </div>

      {/* BUSCA */}
      <div className="relative group max-w-md">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-blue-600 transition-colors" size={20} />
        <input 
          type="text"
          placeholder="Buscar landing page..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-16 bg-white border border-zinc-200 rounded-2xl pl-16 pr-8 text-sm font-bold text-zinc-900 outline-none focus:border-blue-600 transition-all shadow-sm"
        />
      </div>

      {/* LISTAGEM */}
      {loading ? (
        <div className="py-20 text-center">
          <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={32} />
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-300 italic">Sincronizando Páginas...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredPages.length > 0 ? filteredPages.map((page) => (
            <div key={page.id} className="group bg-white border border-zinc-200 p-6 md:p-8 rounded-[32px] hover:border-blue-600/30 hover:shadow-xl transition-all flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6 w-full md:w-auto">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all border-2 ${page.is_published ? 'bg-blue-50 border-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-zinc-50 border-zinc-100 text-zinc-300'}`}>
                  <Layout size={24} />
                </div>
                <div>
                  <h3 className={`text-xl font-black italic uppercase leading-none transition-colors ${page.is_published ? 'text-zinc-900' : 'text-zinc-400'}`}>{page.title}</h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">/lp/{page.slug}</span>
                    <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
                    <span className={`text-[9px] font-black uppercase tracking-widest italic flex items-center gap-1.5 ${page.is_published ? 'text-blue-600' : 'text-zinc-400'}`}>
                       {page.is_published ? <><CheckCircle2 size={10} /> Ativa</> : <><XCircle size={10} /> Desativada</>}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                {/* BOTÃO ATIVAR/DESATIVAR */}
                <button
                  onClick={() => handleTogglePublish(page.id, page.is_published)}
                  disabled={toggleLoading === page.id}
                  className={`h-12 px-6 rounded-xl flex items-center gap-3 text-[9px] font-black uppercase tracking-widest transition-all border-2 ${page.is_published ? 'bg-zinc-900 border-zinc-900 text-white hover:bg-black' : 'bg-white border-zinc-200 text-zinc-400 hover:border-zinc-900 hover:text-zinc-900'}`}
                >
                  {toggleLoading === page.id ? <Loader2 size={14} className="animate-spin" /> : (page.is_published ? <EyeOff size={14} /> : <Eye size={14} />)}
                  {page.is_published ? 'Desativar' : 'Publicar'}
                </button>

                <a 
                  href={`/lp/${page.slug}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-12 w-12 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center text-zinc-400 hover:text-blue-600 hover:bg-white hover:border-blue-200 transition-all shadow-sm"
                  title="Visualizar"
                >
                  <ExternalLink size={18} />
                </a>
                <Link 
                  to={`/admin/lp/edit/${page.id}`}
                  className="h-12 px-6 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-600 hover:text-blue-600 hover:bg-white hover:border-blue-200 transition-all shadow-sm"
                >
                  <Edit3 size={16} /> Editar
                </Link>
                <button 
                  onClick={() => handleDelete(page.id)}
                  className="h-12 w-12 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center text-zinc-300 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all shadow-sm"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          )) : (
            <div className="py-32 text-center bg-zinc-50 rounded-[40px] border-2 border-dashed border-zinc-200">
               <Code size={40} className="mx-auto text-zinc-200 mb-6" />
               <p className="text-zinc-400 font-black uppercase tracking-widest text-xs italic">Nenhuma landing page encontrada.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LPManager;
