import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n/config';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('USD');
  const [exchangeRate] = useState(72.5);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'dr' : 'en';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'dr' ? 'rtl' : 'ltr';
  };

  const toggleCurrency = () => {
    setCurrency(prev => prev === 'USD' ? 'AFN' : 'USD');
  };

  const formatCurrency = (amount) => {
    if (currency === 'AFN') {
      return `${(amount * exchangeRate).toLocaleString()} ؋`;
    }
    return `$${amount.toLocaleString()}`;
  };

  return (
    <AppContext.Provider value={{
      language,
      toggleLanguage,
      currency,
      toggleCurrency,
      formatCurrency,
      exchangeRate
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
