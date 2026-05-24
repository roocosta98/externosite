import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { Loader2, AlertCircle, Home, Layout, ChevronLeft } from 'lucide-react';

const LandingPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const startTimeRef = useRef(Date.now());
  const pageIdRef = useRef(null);

  const sendTimeSpent = async () => {
    if (!pageIdRef.current) return;
    const durationSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
    if (durationSeconds > 2) {
      await supabase.from('analytics_events').insert([{
        event_type: 'duration',
        target_id: pageIdRef.current,
        target_type: 'lp',
        label: 'Tempo de Sessão',
        metadata: { seconds: durationSeconds }
      }]);
    }
  };

  useEffect(() => {
    fetchPage();

    const handleGlobalClick = async (e) => {
      const target = e.target.closest('a, button');
      if (target && pageIdRef.current) {
        const label = target.innerText || target.getAttribute('aria-label') || 'Clique';
        await supabase.from('analytics_events').insert([{
          event_type: 'click',
          target_id: pageIdRef.current,
          target_type: 'lp',
          label: label.trim().substring(0, 50),
          destination_url: target.getAttribute('href') || 'Ação Interna'
        }]);
      }
    };

    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('beforeunload', sendTimeSpent);

    return () => {
      sendTimeSpent();
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('beforeunload', sendTimeSpent);
    };
  }, [slug]);

  const fetchPage = async () => {
    setLoading(true);
    try {
      const { data, error: supabaseError } = await supabase.from('landing_pages').select('*').eq('slug', slug).maybeSingle();
      if (supabaseError) throw supabaseError;
      if (!data) { setError('Não encontrada'); } else {
        setPage(data);
        pageIdRef.current = data.id;
        document.title = data.seo_title || data.title;

        // CHAMADA INTELIGENTE: Só incrementa se for um IP novo em 10h
        await supabase.rpc('increment_view_smart', { 
          target_id: data.id, 
          target_table: 'lp' 
        });
      }
    } catch (err) { setError('Erro'); } finally { setLoading(false); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;
  if (page?.is_published === false) return <div className="min-h-screen flex items-center justify-center font-black uppercase text-zinc-300 italic">Página Offline</div>;
  if (error || !page) return <div className="min-h-screen flex items-center justify-center text-red-500 font-black uppercase">404 - Não Encontrada</div>;

  return (
    <div className="min-h-screen bg-white">
      {page.css_content && <style dangerouslySetInnerHTML={{ __html: page.css_content }} />}
      <div dangerouslySetInnerHTML={{ __html: page.html_content }} />
    </div>
  );
};

export default LandingPage;
