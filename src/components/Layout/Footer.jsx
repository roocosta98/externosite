import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Col 1: Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center mb-8">
              <span className="text-2xl font-black tracking-tighter text-zinc-900 flex items-center uppercase italic">
                E<span className="text-blue-600">X</span>TERNA<span className="text-blue-600">.</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8 font-medium italic">
              Conectamos marcas a pessoas através de um inventário estratégico georreferenciado.
            </p>
          </div>

          {/* Col 2: Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-zinc-900">Plataforma</h4>
            <div className="flex flex-col gap-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">
              <Link to="/locais" className="hover:text-blue-600 transition-colors">Inventário</Link>
              <Link to="/midia-indoor-outdoor" className="hover:text-blue-600 transition-colors">Mídia Física</Link>
              <Link to="/midias-online" className="hover:text-blue-600 transition-colors">Mídia Online</Link>
              <Link to="/sobre" className="hover:text-blue-600 transition-colors">Sobre Nós</Link>
              <Link to="/orcamento" className="hover:text-blue-600 transition-colors">Orçamento</Link>
              <Link to="/contato" className="hover:text-blue-600 transition-colors">Contato</Link>
            </div>
          </div>

          {/* Col 3: Contatos */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-zinc-900">Contatos</h4>
            <div className="flex flex-col gap-4 text-xs font-bold text-zinc-500">
              <div className="flex items-center gap-3"><Phone size={16} className="text-blue-600" /> (11) 99906-2509</div>
              <div className="flex items-center gap-3"><Mail size={16} className="text-blue-600" /> contato@externamidia.com.br</div>
              <div className="flex items-center gap-3"><MapPin size={16} className="text-blue-600" /> Taboão da Serra - SP</div>
            </div>
          </div>

          {/* Col 4: Parcerias */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-zinc-900">Parcerias</h4>
            <p className="text-zinc-500 text-xs mb-6 font-bold leading-relaxed">Tem um espaço e quer rentabilizar? Venha ser nosso parceiro.</p>
            <Link to="/seja-parceiro" className="text-blue-600 font-black uppercase tracking-widest text-[10px] hover:text-blue-700 transition-colors">Seja um Parceiro</Link>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
            © 2026 EXTERNA MÍDIAS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
