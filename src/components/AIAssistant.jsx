import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, Send, X, Copy, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAssistant = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { label: t('analyze_debt'), prompt: "تحلیل بحران نسیه مشتریان" },
    { label: t('report_expired'), prompt: "راپور دواهای تاریخ تیر شده" },
    { label: t('low_stock'), prompt: "اقلام رو به اتمام گدام" },
  ];

  const handleSendMessage = (text) => {
    const userMessage = { id: Date.now(), text, sender: 'user' };
    setMessages([...messages, userMessage]);
    setIsTyping(true);

    // Simulate AI analysis delay
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: `در حال تحلیل داده‌های مالی و موجودی... بر اساس بررسی فعلی، ۳ مورد از مشتریان از سقف اعتبار خود عبور کرده‌اند و ۲۸ قلم دارو در ۳ ماه آینده منقضی می‌شوند. پیشنهاد می‌شود لیست توزیع را بازنگری کنید.`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl bg-executive-green text-white shadow-2xl flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
        {isOpen ? <X size={24} /> : <Bot size={28} />}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[400px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[80vh] neumorphic-card flex flex-col overflow-hidden glass shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 bg-executive-green text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">دستیار هوشمند استاندارد فارما</h3>
                  <p className="text-[10px] opacity-70">Pharma AI Assistant v1.0</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 && (
                <div className="text-center space-y-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-executive-green flex items-center justify-center mx-auto mb-4">
                    <Bot size={32} />
                  </div>
                  <h4 className="font-bold text-slate-800">چطور می‌توانم به شما کمک کنم؟</h4>
                  <p className="text-xs text-slate-500 px-8">من می‌توانم راپورهای مالی، وضعیت موجودی و تاریخ انقضا را تحلیل کنم.</p>
                </div>
              )}

              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    msg.sender === 'user'
                      ? 'bg-slate-800 text-white rounded-tr-none'
                      : 'bg-emerald-50/60 border border-emerald-100 text-[#2E7D32] rounded-tl-none'
                  }`}>
                    {msg.text}
                    {msg.sender === 'ai' && (
                      <div className="mt-4 pt-4 border-t border-emerald-200/50 flex gap-2">
                        <button className="flex items-center gap-1 px-2 py-1 rounded bg-white text-[10px] font-bold shadow-sm">
                          <Copy size={12} /> {t('copy_report')}
                        </button>
                        <button className="flex items-center gap-1 px-2 py-1 rounded bg-white text-[10px] font-bold shadow-sm">
                          <Download size={12} /> {t('export_csv')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-emerald-50/60 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <div className="flex gap-1">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-executive-green rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-executive-green rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-executive-green rounded-full" />
                    </div>
                    <span className="text-[10px] font-medium text-executive-green/70">{t('ai_loading')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(action.prompt)}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 hover:border-executive-green hover:text-executive-green transition-all shadow-sm"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask Assistant..."
                  className="w-full p-4 pr-12 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-executive-green/20 focus:border-executive-green outline-none text-sm"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-executive-green">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIAssistant;
