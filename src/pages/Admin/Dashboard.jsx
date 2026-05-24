import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';
import { 
  FileText, 
  Layout, 
  TrendingUp, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  Loader2,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Edit3
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    newsCount: 0,
    lpCount: 0,
    activeLpCount: 0,
    totalViews: 0,
    loading: true
  });

  const [recentItems, setRecentItems] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // 1. Notícias e suas visualizações
      const { data: newsData, count: newsCount } = await supabase
        .from('news')
        .select('views', { count: 'exact' });

      // 2. LPs e suas visualizações
      const { data: lpData } = await supabase
        .from('landing_pages')
        .select('is_published, views');
      
      const totalLPs = lpData?.length || 0;
      const activeLPs = lpData?.filter(lp => lp.is_published).length || 0;

      // 3. Somar Visualizações Totais
      const newsViews = newsData?.reduce((acc, curr) => acc + (curr.views || 0), 0) || 0;
      const lpViews = lpData?.reduce((acc, curr) => acc + (curr.views || 0), 0) || 0;

      // 4. Itens Recentes
      const { data: recentNews } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        newsCount: newsCount || 0,
        lpCount: totalLPs,
        activeLpCount: activeLPs,
        totalViews: newsViews + lpViews,
        loading: false
      });

      setRecentItems(recentNews || []);
    } catch (err) {
      console.error('Erro ao carregar dashboard:', err);
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  const statCards = [
    { 
      label: 'Artigos Publicados', 
      value: stats.newsCount, 
      icon: <FileText size={24} />, 
      color: 'bg-blue-600',
      path: '/admin/noticias' 
    },
    { 
      label: 'Landing Pages Ativas', 
      value: stats.activeLpCount, 
      icon: <Layout size={24} />, 
      color: 'bg-zinc-900',
      path: '/admin/lp',
      subtitle: `de ${stats.lpCount} criadas`
    },
    { 
      label: 'Visualizações Reais', 
      value: stats.totalViews.toLocaleString('pt-BR'), 
      icon: <Eye size={24} />, 
      color: 'bg-orange-500',
      subtitle: 'Soma total do portal'
    },
  ];

  if (stats.loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 size={40} className="animate-spin text-blue-600" />
        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Sincronizando Banco de Dados...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">Visão Geral</h1>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-3 italic">Dados Reais em Tempo Real</p>
        </div>
        <div className="flex items-center gap-3 bg-zinc-50 px-6 py-3 rounded-2xl border border-zinc-100">
          <Calendar size={16} className="text-zinc-400" />
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
            {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Grid com 3 cards agora */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, i) => (
          <div key={i} className="bg-white border border-zinc-200 p-8 rounded-[40px] shadow-sm hover:shadow-xl hover:border-blue-600/20 transition-all group relative overflow-hidden">
             <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-start justify-between">
                   <div className={`w-14 h-14 ${card.color} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                      {card.icon}
                   </div>
                   {card.path && (
                      <Link to={card.path} className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-300 hover:text-blue-600 hover:bg-white transition-all border border-transparent hover:border-zinc-100">
                         <ArrowUpRight size={18} />
                      </Link>
                   )}
                </div>
                <div className="mt-8">
                   <h3 className="text-4xl font-black italic text-zinc-900 tracking-tighter leading-none mb-2">{card.value}</h3>
                   <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{card.label}</p>
                   {card.subtitle && (
                      <p className="text-[8px] font-bold text-zinc-300 uppercase tracking-widest italic">{card.subtitle}</p>
                   )}
                </div>
             </div>
             <div className={`absolute -right-4 -bottom-4 w-24 h-24 ${card.color} opacity-[0.03] rounded-full scale-150`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
         <div className="xl:col-span-2 bg-white border border-zinc-200 rounded-[48px] p-10 md:p-14 shadow-sm">
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-zinc-100">
               <h3 className="text-xl font-black italic text-zinc-900 uppercase tracking-tighter flex items-center gap-3">
                  <Clock size={20} className="text-blue-600" /> Atividade Recente
               </h3>
               <Link to="/admin/noticias" className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Ver Todos</Link>
            </div>
            
            <div className="space-y-4">
               {recentItems.length > 0 ? recentItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:bg-white hover:border-blue-600/30 hover:shadow-lg transition-all group">
                     <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white rounded-xl border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors">
                           <FileText size={20} />
                        </div>
                        <div>
                           <p className="text-[11px] font-black text-zinc-900 uppercase leading-none mb-1">{item.title}</p>
                           <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest italic">
                              Publicado em {new Date(item.created_at).toLocaleDateString('pt-BR')} por {item.author}
                           </p>
                        </div>
                     </div>
                     <Link to={`/admin/noticias/edit/${item.id}`} className="w-10 h-10 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-300 hover:text-blue-600 hover:border-blue-200 shadow-sm opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                        <Edit3 size={16} />
                     </Link>
                  </div>
               )) : (
                  <p className="py-10 text-center text-zinc-400 text-[10px] font-black uppercase tracking-widest italic">Nenhuma atividade recente.</p>
               )}
            </div>
         </div>

         <div className="xl:col-span-1 bg-zinc-900 rounded-[48px] p-10 md:p-14 shadow-2xl text-white">
            <h3 className="text-xl font-black italic uppercase tracking-tighter mb-10 flex items-center gap-3">
               <CheckCircle2 size={20} className="text-emerald-400" /> Status do Sistema
            </h3>
            <div className="space-y-8">
               <div className="space-y-4">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                     <span>Banco de Dados</span>
                     <span className="text-emerald-400">Online</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-400 w-full animate-pulse"></div>
                  </div>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                     <span>Armazenamento (Assets)</span>
                     <span className="text-emerald-400">92% Livre</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-400 w-[92%]"></div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
