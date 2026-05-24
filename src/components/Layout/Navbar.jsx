import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBranding } from '../../context/BrandingContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { settings } = useBranding();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Locais', path: '/locais' },
    { name: 'Mídia Física', path: '/midia-indoor-outdoor' },
    { name: 'Mídia Online', path: '/midias-online' },
    { name: 'Sobre Nós', path: '/sobre' },
    { name: 'Orçamento', path: '/orcamento' },
    { name: 'Contato', path: '/contato' },
  ];

  const Logo = () => (
    <Link to="/" className="flex items-center">
      {settings?.logo_url ? (
        <img 
          src={settings.logo_url} 
          alt="Logo" 
          style={{ width: `${settings.logo_width || 120}px` }} 
          className="transition-all duration-300 object-contain h-auto" 
        />
      ) : (
        <span className="text-xl font-sora font-black tracking-tighter text-zinc-900 flex items-center uppercase">
          E<span className="text-blue-600">X</span>TERNA<span className="text-blue-600">.</span>
        </span>
      )}
    </Link>
  );

  return (
    <motion.header 
      initial={{ y: -100 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-[100] px-6 md:px-12 w-full max-w-[1440px] mx-auto pointer-events-none"
    >
      <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl shadow-black/5 rounded-full px-8 py-3 flex items-center justify-between w-full pointer-events-auto relative">
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${
                location.pathname === link.path ? 'text-blue-600' : 'text-zinc-500 hover:text-blue-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-900 hover:text-blue-600 transition-colors hidden sm:block">Admin</Link>
          <Link to="/contato" className="bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-[0.15em] px-6 py-3 rounded-full hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 hidden sm:block">Contato</Link>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-zinc-900 font-black text-xs uppercase cursor-pointer" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? 'Fechar' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 z-[99] bg-white/95 backdrop-blur-xl border border-zinc-200/80 p-8 flex flex-col gap-6 md:hidden shadow-2xl rounded-[32px] pointer-events-auto mx-4 sm:mx-8"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-lg font-bold text-zinc-900 italic uppercase tracking-tighter hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-zinc-100" />
            <Link 
              to="/login" 
              className="text-center text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-blue-600 transition-colors" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Acesso Admin
            </Link>
            <Link 
              to="/contato" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="bg-blue-600 text-white text-xs font-black uppercase tracking-widest py-5 rounded-2xl shadow-xl shadow-blue-600/20 text-center hover:bg-blue-700 transition-all"
            >
              Fale Conosco
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
