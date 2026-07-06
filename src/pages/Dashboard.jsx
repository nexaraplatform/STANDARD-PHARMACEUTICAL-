import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Package,
  DollarSign,
  Activity
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

const data = [
  { name: 'Jan', sales: 4000, profit: 2400 },
  { name: 'Feb', sales: 3000, profit: 1398 },
  { name: 'Mar', sales: 2000, profit: 9800 },
  { name: 'Apr', sales: 2780, profit: 3908 },
  { name: 'May', sales: 1890, profit: 4800 },
  { name: 'Jun', sales: 2390, profit: 3800 },
];

const topMedicines = [
  { name: 'Paracetamol 500mg', sales: 1240, color: '#1B5E20' },
  { name: 'Amoxicillin 250mg', sales: 980, color: '#2E7D32' },
  { name: 'Ibuprofen 400mg', sales: 850, color: '#43A047' },
  { name: 'Omeprazole 20mg', sales: 720, color: '#66BB6A' },
];

const StatCard = ({ title, value, change, icon: Icon, isNegative }) => (
  <div className="neumorphic-card p-6 flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-2xl bg-white/50 shadow-inner">
        <Icon className="text-executive-green" size={24} />
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${isNegative ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
        {change}
      </span>
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const { t } = useTranslation();
  const { formatCurrency, toggleCurrency, currency } = useAppContext();

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{t('dashboard')}</h1>
          <p className="text-slate-500">Standard Pharmaceutical National Analytics</p>
        </div>

        <button
          onClick={toggleCurrency}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-executive-green text-white shadow-lg hover:bg-executive-green-dark transition-all transform hover:scale-105 active:scale-95"
        >
          <DollarSign size={18} />
          <span className="font-bold">{currency === 'USD' ? 'USD → AFN' : 'AFN → USD'}</span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t('total_sales')}
          value={formatCurrency ? formatCurrency(125430) : '$125,430'}
          change="+12.5%"
          icon={TrendingUp}
        />
        <StatCard
          title={t('profit_loss')}
          value={formatCurrency ? formatCurrency(45200) : '$45,200'}
          change="+8.2%"
          icon={Activity}
        />
        <StatCard
          title="Active Batches"
          value="24"
          change="-2"
          icon={Package}
          isNegative
        />
        <StatCard
          title={t('alerts')}
          value="7"
          change="Critical"
          icon={AlertTriangle}
          isNegative
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 neumorphic-card p-6 h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Financial Growth Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B5E20" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#1B5E20" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#1B5E20" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Selling Medicines */}
        <div className="neumorphic-card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t('top_selling')}</h3>
          <div className="space-y-6">
            {topMedicines.map((med, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{med.name}</span>
                  <span className="font-bold text-executive-green">{med.sales} units</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(med.sales / 1500) * 100}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: med.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
