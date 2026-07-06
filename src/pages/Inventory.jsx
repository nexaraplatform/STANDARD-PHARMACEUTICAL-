import React from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Filter, AlertCircle, Archive } from 'lucide-react';

const inventoryData = [
  { id: 'RM-001', name: 'Paracetamol Powder (API)', category: 'API', stock: 500, unit: 'kg', threshold: 100, status: 'Safe' },
  { id: 'RM-002', name: 'Magnesium Stearate', category: 'Excipient', stock: 45, unit: 'kg', threshold: 50, status: 'Warning' },
  { id: 'RM-003', name: 'Microcrystalline Cellulose', category: 'Excipient', stock: 120, unit: 'kg', threshold: 30, status: 'Safe' },
  { id: 'RM-004', name: 'Lactose Monohydrate', category: 'Excipient', stock: 15, unit: 'kg', threshold: 40, status: 'Critical' },
];

const Inventory = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{t('inventory')}</h1>
          <p className="text-slate-500">API, Excipients & Formulation Inventory</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-executive-green text-white shadow-lg hover:bg-executive-green-dark transition-all">
          <Plus size={18} />
          <span className="font-bold">Add Material</span>
        </button>
      </header>

      <div className="flex gap-4">
        <div className="flex-1 neumorphic-inset-card flex items-center px-6 py-1">
          <Search className="text-slate-400 mr-3" size={20} />
          <input
            type="text"
            placeholder={t('search')}
            className="w-full bg-transparent border-none focus:ring-0 py-4 text-slate-700"
          />
        </div>
        <button className="neumorphic-card p-4 text-slate-600 hover:text-executive-green transition-colors">
          <Filter size={24} />
        </button>
      </div>

      <div className="neumorphic-card overflow-hidden">
        <table className="w-full text-left rtl:text-right">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Material ID</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Stock Level</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inventoryData.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-slate-500">{item.id}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{item.name}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{item.stock} {item.unit}</span>
                    <span className="text-xs text-slate-400">(Min: {item.threshold})</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`flex items-center gap-1 text-xs font-bold ${
                    item.status === 'Safe' ? 'text-green-600' :
                    item.status === 'Warning' ? 'text-orange-500' : 'text-red-600'
                  }`}>
                    {item.status !== 'Safe' && <AlertCircle size={14} />}
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-executive-green">
                    <Archive size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
