import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, AlertTriangle, ShieldCheck, ShieldAlert, MoreVertical } from 'lucide-react';

const expiryData = [
  { id: 'LOT-9921', name: 'Amoxicillin 500mg', expiry: '2024-08-15', stock: 1200, status: 'Critical' },
  { id: 'LOT-8832', name: 'Paracetamol 250mg', expiry: '2024-11-20', stock: 5000, status: 'Warning' },
  { id: 'LOT-7743', name: 'Ibuprofen 400mg', expiry: '2025-05-10', stock: 3200, status: 'Safe' },
  { id: 'LOT-6654', name: 'Cetirizine 10mg', expiry: '2024-07-01', stock: 450, status: 'Critical' },
  { id: 'LOT-5565', name: 'Omeprazole 20mg', expiry: '2025-12-30', stock: 8000, status: 'Safe' },
];

const ExpiryDepot = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">{t('expiry')}</h1>
        <p className="text-slate-500">Smart Tracking & Telemetry for Inventory Life Cycle</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="neumorphic-card p-6 border-l-8 border-red-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-red-600">Critical</h3>
            <ShieldAlert className="text-red-500" />
          </div>
          <p className="text-4xl font-black text-slate-800">14</p>
          <p className="text-sm text-slate-500">Items expiring in &lt; 3 months</p>
        </div>
        <div className="neumorphic-card p-6 border-l-8 border-orange-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-orange-600">Warning</h3>
            <AlertTriangle className="text-orange-500" />
          </div>
          <p className="text-4xl font-black text-slate-800">32</p>
          <p className="text-sm text-slate-500">Items expiring in &lt; 6 months</p>
        </div>
        <div className="neumorphic-card p-6 border-l-8 border-green-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-green-600">Safe</h3>
            <ShieldCheck className="text-green-500" />
          </div>
          <p className="text-4xl font-black text-slate-800">458</p>
          <p className="text-sm text-slate-500">Stable inventory</p>
        </div>
      </div>

      <div className="neumorphic-card p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800">Telemetry Report</h3>
          <button className="text-executive-green font-bold text-sm hover:underline">Export Full Report</button>
        </div>

        <div className="space-y-4">
          {expiryData.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${
                  item.status === 'Critical' ? 'bg-red-100 text-red-600' :
                  item.status === 'Warning' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                }`}>
                  <Calendar size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500 font-mono">{item.id} • {item.stock} Units</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase">Expiry Date</p>
                  <p className={`font-bold ${item.status === 'Critical' ? 'text-red-600' : 'text-slate-700'}`}>
                    {item.expiry}
                  </p>
                </div>
                <button className="text-slate-300 hover:text-slate-600">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpiryDepot;
