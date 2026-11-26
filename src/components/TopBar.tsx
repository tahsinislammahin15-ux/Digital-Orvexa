import React from 'react';
import { MessageSquare, Mail, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TopBar: React.FC = () => {
  const { siteSettings, buildWhatsAppUrl, t, tStr } = useLanguage();

  return (
    <div className="bg-[#080B24] text-white text-xs h-[38px] px-4 md:px-8 flex items-center justify-between border-b border-white/15">
      {/* Left: WhatsApp handle and Email ONLY (Strict constraint) */}
      <div className="flex items-center space-x-6">
        <a 
          href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি আপনাদের সার্ভিস সম্পর্কে জানতে আগ্রহী।', 'Hello Digital Orvexa, I am interested in knowing more about your services.'))}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center space-x-2 hover:text-[#F5C451] transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>WhatsApp: {siteSettings.whatsappNumber}</span>
        </a>
        <a 
          href={`mailto:${siteSettings.email}`}
          className="hidden sm:flex items-center space-x-2 hover:text-[#F5C451] transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-[#EC246B]" />
          <span>{siteSettings.email}</span>
        </a>
      </div>

      {/* Right: Facebook Page and WhatsApp icons ONLY */}
      <div className="flex items-center space-x-4">
        <span className="hidden md:inline text-gray-400">
          {t('ডিজিটাল মার্কেটিং পার্টনার', 'Your Trusted Digital Growth Partner')}
        </span>
        <div className="flex items-center space-x-3">
          <a 
            href={siteSettings.facebookUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#2B3CF2] transition-colors bg-white/10 p-1.5 rounded-full"
            aria-label="Facebook Page"
          >
            <Facebook className="w-3.5 h-3.5 text-white" />
          </a>
          <a 
            href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো!', 'Hello!'))} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#16A34A] transition-colors bg-white/10 p-1.5 rounded-full"
            aria-label="WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#16A34A]" />
          </a>
        </div>
      </div>
    </div>
  );
};
