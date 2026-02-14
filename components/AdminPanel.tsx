
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000, orders: 24 },
  { name: 'Tue', sales: 3000, orders: 13 },
  { name: 'Wed', sales: 2000, orders: 98 },
  { name: 'Thu', sales: 2780, orders: 39 },
  { name: 'Fri', sales: 1890, orders: 48 },
  { name: 'Sat', sales: 2390, orders: 38 },
  { name: 'Sun', sales: 3490, orders: 43 },
];

const AdminPanel: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleAction = (action: string) => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`${action} successfully completed. The document is ready in your archives.`);
    }, 1500);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif text-rose-900 font-bold">Admin Dashboard</h2>
          <p className="text-gray-500">Welcome back, Seham Administrator.</p>
        </div>
        <div className="flex gap-2">
          <button 
            disabled={isExporting}
            onClick={() => handleAction('Report Download')}
            className="bg-white border border-rose-100 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-rose-50 disabled:opacity-50 transition-all"
          >
            {isExporting ? 'Generating...' : 'Download Report'}
          </button>
          <button 
            disabled={isExporting}
            onClick={() => handleAction('Data Export')}
            className="rose-gold-gradient text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 transition-all"
          >
            {isExporting ? 'Exporting...' : 'Export Data'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$128,430" trend="+12.5%" />
        <StatCard title="Active Orders" value="482" trend="+5.2%" />
        <StatCard title="Inventory Items" value="1,204" trend="Healthy" />
        <StatCard title="New Customers" value="156" trend="+18.4%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-rose-50 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Sales Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fef2f2" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 'bold', color: '#f472b6' }}
                />
                <Bar dataKey="sales" fill="#f472b6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-rose-50 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Order Volume</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fef2f2" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="orders" stroke="#e11d48" strokeWidth={3} dot={{ fill: '#e11d48', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-rose-50 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-rose-50">
          <h3 className="font-bold text-gray-800">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead className="bg-rose-50 text-rose-900 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-50">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-rose-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-gray-700">#SHM-290{i}</td>
                  <td className="px-6 py-4 text-gray-600">Client {i}02</td>
                  <td className="px-6 py-4 text-gray-600">Silk Rose Collection</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-[10px] font-bold">Shipped</span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-800">$450.00</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => alert(`Reviewing transaction SHM-290${i}`)}
                      className="text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend }: { title: string; value: string; trend: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-rose-50 shadow-sm hover:shadow-md transition-shadow">
    <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">{title}</p>
    <div className="flex items-end justify-between">
      <h4 className="text-2xl font-bold text-rose-900">{value}</h4>
      <span className={`text-xs font-bold ${trend.includes('+') ? 'text-green-500' : 'text-rose-400'}`}>{trend}</span>
    </div>
  </div>
);

export default AdminPanel;
