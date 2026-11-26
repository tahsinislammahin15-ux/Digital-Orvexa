import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { siteSettings, buildWhatsAppUrl, t, tStr } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center">
      {showTooltip && (
        <div className="mr-3 bg-white text-[#080B24] text-xs font-semibold px-4 py-2 rounded-2xl shadow-xl border border-[#E6ECF5] animate-in fade-in slide-in-from-right-2 duration-200 hidden sm:block">
          {t('হ্যালো! হোয়াটসঅ্যাপে চ্যাট করুন 👋', 'Chat with us on WhatsApp 👋')}
        </div>
      )}
      <a
        href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি আপনাদের সার্ভিস সম্পর্কে জানতে চাই।', 'Hello Digital Orvexa, I would like to know about your services.'))}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 bg-[#16A34A] hover:bg-[#15803D] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
        aria-label="WhatsApp Chat"
      >
        <MessageSquare className="w-7 h-7 text-white fill-white animate-pulse" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EC246B] rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold">
          1
        </span>
      </a>
    </div>
  );
};
