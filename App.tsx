
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import AdminPanel from './components/AdminPanel';
import AIStudio from './components/AIStudio';
import VeoStudio from './components/VeoStudio';
import LiveChat from './components/LiveChat';
import ProductDetail from './components/ProductDetail';
import AuthModal from './components/AuthModal';
import Profile from './components/Profile';
import CartDrawer from './components/CartDrawer';
import { MOCK_PRODUCTS, CATEGORIES, CURRENCIES } from './constants';
import { User, UserRole, Product } from './types';
import { detectLocalCurrency } from './services/geminiService';

interface CartItem extends Product {
  quantity: number;
}

const ProductCard: React.FC<{ 
  product: Product; 
  convertPrice: (price: number) => string;
  handleShare: (platform: string, product: Product) => void;
  onViewDetails: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}> = ({ product, convertPrice, handleShare, onViewDetails, isWishlisted, onToggleWishlist }) => {
  const formattedPrice = convertPrice(product.price);
  
  return (
    <div className="group cursor-pointer" onClick={() => onViewDetails(product)}>
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-4 bg-gray-100 shadow-sm border border-rose-50/50">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white/80 backdrop-blur rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all text-rose-400"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${isWishlisted ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
          <button onClick={(e) => { e.stopPropagation(); handleShare('facebook', product); }} className="bg-white/90 backdrop-blur p-2.5 rounded-full shadow-md text-rose-900 hover:text-rose-500 hover:scale-110 transition-all"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></button>
          <button onClick={(e) => { e.stopPropagation(); handleShare('pinterest', product); }} className="bg-white/90 backdrop-blur p-2.5 rounded-full shadow-md text-rose-900 hover:text-rose-500 hover:scale-110 transition-all"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.967 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.607 0 11.985-5.365 11.985-11.987C23.999 5.368 18.625 0 12.017 0z"/></svg></button>
          <button onClick={(e) => { e.stopPropagation(); handleShare('share', product); }} className="bg-white/90 backdrop-blur p-2.5 rounded-full shadow-md text-rose-900 hover:text-rose-500 hover:scale-110 transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg></button>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onViewDetails(product); }} className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-300 hover:bg-rose-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className="text-gray-900 font-bold group-hover:text-rose-600 transition-colors truncate">{product.name}</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">{product.category}</p>
          </div>
          <div className="text-right flex flex-col items-end">
            <span key={formattedPrice} className="text-rose-500 font-bold whitespace-nowrap block animate-price-change">{formattedPrice}</span>
            <div className="flex items-center gap-1 mt-1 opacity-80">
              <svg className="w-2.5 h-2.5 text-rose-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              <span className="text-[9px] font-bold text-rose-900">{product.rating}</span>
              <span className="text-[9px] text-gray-400">({product.reviews?.length || 0})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [currentCurrency, setCurrentCurrency] = useState('USD');
  const [isAutoDetected, setIsAutoDetected] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showShareToast, setShowShareToast] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setSelectedProduct(null);
  }, []);

  const removeFromCart = useCallback((id: string) => setCart(prev => prev.filter(item => item.id !== id)), []);
  const updateCartQuantity = useCallback((id: string, q: number) => setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item)), []);
  
  const handleCheckout = () => {
    alert("The Collection order is being prepared for shipment. A white-glove representative will contact you shortly.");
    setCart([]);
    setIsCartOpen(false);
  };

  const handleLogin = (email: string, pass: string) => {
    setCurrentUser({
      id: 'u1',
      name: 'Elena Rose',
      email: email,
      role: email.toLowerCase().includes('admin') ? UserRole.ADMIN : UserRole.CUSTOMER,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=fda4af&color=fff`,
      addresses: [{ id: 'a1', label: 'Primary Residence', street: '12 Luxury Blvd', city: 'Paris', country: 'France', isDefault: true }]
    });
    setIsAuthOpen(false);
  };

  const handleRegister = (name: string, email: string, pass: string) => {
    setCurrentUser({ id: 'u2', name, email, role: UserRole.CUSTOMER, avatar: `https://ui-avatars.com/api/?name=${name.replace(' ', '+')}&background=fda4af&color=fff`, addresses: [] });
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage('home');
  };

  const handleUpdateUser = useCallback((data: Partial<User>) => {
    setCurrentUser(prev => prev ? ({ ...prev, ...data }) : null);
  }, []);

  const toggleWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      const isExist = prev.find(p => p.id === product.id);
      if (isExist) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  }, []);

  const convertPrice = useCallback((price: number) => {
    const info = CURRENCIES[currentCurrency] || CURRENCIES['USD'];
    const formattedAmount = (price * info.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${info.symbol}${formattedAmount}`;
  }, [currentCurrency]);

  const filteredProducts = useMemo(() => {
    let prods = MOCK_PRODUCTS;
    if (selectedCategory !== 'All') prods = prods.filter(p => p.category === selectedCategory);
    if (searchQuery) prods = prods.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return prods;
  }, [selectedCategory, searchQuery]);

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <div className="space-y-20">
            <Hero onShopClick={() => setActivePage('shop')} />
            <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
              <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                <div><h2 className="text-4xl font-serif text-rose-900 font-bold mb-2 tracking-tight">Curated for You</h2><p className="text-gray-500 font-medium">Discover our most exclusive and beloved pieces.</p></div>
                <div className="flex gap-2 bg-white p-1.5 rounded-full border border-rose-50 shadow-sm overflow-x-auto no-scrollbar">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${selectedCategory === cat ? 'rose-gold-gradient text-white shadow-md' : 'text-gray-400 hover:text-rose-400'}`}>{cat}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {MOCK_PRODUCTS.slice(0, 4).map(product => (<ProductCard key={product.id} product={product} convertPrice={convertPrice} handleShare={() => setShowShareToast(true)} onViewDetails={setSelectedProduct} isWishlisted={!!wishlist.find(p => p.id === product.id)} onToggleWishlist={toggleWishlist} />))}
              </div>
            </section>
          </div>
        );
      case 'shop':
        return (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
              <div className="text-center md:text-left"><h2 className="text-5xl font-serif text-rose-900 font-bold mb-4">Exquisite Collection</h2><div className="w-24 h-1 rose-gold-gradient rounded-full opacity-50 mx-auto md:mx-0"></div></div>
              <div className="relative w-full max-w-md">
                <input type="text" placeholder="Search our archives..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-white border border-rose-100 rounded-full px-8 py-4 text-sm text-black focus:ring-2 focus:ring-rose-200 shadow-sm" />
                <svg className="absolute right-6 top-4 w-5 h-5 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (<ProductCard key={product.id} product={product} convertPrice={convertPrice} handleShare={() => setShowShareToast(true)} onViewDetails={setSelectedProduct} isWishlisted={!!wishlist.find(p => p.id === product.id)} onToggleWishlist={toggleWishlist} />))}
            </div>
          </div>
        );
      case 'wishlist':
        return (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
            <div className="text-center mb-16"><h2 className="text-5xl font-serif text-rose-900 font-bold mb-4">My Wishlist</h2><p className="text-gray-500 italic">Your personal curated gallery of elegance.</p><div className="w-24 h-1 rose-gold-gradient mx-auto mt-6 rounded-full opacity-50"></div></div>
            {wishlist.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">{wishlist.map(product => (<ProductCard key={product.id} product={product} convertPrice={convertPrice} handleShare={() => setShowShareToast(true)} onViewDetails={setSelectedProduct} isWishlisted={true} onToggleWishlist={toggleWishlist} />))}</div>
            ) : (
              <div className="text-center py-20 animate-fade-in"><div className="mb-6 inline-block p-10 bg-rose-50 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-rose-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></div><h3 className="text-2xl font-serif text-rose-900 font-bold mb-4">A Blank Canvas</h3><p className="text-gray-400 max-w-sm mx-auto mb-8">Your dream collection awaits. Explore our gallery and save the pieces that speak to your soul.</p><button onClick={() => setActivePage('shop')} className="rose-gold-gradient text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-rose-100 hover:scale-105 transition-all">Explore Collection</button></div>
            )}
          </div>
        );
      case 'studio': return <AIStudio />;
      case 'veo': return <VeoStudio />;
      case 'admin': return <AdminPanel />;
      case 'profile': return currentUser ? <Profile user={currentUser} onUpdate={handleUpdateUser} /> : <div className="p-20 text-center"><button onClick={() => setIsAuthOpen(true)} className="rose-gold-gradient text-white px-8 py-3 rounded-full font-bold">Sign In to View Profile</button></div>;
      default: return <div className="p-20 text-center font-serif text-rose-300 italic">Coming Soon...</div>;
    }
  };

  return (
    <Layout user={currentUser} currentCurrency={currentCurrency} onCurrencyChange={setCurrentCurrency} onNavigate={setActivePage} onLogout={handleLogout} onAuthClick={() => setIsAuthOpen(true)} onCartOpen={() => setIsCartOpen(true)} activePage={activePage} wishlistCount={wishlist.length} cartCount={cart.reduce((a, b) => a + b.quantity, 0)}>
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} onRegister={handleRegister} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onRemove={removeFromCart} onUpdateQuantity={updateCartQuantity} convertPrice={convertPrice} onCheckout={handleCheckout} />
      {showShareToast && (<div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] animate-fade-in"><div className="rose-gold-gradient px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-white"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg><span className="text-xs font-bold uppercase tracking-widest">Shared to Boutique</span></div></div>)}
      {selectedProduct && (<ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} convertPrice={convertPrice} isWishlisted={!!wishlist.find(p => p.id === selectedProduct.id)} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />)}
      {renderContent()}
      <LiveChat />
    </Layout>
  );
};

export default App;
