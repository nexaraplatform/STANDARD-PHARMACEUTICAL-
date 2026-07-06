import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Users,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  AlertCircle,
  FileText,
  Search
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const customers = [
  { id: 'C-001', name: 'Kabul National Pharmacy', debt: 15000, limit: 20000, risk: 'Low' },
  { id: 'C-002', name: 'Herat Med Center', debt: 45000, limit: 50000, risk: 'Medium' },
  { id: 'C-003', name: 'Mazar Distribution Co', debt: 120000, limit: 100000, risk: 'High' },
  { id: 'C-004', name: 'Hope Clinic Kandahar', debt: 5000, limit: 15000, risk: 'Low' },
];

const Distribution = () => {
  const { t } = useTranslation();
  const { formatCurrency } = useAppContext();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{t('distribution')}</h1>
          <p className="text-slate-500">National Distribution Ledger & Debt Management</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 text-white shadow-lg font-bold text-sm">
            <FileText size={18} />
            Generate Invoice
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Ledger */}
        <div className="lg:col-span-2 space-y-6">
          <div className="neumorphic-inset-card flex items-center px-6 py-1">
            <Search className="text-slate-400 mr-3" size={20} />
            <input
              type="text"
              placeholder="Search customers or distributors..."
              className="w-full bg-transparent border-none focus:ring-0 py-4 text-slate-700"
            />
          </div>

          <div className="neumorphic-card overflow-hidden">
            <table className="w-full text-left rtl:text-right">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">{t('customer_debt')} (نسیه)</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Credit Limit</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Risk Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-executive-green/10 flex items-center justify-center text-executive-green font-bold">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{c.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{c.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700">
                      {formatCurrency(c.debt)}
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-sm">
                      {formatCurrency(c.limit)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1 text-[10px] font-black uppercase px-2 py-1 rounded-md ${
                        c.risk === 'High' ? 'bg-red-100 text-red-600' :
                        c.risk === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {c.risk === 'High' && <AlertCircle size={10} />}
                        {c.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial Summary Side Panel */}
        <div className="space-y-6">
          <div className="neumorphic-card p-8 bg-executive-green text-white">
            <h3 className="text-lg font-bold mb-6 opacity-80">Receivable Balance</h3>
            <p className="text-4xl font-black mb-2">{formatCurrency(485000)}</p>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <ArrowUpRight size={16} />
              <span>+14% from last month</span>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] uppercase opacity-60">Collected</p>
                <p className="font-bold">{formatCurrency(312000)}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase opacity-60">Pending</p>
                <p className="font-bold">{formatCurrency(173000)}</p>
              </div>
            </div>
          </div>

          <div className="neumorphic-card p-6">
            <h4 className="font-bold text-slate-800 mb-4">Recent Transactions</h4>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100">
                      <CreditCard size={16} className="text-slate-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">Payment Recv.</p>
                      <p className="text-[10px] text-slate-400">2 mins ago</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-green-600">+$2,400</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Distribution;
