
import React, { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, pass: string) => void;
  onRegister: (name: string, email: string, pass: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, onRegister }) => {
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') onLogin(email, password);
    else if (mode === 'register') onRegister(name, email, password);
    else alert('Reset link sent to ' + email);
  };

  const handleSocialLogin = (platform: string) => {
    alert(`Connecting to ${platform}... Access granted to Seham Boutique.`);
    onLogin(`guest@${platform.toLowerCase()}.com`, 'password');
  };

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-rose-900/10 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif text-rose-900 font-bold mb-2">
              {mode === 'login' ? 'Welcome Back' : mode === 'register' ? 'Join Seham' : 'Reset Password'}
            </h2>
            <p className="text-gray-400 text-sm italic">
              {mode === 'login' ? 'Continue your luxury journey' : 'Curate your own elegance'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <input type="text" placeholder="Full Name" required value={name} onChange={e => setName(e.target.value)} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
            )}
            <input type="email" placeholder="Email Address" required value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
            {mode !== 'reset' && (
              <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
            )}
            {mode === 'login' && (<div className="text-right"><button type="button" onClick={() => setMode('reset')} className="text-[10px] uppercase font-bold text-rose-400 hover:text-rose-600 transition-colors">Forgot Password?</button></div>)}
            <button type="submit" className="w-full rose-gold-gradient text-white font-bold py-3.5 rounded-xl shadow-lg hover:scale-[1.02] transition-transform text-sm tracking-widest uppercase mt-4">
              {mode === 'login' ? 'Enter Boutique' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-rose-50"></div></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest text-gray-300 font-bold"><span className="bg-white px-4">Or sign in with</span></div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <button onClick={() => handleSocialLogin('Google')} className="p-3 border border-rose-50 rounded-xl hover:bg-rose-50 transition-all flex justify-center"><img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google"/></button>
            <button onClick={() => handleSocialLogin('Apple')} className="p-3 border border-rose-50 rounded-xl hover:bg-rose-50 transition-all flex justify-center"><img src="https://www.svgrepo.com/show/511330/apple-fill.svg" className="w-5 h-5" alt="Apple"/></button>
            <button onClick={() => handleSocialLogin('Facebook')} className="p-3 border border-rose-50 rounded-xl hover:bg-rose-50 transition-all flex justify-center"><img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="w-5 h-5" alt="Facebook"/></button>
          </div>

          <div className="text-center">
            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-xs font-bold text-gray-400 hover:text-rose-400 transition-colors">
              {mode === 'login' ? "Don't have an account? Join Now" : "Already a member? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
