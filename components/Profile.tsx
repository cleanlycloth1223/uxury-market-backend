
import React, { useState } from 'react';
import { User, UserRole, Address } from '../types';

interface ProfileProps {
  user: User;
  onUpdate: (data: Partial<User>) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<'identity' | 'sanctuary' | 'orders'>('identity');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Address Form State
  const [newAddr, setNewAddr] = useState({ label: '', street: '', city: '', country: '' });

  // Identity Form State
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const tabs = [
    { id: 'identity', label: 'Identity', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { id: 'sanctuary', label: 'Sanctuary', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'orders', label: 'Narrative', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
  ];

  const handleSaveIdentity = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdate({ name, email });
      setIsSaving(false);
      alert("Identity Narrative Updated Successfully.");
    }, 600);
  };

  const handleAddAddress = () => {
    if (!newAddr.label || !newAddr.street) return;
    const address: Address = {
      id: Math.random().toString(36).substr(2, 9),
      ...newAddr,
      isDefault: (user.addresses?.length || 0) === 0
    };
    onUpdate({ addresses: [...(user.addresses || []), address] });
    setNewAddr({ label: '', street: '', city: '', country: '' });
    setShowAddressModal(false);
  };

  const handleDeleteAddress = (id: string) => {
    if (confirm("Are you sure you wish to remove this sanctuary from your profile?")) {
      onUpdate({ addresses: (user.addresses || []).filter(a => a.id !== id) });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Nav */}
        <div className="md:w-1/4 space-y-2">
          <div className="mb-10 text-center md:text-left">
            <div className="relative inline-block group">
              <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-white shadow-xl mb-4 object-cover" alt={user.name}/>
              <button className="absolute bottom-4 right-0 bg-white p-1.5 rounded-full shadow-lg text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </button>
            </div>
            <h3 className="text-xl font-serif text-rose-900 font-bold">{user.name}</h3>
            <p className="text-[10px] text-rose-400 uppercase tracking-widest font-bold">{user.role}</p>
          </div>
          
          <nav className="space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === tab.id ? 'rose-gold-gradient text-white shadow-lg' : 'text-gray-400 hover:text-rose-400 hover:bg-rose-50'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} /></svg>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="md:w-3/4 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-rose-50 min-h-[500px]">
          {activeTab === 'identity' && (
            <div className="animate-fade-in space-y-8">
              <div>
                <h4 className="text-2xl font-serif text-rose-900 font-bold mb-2">Personal Identity</h4>
                <p className="text-sm text-gray-400 italic">Manage your profile details and security settings.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Display Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Connection</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
                </div>
              </div>
              <div className="pt-6">
                <button 
                  onClick={handleSaveIdentity} 
                  disabled={isSaving}
                  className="rose-gold-gradient text-white font-bold px-8 py-3 rounded-xl shadow-md hover:scale-105 transition-transform text-xs uppercase tracking-widest disabled:opacity-50"
                >
                  {isSaving ? 'Updating...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'sanctuary' && (
            <div className="animate-fade-in space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-2xl font-serif text-rose-900 font-bold mb-2">Shipping Sanctuaries</h4>
                  <p className="text-sm text-gray-400 italic">Saved addresses for swift delivery.</p>
                </div>
                <button 
                  onClick={() => setShowAddressModal(true)}
                  className="p-3 border border-rose-100 rounded-full text-rose-400 hover:bg-rose-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
              <div className="space-y-4">
                {user.addresses && user.addresses.length > 0 ? user.addresses.map(addr => (
                  <div key={addr.id} className="p-6 border border-rose-50 rounded-2xl flex justify-between items-center hover:bg-rose-50/30 transition-colors group">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold text-rose-900">{addr.label}</span>
                        {addr.isDefault && <span className="bg-rose-100 text-rose-500 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Default</span>}
                      </div>
                      <p className="text-xs text-gray-400">{addr.street}, {addr.city}, {addr.country}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteAddress(addr.id)}
                      className="text-rose-200 hover:text-rose-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                )) : (
                  <div className="text-center py-12 border-2 border-dashed border-rose-50 rounded-2xl">
                    <p className="text-gray-300 italic text-sm">No sanctuaries defined yet.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="animate-fade-in space-y-8">
              <div>
                <h4 className="text-2xl font-serif text-rose-900 font-bold mb-2">Order Narrative</h4>
                <p className="text-sm text-gray-400 italic">The journey of your curated pieces.</p>
              </div>
              <div className="divide-y divide-rose-50">
                {[1, 2].map(i => (
                  <div key={i} className="py-6 flex items-center justify-between group">
                    <div className="flex gap-6 items-center">
                      <div className="w-16 h-20 rounded-xl bg-rose-50 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i+10}/100/150`} className="w-full h-full object-cover" alt="Item" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-rose-900 mb-1 uppercase tracking-tighter">Order #SHM-00{i}29</p>
                        <p className="text-[10px] text-gray-400">Delivered on March {10 + i}, 2024</p>
                        <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest mt-2 block">Completed</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => alert(`Reviewing Narrative for #SHM-00${i}29: Items packed with rose silk and delivered via courier.`)}
                      className="text-rose-400 text-xs font-bold uppercase tracking-widest border border-rose-100 px-6 py-2 rounded-full hover:bg-rose-400 hover:text-white transition-all"
                    >
                      Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-rose-900/10 backdrop-blur-sm" onClick={() => setShowAddressModal(false)}></div>
          <div className="relative bg-white w-full max-w-md p-8 rounded-[2rem] shadow-2xl animate-slide-up">
            <h3 className="text-xl font-serif text-rose-900 font-bold mb-6">New Sanctuary</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Label (e.g., Summer Home)" value={newAddr.label} onChange={e => setNewAddr({...newAddr, label: e.target.value})} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
              <input type="text" placeholder="Street Address" value={newAddr.street} onChange={e => setNewAddr({...newAddr, street: e.target.value})} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" value={newAddr.city} onChange={e => setNewAddr({...newAddr, city: e.target.value})} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
                <input type="text" placeholder="Country" value={newAddr.country} onChange={e => setNewAddr({...newAddr, country: e.target.value})} className="w-full bg-rose-50 border-none rounded-xl px-4 py-3 text-sm text-black focus:ring-1 focus:ring-rose-200 outline-none" />
              </div>
              <button onClick={handleAddAddress} className="w-full rose-gold-gradient text-white font-bold py-3 rounded-xl mt-4">Save Sanctuary</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
