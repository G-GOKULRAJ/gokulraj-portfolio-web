
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { config } from '../data/config';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Force dark mode to match the neon aesthetic
    document.documentElement.classList.add('dark');
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-24 items-center">
            
            {/* LOGO AREA */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-4 group">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-white/30 shadow-[0_0_20px_rgba(236,72,153,0.5)] bg-black/50 p-1 transition-all duration-500 group-hover:scale-110 group-hover:border-white/60">
                  <img 
                    src={config.profile.avatar} 
                    alt={config.profile.avatarAlt} 
                    className="w-full h-full object-contain"
                    loading="eager"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-white via-white to-pink-500 bg-clip-text text-transparent">
                    {config.profile.name.toUpperCase()}
                  </span>
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] text-pink-400 -mt-1 opacity-80">Freelance Developer</span>
                </div>
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => 
                    `text-[10px] font-black uppercase tracking-[0.4em] transition-all hover:text-pink-400 ${
                      isActive ? 'text-pink-400 underline underline-offset-8 decoration-pink-500/50' : 'text-slate-300'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-b border-white/10 animate-in slide-in-from-top duration-300">
            <div className="px-4 pt-4 pb-8 space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) => 
                    `block px-4 py-3 rounded-xl text-xs font-black uppercase tracking-[0.3em] ${
                      isActive ? 'text-pink-400 bg-pink-500/10' : 'text-slate-300'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* --- GLOBAL FOOTER --- */}
      <footer className="relative z-10 py-12 bg-black/40 backdrop-blur-md border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              &copy; {new Date().getFullYear()} {config.profile.name.toUpperCase()}. ALL RIGHTS RESERVED.
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              MADE WITH PRECISION & VISION
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
