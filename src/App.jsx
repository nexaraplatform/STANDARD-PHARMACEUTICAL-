import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CapsuleNav from './components/CapsuleNav';
import AIAssistant from './components/AIAssistant';
import { useAppContext } from './context/AppContext';

import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Manufacturing from './pages/Manufacturing';
import ExpiryDepot from './pages/ExpiryDepot';
import Distribution from './pages/Distribution';
import Settings from './pages/Settings';

function App() {
  const { language } = useAppContext();

  return (
    <Router>
      <div className={`min-h-screen flex flex-col md:flex-row bg-[#F0F2F5] transition-all duration-500 ${language === 'dr' ? 'font-vazir' : 'font-sans'}`}>
        <CapsuleNav />

        <main className={`flex-1 p-4 md:p-8 pb-24 md:pb-8 transition-all duration-500 ${language === 'dr' ? 'md:pr-24 md:pl-8' : 'md:pl-24 md:pr-8'}`}>
          <div className="max-w-[1600px] mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/manufacturing" element={<Manufacturing />} />
              <Route path="/expiry" element={<ExpiryDepot />} />
              <Route path="/distribution" element={<Distribution />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>

        <AIAssistant />
      </div>
    </Router>
  );
}

export default App;
