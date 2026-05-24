import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';
import { 
  Eye, 
  MousePointerClick, 
  Target, 
  Clock, 
  Loader2, 
  Zap,
  AlertTriangle,
  ArrowUpRight,
  BarChart3
} from 'lucide-react';

const MetricsPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('lp');
  const [data, setData] = useState({
    topContent: [],
    totalViews: 0,
    totalClicks: 0,
    avgTime: '0s'
  });

  useEffect(() => {
    fetchMetrics();
  }, [filter]);

  const fetchMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch Content Data
      const table = filter === 'lp' ? 'landing_pages' : 'news';
      const { data: contentData, error: contentError } = await supabase
        .from(table)
        .select('id, title, views, slug')
        .order('views', { ascending: false });
      
      if (contentError) throw contentError;

      // 2. Fetch Analytics
      const { data: eventsData, error: eventsError } = await supabase
        .from('analytics_events')
        .select('*');
      
      if (eventsError) throw eventsError;

      const clickEvents = eventsData?.filter(e => e.event_type === 'click' && e.target_type === filter) || [];
      const durationEvents = eventsData?.filter(e => e.event_type === 'duration' && e.target_type === filter) || [];

      // Calcular Totais
      const totalViews = contentData?.reduce((acc, curr) => acc + (curr.views || 0), 0) || 0;
      
      // Tempo Médio
      const totalSeconds = durationEvents?.reduce((acc, curr) => acc + (curr.metadata?.seconds || 0), 0) || 0;
      const avgSeconds = durationEvents.length > 0 ? totalSeconds / durationEvents.length : 0;
      
      const formatAvgTime = (seconds) => {
        if (seconds === 0) return '0s';
        if (seconds < 60) return `${Math.floor(seconds)}s`;
        return `${Math.floor(seconds / 60)}m ${Math.floor(seconds % 60)}s`;
      };

      setData({
        topContent: contentData || [],
        totalViews: totalViews,
        totalClicks: clickEvents.length,
        avgTime: formatAvgTime(avgSeconds)
      });
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const engagementRate = ((data.totalClicks / (data.totalViews || 1)) * 100).toFixed(1);

  if (loading) return <div className="h-[60vh] flex flex-col items-center justify-center space-y-4"><Loader2 size={40} className="animate-spin text-blue-600" /><p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Atualizando Métricas...</p></div>;

  return (
    <div className="w-full space-y-12 animate-in fade-in duration-700 pb-20">
      {error && <div className="bg-red-50 text-red-600 p-6 rounded-3xl flex items-center gap-4 text-xs font-bold"><AlertTriangle size={20} /> Erro ao carregar dados: {error}</div>}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-zinc-200 pb-10">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">Resultados Reais</h1>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-3 italic">Performance de {filter === 'lp' ? 'Landing Pages' : 'Notícias'}</p>
        </div>
        <div className="flex bg-zinc-100 p-1.5 rounded-2xl">
           <button onClick={() => setFilter('lp')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'lp' ? 'bg-white text-blue-600 shadow-sm' : 'text-zinc-400'}`}>Landing Pages</button>
           <button onClick={() => setFilter('news')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'news' ? 'bg-white text-blue-600 shadow-sm' : 'text-zinc-400'}`}>Notícias</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white border border-zinc-200 p-10 rounded-[40px] shadow-sm">
            <Eye className="text-blue-600 mb-6" size={32} />
            <h3 className="text-4xl font-black italic text-zinc-900 tracking-tighter mb-2">{data.totalViews.toLocaleString('pt-BR')}</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Alcance Total</p>
         </div>
         <div className="bg-white border border-zinc-200 p-10 rounded-[40px] shadow-sm">
            <MousePointerClick className="text-orange-500 mb-6" size={32} />
            <h3 className="text-4xl font-black italic text-zinc-900 tracking-tighter mb-2">{data.totalClicks}</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Cliques Rastreados</p>
         </div>
         <div className="bg-white border border-zinc-200 p-10 rounded-[40px] shadow-sm">
            <Target className="text-emerald-500 mb-6" size={32} />
            <h3 className="text-4xl font-black italic text-zinc-900 tracking-tighter mb-2">{engagementRate}%</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Engajamento</p>
         </div>
         <div className="bg-white border border-zinc-200 p-10 rounded-[40px] shadow-sm">
            <Clock className="text-zinc-900 mb-6" size={32} />
            <h3 className="text-4xl font-black italic text-zinc-900 tracking-tighter mb-2">{data.avgTime}</h3>
            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Tempo Médio</p>
         </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-[48px] p-10 md:p-14 shadow-sm">
         <h3 className="text-xl font-black italic text-zinc-900 uppercase tracking-tighter mb-10 flex items-center gap-3">
            <BarChart3 size={24} className="text-blue-600" /> Detalhamento por Página
         </h3>
         <div className="space-y-4">
            {data.topContent.map((item, i) => (
               <div key={item.id} className="flex items-center justify-between p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:bg-white hover:border-blue-600/30 transition-all group">
                  <div>
                     <p className="text-[11px] font-black text-zinc-900 uppercase leading-none mb-1">{item.title}</p>
                     <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest italic">{item.slug}</p>
                  </div>
                  <div className="flex items-center gap-8">
                     <div className="text-right">
                        <p className="text-lg font-black italic text-zinc-900 leading-none">{item.views || 0}</p>
                        <p className="text-[8px] font-black uppercase text-zinc-400 tracking-widest">Views</p>
                     </div>
                     <ArrowUpRight size={18} className="text-zinc-200 group-hover:text-blue-600" />
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default MetricsPage;
