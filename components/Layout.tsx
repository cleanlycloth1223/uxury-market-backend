
import React, { useState, useEffect } from 'react';
import { CURRENCIES } from '../constants';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  currentCurrency: string;
  onCurrencyChange: (code: string) => void;
  onNavigate: (page: string) => void;
  onAuthClick: () => void;
  onLogout: () => void;
  onCartOpen: () => void;
  activePage: string;
  wishlistCount?: number;
  cartCount?: number;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  currentCurrency, 
  onCurrencyChange, 
  onNavigate, 
  onAuthClick,
  onLogout,
  onCartOpen,
  activePage,
  wishlistCount = 0,
  cartCount = 0
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Shop', id: 'shop' },
    { name: 'AI Lab', id: 'studio' },
    { name: 'Motion', id: 'veo' },
  ];

  if (user?.role === UserRole.ADMIN) {
    navLinks.push({ name: 'Admin', id: 'admin' });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fffafb]">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => onNavigate('home')} className="text-3xl font-serif text-rose-900 font-bold tracking-tight">
              Seham <span className="text-rose-400">سهام</span>
            </button>
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`text-sm font-bold tracking-widest uppercase transition-colors ${activePage === link.id ? 'text-rose-600' : 'text-gray-400 hover:text-rose-400'}`}
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden sm:block">
              <select
                value={currentCurrency}
                onChange={(e) => onCurrencyChange(e.target.value)}
                className="bg-transparent text-xs font-bold uppercase tracking-widest border-none focus:ring-0 cursor-pointer text-rose-900"
              >
                {Object.keys(CURRENCIES).map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </div>

            <button 
              onClick={() => onNavigate('wishlist')}
              className={`relative p-2 rounded-full transition-all ${activePage === 'wishlist' ? 'bg-rose-50 text-rose-600' : 'text-gray-400 hover:text-rose-400'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button 
              onClick={onCartOpen}
              className="relative p-2 rounded-full text-gray-400 hover:text-rose-400 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-900 text-white text-[9px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="h-9 w-9 rounded-full border-2 border-rose-200 overflow-hidden shadow-sm hover:scale-110 transition-transform active:scale-95"
                >
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </button>
                {isUserMenuOpen && (
                  <div className="absolute top-full right-0 mt-4 w-56 bg-white rounded-3xl shadow-2xl border border-rose-50 overflow-hidden py-3 animate-slide-up">
                    <div className="px-6 py-4 border-b border-rose-50 mb-2">
                      <p className="text-xs font-bold text-rose-900 truncate">{user.name}</p>
                      <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                    </div>
                    <button onClick={() => { onNavigate('profile'); setIsUserMenuOpen(false); }} className="w-full text-left px-6 py-2 text-xs font-bold text-gray-400 hover:text-rose-400 hover:bg-rose-50 uppercase tracking-widest transition-colors">My Identity</button>
                    <button onClick={() => { onNavigate('profile'); setIsUserMenuOpen(false); }} className="w-full text-left px-6 py-2 text-xs font-bold text-gray-400 hover:text-rose-400 hover:bg-rose-50 uppercase tracking-widest transition-colors">Order Narrative</button>
                    <button onClick={() => { onLogout(); setIsUserMenuOpen(false); }} className="w-full text-left px-6 py-2 text-xs font-bold text-rose-300 hover:text-rose-500 hover:bg-rose-50 uppercase tracking-widest transition-colors mt-2">Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={onAuthClick}
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-900 hover:text-rose-500 transition-colors border border-rose-100 px-5 py-2 rounded-full"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="flex-grow pt-20">{children}</main>
      <footer className="bg-white border-t border-rose-100 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-serif text-rose-900 font-bold mb-4 italic">Seham <span className="text-rose-400 font-normal">| Elegance by Gemini</span></h2>
          <div className="flex justify-center gap-8 mb-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Concierge</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Boutiques</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Journal</a>
          </div>
          <p className="text-[10px] text-rose-200 uppercase tracking-widest">&copy; 2024 Seham Global Marketplace. Crafted with Intelligence.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
