import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { supabase } from '../services/supabase';
import { Search, MapPin, X, Navigation, LocateFixed, ArrowRight, Calendar, Info, Zap, LayoutGrid, ChevronLeft, ChevronRight, CheckCircle2, Hash, Globe, Move, AlertCircle, Database, Filter, HelpCircle, List, Map as MapIcon, PanelLeftClose, PanelLeftOpen, Home as HomeIcon } from 'lucide-react';
import { BISEMANAS_2026 } from '../utils/bisemanaData';
import QuotationModal from '../components/Locais/QuotationModal';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || '';

// MODAL DE REFERÊNCIA DE BI-SEMANAS
const BiweekInfoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[4000] flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-[32px] md:rounded-[40px] shadow-2xl overflow-hidden flex flex-col border border-zinc-100">
        <div className="p-6 md:p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200"><Calendar size={20} /></div>
              <h2 className="text-lg md:text-xl font-black italic tracking-tighter text-zinc-900 uppercase">Calendário 2026</h2>
           </div>
           <button onClick={onClose} className="p-2 rounded-full hover:bg-zinc-200 transition-all text-zinc-400"><X size={24} /></button>
        </div>
        <div className="p-4 md:p-8 overflow-y-auto scrollbar-hide grid grid-cols-2 gap-3 md:gap-4">
           {BISEMANAS_2026.map((bw, idx) => (
             <div key={idx} className="p-3 md:p-4 bg-zinc-50 rounded-2xl border border-zinc-100 flex flex-col transition-all hover:border-blue-200 group">
                <span className="text-[8px] md:text-[10px] font-black text-blue-600 uppercase italic mb-1">Bi-semana {bw.label}</span>
                <span className="text-[10px] md:text-xs font-bold text-zinc-500 italic leading-tight">{new Date(bw.start).toLocaleDateString('pt-BR')} — {new Date(bw.end).toLocaleDateString('pt-BR')}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

// COMPONENTE DE MODAL DO ATIVO
const AssetModal = ({ asset, onClose, allReservations, onQuotationRequest }) => {
  const [activeTab, setActiveTab] = useState('info');
  const [currentImage, setCurrentImage] = useState(0);
  if (!asset) return null;
  const panelReservations = allReservations.filter(r => r.panel_id === asset.id);
  const isReserved = (biWeek) => {
    const bStart = new Date(biWeek.start); const bEnd = new Date(biWeek.end);
    return panelReservations.some(res => { const resStart = new Date(res.start_date); const resEnd = new Date(res.end_date); return (resStart <= bEnd && resEnd >= bStart); });
  };
  const images = asset.images || ['https://via.placeholder.com/800'];
  let statusText = asset.isReservedInSelectedPeriod ? "Ocupado" : "Disponível";
  let statusColor = asset.isReservedInSelectedPeriod ? "text-orange-600 bg-orange-50" : "text-green-600 bg-green-50";

  return (
    <div className="fixed inset-0 z-[5000] flex items-end md:items-center justify-center p-0 md:p-10 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-6xl h-[95vh] md:h-full md:max-h-[90vh] rounded-t-[40px] md:rounded-[48px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-[40vh] md:h-full relative bg-zinc-100 flex-shrink-0">
           <img src={images[currentImage]} className="w-full h-full object-cover" />
           <button onClick={onClose} className="md:hidden absolute top-6 right-6 bg-black/20 backdrop-blur-md text-white p-2 rounded-full"><X size={20} /></button>
           {images.length > 1 && (
             <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button onClick={() => setCurrentImage(p => p > 0 ? p - 1 : images.length - 1)} className="bg-white/40 hover:bg-white p-3 rounded-full backdrop-blur-md transition-all pointer-events-auto"><ChevronLeft size={24} /></button>
                <button onClick={() => setCurrentImage(p => p < images.length - 1 ? p + 1 : 0)} className="bg-white/40 hover:bg-white p-3 rounded-full backdrop-blur-md transition-all pointer-events-auto"><ChevronRight size={24} /></button>
             </div>
           )}
        </div>
        <div className="w-full md:w-1/2 h-full flex flex-col bg-white p-6 md:p-12 overflow-hidden">
           <button onClick={onClose} className="hidden md:block absolute top-8 right-8 bg-zinc-100 p-3 rounded-full hover:bg-zinc-200 transition-all"><X size={24} /></button>
           <div className="mb-6 md:mb-8">
              <div className="flex justify-between items-start mb-2">
                 <div className="text-blue-600 font-black text-[8px] md:text-[9px] uppercase italic tracking-widest">Ref: {asset.id.split('-')[0]}</div>
                 <span className={`px-4 py-1.5 rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-widest ${statusColor}`}>{statusText}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black italic tracking-tighter text-zinc-900 leading-tight uppercase line-clamp-2">{asset.title}</h2>
           </div>
           <div className="flex gap-6 md:gap-8 mb-6 border-b border-zinc-100 pb-2">
              <button onClick={() => setActiveTab('info')} className={`text-[9px] md:text-[10px] font-black uppercase tracking-widest pb-1 transition-all border-b-2 ${activeTab === 'info' ? 'border-blue-600 text-blue-600' : 'border-transparent text-zinc-400'}`}>Especificações</button>
              <button onClick={() => setActiveTab('calendar')} className={`text-[9px] md:text-[10px] font-black uppercase tracking-widest pb-1 transition-all border-b-2 ${activeTab === 'calendar' ? 'border-blue-600 text-blue-600' : 'border-transparent text-zinc-400'}`}>Calendário</button>
           </div>
           <div className="flex-1 overflow-y-auto scrollbar-hide space-y-4 md:space-y-6">
              {activeTab === 'info' ? (
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                   <InfoBlock label="Estrutura" value={asset.type} icon={<LayoutGrid size={12} />} />
                   <InfoBlock label="Localização" value={asset.city} icon={<Globe size={12} />} />
                   <div className="col-span-2"><InfoBlock label="Endereço" value={asset.address} icon={<MapPin size={12} />} /></div>
                   <InfoBlock label="Dimensões" value={asset.dimensions || 'Não informado'} icon={<Move size={12} />} />
                   <InfoBlock label="Impacto" value={`${asset.monthly_impact?.toLocaleString()} /mês`} icon={<Zap size={12} />} />
                </div>
              ) : (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                   {BISEMANAS_2026.slice(0, 24).map((bw, i) => (
                     <div key={i} className={`p-2 rounded-xl border text-center ${isReserved(bw) ? 'bg-red-50 border-red-100 text-red-600' : 'bg-green-50 border-green-100 text-green-600'}`}>
                        <p className="text-[8px] font-black italic uppercase leading-none">{bw.label}</p>
                     </div>
                   ))}
                </div>
              )}
           </div>
            <div className="pt-6 md:pt-8">
              <button 
                onClick={() => onQuotationRequest(asset)} 
                className="btn-primary w-full py-4 md:py-5 text-[10px] font-black uppercase shadow-xl shadow-blue-600/20"
              >
                SOLICITAR ORÇAMENTO
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};

const InfoBlock = ({ label, value, icon }) => (
  <div className="p-3 md:p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
     <span className="text-[7px] font-black uppercase tracking-widest text-zinc-400 mb-1 flex items-center gap-1">{icon} {label}</span>
     <span className="text-[10px] md:text-xs font-black text-zinc-900 italic uppercase block truncate">{value}</span>
  </div>
);

const Locais = () => {
  const mapContainer = useRef(null);
  const [map, setMap] = useState(null);
  const [allPanels, setAllPanels] = useState([]);
  const [allReservations, setAllReservations] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [isBiweekModalOpen, setIsBiweekModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [addressSearch, setAddressSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [selectedType, setSelectedType] = useState('Todos');
  const [selectedBiweek, setSelectedBiweek] = useState('Atual');
  const [selectedStatus, setSelectedStatus] = useState('Todos'); // 'Todos', 'Livre', 'Ocupado'
  const [isQuotationModalOpen, setIsQuotationModalOpen] = useState(false);
  const [quotationAsset, setQuotationAsset] = useState(null);
  const markersRef = useRef([]);
  const TABOAO_COORDS = [-46.7915, -23.6264];

  const [searchParams, setSearchParams] = useSearchParams();
  const viewMode = searchParams.get('view') === 'map' ? 'map' : 'cards';
  const setViewMode = (mode) => {
    if (mode === 'map') {
      setSearchParams({ view: 'map' });
    } else {
      setSearchParams({});
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const { data: panelsData } = await supabase.from('panels').select('*');
      const { data: resData } = await supabase.from('reservations').select('*').in('status', ['occupied', 'pending']);
      if (panelsData) {
        setAllPanels(panelsData.map(p => {
          const parseLocation = (loc) => {
            if (!loc) return null;
            if (typeof loc === 'object' && loc.coordinates) return { lng: loc.coordinates[0], lat: loc.coordinates[1] };
            if (typeof loc === 'string') {
              if (loc.startsWith('POINT')) { const m = loc.match(/-?\d+\.?\d*/g); if (m && m.length >= 2) return { lng: parseFloat(m[0]), lat: parseFloat(m[1]) }; }
              if (loc.length >= 50 && /^[0-9A-Fa-f]+$/.test(loc)) {
                try { const isLittleEndian = loc.substring(0, 2) === '01'; const parseHexDouble = (hex) => { const bytes = new Uint8Array(hex.match(/.{1,2}/g).map(byte => parseInt(byte, 16))); const view = new DataView(bytes.buffer); return view.getFloat64(0, isLittleEndian); }; const lngVal = parseHexDouble(loc.substring(18, 34)); const latVal = parseHexDouble(loc.substring(34, 50)); if (!isNaN(lngVal) && !isNaN(latVal)) return { lng: lngVal, lat: latVal }; } catch (e) { console.error(e); }
              }
            }
            return null;
          };
          const coords = parseLocation(p.location);
          return { ...p, latitude: coords?.lat || null, longitude: coords?.lng || null };
        }).filter(p => p.latitude !== null));
      }
      if (resData) setAllReservations(resData);
    };
    fetchData();
  }, []);

  const filteredPanels = useMemo(() => {
    let result = allPanels.filter(p => p.fornecedor_id);
    if (selectedType !== 'Todos') result = result.filter(p => p.type === selectedType);
    const targetBW = selectedBiweek === 'Atual' 
      ? BISEMANAS_2026.find(bw => { const now = new Date(); return now >= new Date(bw.start) && now <= new Date(bw.end); }) || BISEMANAS_2026[0]
      : BISEMANAS_2026.find(bw => bw.label === selectedBiweek);
    return result.map(p => {
      const isReserved = allReservations.some(res => {
        if (res.panel_id !== p.id) return false;
        const resStart = new Date(res.start_date); const resEnd = new Date(res.end_date);
        const bwStart = new Date(targetBW.start); const bwEnd = new Date(targetBW.end);
        return (resStart <= bwEnd && resEnd >= bwStart);
      });
      return { ...p, isReservedInSelectedPeriod: isReserved };
    });
  }, [allPanels, allReservations, selectedType, selectedBiweek]);

  const finalPanelsForCards = useMemo(() => {
    let result = filteredPanels;
    if (selectedStatus === 'Livre') {
      result = result.filter(p => !p.isReservedInSelectedPeriod);
    } else if (selectedStatus === 'Ocupado') {
      result = result.filter(p => p.isReservedInSelectedPeriod);
    }
    return result;
  }, [filteredPanels, selectedStatus]);

  useEffect(() => {
    if (map || !mapContainer.current) return; 
    const m = new mapboxgl.Map({ container: mapContainer.current, style: 'mapbox://styles/mapbox/light-v11', center: TABOAO_COORDS, zoom: 12, pitch: 45 });
    m.on('load', () => setMap(m));
  }, []);

  const updateMarkers = useCallback(() => {
    if (!map) return;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    finalPanelsForCards.forEach(p => {
      const el = document.createElement('div');
      el.style.width = '24px'; el.style.height = '24px';
      el.style.backgroundColor = p.isReservedInSelectedPeriod ? '#f97316' : '#2563eb';
      el.style.borderRadius = '50%'; el.style.border = '3px solid white';
      el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)'; el.style.cursor = 'pointer';
      const marker = new mapboxgl.Marker(el).setLngLat([p.longitude, p.latitude]).addTo(map);
      el.addEventListener('click', () => { setSelectedAsset(p); map.flyTo({ center: [p.longitude, p.latitude], zoom: 16 }); });
      markersRef.current.push(marker);
    });
  }, [map, finalPanelsForCards]);

  useEffect(() => {
    updateMarkers();
  }, [updateMarkers]);

  useEffect(() => { if (map) setTimeout(() => map.resize(), 300); }, [isSidebarOpen, map]);

  useEffect(() => {
    if (viewMode === 'map' && map) {
      setTimeout(() => {
        map.resize();
        updateMarkers();
      }, 150);
    }
  }, [viewMode, map, updateMarkers]);

  const triggerSearch = async (customVal) => {
    const query = customVal || addressSearch;
    if (query.length < 3) return;
    const cleanQuery = query.replace(/\D/g, '');
    const finalQuery = (cleanQuery.length === 8) ? cleanQuery : query;
    try {
      const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(finalQuery)}.json?access_token=${mapboxgl.accessToken}&country=br&language=pt&types=postcode,address,place,neighborhood&autocomplete=true&fuzzyMatch=true`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.features && data.features.length > 0) {
        if (customVal) {
           const feat = data.features[0];
           setSuggestions([]);
           setAddressSearch(feat.text);
           if (map) map.flyTo({ center: feat.center, zoom: 16 });
        } else setSuggestions(data.features);
      } else setSuggestions([]);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 overflow-x-hidden relative flex flex-col">
      <AssetModal 
        asset={selectedAsset} 
        onClose={() => setSelectedAsset(null)} 
        allReservations={allReservations} 
        onQuotationRequest={(asset) => {
          setSelectedAsset(null);
          setQuotationAsset(asset);
          setIsQuotationModalOpen(true);
        }} 
      />
      <QuotationModal 
        isOpen={isQuotationModalOpen} 
        onClose={() => setIsQuotationModalOpen(false)} 
        asset={quotationAsset} 
      />
      <BiweekInfoModal isOpen={isBiweekModalOpen} onClose={() => setIsBiweekModalOpen(false)} />
      
      {/* MAP VIEW CONTAINER (Hidden when in cards mode, preserving Mapbox instance) */}
      <div className={`h-screen w-screen overflow-hidden relative flex-col md:flex-row bg-zinc-50 ${viewMode === 'map' ? 'flex' : 'hidden'}`}>
        <div className="absolute top-6 md:top-8 left-6 md:left-8 z-[1200] flex items-center gap-3 md:gap-4">
           <Link to="/" className="w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md rounded-full shadow-xl border border-zinc-100 flex items-center justify-center text-zinc-400 hover:text-blue-600 transition-all active:scale-90"><HomeIcon size={18} /></Link>
           <Link to="/" className="flex flex-col"><h2 className="text-2xl md:text-3xl font-black italic tracking-tighter text-zinc-900 leading-none uppercase">EXTERNA</h2><span className="text-[8px] md:text-[10px] font-black text-blue-600 tracking-[0.2em] italic mt-0.5 md:mt-1 leading-none uppercase">PUBLIC PORTAL</span></Link>
        </div>

        {/* Floating View Switcher inside Map */}
        <div className="absolute top-6 md:top-8 right-6 md:right-8 z-[1200] bg-white/90 backdrop-blur-md rounded-full p-1.5 shadow-xl flex gap-1 border border-zinc-200">
           <button 
             onClick={() => setViewMode('cards')} 
             className="px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-wider text-zinc-500 hover:text-blue-600 transition-all flex items-center gap-1.5"
           >
             <LayoutGrid size={12} /> Cards & Lista
           </button>
           <button 
             className="px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md flex items-center gap-1.5"
           >
             <MapIcon size={12} /> Mapa
           </button>
        </div>

        {/* Sidebar */}
        <div className={`fixed md:relative z-[2000] md:z-10 bottom-0 left-0 w-full md:h-full md:bg-white md:border-r border-zinc-100 shadow-2xl transition-all duration-500 ease-in-out flex flex-col ${isSidebarOpen ? 'h-[85vh] md:w-[400px]' : 'h-0 md:w-0'}`}>
           <div className={`flex-1 flex flex-col overflow-hidden bg-white rounded-t-[32px] md:rounded-none ${!isSidebarOpen && 'opacity-0 md:hidden'}`}>
              <div className="md:hidden w-12 h-1.5 bg-zinc-200 rounded-full mx-auto my-4" onClick={() => setIsSidebarOpen(false)} />
              <div className="p-6 md:p-12 md:pt-36 border-b border-zinc-100 bg-zinc-50/50 flex justify-between items-end">
                <div>
                  <h2 className="text-xl md:text-2xl font-black italic tracking-tighter text-zinc-900 uppercase leading-none">Inventário</h2>
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-zinc-400 mt-2 italic">{finalPanelsForCards.length} disponíveis</p>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="text-zinc-400 p-2"><X size={20} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 md:space-y-4 scrollbar-hide">
                 {finalPanelsForCards.map((p) => (
                    <div key={p.id} onClick={() => { setSelectedAsset(p); if (map) map.flyTo({ center: [p.longitude, p.latitude], zoom: 16 }); }} className="p-3 md:p-4 bg-white rounded-2xl md:rounded-3xl border border-zinc-100 hover:border-blue-600 transition-all cursor-pointer group flex gap-3 md:gap-4">
                       <div className="w-16 h-16 md:w-24 md:h-24 rounded-xl md:rounded-2xl bg-zinc-100 overflow-hidden flex-shrink-0"><img src={p.images?.[0] || 'https://via.placeholder.com/200'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /></div>
                       <div className="flex-1 min-w-0"><span className={`px-2 py-0.5 rounded-full text-[6px] md:text-[7px] font-black uppercase tracking-widest ${p.isReservedInSelectedPeriod ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>{p.isReservedInSelectedPeriod ? 'Ocupado' : 'Livre'}</span><h3 className="text-xs md:text-sm font-black italic text-zinc-900 uppercase mt-1 truncate">{p.title}</h3><div className="flex items-center gap-1 text-[9px] md:text-[10px] text-zinc-400 font-bold mt-1.5"><MapPin size={10} className="text-blue-600" /> {p.city}</div></div>
                    </div>
                 ))}
              </div>
           </div>
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 bg-white w-12 h-20 rounded-r-3xl border border-l-0 border-zinc-100 shadow-xl items-center justify-center text-blue-600 z-[1100]">{isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}</button>
        </div>

        {/* Map panel */}
        <div className="flex-1 relative h-full">
           <div className="md:hidden fixed bottom-10 left-1/2 -translate-x-1/2 z-[1500] flex gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className="bg-zinc-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><List size={18} /> Ver Lista</button>
              <button onClick={() => setIsFilterExpanded(true)} className="bg-blue-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><Filter size={18} /> Filtros</button>
           </div>
           <div className={`fixed md:absolute z-[3000] md:z-[1000] ${isFilterExpanded ? 'inset-0 md:inset-auto md:top-28 md:left-8 md:w-[480px]' : 'hidden md:flex md:top-28 md:left-8 md:w-14 md:h-14'} transition-all duration-300`}>
              {isFilterExpanded ? (
                 <div className="bg-white md:bg-white/95 h-full md:h-auto backdrop-blur-md p-8 md:rounded-[40px] border-zinc-200 shadow-2xl space-y-8 md:space-y-6 relative flex flex-col">
                    <button onClick={() => setIsFilterExpanded(false)} className="absolute top-8 right-8 text-zinc-400 p-2 hover:bg-zinc-100 rounded-full transition-all"><X size={24} /></button>
                    <h1 className="text-2xl md:text-xl font-black italic tracking-tighter text-zinc-900 uppercase flex items-center gap-3"><Filter size={24} className="text-blue-600" /> Refinar Busca</h1>
                    <div className="flex-1 space-y-6 md:space-y-4 overflow-y-auto scrollbar-hide">
                       <div className="relative flex gap-2">
                          <div className="relative flex-1">
                             <Navigation className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                             <input type="text" placeholder="CEP ou Endereço..." value={addressSearch} onKeyDown={e => e.key === 'Enter' && triggerSearch(addressSearch)} onChange={e => { setAddressSearch(e.target.value); triggerSearch(); }} className="w-full bg-blue-50/50 border border-blue-100 rounded-[24px] py-4 pl-14 pr-6 text-sm font-bold outline-none focus:border-blue-600" />
                             {suggestions.length > 0 && (
                                <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-[24px] border border-zinc-100 shadow-2xl overflow-hidden z-[1100]">{suggestions.map(f => (<button key={f.id} onClick={() => { setAddressSearch(f.text); setSuggestions([]); if(map) map.flyTo({ center: f.center, zoom: 16 }); if(window.innerWidth < 768) setIsFilterExpanded(false); }} className="w-full text-left p-4 hover:bg-blue-50 border-b border-zinc-50 flex items-start gap-3 transition-colors"><MapPin size={16} className="text-blue-600 mt-1" /><div className="truncate"><p className="text-xs font-black text-zinc-900">{f.text}</p><p className="text-[10px] text-zinc-400">{f.place_name}</p></div></button>))}</div>
                             )}
                          </div>
                          <button onClick={() => triggerSearch(addressSearch)} className="bg-blue-600 text-white p-4 rounded-[20px] shadow-lg shadow-blue-200 flex-shrink-0"><Search size={20} /></button>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 ml-2">Estrutura</label>
                             <select value={selectedType} onChange={e => setSelectedType(e.target.value)} className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600">
                                <option value="Todos">Todas Estruturas</option>
                                <option value="Frontlight">Frontlight</option>
                                <option value="Outdoor">Outdoor</option>
                                <option value="Painel LED">Painel LED</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <div className="flex items-center justify-between px-2">
                                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Bi-semana</label>
                                <button onClick={() => setIsBiweekModalOpen(true)} className="text-blue-600"><HelpCircle size={14} /></button>
                             </div>
                             <select value={selectedBiweek} onChange={e => setSelectedBiweek(e.target.value)} className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600">
                                <option value="Atual">Atual</option>
                                {BISEMANAS_2026.map(bw => <option key={bw.label} value={bw.label}>{bw.label}</option>)}
                             </select>
                          </div>
                       </div>
                    </div>
                    <button onClick={() => setIsFilterExpanded(false)} className="md:hidden bg-zinc-900 text-white w-full py-5 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] mt-auto">APLICAR FILTROS</button>
                 </div>
              ) : (
                 <button onClick={() => setIsFilterExpanded(true)} className="hidden md:flex w-14 h-14 bg-white border border-zinc-200 rounded-full items-center justify-center text-blue-600 shadow-2xl hover:scale-110 transition-all"><Search size={24} /></button>
              )}
           </div>
           <div ref={mapContainer} className="w-full h-full bg-zinc-100" />
           <button onClick={() => map?.flyTo({ center: TABOAO_COORDS, zoom: 14 })} className="absolute bottom-28 md:bottom-8 right-6 md:right-auto md:left-8 bg-white p-4 md:p-5 rounded-2xl md:rounded-3xl shadow-2xl border border-zinc-100 text-blue-600 flex items-center gap-2 font-black uppercase text-[9px] md:text-[10px] hover:bg-zinc-50 transition-all group">
              <LocateFixed size={18} className="group-hover:rotate-45 transition-transform" /> <span className="hidden md:inline">Centralizar</span>
           </button>
        </div>
      </div>

      {/* CARDS DIRECTORY VIEW CONTAINER */}
      {viewMode === 'cards' && (
        <div className="pt-24 md:pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto w-full flex-1">
          {/* Header of Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Portfólio Externa</span>
              <h1 className="text-4xl md:text-5xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-[0.9]">
                Nosso <span className="text-blue-600">Inventário</span>
              </h1>
              <p className="text-zinc-500 font-medium mt-3 max-w-lg">
                Explore {finalPanelsForCards.length} pontos de alta visibilidade e impacto georreferenciados.
              </p>
            </div>

            {/* Toggle switch inside Cards view */}
            <div className="bg-white rounded-full p-1.5 shadow-md flex gap-1 border border-zinc-200/80 self-start md:self-auto shrink-0">
               <button 
                 className="px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md flex items-center gap-1.5"
               >
                 <LayoutGrid size={12} /> Cards & Lista
               </button>
               <button 
                 onClick={() => setViewMode('map')} 
                 className="px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-wider text-zinc-500 hover:text-blue-600 transition-all flex items-center gap-1.5"
               >
                 <MapIcon size={12} /> Mapa
               </button>
            </div>
          </div>

          {/* FILTERS PANEL */}
          <div className="bg-white rounded-[32px] border border-zinc-200/60 p-6 md:p-8 shadow-sm mb-12 space-y-6 md:space-y-0 md:flex md:items-center md:gap-6">
            {/* Search address */}
            <div className="relative flex-1">
               <Navigation className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
               <input 
                 type="text" 
                 placeholder="Buscar por CEP ou Endereço..." 
                 value={addressSearch} 
                 onKeyDown={e => e.key === 'Enter' && triggerSearch(addressSearch)} 
                 onChange={e => { setAddressSearch(e.target.value); triggerSearch(); }} 
                 className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 pl-14 pr-12 text-xs font-bold outline-none focus:border-blue-600 focus:bg-white transition-all"
               />
               <button 
                 onClick={() => triggerSearch(addressSearch)} 
                 className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-blue-600 p-2 transition-colors"
               >
                 <Search size={18} />
               </button>

               {/* Suggestions Dropdown */}
               {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-[24px] border border-zinc-100 shadow-2xl overflow-hidden z-[1100]">
                    {suggestions.map(f => (
                      <button 
                        key={f.id} 
                        onClick={() => { 
                          setAddressSearch(f.text); 
                          setSuggestions([]); 
                          if(map) map.flyTo({ center: f.center, zoom: 16 }); 
                        }} 
                        className="w-full text-left p-4 hover:bg-blue-50 border-b border-zinc-50 flex items-start gap-3 transition-colors"
                      >
                        <MapPin size={16} className="text-blue-600 mt-1" />
                        <div className="truncate">
                          <p className="text-xs font-black text-zinc-900">{f.text}</p>
                          <p className="text-[10px] text-zinc-400">{f.place_name}</p>
                        </div>
                      </button>
                    ))}
                  </div>
               )}
            </div>

            {/* Structure Type Select */}
            <div className="flex flex-col gap-2 min-w-[180px]">
               <select 
                 value={selectedType} 
                 onChange={e => setSelectedType(e.target.value)} 
                 className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600 focus:bg-white transition-all"
               >
                  <option value="Todos">Todas Estruturas</option>
                  <option value="Frontlight">Frontlight</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Painel LED">Painel LED</option>
               </select>
            </div>

            {/* Biweek Select */}
            <div className="flex flex-col gap-2 min-w-[180px]">
               <div className="relative">
                 <select 
                   value={selectedBiweek} 
                   onChange={e => setSelectedBiweek(e.target.value)} 
                   className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600 focus:bg-white transition-all pr-12"
                 >
                    <option value="Atual">Bi-semana Atual</option>
                    {BISEMANAS_2026.map(bw => (
                      <option key={bw.label} value={bw.label}>{bw.label}</option>
                    ))}
                 </select>
                 <button 
                   onClick={() => setIsBiweekModalOpen(true)} 
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-blue-600 p-1"
                 >
                   <HelpCircle size={16} />
                 </button>
               </div>
            </div>

            {/* Status Quick Filter */}
            <div className="flex flex-col gap-2 min-w-[180px]">
               <select 
                 value={selectedStatus} 
                 onChange={e => setSelectedStatus(e.target.value)} 
                 className="w-full bg-zinc-50 border border-zinc-100 rounded-[20px] py-4 px-6 text-[10px] font-black uppercase outline-none focus:border-blue-600 focus:bg-white transition-all"
               >
                  <option value="Todos">Todos os Status</option>
                  <option value="Livre">Disponíveis (Livre)</option>
                  <option value="Ocupado">Reservados (Ocupado)</option>
               </select>
            </div>
          </div>

          {/* GRID OF CARDS */}
          {finalPanelsForCards.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {finalPanelsForCards.map((panel) => {
                const isReserved = panel.isReservedInSelectedPeriod;
                const badgeBg = isReserved ? 'bg-orange-50/90 text-orange-600 border-orange-200/30' : 'bg-green-50/90 text-green-600 border-green-200/30';
                
                return (
                  <div 
                    key={panel.id}
                    className="group bg-white rounded-[32px] border border-zinc-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-video overflow-hidden bg-zinc-100 shrink-0">
                      <img 
                        src={panel.images?.[0] || 'https://via.placeholder.com/600x400'} 
                        alt={panel.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border ${badgeBg}`}>
                        {isReserved ? 'Ocupado' : 'Disponível'}
                      </span>
                    </div>

                    <div className="p-8 flex flex-col flex-1">
                      <div className="text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1.5">
                        Ref: {panel.id.split('-')[0]}
                      </div>
                      <h3 className="text-xl font-sora font-black tracking-tighter text-zinc-900 uppercase leading-tight mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                        {panel.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-medium mb-6">
                        <MapPin size={12} className="text-blue-600 shrink-0" />
                        <span className="truncate">{panel.address}, {panel.city}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-auto border-t border-zinc-100 pt-6">
                        <div className="flex items-start gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors shrink-0">
                            <Move size={12} />
                          </div>
                          <div>
                            <span className="block text-[8px] font-black text-zinc-400 uppercase tracking-wider">Dimensões</span>
                            <span className="text-[10px] font-black text-zinc-900 uppercase italic">{panel.dimensions || '9x3m'}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors shrink-0">
                            <Zap size={12} />
                          </div>
                          <div>
                            <span className="block text-[8px] font-black text-zinc-400 uppercase tracking-wider">Impacto</span>
                            <span className="text-[10px] font-black text-zinc-900 uppercase italic">{(panel.monthly_impact || 350000).toLocaleString()}/mês</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mt-8">
                        <button 
                          onClick={() => setSelectedAsset(panel)}
                          className="col-span-4 btn-primary py-4 text-[9px] font-black uppercase tracking-wider shadow-lg hover:shadow-blue-500/10 transition-all text-center"
                        >
                          Ver Especificações
                        </button>
                        <button 
                          onClick={() => { 
                            setViewMode('map'); 
                            setSelectedAsset(panel); 
                            setTimeout(() => {
                              if (map) map.flyTo({ center: [panel.longitude, panel.latitude], zoom: 16 }); 
                            }, 200);
                          }} 
                          className="col-span-1 bg-zinc-100 hover:bg-blue-50 text-zinc-500 hover:text-blue-600 border border-zinc-200/60 rounded-2xl flex items-center justify-center transition-colors active:scale-95"
                          title="Visualizar no Mapa"
                        >
                          <MapIcon size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24 bg-white border border-zinc-200/60 rounded-[40px] shadow-sm">
              <AlertCircle className="mx-auto text-zinc-300 mb-4" size={48} />
              <h3 className="text-xl font-sora font-black uppercase tracking-tighter text-zinc-900 mb-2">Nenhum ativo encontrado</h3>
              <p className="text-zinc-500 text-sm font-medium">Experimente ajustar os filtros ou redefinir sua busca por endereço.</p>
            </div>
          )}
        </div>
      )}

      <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
};

export default Locais;
