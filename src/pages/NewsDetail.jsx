import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { 
  Calendar, 
  User, 
  ChevronLeft, 
  Clock,
  Eye,
  Share2,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';

const NewsDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [avgReadingTime, setAvgReadingTime] = useState(null);
  
  const startTimeRef = useRef(Date.now());
  const articleIdRef = useRef(null);

  const sendTimeSpent = async () => {
    if (!articleIdRef.current) return;
    const durationSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
    if (durationSeconds > 2) {
      await supabase.from('analytics_events').insert([{
        event_type: 'duration',
        target_id: articleIdRef.current,
        target_type: 'news',
        label: 'Tempo de Leitura Real',
        metadata: { seconds: durationSeconds }
      }]);
    }
  };

  useEffect(() => {
    fetchArticle();
    window.scrollTo(0, 0);
    startTimeRef.current = Date.now();
    window.addEventListener('beforeunload', sendTimeSpent);
    return () => {
      sendTimeSpent();
      window.removeEventListener('beforeunload', sendTimeSpent);
    };
  }, [slug]);

  const fetchArticle = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('news').select('*').eq('slug', slug).single();
      if (error) throw error;
      
      setArticle(data);
      articleIdRef.current = data.id;

      if (data) {
        // CHAMADA INTELIGENTE: Trava de 10h por IP
        await supabase.rpc('increment_view_smart', { 
          target_id: data.id, 
          target_table: 'news' 
        });

        // Buscar tempo médio real
        const { data: events } = await supabase
          .from('analytics_events')
          .select('metadata')
          .eq('target_id', data.id)
          .eq('event_type', 'duration');

        if (events?.length > 0) {
          const avg = events.reduce((acc, curr) => acc + (curr.metadata?.seconds || 0), 0) / events.length;
          setAvgReadingTime(avg < 60 ? `${Math.floor(avg)}s` : `${Math.floor(avg / 60)} min`);
        }
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!article) return <div className="min-h-screen flex items-center justify-center text-zinc-400 font-bold uppercase tracking-widest text-[10px] italic">Artigo não encontrado</div>;

  return (
    <div className="bg-white min-h-screen pt-40 pb-24 font-inter">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-blue-600 transition-all text-[10px] font-black uppercase tracking-widest italic group">
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Voltar para o portal
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <article className="space-y-12">
              <header className="space-y-8">
                <div className="flex items-center justify-between">
                   <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest italic shadow-lg shadow-blue-600/20">{article.category || 'Mídia OOH'}</span>
                   <div className="flex items-center gap-2 text-[10px] font-black text-zinc-300 uppercase tracking-widest italic bg-zinc-50 px-4 py-1.5 rounded-full border border-zinc-100">
                      <Eye size={14} className="text-blue-600" /> {article.views || 0} visualizações
                   </div>
                </div>
                <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-zinc-900 uppercase leading-[1]">{article.title}</h1>
                <div className="flex flex-wrap items-center gap-8 py-8 border-y border-zinc-100">
                   <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-black uppercase tracking-widest italic"><User size={16} className="text-blue-600" /> {article.author}</div>
                   <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-black uppercase tracking-widest italic ml-auto">
                      <Clock size={16} className="text-blue-600" /> {avgReadingTime ? `Tempo Médio: ${avgReadingTime}` : 'Calculando...'}
                   </div>
                </div>
              </header>
              <div className="aspect-video w-full rounded-[48px] overflow-hidden shadow-2xl border-8 border-white bg-zinc-50">
                 <img src={article.image_url} className="w-full h-full object-cover" alt={article.title} />
              </div>
              <div className="text-zinc-800 leading-relaxed font-medium text-xl md:text-2xl space-y-10 whitespace-pre-wrap max-w-none">{article.content}</div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
