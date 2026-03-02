import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, FileText, Home, Github, Linkedin } from 'lucide-react';

export default function NavbarDinamica() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/', icon: <Home size={18}/> },
    { label: 'Il Mio CV', path: '/cv', icon: <FileText size={18}/> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white/80 backdrop-blur-lg border-b border-slate-200 z-50 flex items-center justify-between px-6 lg:px-12">
      
      {/* LOGO PERSONALE */}
      <div 
        className="flex items-center gap-2 cursor-pointer group" 
        onClick={() => navigate('/')}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
          M
        </div>
        <div className="flex flex-col leading-none hidden sm:flex">
          <span className="font-black text-slate-800 tracking-tighter text-lg uppercase">
            Mariana<span className="text-indigo-600">.Dev</span>
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full-Stack</span>
        </div>
      </div>

      {/* NAVIGAZIONE DESKTOP */}
      <div className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
              location.pathname === link.path 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </div>

      {/* BOTTONI SOCIAL */}
      <div className="flex items-center gap-3">
        {/* GitHub */}
        <a 
          href="https://github.com/Mmarrianna9" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all shadow-md active:scale-95"
        >
          <Github size={16} />
          <span>GitHub</span>
        </a>

        {/* LinkedIn - Link Aggiornato */}
        <a 
          href="https://www.linkedin.com/in/mariana-tabacaru-7b634a37b/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#0077b5] text-white text-xs font-bold rounded-xl hover:bg-[#005a87] transition-all shadow-md active:scale-95"
        >
          <Linkedin size={16} />
          <span>LinkedIn</span>
        </a>

        {/* Menu Mobile Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MENU MOBILE DROP DOWN */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2 duration-300 shadow-2xl">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl font-bold text-slate-700 active:bg-indigo-50"
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
          
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
            <a 
              href="https://github.com/Mmarrianna9" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 p-3 bg-slate-900 text-white rounded-xl font-bold text-sm"
            >
              <Github size={18} /> GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/mariana-tabacaru-7b634a37b/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 p-3 bg-[#0077b5] text-white rounded-xl font-bold text-sm"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}