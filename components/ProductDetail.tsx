
import React, { useState } from 'react';
import { Product, Review } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  convertPrice: (price: number) => string;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, 
  onClose, 
  convertPrice, 
  isWishlisted, 
  onToggleWishlist,
  onAddToCart
}) => {
  const [reviews, setReviews] = useState<Review[]>(product.reviews || []);
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0 || !comment || !name) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const newReview: Review = { id: Math.random().toString(36).substr(2, 9), username: name, rating: newRating, comment: comment, date: new Date().toISOString().split('T')[0] };
      setReviews([newReview, ...reviews]);
      setNewRating(0); setComment(''); setName(''); setIsSubmitting(false);
    }, 800);
  };

  const handleAddClick = () => {
    onAddToCart(product);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000);
  };

  const StarIcon = ({ filled, onClick, onMouseEnter, onMouseLeave, className = "w-5 h-5" }: any) => (
    <svg onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className={`${className} cursor-pointer transition-colors duration-200 ${filled ? 'text-rose-400 fill-current' : 'text-rose-200'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
  );

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 md:p-8 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-rose-900/20 backdrop-blur-xl"></div>
      <div className="relative bg-white w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-[3rem] shadow-2xl flex flex-col md:flex-row animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-white/50 backdrop-blur rounded-full text-rose-900 hover:bg-white transition-colors shadow-sm"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
        <div className="md:w-[45%] h-[40vh] md:h-auto relative bg-rose-50"><img src={product.image} alt={product.name} className="w-full h-full object-cover" /><div className="absolute top-6 left-6 flex gap-2">{product.tags.map(tag => (<span key={tag} className="px-3 py-1 bg-white/80 backdrop-blur text-[10px] font-bold uppercase tracking-widest text-rose-500 rounded-full shadow-sm">{tag}</span>))}</div></div>
        <div className="md:w-[55%] p-8 md:p-12 overflow-y-auto bg-white flex flex-col">
          <div className="flex-grow">
            <div className="mb-8"><span className="text-rose-400 font-bold text-xs uppercase tracking-[0.2em] mb-2 block">{product.category}</span><h2 className="text-4xl md:text-5xl font-serif text-rose-900 font-bold leading-tight mb-4">{product.name}</h2><div className="flex items-center gap-6"><span className="text-3xl font-bold text-rose-600">{convertPrice(product.price)}</span><div className="flex items-center gap-1.5 bg-rose-50 px-3 py-1.5 rounded-full"><StarIcon filled={true} className="w-4 h-4" /><span className="text-sm font-bold text-rose-900">{product.rating}</span><span className="text-[10px] text-rose-300 ml-1">({reviews.length} reviews)</span></div></div></div>
            <div className="space-y-8 mb-12"><div><h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">The Narrative</h4><p className="text-gray-600 leading-relaxed font-light text-lg italic">"{product.description}"</p></div>
              <div className="pt-8 border-t border-rose-50"><h3 className="text-2xl font-serif text-rose-900 font-bold mb-8">Client Testimonials</h3>
                <form onSubmit={handleAddReview} className="mb-12 bg-rose-50/30 p-6 rounded-3xl border border-rose-50"><h4 className="text-sm font-bold text-rose-800 mb-4">Share Your Experience</h4><div className="flex gap-2 mb-6">{[1, 2, 3, 4, 5].map((star) => (<StarIcon key={star} filled={(hoverRating || newRating) >= star} onClick={() => setNewRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} className="w-6 h-6" />))}<span className="ml-2 text-xs font-bold text-rose-300 uppercase tracking-tighter self-center">{newRating ? `${newRating} Stars` : 'Select Rating'}</span></div><div className="space-y-4"><input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white border border-rose-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-rose-200 outline-none transition-all text-black" required /><textarea placeholder="Write your review here..." value={comment} onChange={(e) => setComment(e.target.value)} className="w-full bg-white border border-rose-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-rose-200 outline-none h-24 transition-all resize-none text-black" required></textarea><button type="submit" disabled={isSubmitting} className="w-full rose-gold-gradient text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-rose-100 transition-all disabled:opacity-50">{isSubmitting ? 'Submitting...' : 'Post Review'}</button></div></form>
                <div className="space-y-8">{reviews.length > 0 ? reviews.map((review) => (<div key={review.id} className="animate-fade-in group"><div className="flex justify-between items-start mb-2"><div><p className="text-sm font-bold text-rose-900 uppercase tracking-wider">{review.username}</p><div className="flex gap-0.5 mt-1">{[1, 2, 3, 4, 5].map((s) => (<StarIcon key={s} filled={review.rating >= s} className="w-3 h-3" />))}</div></div><span className="text-[10px] text-gray-400 font-medium">{review.date}</span></div><p className="text-gray-600 text-sm leading-relaxed font-light group-hover:text-gray-900 transition-colors">{review.comment}</p></div>)) : (<div className="text-center py-10"><p className="text-gray-400 italic text-sm font-light">Be the first to share your experience with this piece.</p></div>)}</div>
              </div>
            </div>
          </div>
          <div className="sticky bottom-0 bg-white pt-6 pb-2 border-t border-rose-50 flex gap-4">
            <button 
              onClick={handleAddClick}
              disabled={isAnimating}
              className={`relative flex-grow rose-gold-gradient text-white font-bold py-5 rounded-2xl shadow-xl shadow-rose-200 transition-all duration-500 text-lg tracking-widest uppercase overflow-hidden ${isAnimating ? 'scale-105 shadow-2xl' : 'hover:scale-[1.02] active:scale-95'}`}
            >
              <span className={`flex items-center justify-center gap-2 transition-all duration-500 ${isAnimating ? 'translate-y-[-150%] opacity-0' : 'translate-y-0 opacity-100'}`}>
                Add to Collection
              </span>
              <span className={`absolute inset-0 flex items-center justify-center gap-2 transition-all duration-500 ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-[150%] opacity-0'}`}>
                <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                In Collection
              </span>
              {isAnimating && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute w-1 h-1 bg-white rounded-full animate-ping" 
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 0.5}s`,
                        animationDuration: '1s'
                      }} 
                    />
                  ))}
                </div>
              )}
            </button>
            <button onClick={() => onToggleWishlist(product)} className={`px-6 py-5 rounded-2xl border transition-all active:scale-90 flex items-center justify-center ${isWishlisted ? 'bg-rose-50 border-rose-200 text-rose-500 shadow-inner' : 'bg-white border-rose-100 text-gray-300 hover:text-rose-400'}`} title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}><svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${isWishlisted ? 'fill-current' : 'fill-none'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></button>
          </div>
          <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-4">Complimentary White-Glove Delivery Included</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
