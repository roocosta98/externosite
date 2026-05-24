import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBranding } from '../../context/BrandingContext';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Layout as LayoutIcon, 
  Globe,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';

const AdminSidebar = ({ isCollapsed, setIsCollapsed }) => {
  const location = useLocation();
  const { settings } = useBranding();
  
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Notícias / Blog', icon: <FileText size={20} />, path: '/admin/noticias' },
    { name: 'Landing Pages', icon: <LayoutIcon size={20} />, path: '/admin/lp' },
    { name: 'Métricas', icon: <BarChart3 size={20} />, path: '/admin/metricas' },
    { name: 'Configurações', icon: <Settings size={20} />, path: '/admin/config' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside 
      className={`h-screen bg-white border-r border-zinc-200 flex flex-col sticky top-0 flex-shrink-0 transition-all duration-300 ease-in-out z-[1000] ${
        isCollapsed ? 'w-24' : 'w-72'
      }`}
    >
      <div className={`pt-10 pb-6 flex items-center justify-between transition-all ${isCollapsed ? 'px-0 flex-col gap-6' : 'px-8'}`}>
        <Link to="/admin" className="flex items-center justify-center max-w-full overflow-hidden">
          {isCollapsed ? (
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white overflow-hidden shadow-lg shadow-blue-600/30 animate-in zoom-in duration-300">
               {settings.logo_url ? (
                 <img src={settings.logo_url} alt="Logo" className="w-full h-full object-cover p-1" />
               ) : (
                 <span className="font-black italic text-2xl">E</span>
               )}
            </div>
          ) : (
            <div className="flex flex-col animate-in fade-in slide-in-from-left-4 duration-500">
              {settings.logo_url ? (
                <img 
                  src={settings.logo_url} 
                  alt="Logo" 
                  style={{ width: `${settings.logo_width || 150}px` }}
                  className="h-auto object-contain object-left" 
                />
              ) : (
                <>
                  <h2 className="text-2xl font-black italic tracking-tighter text-zinc-900 leading-none uppercase">EXTERNA</h2>
                  <span className="text-[10px] font-black text-blue-600 tracking-[0.2em] italic mt-1 uppercase">ADMIN PANEL</span>
                </>
              )}
            </div>
          )}
        </Link>
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-10 h-10 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center text-zinc-400 hover:text-blue-600 hover:bg-white transition-all shadow-sm"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-6 scrollbar-hide">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 rounded-2xl transition-all group relative ${
              isCollapsed ? 'justify-center h-14 w-14 mx-auto' : 'px-6 py-4'
            } ${
              isActive(item.path) 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                : 'text-zinc-500 hover:bg-zinc-50 hover:text-blue-600'
            }`}
          >
            <span className={`transition-all ${isActive(item.path) ? 'text-white' : 'text-zinc-400 group-hover:text-blue-600'}`}>
              {item.icon}
            </span>
            {!isCollapsed && (
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                {item.name}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* ADMIN PROFILE SECTION */}
      <div className={`p-6 border-t border-zinc-100 transition-all ${isCollapsed ? 'px-4' : 'px-8'}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-4 mb-6 bg-zinc-50 p-4 rounded-[24px] border border-zinc-100 animate-in fade-in duration-500">
             <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 overflow-hidden flex-shrink-0">
                {settings.admin_photo_url ? (
                  <img src={settings.admin_photo_url} alt="Admin" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-300"><User size={18} /></div>
                )}
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-zinc-900 uppercase truncate leading-none mb-1">
                  {settings.admin_display_name || 'Admin User'}
                </p>
                <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest truncate leading-none">
                  @{settings.admin_username || 'externa'}
                </p>
             </div>
          </div>
        )}

        <div className="space-y-2">
          <Link to="/" className={`flex items-center gap-4 text-zinc-500 hover:text-zinc-900 transition-colors ${isCollapsed ? 'justify-center h-12' : 'py-2'}`}>
            <Globe size={18} />
            {!isCollapsed && <span className="text-[9px] font-black uppercase tracking-wider">Ver Site</span>}
          </Link>
          <button className={`w-full flex items-center gap-4 text-zinc-400 hover:text-red-600 transition-colors ${isCollapsed ? 'justify-center h-12' : 'py-2'}`}>
            <LogOut size={18} />
            {!isCollapsed && <span className="text-[9px] font-black uppercase tracking-wider">Sair</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
