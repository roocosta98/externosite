import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Locais from './pages/Locais';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import About from './pages/About';
import SejaParceiro from './pages/SejaParceiro';
import MidiaIndoorOutdoor from './pages/MidiaIndoorOutdoor';
import MidiaOnline from './pages/MidiaOnline';
import Contato from './pages/Contato';
import Orcamento from './pages/Orcamento';
import AdminLayout from './components/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import LPManager from './pages/Admin/LPManager';
import LPEditor from './pages/Admin/LPEditor';
import NewsManager from './pages/Admin/NewsManager';
import NewsEditor from './pages/Admin/NewsEditor';
import SettingsPage from './pages/Admin/Settings';
import MetricsPage from './pages/Admin/Metrics'; // Importação adicionada
import { BrandingProvider, useBranding } from './context/BrandingContext';

// Componente para Redirecionar o Sitemap
const SitemapRedirect = () => {
  const { settings } = useBranding();
  
  useEffect(() => {
    if (settings?.sitemap_url) {
      window.location.href = settings.sitemap_url;
    }
  }, [settings]);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-zinc-50">
       <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">Carregando Sitemap...</p>
       </div>
    </div>
  );
};

// Botão Flutuante do WhatsApp
const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/5511999062509"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-[200] flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:bg-[#20ba5a] transition-colors group cursor-pointer"
      title="Fale Conosco no WhatsApp"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75"></span>
      <svg className="w-8 h-8 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.233-1.371a9.95 9.96 0 0 0 4.777 1.226h.005c5.505 0 9.99-4.477 9.99-9.985C22 6.478 17.518 2 12.012 2zm6.398 14.186c-.282.793-1.396 1.455-1.921 1.554-.475.09-1.09.16-3.21-.715-2.714-1.118-4.453-3.873-4.59-4.053-.135-.18-1.085-1.442-1.085-2.75 0-1.308.685-1.95.932-2.21.246-.26.54-.325.72-.325.18 0 .36.002.518.01.166.007.39-.026.608.498.225.54.767 1.872.833 2.007.066.135.111.293.02.474-.09.18-.135.293-.27.45l-.428.518c-.135.158-.28.33-.12.608.16.27.7 1.15 1.502 1.864.65.578 1.2.955 1.52 1.112.32.158.5-.045.68-.248.18-.202.766-.89.97-1.192.203-.3.406-.248.683-.146.28.102 1.77.835 2.076.988.307.153.51.228.58.35.07.12.07.69-.212 1.48z"/>
      </svg>
    </motion.a>
  );
};

// Wrapper para controlar Navbar/Footer
const AppLayout = ({ children }) => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const isLoginPage = location.pathname === '/login';
  const isLandingPage = location.pathname.startsWith('/lp/');
  const isSitemap = location.pathname === '/sitemap.xml';
  const isHome = location.pathname === '/';
  const isMapPage = location.pathname === '/locais' && new URLSearchParams(location.search).get('view') === 'map';

  if (isSitemap) return children;
  if (isAdminPath) return <AdminLayout>{children}</AdminLayout>;

  const content = (isLoginPage || isLandingPage || isHome || isMapPage) ? children : (
    <>
      <Navbar />
      <div>
        {children}
      </div>
      <Footer />
    </>
  );

  return (
    <>
      {content}
      <WhatsAppButton />
    </>
  );
};

function App() {
  return (
    <BrandingProvider>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/locais" element={<Locais />} />
            <Route path="/noticias" element={<News />} />
            <Route path="/noticias/:slug" element={<NewsDetail />} />
            <Route path="/lp/:slug" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/sitemap.xml" element={<SitemapRedirect />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/institucional" element={<About />} />
            <Route path="/seja-parceiro" element={<SejaParceiro />} />
            <Route path="/midia-indoor-outdoor" element={<MidiaIndoorOutdoor />} />
            <Route path="/midias-online" element={<MidiaOnline />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/orcamento" element={<Orcamento />} />
            
            {/* ADMIN ROUTES */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/lp" element={<LPManager />} />
            <Route path="/admin/lp/new" element={<LPEditor />} />
            <Route path="/admin/lp/edit/:id" element={<LPEditor />} />
            <Route path="/admin/noticias" element={<NewsManager />} />
            <Route path="/admin/noticias/new" element={<NewsEditor />} />
            <Route path="/admin/noticias/edit/:id" element={<NewsEditor />} />
            <Route path="/admin/metricas" element={<MetricsPage />} />
            <Route path="/admin/config" element={<SettingsPage />} />
          </Routes>
        </AppLayout>
      </Router>
    </BrandingProvider>
  );
}

export default App;
