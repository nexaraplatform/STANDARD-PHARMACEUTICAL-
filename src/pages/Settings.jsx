import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Upload,
  Printer,
  ShieldCheck,
  CreditCard,
  Lock,
  Eye,
  Globe
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Settings = () => {
  const { t } = useTranslation();
  const { toggleLanguage, language } = useAppContext();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">{t('settings')}</h1>
        <p className="text-slate-500">Corporate Identity & System Configuration</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Branding & Profile */}
        <div className="lg:col-span-2 space-y-8">
          <div className="neumorphic-card p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Building2 size={20} className="text-executive-green" />
              Corporate Branding
            </h3>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl bg-slate-200 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                  <Building2 size={48} className="text-slate-400" />
                </div>
                <button className="absolute -bottom-2 -right-2 p-3 rounded-full bg-executive-green text-white shadow-xl hover:scale-110 transition-transform">
                  <Upload size={16} />
                </button>
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Company Name</label>
                  <input type="text" defaultValue="Standard Pharmaceutical Pvt. Ltd" className="w-full p-4 rounded-2xl bg-white/50 border border-slate-200 focus:ring-2 focus:ring-executive-green/20 focus:border-executive-green outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Business License (AISA)</label>
                  <input type="text" defaultValue="A-12495-2024" className="w-full p-4 rounded-2xl bg-white/50 border border-slate-200 focus:ring-2 focus:ring-executive-green/20 focus:border-executive-green outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Registered Address</label>
                  <input type="text" defaultValue="Phase 3, Industrial Estate, Kabul, Afghanistan" className="w-full p-4 rounded-2xl bg-white/50 border border-slate-200 focus:ring-2 focus:ring-executive-green/20 focus:border-executive-green outline-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="neumorphic-card p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Printer size={20} className="text-executive-green" />
              Thermal Print & Receipt Styles
            </h3>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300">
                <p className="text-sm font-mono text-slate-600 mb-4">Receipt Header Template:</p>
                <div className="text-center font-bold text-slate-800 mb-2">STANDARD PHARMACEUTICAL PVT. LTD</div>
                <div className="text-center text-xs text-slate-500">Contact: +93 (0) 799 123 456</div>
                <div className="text-center text-xs text-slate-500">Kabul, Afghanistan</div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-4 rounded-2xl bg-white border border-slate-200 font-bold text-sm text-slate-700 hover:bg-slate-50">80mm Layout</button>
                <button className="flex-1 py-4 rounded-2xl bg-white border border-slate-200 font-bold text-sm text-slate-700 hover:bg-slate-50">58mm Layout</button>
              </div>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="space-y-8">
          <div className="neumorphic-card p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ShieldCheck size={20} className="text-executive-green" />
              Security & Privacy
            </h3>
            <div className="space-y-4">
              {[
                { icon: Lock, label: 'Two-Factor Auth', enabled: true },
                { icon: Eye, label: 'Audit Logging', enabled: true },
                { icon: Globe, label: 'Public API Access', enabled: false },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                  </div>
                  <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.enabled ? 'bg-executive-green' : 'bg-slate-300'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="neumorphic-card p-8 bg-slate-800 text-white">
            <h3 className="text-lg font-bold mb-4">System Language</h3>
            <p className="text-xs opacity-60 mb-6">Current: {language === 'dr' ? 'Dari (دری)' : 'English (EN)'}</p>
            <button
              onClick={toggleLanguage}
              className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold transition-all"
            >
              Switch to {language === 'dr' ? 'English' : 'دری'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
