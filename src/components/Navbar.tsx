import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronDown, Menu, X, Globe, User, Shield, 
  ArrowRight, PhoneCall, Sparkles, Layers, Package, Briefcase, Info, BookOpen, Mail, Sun, Moon 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices } from '../data/agencyData';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const { lang, setLang, theme, toggleTheme, t, tStr, savedPackages, inquiries } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setAboutDropdownOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E6ECF5] shadow-xs transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-[76px] flex items-center justify-between">
        
        {/* Left: Logo & Wordmark */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2B3CF2] to-[#EC246B] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-[#080B24] font-english">
              Digital <span className="text-[#EC246B]">Orvexa</span>
            </span>
            <span className="block text-[10px] text-gray-500 font-bangla tracking-wide">
              {t('ডিজিটাল মার্কেটিং ও ব্র্যান্ড গ্রোথ এজেন্সি', 'Digital Marketing Agency')}
            </span>
          </div>
        </Link>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 font-medium text-sm text-[#0E1438]">
          <Link 
            to="/" 
            className={`px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname === '/' ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
          >
            {t('হোম', 'Home')}
          </Link>

          {/* Services Dropdown */}
          <div className="relative" ref={servicesRef}>
            <button 
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname.startsWith('/services') ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
            >
              <span>{t('সেবা সমূহ', 'Services')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-[320px] bg-white rounded-2xl shadow-xl border border-[#E6ECF5] p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 py-1.5 mb-1">
                  {t('আমাদের কোর সার্ভিসসমূহ', 'Core Agency Services')}
                </div>
                <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
                  {coreServices.map(srv => (
                    <Link
                      key={srv.id}
                      to={`/services/${srv.slug}`}
                      className="block px-3 py-2 rounded-xl hover:bg-[#EEF2FF] hover:text-[#2B3CF2] transition-colors group"
                      onClick={() => setServicesDropdownOpen(false)}
                    >
                      <div className="font-semibold text-xs text-[#080B24] group-hover:text-[#2B3CF2]">
                        {t(srv.title.bn, srv.title.en)}
                      </div>
                      <div className="text-[11px] text-gray-500 truncate">
                        {t(srv.shortDesc.bn, srv.shortDesc.en)}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="border-t border-[#E6ECF5] mt-2 pt-2">
                  <Link 
                    to="/services"
                    className="flex items-center justify-between px-3 py-2 text-xs font-bold text-[#2B3CF2] hover:bg-[#EEF2FF] rounded-xl transition-colors"
                    onClick={() => setServicesDropdownOpen(false)}
                  >
                    <span>{t('সকল সেবা দেখুন (All Services)', 'View All Services')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link 
            to="/packages" 
            className={`px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname === '/packages' ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
          >
            {t('প্যাকেজ', 'Packages')}
            {savedPackages.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.2 bg-[#EC246B] text-white text-[10px] rounded-full">
                {savedPackages.length}
              </span>
            )}
          </Link>

          <Link 
            to="/portfolio" 
            className={`px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname === '/portfolio' ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
          >
            {t('পোর্টফোলিও', 'Portfolio')}
          </Link>

          {/* About Dropdown */}
          <div className="relative" ref={aboutRef}>
            <button 
              onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname.startsWith('/about') || location.pathname.startsWith('/blog') ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
            >
              <span>{t('আমাদের সম্পর্কে', 'About')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {aboutDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-[220px] bg-white rounded-2xl shadow-xl border border-[#E6ECF5] p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <Link
                  to="/about"
                  className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl hover:bg-[#EEF2FF] hover:text-[#2B3CF2] transition-colors text-xs font-semibold"
                  onClick={() => setAboutDropdownOpen(false)}
                >
                  <Info className="w-4 h-4 text-[#2B3CF2]" />
                  <span>{t('আমাদের সম্পর্কে (About Us)', 'About Us')}</span>
                </Link>
                <Link
                  to="/blog"
                  className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl hover:bg-[#EEF2FF] hover:text-[#2B3CF2] transition-colors text-xs font-semibold"
                  onClick={() => setAboutDropdownOpen(false)}
                >
                  <BookOpen className="w-4 h-4 text-[#EC246B]" />
                  <span>{t('ব্লগ ও ইনসাইটস (Blog)', 'Blog & Insights')}</span>
                </Link>
              </div>
            )}
          </div>

          <Link 
            to="/contact" 
            className={`px-3 py-2 rounded-lg hover:text-[#2B3CF2] hover:bg-[#EEF2FF] transition-all ${location.pathname === '/contact' ? 'text-[#2B3CF2] font-semibold bg-[#EEF2FF]' : ''}`}
          >
            {t('যোগাযোগ', 'Contact')}
          </Link>
        </nav>

        {/* Right Action Icons & Pill CTA */}
        <div className="hidden lg:flex items-center space-x-3">
          
          {/* Bilingual Toggle Pill */}
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="flex items-center space-x-1.5 bg-[#F6F8FC] border border-[#E6ECF5] hover:border-[#2B3CF2] px-3 py-1.5 rounded-full text-xs font-bold text-[#080B24] transition-all shadow-2xs"
            title={tStr('Switch to English', 'বাংলায় পরিবর্তন করুন')}
          >
            <Globe className="w-3.5 h-3.5 text-[#2B3CF2]" />
            <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
          </button>

          {/* Theme Toggle Pill */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[#F6F8FC] border border-[#E6ECF5] hover:border-[#2B3CF2] text-[#080B24] transition-colors"
            title={tStr('Toggle Dark/Light Mode', 'থিম পরিবর্তন করুন')}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2B3CF2]" />}
          </button>

          {/* Guest-friendly Account icon link & Admin badge */}
          <Link
            to="/account"
            className="p-2 rounded-full bg-[#F6F8FC] border border-[#E6ECF5] hover:border-[#2B3CF2] text-[#080B24] hover:text-[#2B3CF2] transition-colors relative"
            title={tStr('ক্লায়েন্ট অ্যাকাউন্ট', 'Client Account')}
          >
            <User className="w-4 h-4" />
            {inquiries.length > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#EC246B] rounded-full border-2 border-white" />
            )}
          </Link>

          <Link
            to="/admin"
            className="p-2 rounded-full bg-[#F6F8FC] border border-[#E6ECF5] hover:border-[#EC246B] text-[#080B24] hover:text-[#EC246B] transition-colors"
            title={tStr('অ্যাডমিন ড্যাশবোর্ড', 'Admin Dashboard')}
          >
            <Shield className="w-4 h-4" />
          </Link>

          {/* Primary Blue Pill Button: ফ্রি কনসালটেশন */}
          <button
            onClick={onOpenConsultation}
            className="bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{t('ফ্রি কনসালটেশন', 'Free Consultation')}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="flex items-center space-x-1 bg-[#F6F8FC] border border-[#E6ECF5] px-2.5 py-1 rounded-full text-xs font-bold text-[#080B24]"
          >
            <Globe className="w-3 h-3 text-[#2B3CF2]" />
            <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-[#F6F8FC] text-[#080B24] border border-[#E6ECF5]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6ECF5] px-4 py-6 space-y-4 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-2 font-medium">
            <Link 
              to="/" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('হোম (Home)', 'Home')}
            </Link>
            <Link 
              to="/services" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm font-semibold text-[#2B3CF2]"
            >
              {t('সেবা সমূহ (All Services)', 'All Services')}
            </Link>
            <Link 
              to="/packages" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('প্যাকেজ ও মূল্যতালিকা (Packages)', 'Packages & Pricing')}
            </Link>
            <Link 
              to="/portfolio" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('পোর্টফোলিও (Portfolio)', 'Portfolio')}
            </Link>
            <Link 
              to="/about" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('আমাদের সম্পর্কে (About Us)', 'About Us')}
            </Link>
            <Link 
              to="/blog" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('ব্লগ ও ইনসাইটস (Blog)', 'Blog & Insights')}
            </Link>
            <Link 
              to="/contact" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('যোগাযোগ (Contact)', 'Contact')}
            </Link>
            <Link 
              to="/account" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('আমার অ্যাকাউন্ট (Client Account)', 'Client Account')}
            </Link>
            <Link 
              to="/admin" 
              className="block px-4 py-2.5 rounded-xl hover:bg-[#EEF2FF] text-[#080B24] text-sm"
            >
              {t('অ্যাডমিন ড্যাশবোর্ড (Admin Panel)', 'Admin Panel')}
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E6ECF5]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-[#2B3CF2] text-white py-3 rounded-full text-center font-bold text-sm shadow-md flex items-center justify-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t('ফ্রি কনসালটেশন নিন', 'Get Free Consultation')}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
