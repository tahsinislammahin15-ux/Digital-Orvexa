import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, MessageSquare, PhoneCall, 
  ArrowLeft, ShieldCheck, Check, X, Star, ChevronDown, Plus, Minus, CheckCircle, Package, Bookmark, ShoppingBag, Sliders 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pricingPackages, coreServices } from '../data/agencyData';
import { OrderWhatsAppModal } from '../components/OrderWhatsAppModal';

interface PackagesPageProps {
  onOpenConsultation: () => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onOpenConsultation }) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl, addInquiry, savedPackages, toggleSavePackage } = useLanguage();
  const navigate = useNavigate();
  const bn = tStr('bn', 'en') === 'bn';

  // Category Filter state for Pricing Cards
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Custom Package Builder state
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'Facebook & Instagram Management',
    'Meta Ads Setup'
  ]);
  const [customNote, setCustomNote] = useState('');
  const [builderConfirmed, setBuilderConfirmed] = useState(false);

  // Pricing FAQ Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToBuilder = () => {
    const el = document.getElementById('custom-package-builder-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPackages = () => {
    const el = document.getElementById('pricing-comparison-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleAddon = (item: string) => {
    setSelectedAddons(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [modalItemTitle, setModalItemTitle] = useState('');
  const [modalItemPrice, setModalItemPrice] = useState('');
  const [modalItemType, setModalItemType] = useState<'package' | 'custom'>('package');

  const handleOpenOrderModal = (title: string, price: string, type: 'package' | 'custom' = 'package') => {
    setModalItemTitle(title);
    setModalItemPrice(price);
    setModalItemType(type);
    setOrderModalOpen(true);
  };

  const handleWhatsAppCustomOrder = () => {
    const itemsList = selectedAddons.join(', ');
    handleOpenOrderModal(`Custom Package: ${itemsList}`, 'Custom Quote', 'custom');
  };

  const handleSaveCustomPackage = () => {
    toggleSavePackage('custom-builder-' + Date.now());
    alert(tStr('আপনার কাস্টম প্যাকেজটি সফলভাবে সংরক্ষিত হয়েছে!', 'Your custom package has been successfully saved!'));
  };

  const categories = [
    { id: 'all', label: { bn: 'সব প্যাকেজ', en: 'All Packages' } },
    { id: 'social', label: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' } },
    { id: 'ads', label: { bn: 'অ্যাড ক্যাম্পেইন', en: 'Ad Campaigns' } },
    { id: 'ecommerce', label: { bn: 'ইকমার্স ও গ্রোথ', en: 'E-commerce & Growth' } },
  ];

  const faqs = [
    {
      q: { bn: 'প্যাকেজ পরিবর্তন বা আপগ্রেড করার নিয়ম কী?', en: 'What are the rules for changing or upgrading packages?' },
      a: { bn: 'আপনি যেকোনো সময় আপনার বর্তমান প্যাকেজ থেকে উচ্চতর প্যাকেজে (যেমন স্টার্টার থেকে গ্রোথ) আপগ্রেড করতে পারবেন। অব্যবহৃত দিনের হিসাব সমন্বয় করে নতুন প্যাকেজ কার্যকর করা হবে।', en: 'You can upgrade from your current package to a higher one (e.g. Starter to Growth) at any time. Adjustments will be made accordingly.' }
    },
    {
      q: { bn: 'পেমেন্ট কীভাবে পরিশোধ করতে হয়?', en: 'How is payment processed?' },
      a: { bn: 'মাসিক প্যাকেজগুলোর পেমেন্ট প্রতি মাসের শুরুতে অগ্রিম পরিশোধ করতে হয়। ব্যাংক ট্রান্সফার, বিকাশ, নগদ বা রকেটের মাধ্যমে পেমেন্ট করা যাবে।', en: 'Monthly package payments are strictly advance at the beginning of each month via bank transfer, bKash, Nagad, or Rocket.' }
    },
    {
      q: { bn: 'কাস্টম প্যাকেজে কি আলাদা ডিসকাউন্ট পাওয়া যায়?', en: 'Do custom packages qualify for special discounts?' },
      a: { bn: 'হ্যাঁ! আপনি যদি ৩ মাস বা তার বেশি সময়ের জন্য একসঙ্গে কাস্টম প্যাকেজ বুক করেন, তবে বিশেষ ছাড় প্রযোজ্য হয়।', en: 'Yes! If you book a custom package for 3 months or more upfront, special discounts apply.' }
    },
  ];

  const builderCategories = [
    {
      title: { bn: '১. ক্রিয়েটিভ ও ডিজাইন', en: '1. Creative & Design' },
      items: ['Promo Posts', 'Carousel Design', 'Reels Editing', 'Brand Kit', 'Cover / Banner']
    },
    {
      title: { bn: '২. পেজ ও কনটেন্ট ম্যানেজমেন্ট', en: '2. Page & Content Management' },
      items: ['Facebook & Instagram Management', 'Content Calendar', 'Caption Copywriting', 'Inbox Moderation Setup']
    },
    {
      title: { bn: '৩. অ্যাড ও ক্যাম্পেইন ম্যানেজমেন্ট', en: '3. Ad & Campaign Management' },
      items: ['Meta Ads Setup', 'Audience Research', 'Retargeting Funnel', 'Weekly Ad Reporting']
    },
    {
      title: { bn: '৪. ব্র্যান্ডিং ও গ্রোথ স্ট্র্যাটেজি', en: '4. Branding & Growth Strategy' },
      items: ['Page Audit', 'Competitor Analysis', 'Monthly Growth Consultation']
    },
  ];

  const numeralsBn = ['১', '২', '৩', '৪'];

  return (
    <div className="space-y-24 pb-24">
      
      {/* 1. DARK NAVY HERO (#080B24) */}
      <section className="relative bg-[#080B24] text-white pt-16 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#2B3CF2]/25 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs text-gray-400 font-semibold tracking-wide flex items-center space-x-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>&gt;</span>
              <span className="text-[#F5C451]">{t('প্যাকেজ', 'Packages')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t(
                <>আপনার ব্যবসার মাপে <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30">সঠিক প্যাকেজ</span></>,
                <>The Right Package for <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30">Your Business Size</span></>
              )}
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(
                'স্বচ্ছ মাসিক এবং প্রজেক্ট-ভিত্তিক ডিজিটাল মার্কেটিং সলিউশন। কোনো লুকানো খরচ ছাড়াই আপনার বাজেটের মধ্যে সেরা ফলাফল।',
                'Transparent monthly and project-based digital marketing solutions. Best results within your budget with zero hidden costs.'
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={scrollToPackages}
                className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>{t('প্যাকেজ তুলনা করুন', 'Compare Packages')}</span>
              </button>
              <button
                onClick={scrollToBuilder}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-xs shadow-sm transition-all flex items-center justify-center space-x-2"
              >
                <Sliders className="w-4 h-4 text-[#F5C451]" />
                <span>{t('কাস্টম প্যাকেজ বানান', 'Build Custom Package')}</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Glass Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#F5C451] font-bold uppercase tracking-wider">01. {t('স্টার্টার প্ল্যান', 'Starter Plan')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('নতুন উদ্যোগ ও ছোট ব্যবসার জন্য আদর্শ সোশ্যাল মিডিয়া উপস্থিতি।', 'Ideal social media presence for new startups and small businesses.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#EC246B] font-bold uppercase tracking-wider">02. {t('গ্রোথ এক্সিলারেটর', 'Growth Accelerator')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('মাঝারি ব্যবসা ও ইকামার্সে দ্রুত সেলস ও ব্র্যান্ড গ্রোথ নিশ্চিত করার প্ল্যান।', 'Plan to ensure rapid sales & brand growth for E-commerce & businesses.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#16A34A] font-bold uppercase tracking-wider">03. {t('কাস্টম প্যাকেজ বিল্ডার', 'Custom Package Builder')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('আপনার পছন্দমতো সার্ভিস সিলেক্ট করে নিজস্ব প্যাকেজ তৈরি করুন।', 'Create your own package by selecting services according to your choice.')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition-all shadow-xs ${activeCategory === cat.id ? 'bg-[#2B3CF2] text-white shadow-md' : 'bg-white text-[#080B24] border border-[#E6ECF5] hover:border-[#2B3CF2]'}`}
            >
              {t(cat.label.bn, cat.label.en)}
            </button>
          ))}
        </div>
      </section>

      {/* 3. PRICING COMPARISON CARDS GRID */}
      <section id="pricing-comparison-section" className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('প্যাকেজ তুলনা', 'Package Comparison')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('আমাদের রেডিমেড মার্কেটিং প্ল্যানসমূহ', 'Our Ready-Made Marketing Plans')}
          </h2>
          <p className="text-gray-600 text-xs">
            {t('[placeholder: মূল্য ও ফি]', '[placeholder: Pricing & Fees]')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingPackages.map((pkg, index) => {
            const isPopular = pkg.popular;
            const isSaved = savedPackages.includes(pkg.id);
            return (
              <div 
                key={pkg.id}
                className={`rounded-3xl p-8 flex flex-col justify-between relative ${isPopular ? 'bg-[#0E1438] text-white shadow-2xl ring-2 ring-[#EC246B]/50' : 'bg-white text-[#080B24] border border-[#E6ECF5] shadow-sm'}`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#EC246B] text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {t('সর্বাধিক জনপ্রিয়', 'Most Popular')}
                  </span>
                )}

                {/* Top-Right Ghost Numeral */}
                <div className={`absolute top-4 right-4 text-3xl font-extrabold ${isPopular ? 'text-white/10' : 'text-gray-200'} font-bangla`}>
                  {bn ? numeralsBn[index] : (index + 1)}
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">
                    {t(pkg.name.bn, pkg.name.en)}
                  </h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-extrabold font-english">{pkg.price}</span>
                    <span className={`text-xs ${isPopular ? 'text-gray-300' : 'text-gray-500'}`}>{t(pkg.period.bn, pkg.period.en)}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isPopular ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t(pkg.description.bn, pkg.description.en)}
                  </p>

                  <div className={`pt-4 border-t ${isPopular ? 'border-white/10' : 'border-[#E6ECF5]'} space-y-2.5`}>
                    {pkg.features.bn.map((feat, fIdx) => (
                      <div key={fIdx} className={`flex items-start space-x-2 text-xs ${isPopular ? 'text-gray-200' : 'text-gray-700'}`}>
                        <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{t(feat, pkg.features.en[fIdx])}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`pt-8 mt-8 border-t ${isPopular ? 'border-white/10' : 'border-[#E6ECF5]'} space-y-3`}>
                  <button
                    onClick={() => handleOpenOrderModal(tStr(pkg.name.bn, pkg.name.en), pkg.price, 'package')}
                    className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t('WhatsApp-এ অর্ডার করুন', 'Order via WhatsApp')}</span>
                  </button>
                  <button
                    onClick={() => toggleSavePackage(pkg.id)}
                    className={`w-full py-2.5 rounded-full font-bold text-xs transition-all border flex items-center justify-center space-x-1.5 ${isSaved ? 'bg-[#EC246B] text-white border-[#EC246B]' : (isPopular ? 'bg-white/10 hover:bg-white/20 text-white border-white/20' : 'bg-[#F6F8FC] hover:bg-gray-100 text-[#080B24] border-[#E6ECF5]')}`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{isSaved ? t('সংরক্ষিত আছে', 'Saved') : t('সংরক্ষণ করুন', 'Save Package')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. INTERACTIVE CUSTOM PACKAGE BUILDER (Key conversion feature) */}
      <section id="custom-package-builder-section" className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            <span className="wavy-underline">{t('নিজের মতো কাস্টম প্যাকেজ বানান', 'Build Your Own Custom Package')}</span>
          </h2>
          <p className="text-gray-600 text-xs md:text-sm">
            {t('আপনার প্রয়োজনমতো সার্ভিস সিলেক্ট করে ডাইরেক্ট WhatsApp কোটেশন নিন।', 'Select services according to your needs and get direct WhatsApp quotation.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sticky Dark Navy Summary Card (#0E1438) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-[#0E1438] text-white rounded-3xl p-8 shadow-2xl space-y-6 border border-white/10">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <span className="text-xs text-gray-400 block">{t('সিলেক্টেড সার্ভিস', 'Selected Services')}</span>
                <span className="text-2xl font-extrabold text-[#F5C451]">{selectedAddons.length} {t('টি', 'Items')}</span>
              </div>
              <button
                onClick={() => setSelectedAddons([])}
                className="text-xs text-gray-400 hover:text-white underline"
              >
                {t('সব মুছুন', 'Clear All')}
              </button>
            </div>

            {/* Removable Selected Item Pills */}
            <div className="space-y-2 min-h-[120px] max-h-[220px] overflow-y-auto pr-1">
              {selectedAddons.length === 0 ? (
                <p className="text-gray-500 text-xs py-8 text-center">
                  {t('ডানপাশ থেকে সার্ভিস সিলেক্ট করুন।', 'Select services from the right panel.')}
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {selectedAddons.map(item => (
                    <span key={item} className="inline-flex items-center space-x-1.5 bg-white/10 text-white text-xs px-3 py-1.5 rounded-full border border-white/15">
                      <span>{item}</span>
                      <button onClick={() => toggleAddon(item)} className="hover:text-[#EC246B]">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Optional Note Input */}
            <div className="space-y-1">
              <label className="block text-xs text-gray-400">
                {t('বিশেষ নোট বা প্রজেক্ট লিংক (ঐচ্ছিক):', 'Special Note or Project URL (Optional):')}
              </label>
              <input
                type="text"
                value={customNote}
                onChange={e => setCustomNote(e.target.value)}
                placeholder="e.g. www.mybusiness.com.bd"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#2B3CF2]"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleWhatsAppCustomOrder}
                disabled={selectedAddons.length === 0}
                className="w-full bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-50 text-white py-3.5 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('WhatsApp-এ কাস্টম কোটেশন নিন', 'Get Custom Quote on WhatsApp')}</span>
              </button>
              <button
                onClick={handleSaveCustomPackage}
                className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-full font-bold text-xs transition-all border border-white/20"
              >
                {t('প্যাকেজ সেভ করুন', 'Save Custom Package')}
              </button>
            </div>
          </div>

          {/* Right Selection Panel: Grouped White Cards with Checkbox Pills */}
          <div className="lg:col-span-7 space-y-6">
            {builderCategories.map((cat, cIdx) => (
              <div key={cIdx} className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6ECF5] shadow-sm space-y-4">
                <h3 className="font-bold text-sm md:text-base text-[#080B24] border-b border-[#E6ECF5] pb-3">
                  {t(cat.title.bn, cat.title.en)}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map(item => {
                    const isSelected = selectedAddons.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => toggleAddon(item)}
                        className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all border flex items-center space-x-2 ${isSelected ? 'bg-[#2B3CF2] text-white border-[#2B3CF2] shadow-sm' : 'bg-[#F6F8FC] text-[#080B24] border-[#E6ECF5] hover:border-[#2B3CF2]'}`}
                      >
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${isSelected ? 'bg-white text-[#2B3CF2]' : 'border-gray-400'}`}>
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TRANSPARENT TERMS CARD + PRICING FAQ ACCORDION */}
      <section className="max-w-[1000px] mx-auto px-4 md:px-8 space-y-12">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#E6ECF5] shadow-xl space-y-6">
          <div className="flex items-center space-x-3 border-b border-[#E6ECF5] pb-4">
            <ShieldCheck className="w-6 h-6 text-[#2B3CF2]" />
            <h3 className="text-xl font-bold text-[#080B24]">
              {t('গুরুত্বপূর্ণ শর্তাবলি ও মূল্য নীতি', 'Important Terms & Pricing Policy')}
            </h3>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            {t(
              'ডিজিটাল ওরভেসার সকল প্যাকেজ এবং কাস্টম সলিউশন সম্পূর্ণ স্বচ্ছ ও চুক্তিভিত্তিক। কোনো লুকানো চার্জ নেই। অ্যাড বাজেট সম্পূর্ণ ক্লায়েন্টের নিজস্ব এবং প্যাকেজ ফির সাথে অন্তর্ভুক্ত নয়।',
              'All Digital Orvexa packages and custom solutions are fully transparent and contractual. No hidden charges. Ad budget is strictly separate and borne by the client.'
            )}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-extrabold text-[#080B24]">
              {t('মূল্য ও প্যাকেজ সংক্রান্ত সচরাচর জিজ্ঞাসিত প্রশ্নাবলী', 'Frequently Asked Questions About Pricing & Packages')}
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-2xl border border-[#E6ECF5] overflow-hidden shadow-xs">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between font-bold text-sm text-[#080B24]"
                  >
                    <span>{t(faq.q.bn, faq.q.en)}</span>
                    <span className="w-7 h-7 rounded-full bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-[#E6ECF5] pt-4">
                      {t(faq.a.bn, faq.a.en)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <OrderWhatsAppModal 
        isOpen={orderModalOpen} 
        onClose={() => setOrderModalOpen(false)} 
        itemTitle={modalItemTitle} 
        itemPrice={modalItemPrice} 
        itemType={modalItemType} 
      />

    </div>
  );
};
