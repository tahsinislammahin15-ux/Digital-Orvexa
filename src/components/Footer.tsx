import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Facebook, MessageSquare, Mail, ArrowUp, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices } from '../data/agencyData';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const { siteSettings, buildWhatsAppUrl, t, tStr } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080B24] text-white pt-16 pb-8 relative overflow-hidden border-t border-white/10">
      
      {/* Giant outlined WATERMARK background */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none select-none text-[8vw] font-black text-white/[0.02] whitespace-nowrap uppercase tracking-widest z-0">
        DIGITAL ORVEXA
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Top CTA Banner */}
        <div className="bg-gradient-to-r from-[#0E1438] to-[#121B4A] border border-white/10 rounded-3xl p-8 md:p-12 mb-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
              {t(
                <>আপনার ব্যবসাকে দিন অনলাইনে <span className="text-[#EC246B]">প্রফেশনাল রূপ।</span></>,
                <>Give Your Business a <span className="text-[#EC246B]">Professional Online Presence.</span></>
              )}
            </h3>
            <p className="text-gray-300 text-sm md:text-base mt-2 max-w-xl">
              {t(
                'আজই আমাদের ডিজিটাল মার্কেটিং বিশেষজ্ঞদের সাথে কথা বলুন এবং আপনার ব্র্যান্ডের সঠিক গ্রোথ স্ট্র্যাটেজি তৈরি করুন।',
                'Speak with our digital marketing experts today and build the right growth strategy for your brand.'
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto bg-[#EC246B] hover:bg-[#d41e5d] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t('ফ্রি কনসালটেশন নিন', 'Free Consultation')}</span>
            </button>
            <a
              href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি ফ্রি কনসালটেশন বুক করতে চাই।', 'Hello Digital Orvexa, I want to book a free consultation.'))}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Column 1: Brand Logo, Tagline & Social Icons */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2B3CF2] to-[#EC246B] flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-english">
                Digital <span className="text-[#EC246B]">Orvexa</span>
              </span>
            </Link>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
              {t(
                'বাংলাদেশের অন্যতম অগ্রগামী ডিজিটাল মার্কেটিং, সোশ্যাল মিডিয়া ম্যানেজমেন্ট ও ব্র্যান্ড গ্রোথ এজেন্সি।',
                'One of Bangladesh’s leading digital marketing, social media management, and brand growth agencies.'
              )}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href={siteSettings.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[#2B3CF2] p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a 
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো!', 'Hello!'))} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[#16A34A] p-2 rounded-full transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: 7 Core Services Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#2B3CF2] pl-3">
              {t('কোর সেবাসমূহ', 'Core Services')}
            </h4>
            <ul className="space-y-2.5 text-xs md:text-sm text-gray-400">
              {coreServices.slice(0, 5).map(srv => (
                <li key={srv.id}>
                  <Link to={`/services/${srv.slug}`} className="hover:text-white hover:translate-x-1 transition-all inline-block">
                    {t(srv.title.bn, srv.title.en)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-[#F5C451] font-semibold hover:underline">
                  {t('সবগুলো সেবা দেখুন (7 Core Services) →', 'View All 7 Services →')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#EC246B] pl-3">
              {t('কোম্পানি', 'Company')}
            </h4>
            <ul className="space-y-2.5 text-xs md:text-sm text-gray-400">
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {t('আমাদের সম্পর্কে (About Us)', 'About Us')}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {t('প্যাকেজ ও মূল্যতালিকা (Packages)', 'Packages & Pricing')}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {t('পোর্টফোলিও ও কেস স্টাডি (Portfolio)', 'Portfolio & Case Studies')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {t('ব্লগ ও ইনসাইটস (Blog)', 'Blog & Insights')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  {t('যোগাযোগ (Contact)', 'Contact Us')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Column (Strict constraint: WhatsApp, Facebook Page, and Email ONLY) */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-l-2 border-[#16A34A] pl-3">
              {t('যোগাযোগ তথ্য', 'Contact Info')}
            </h4>
            <ul className="space-y-3 text-xs md:text-sm text-gray-400">
              <li>
                <a 
                  href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা...', 'Hello Digital Orvexa...'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2.5 hover:text-white transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>WhatsApp: {siteSettings.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a 
                  href={siteSettings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2.5 hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#2B3CF2] shrink-0" />
                  <span>{t('ফেইসবুক পেজ ইনবক্স', 'Facebook Page Inbox')}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${siteSettings.email}`}
                  className="flex items-center space-x-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#EC246B] shrink-0" />
                  <span>{siteSettings.email}</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal Bar & Scroll to Top */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Digital Orvexa. {t('সর্বস্বত্ব সংরক্ষিত।', 'All rights reserved.')}</p>
          <div className="flex items-center space-x-6">
            <Link to="/contact" className="hover:text-gray-300 transition-colors">{t('প্রাইভেসি পলিসি', 'Privacy Policy')}</Link>
            <Link to="/contact" className="hover:text-gray-300 transition-colors">{t('শর্তাবলী', 'Terms of Service')}</Link>
            <button
              onClick={scrollToTop}
              className="bg-white/10 hover:bg-[#2B3CF2] text-white p-2 rounded-full transition-colors flex items-center justify-center"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
