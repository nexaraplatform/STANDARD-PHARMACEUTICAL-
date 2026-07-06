import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "dashboard": "Dashboard",
      "inventory": "Raw Materials",
      "manufacturing": "Manufacturing",
      "expiry": "Expiry Depot",
      "distribution": "Distribution",
      "settings": "Settings",
      "ai_assistant": "AI Assistant",
      "total_sales": "Total Sales",
      "profit_loss": "Profit & Loss",
      "top_selling": "Top Selling",
      "alerts": "Alerts",
      "afn": "AFN",
      "usd": "USD",
      "batch_id": "Batch ID",
      "status": "Status",
      "expiry_date": "Expiry Date",
      "customer_debt": "Customer Debt",
      "search": "Search...",
      "ai_loading": "Assistant analyzing supply chain and financial data...",
      "analyze_debt": "Analyze Customer Debt",
      "report_expired": "Report Expired Medicines",
      "low_stock": "Low Stock Items",
      "copy_report": "Copy Report",
      "export_csv": "Export CSV",
    }
  },
  dr: {
    translation: {
      "dashboard": "داشبورد",
      "inventory": "مواد اولیه",
      "manufacturing": "تولید و کنترل کیفیت",
      "expiry": "دیپو تاریخ‌ انقضا",
      "distribution": "توزیع و فروش",
      "settings": "تنظیمات",
      "ai_assistant": "دستیار هوشمند",
      "total_sales": "مجموع فروش",
      "profit_loss": "سود و ضرر",
      "top_selling": "پرفروش‌ترین‌ها",
      "alerts": "هشدارها",
      "afn": "افغانی",
      "usd": "دالر",
      "batch_id": "نمبر بچ",
      "status": "حالت",
      "expiry_date": "تاریخ انقضا",
      "customer_debt": "قرضداری مشتریان",
      "search": "جستجو...",
      "ai_loading": "دستیار در حال تحلیل زنجیره تأمین و داده‌های مالی...",
      "analyze_debt": "تحلیل بحران نسیه مشتریان",
      "report_expired": "راپور دواهای تاریخ تیر شده",
      "low_stock": "اقلام رو به اتمام گدام",
      "copy_report": "کاپی راپور",
      "export_csv": "خروجی CSV",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
