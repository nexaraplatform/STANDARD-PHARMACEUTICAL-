import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  FlaskConical,
  Factory,
  CalendarClock,
  Truck,
  Settings as SettingsIcon,
  Languages
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const CapsuleNav = () => {
  const { t } = useTranslation();
  const { toggleLanguage, language } = useAppContext();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/inventory', icon: FlaskConical, label: t('inventory') },
    { path: '/manufacturing', icon: Factory, label: t('manufacturing') },
    { path: '/expiry', icon: CalendarClock, label: t('expiry') },
    { path: '/distribution', icon: Truck, label: t('distribution') },
    { path: '/settings', icon: SettingsIcon, label: t('settings') },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`fixed top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 z-50 transition-all duration-500 ${language === 'dr' ? 'right-6' : 'left-6'}`}>
        <div className="w-16 py-8 flex flex-col items-center gap-6 rounded-full glass shadow-capsule relative overflow-hidden">
          {/* Side B - Deep Executive Green (Top half of vertical capsule) */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-executive-green opacity-90 -z-10" />

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                relative p-3 rounded-full transition-all duration-300 group
                ${isActive ? 'text-pharma-white scale-110' : 'text-slate-500 hover:text-executive-green'}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-executive-green rounded-full -z-10 shadow-lg"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon size={24} />
                  <span className={`
                    absolute ${language === 'dr' ? 'right-full mr-4' : 'left-full ml-4'}
                    px-2 py-1 rounded bg-slate-800 text-white text-xs
                    opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none
                  `}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          <button
            onClick={toggleLanguage}
            className="mt-4 p-3 rounded-full text-slate-500 hover:text-executive-green transition-all"
          >
            <Languages size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:hidden z-50">
        <div className="h-16 flex items-center justify-around rounded-full glass shadow-capsule relative overflow-hidden">
          {/* Half-Capsule Color Styling (Horizontal) */}
          <div className="absolute left-0 top-0 h-full w-1/2 bg-executive-green opacity-90 -z-10" />

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                relative p-3 rounded-full transition-all duration-300
                ${isActive ? 'text-pharma-white scale-110' : 'text-slate-500 hover:text-executive-green'}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-pill-mobile"
                      className="absolute inset-0 bg-executive-green rounded-full -z-10 shadow-lg"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon size={20} />
                </>
              )}
            </NavLink>
          ))}

          <button
            onClick={toggleLanguage}
            className="p-3 rounded-full text-slate-500 hover:text-executive-green"
          >
            <Languages size={20} />
          </button>
        </div>
      </nav>
    </>
  );
};

export default CapsuleNav;
