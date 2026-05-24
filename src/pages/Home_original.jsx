import React, { useState, useEffect } from 'react';
import { MapPin, X, Calendar, CheckCircle2, Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';

const AssetModal = ({ asset, onClose }) => {
  if (!asset) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-[40px] overflow-hidden shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 bg-white/90 p-2 rounded-full shadow-lg hover:bg-zinc-100 transition-colors">
          <X size={24} />
        </button>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square md:aspect-auto bg-zinc-100">
             <img src={asset.images?.[0] || 'https://via.placeholder.com/800'} className="w-full h-full object-cover" alt={asset.title} />
          </div>
          <div className="p-12">
            <span className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4 block italic">Detalhes do Ativo</span>
            <h2 className="text-4xl font-black italic tracking-tighter text-zinc-900 mb-4 uppercase">{asset.title}</h2>
            <div className="flex items-center gap-2 text-zinc-500 font-bold mb-8 uppercase tracking-tighter">
               <MapPin size={16} className="text-blue-600" /> {asset.city}
            </div>
            <div className="space-y-4 mb-10 text-[10px] font-black uppercase italic">
               <div className="flex justify-between border-b border-zinc-100 pb-2">
                  <span className="text-zinc-400">Status</span>
                  <span className="text-green-600">Dispon├¡vel</span>
               </div>
               <div className="flex justify-between border-b border-zinc-100 pb-2">
                  <span className="text-zinc-400">Tipo</span>
                  <span className="text-zinc-900">M├¡dia OOH Premium</span>
               </div>
            </div>
            <button className="btn-primary w-full uppercase tracking-widest text-[10px] py-5">Solicitar Or├ºamento</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-8 flex justify-between items-center text-left hover:text-blue-600 transition-colors">
        <span className="text-xl font-bold text-zinc-900 uppercase tracking-tighter italic">{question}</span>
        {isOpen ? <span className="text-2xl">-</span> : <span className="text-2xl">+</span>}
      </button>
      {isOpen && (
        <div className="pb-8 text-zinc-600 leading-relaxed max-w-3xl font-medium">{answer}</div>
      )}
    </div>
  );
};

