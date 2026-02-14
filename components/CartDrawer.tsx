
import React from 'react';
import { Product } from '../types';

interface CartItem extends Product {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, q: number) => void;
  convertPrice: (p: number) => string;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, onClose, items, onRemove, onUpdateQuantity, convertPrice, onCheckout 
}) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[400] animate-fade-in">
      <div className="absolute inset-0 bg-rose-900/10 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-up origin-right">
        <div className="p-8 border-b border-rose-50 flex justify-between items-center">
          <h2 className="text-2xl font-serif text-rose-900 font-bold">Your Collection</h2>
          <button onClick={onClose} className="p-2 hover:bg-rose-50 rounded-full text-rose-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="p-8 bg-rose-50 rounded-full mb-6">
                <svg className="w-12 h-12 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
              <p className="text-rose-900 font-serif italic">Your gallery is currently empty.</p>
              <button onClick={onClose} className="mt-4 text-xs font-bold text-rose-400 uppercase tracking-widest hover:underline">Continue Browsing</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 animate-fade-in">
                <div className="w-20 h-24 rounded-xl overflow-hidden bg-rose-50 flex-shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-sm font-bold text-rose-900 mb-1">{item.name}</h3>
                  <p className="text-xs text-rose-500 font-bold mb-3">{convertPrice(item.price)}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-rose-50 rounded-lg px-2 py-1">
                      <button onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))} className="text-rose-400 hover:text-rose-600 transition-colors text-lg">-</button>
                      <span className="text-xs font-bold text-rose-900">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="text-rose-400 hover:text-rose-600 transition-colors text-lg">+</button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-[10px] uppercase font-bold text-gray-300 hover:text-rose-400 tracking-tighter transition-colors">Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 bg-rose-50/50 border-t border-rose-100 space-y-4">
            <div className="flex justify-between items-center text-gray-500 text-xs">
              <span>Subtotal</span>
              <span>{convertPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center text-rose-900 font-bold">
              <span className="text-sm">Total Estimate</span>
              <span className="text-xl">{convertPrice(subtotal)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full rose-gold-gradient text-white py-4 rounded-2xl font-bold shadow-lg shadow-rose-200 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-xs"
            >
              Finalize Order
            </button>
            <p className="text-[9px] text-gray-400 text-center uppercase tracking-widest">Complimentary Express Shipping Included</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
