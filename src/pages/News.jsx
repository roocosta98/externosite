import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { 
  Calendar, 
  User, 
  ArrowRight, 
  Loader2, 
  Search,
  Tag
} from 'lucide-react';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setNews(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString('pt-BR');
    } catch (e) {
      return '';
    }
  };

  const filteredNews = news.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-white min-h-screen pt-40 pb-24 font-inter">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <header className="mb-20 space-y-6">
           <span className="text-blue-600 font-black uppercase tracking-[0.2em] text-[10px] italic leading-none block">Nosso Blog</span>
           <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">
              Insights & <span className="text-blue-600">Novidades.</span>
           </h1>
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-10 border-t border-zinc-100">
              <p className="text-zinc-500 font-medium max-w-xl text-lg">As tendências mais recentes do mercado de Mídia Out-of-Home e inteligência geográfica.</p>
              
              {/* BUSCA */}
              <div className="relative group w-full md:w-80">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-blue-600 transition-colors" size={18} />
                 <input 
                    type="text" 
                    placeholder="Buscar artigo..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pl-12 pr-6 text-xs font-bold text-zinc-900 outline-none focus:border-blue-600 focus:bg-white transition-all shadow-sm"
                 />
              </div>
           </div>
        </header>

        {/* LISTAGEM */}
        {loading ? (
          <div className="py-32 text-center">
            <Loader2 className="animate-spin mx-auto text-blue-600 mb-6" size={48} />
            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-300 italic">Buscando conteúdo fresquinho...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {filteredNews.length > 0 ? filteredNews.map((item) => (
              <Link 
                key={item.id} 
                to={`/noticias/${item.slug}`} 
                className="group flex flex-col h-full animate-in fade-in duration-500"
              >
                {/* IMAGEM */}
                <div className="aspect-[16/10] rounded-[40px] overflow-hidden mb-8 border-8 border-white shadow-xl bg-zinc-50 relative">
                  <img 
                    src={item.image_url || 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    alt={item.title} 
                  />
                  <div className="absolute top-6 left-6">
                     <span className="bg-white/90 backdrop-blur-md text-blue-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest italic shadow-sm border border-zinc-100">
                        {item.category || 'Mídia OOH'}
                     </span>
                  </div>
                </div>

                {/* CONTEÚDO */}
                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl font-black italic text-zinc-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                    {item.title}
                  </h3>
                  
                  {/* METADADOS (Autor e Data solicitados) */}
                  <div className="flex items-center gap-6 pt-4 border-t border-zinc-50">
                     <div className="flex items-center gap-2 text-[9px] font-black text-zinc-400 uppercase tracking-widest italic">
                        <User size={14} className="text-blue-600" /> {item.author || 'Equipe Externa'}
                     </div>
                     <div className="flex items-center gap-2 text-[9px] font-black text-zinc-400 uppercase tracking-widest italic">
                        <Calendar size={14} className="text-blue-600" /> {formatDate(item.created_at)}
                     </div>
                  </div>
                </div>

                {/* LINK INDICADOR */}
                <div className="pt-6 mt-auto">
                   <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                      Ler Insight <ArrowRight size={14} />
                   </span>
                </div>
              </Link>
            )) : (
              <div className="col-span-full py-40 text-center bg-zinc-50 rounded-[48px] border-2 border-dashed border-zinc-200">
                 <Tag size={48} className="mx-auto text-zinc-200 mb-6" />
                 <h2 className="text-xl font-black italic text-zinc-400 uppercase tracking-tighter">Nenhum resultado encontrado</h2>
                 <p className="text-zinc-400 text-xs font-bold uppercase mt-2">Tente buscar por outro termo ou categoria.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default News;