const Home = () => {
  const [recentPanels, setRecentPanels] = useState([]);
  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const panelsRes = await supabase.from('panels').select('*').eq('status', 'ativo').order('created_at', { ascending: false }).limit(3);
        const newsRes = await supabase.from('news').select('*').eq('is_published', true).order('published_at', { ascending: false }).limit(3);
        
        // Use real data or fallbacks if empty
        setRecentPanels(panelsRes.data && panelsRes.data.length > 0 ? panelsRes.data : [
          { id: 1, title: 'Frontlight Premium Av. Contorno', city: 'Belo Horizonte', images: ['https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?q=80&w=2070&auto=format&fit=crop'] },
          { id: 2, title: 'Outdoor Rodovia MG-010', city: 'Vespasiano', images: ['https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop'] },
          { id: 3, title: 'Painel Digital Centro', city: 'Contagem', images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'] },
        ]);

        setRecentNews(newsRes.data && newsRes.data.length > 0 ? newsRes.data : [
          { id: 1, title: 'O impacto da m├¡dia OOH em 2026', slug: 'impacto-2026', published_at: new Date().toISOString() },
          { id: 2, title: 'Como planejar sua campanha geolocalizada', slug: 'planejamento', published_at: new Date().toISOString() },
          { id: 3, title: 'Formatos que convertem mais', slug: 'formatos', published_at: new Date().toISOString() },
        ]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-white min-h-screen font-inter text-zinc-900">
      <AssetModal asset={selectedAsset} onClose={() => setSelectedAsset(null)} />

      {/* 1. HERO */}
      <section className="relative pt-48 pb-24 px-6 bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8 italic uppercase">
              O JEITO INTELIGENTE <br />
              DE ANUNCIAR EM <span className="text-blue-600">MOVIMENTO.</span>
            </h1>
            <p className="text-xl text-zinc-600 max-w-lg mb-10 font-medium leading-relaxed uppercase tracking-tight">Conectamos marcas a pessoas atrav├®s de um invent├írio estrat├®gico georreferenciado.</p>
            <div className="flex gap-4">
              <Link to="/locais" className="btn-primary uppercase tracking-widest text-[10px]">Ver Invent├írio</Link>
              <button className="btn-ghost uppercase tracking-widest text-[10px]">Solicitar Or├ºamento</button>
            </div>
          </div>
          <div className="aspect-video rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
             <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Externa Tech" />
          </div>
        </div>
      </section>

      {/* 2. SOBRE N├ôS */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl border-8 border-white bg-zinc-100">
             <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover" alt="Sobre a Externa" />
          </div>
          <div>
             <span className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4 block italic">Sobre a Externa</span>
             <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-zinc-900 mb-8 uppercase leading-tight">Autoridade em <br /> M├¡dia <span className="text-blue-600 underline underline-offset-8">Out-of-Home.</span></h2>
             <p className="text-lg text-zinc-600 mb-10 leading-relaxed font-medium">A Externa nasceu para romper a barreira entre o digital e o f├¡sico. Com mais de uma d├®cada de experi├¬ncia, oferecemos visibilidade real onde as pessoas realmente est├úo.</p>
             <div className="grid grid-cols-2 gap-6 mb-12">
                <div className="flex items-center gap-3 font-black uppercase tracking-widest text-[10px]"><CheckCircle2 className="text-blue-600" size={16} /> Georreferenciado</div>
                <div className="flex items-center gap-3 font-black uppercase tracking-widest text-[10px]"><CheckCircle2 className="text-blue-600" size={16} /> Suporte 24/7</div>
             </div>
             <Link to="/sobre" className="btn-ghost text-[10px] uppercase tracking-widest">Nossa Hist├│ria</Link>
          </div>
        </div>
      </section>

      {/* 3. INVENT├üRIO (Modal) */}
      <section className="py-24 px-6 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-black italic tracking-tighter uppercase">Localiza├º├Áes em Destaque</h2>
            <Link to="/locais" className="text-blue-600 font-black uppercase tracking-widest text-[10px] flex items-center gap-2">Ver Tudo <ArrowRight size={14} /></Link>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPanels.map((panel) => (
              <div key={panel.id} onClick={() => setSelectedAsset(panel)} className="bg-white rounded-[32px] overflow-hidden group shadow-sm hover:shadow-xl transition-all cursor-pointer border border-zinc-100">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={panel.images?.[0] || 'https://via.placeholder.com/600'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={panel.title} />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-green-600 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border border-green-100">Dispon├¡vel</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2 uppercase italic tracking-tighter">{panel.title}</h3>
                  <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                    <MapPin size={14} className="text-blue-600" /> {panel.city}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVI├çOS (Grid) */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <header className="text-center mb-20">
           <span className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4 block italic">O que fazemos</span>
           <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-zinc-900 uppercase">Nossas Solu├º├Áes</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'M├¡dia OOH', desc: 'Outdoor e Frontlight de alto impacto em rodovias e avenidas.', img: 'https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?q=80&w=2070&auto=format&fit=crop' },
             { title: 'M├¡dia Indoor', desc: 'Telas digitais em pontos de venda e locais de grande fluxo.', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop' },
             { title: 'M├¡dia Digital', desc: 'Performance local sincronizada com suas campanhas f├¡sicas.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop' },
           ].map((serv, i) => (
             <div key={i} className="group relative aspect-[4/5] rounded-[40px] overflow-hidden">
                <img src={serv.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={serv.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 text-white">
                   <h3 className="text-3xl font-black italic uppercase mb-2">{serv.title}</h3>
                   <p className="text-white/70 text-sm mb-6 font-medium leading-relaxed">{serv.desc}</p>
                   <button className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">Saber mais <ArrowRight size={14} /></button>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* 5. DEPOIMENTOS */}
      <section className="py-32 px-6 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto">
           <div className="flex flex-col md:flex-row gap-20 items-center">
              <div className="md:w-1/3">
                 <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase mb-6 leading-tight">Quem confia na <br /> <span className="text-blue-500">Externa.</span></h2>
                 <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Resultados reais para clientes exigentes.</p>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                 {[
                   { name: 'Ricardo Silva', role: 'Diretor de Marketing', text: 'A visibilidade que conseguimos nos pontos da Externa foi determinante para o sucesso da nossa ├║ltima campanha regional.' },
                   { name: 'Ana Oliveira', role: 'Gerente de Branding', text: 'O georreferenciamento deles ├® impec├ível. Conseguimos impactar exatamente quem precis├ívamos.' },
                 ].map((dep, i) => (
                   <div key={i} className="bg-white/5 p-10 rounded-[32px] border border-white/10 relative">
                      <Quote className="text-blue-500 mb-6 opacity-20" size={40} />
                      <p className="text-lg font-medium text-zinc-300 mb-8 italic">"{dep.text}"</p>
                      <h4 className="font-black uppercase tracking-tighter italic">{dep.name}</h4>
                      <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">{dep.role}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* 6. BLOG (Grid) */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-16">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase">Blog & Insights</h2>
          <Link to="/noticias" className="text-blue-600 font-black uppercase tracking-widest text-[10px] flex items-center gap-2">Ver Tudo <ArrowRight size={14} /></Link>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {recentNews.map((item) => (
            <Link key={item.id} to={`/noticias/${item.slug}`} className="group">
              <div className="aspect-[16/10] rounded-[32px] overflow-hidden mb-8 border border-zinc-100 shadow-sm group-hover:shadow-lg transition-all">
                <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={item.title} />
              </div>
              <h3 className="text-2xl font-black italic text-zinc-900 uppercase group-hover:text-blue-600 transition-colors leading-tight">{item.title}</h3>
              <p className="text-zinc-400 mt-4 font-black uppercase tracking-widest text-[10px] flex items-center gap-2"><Calendar size={12} /> {new Date(item.published_at).toLocaleDateString()}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-32 px-6 bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black italic tracking-tighter text-zinc-900 text-center mb-16 uppercase italic">D├║vidas Frequentes</h2>
          <div className="bg-white rounded-[40px] p-12 border border-zinc-200 shadow-xl">
            {[
              { q: 'Como funciona a reserva?', a: 'Escolha os pontos no mapa, solicite um or├ºamento e nossa equipe cuida de toda a log├¡stica.' },
              { q: 'Quais as dimens├Áes padr├úo?', a: 'Frontlights premium de 9x3 metros em localiza├º├Áes estrat├®gicas.' },
              { q: 'Oferecem relat├│rios de impacto?', a: 'Sim, fornecemos fotos de comprova├º├úo e estimativas de visualiza├º├Áes baseadas em dados de tr├ífego.' }
            ].map((f, i) => (
              <FAQItem key={i} question={f.q} answer={f.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
