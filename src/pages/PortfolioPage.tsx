import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, MessageSquare, PhoneCall, 
  ArrowLeft, ShieldCheck, Check, X, Star, ChevronDown, Play, Award, BarChart3, TrendingUp 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioItems, clientReviews } from '../data/agencyData';

interface PortfolioPageProps {
  onOpenConsultation: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenConsultation }) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl } = useLanguage();
  const bn = tStr('bn', 'en') === 'bn';

  // Category Filter state
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Selected Case Study Detail Modal state
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const filterTabs = [
    { id: 'all', label: { bn: 'সবগুলো', en: 'All' } },
    { id: 'social', label: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' } },
    { id: 'branding', label: { bn: 'গ্রাফিক ডিজাইন', en: 'Graphic Design' } },
    { id: 'ads', label: { bn: 'অ্যাড রেজাল্ট', en: 'Ad Results' } },
    { id: 'branding', label: { bn: 'ব্র্যান্ডিং', en: 'Branding' } },
  ];

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.categoryKey === activeCategory || item.category.bn === activeCategory);

  const handleWhatsAppProjectInquiry = (item: any) => {
    const title = tStr(item.title.bn, item.title.en);
    const msg = tStr(
      `হ্যালো ডিজিটাল ওরভেসা!\nআমি আপনাদের পোর্টফোলিও প্রজেক্ট "${title}" এর মতো রেজাল্ট পেতে চাই। এ বিষয়ে কথা বলতে চাই।`,
      `Hello Digital Orvexa!\nI want to get results similar to your portfolio project "${title}". Let's discuss.`
    );
    window.open(buildWhatsAppUrl(siteSettings.whatsappNumber, msg), '_blank');
  };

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
              <span className="text-[#F5C451]">{t('পোর্টফোলিও', 'Portfolio')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t(
                <>আমাদের কাজের নমুনা ও <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30">ক্যাম্পেইন রেজাল্ট</span></>,
                <>Our Work Samples & <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30">Campaign Results</span></>
              )}
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(
                'বাংলাদেশের বিভিন্ন ব্র্যান্ড ও ই-কমার্স স্টোরের জন্য আমাদের সফল প্রজেক্ট এবং রিয়েল আরওয়াস ট্র্যাক রেকর্ড।',
                'Our successful projects and real ROAS track records for various brands & e-commerce stores in Bangladesh.'
              )}
            </p>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো, আমি পোর্টফোলিও দেখে প্রজেক্ট নিয়ে কথা বলতে চাই।', 'Hello, I viewed the portfolio and want to discuss a project.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all inline-flex items-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Glass Highlight Cards ([placeholder] metrics only) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#F5C451] font-bold uppercase tracking-wider">01. [placeholder: ROAS Metric]</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('[placeholder: ফ্যাশন ও লাইফস্টাইল ব্র্যান্ডের জন্য ৪.৮এক্স আরওয়াস ও সেলস বৃদ্ধি।]', '[placeholder: 4.8x ROAS and sales growth for fashion & lifestyle brand.]')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#EC246B] font-bold uppercase tracking-wider">02. [placeholder: Lead Gen Metric]</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('[placeholder: রিয়েল এস্টেট প্রজেক্টের জন্য ১,২০০+ কোয়ালিফাইড লিড জেনারেটেড।]', '[placeholder: 1,200+ qualified leads generated for real estate project.]')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#16A34A] font-bold uppercase tracking-wider">03. [placeholder: E-commerce Scaling]</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('[placeholder: শপিফাই স্টোরের জন্য ফুল-স্ট্যাক ফানেল ও কনভার্শন অপ্টিমাইজেশন।]', '[placeholder: Full-stack funnel & conversion optimization for Shopify store.]')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY FILTER BAR */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition-all shadow-xs ${activeCategory === tab.id ? 'bg-[#2B3CF2] text-white shadow-md' : 'bg-white text-[#080B24] border border-[#E6ECF5] hover:border-[#2B3CF2]'}`}
            >
              {t(tab.label.bn, tab.label.en)}
            </button>
          ))}
        </div>
      </section>

      {/* 3. PORTFOLIO SHOWCASE GRID (3 columns desktop, 2 tablet, 1 mobile) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.client} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#080B24]/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  {t(item.category.bn, item.category.en)}
                </div>
                <div className="absolute bottom-4 right-4 bg-[#16A34A] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg">
                  {t(item.metrics.bn, item.metrics.en)}
                </div>
              </div>

              <div className="p-8 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#2B3CF2]">{item.client}</span>
                  <h3 className="text-xl font-bold text-[#080B24] group-hover:text-[#2B3CF2] transition-colors leading-snug">
                    {t(item.title.bn, item.title.en)}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {t(item.description.bn, item.description.en)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6ECF5] flex items-center justify-between">
                  <span className="text-xs text-gray-400">{t('[placeholder: ভেরিফাইড প্রজেক্ট]', '[placeholder: Verified Project]')}</span>
                  <span className="inline-flex items-center space-x-1 text-xs font-bold text-[#2B3CF2] group-hover:translate-x-1 transition-transform">
                    <span>{t('বিস্তারিত দেখুন', 'View Details')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE CASE STUDY DETAIL MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-[#E6ECF5] relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-[#080B24] p-6 text-white relative shrink-0">
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold text-[#F5C451] uppercase tracking-wider block mb-1">
                {t(selectedItem.category.bn, selectedItem.category.en)} • {selectedItem.client}
              </span>
              <h3 className="text-xl md:text-2xl font-extrabold leading-tight">
                {t(selectedItem.title.bn, selectedItem.title.en)}
              </h3>
            </div>

            {/* Modal Body Scrollable */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-grow">
              <div className="rounded-2xl overflow-hidden h-64 shadow-md">
                <img src={selectedItem.image} alt={selectedItem.client} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-4">
                <div className="bg-[#F6F8FC] p-4 rounded-2xl border border-[#E6ECF5]">
                  <h4 className="font-bold text-xs text-[#2B3CF2] uppercase tracking-wider mb-1">
                    {t('প্রজেক্ট আউটকাম / রেজাল্ট', 'Project Outcome / Result')}
                  </h4>
                  <p className="text-sm font-extrabold text-[#080B24]">
                    {t(selectedItem.metrics.bn, selectedItem.metrics.en)}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-[#080B24]">
                    {t('কেস স্টাডি বিবরণ', 'Case Study Description')}
                  </h4>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {t(selectedItem.description.bn, selectedItem.description.en)}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-[#080B24]">
                    {t('মূল চ্যালেঞ্জ ও সলিউশন ([placeholder])', 'Key Challenge & Solution ([placeholder])')}
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {t(
                      '[placeholder: ক্লায়েন্টের পেজে সঠিক অডিয়েন্স টার্গেটিংয়ের অভাব এবং উচ্চ সিপিএ (CPA) কমানোর জন্য আমরা কাস্টম পিক্সেল এবং ভিডিও ফানেল সেটআপ করি।]',
                      '[placeholder: To fix lack of audience targeting and high CPA, we implemented custom pixels and video funnels.]'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-6 bg-[#F6F8FC] border-t border-[#E6ECF5] shrink-0">
              <button
                onClick={() => handleWhatsAppProjectInquiry(selectedItem)}
                className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('এমন রেজাল্ট চান? WhatsApp-এ কথা বলুন', 'Want Similar Results? Talk on WhatsApp')}</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 5. AD CAMPAIGN RESULTS SHOWCASE PANEL */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EC246B] bg-[#EC246B]/10 px-3.5 py-1.5 rounded-full">
            {t('অ্যাড ড্যাশবোর্ড প্রিভিউ', 'Ad Dashboard Preview')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('রিয়েল অ্যাড ক্যাম্পেইন পারফরম্যান্স ড্যাশবোর্ড', 'Real Ad Campaign Performance Dashboard')}
          </h2>
        </div>

        {/* Clean browser-frame analytics showcase card */}
        <div className="bg-[#080B24] rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10 space-y-8 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-xs text-gray-400 ml-2 font-mono">meta-ads-manager/digital-orvexa-analytics</span>
            </div>
            <span className="text-xs font-bold text-[#F5C451]">Live ROAS Tracking</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[#0E1438] p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-xs text-gray-400 block">[placeholder: Total Reach]</span>
              <div className="text-2xl font-extrabold text-[#F5C451] font-english">[placeholder: ১.৮ ಮಿలియన్+]</div>
              <p className="text-[11px] text-gray-500">{t('গত ৩০ দিনে অর্জিত টার্গেটেড ইম্প্রেশন', 'Targeted impressions in last 30 days')}</p>
            </div>
            <div className="bg-[#0E1438] p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-xs text-gray-400 block">[placeholder: Average ROAS]</span>
              <div className="text-2xl font-extrabold text-[#EC246B] font-english">[placeholder: ৪.৮৫x ROAS]</div>
              <p className="text-[11px] text-gray-500">{t('ইকমার্স ক্যাম্পেইনের গড় রিটার্ন', 'Average return on e-commerce campaigns')}</p>
            </div>
            <div className="bg-[#0E1438] p-6 rounded-2xl border border-white/10 space-y-2">
              <span className="text-xs text-gray-400 block">[placeholder: Cost Per Acquisition]</span>
              <div className="text-2xl font-extrabold text-[#16A34A] font-english">[placeholder: -३৫% CPA Reduction]</div>
              <p className="text-[11px] text-gray-500">{t('অ্যাড খরচ সাশ্রয় ও লিড বৃদ্ধি', 'Ad spend savings & lead increase')}</p>
            </div>
          </div>

          <div className="bg-[#0E1438]/80 p-6 rounded-2xl border border-white/10 text-center space-y-3">
            <span className="text-xs text-gray-300 block">
              {t('[placeholder: অ্যাড রেজাল্ট স্ক্রিনশট ও ড্যাশবোর্ড ডেটা যাচাইকৃত]', '[placeholder: Ad result screenshot & dashboard data verified]')}
            </span>
            <button
              onClick={onOpenConsultation}
              className="bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-3 rounded-full font-bold text-xs shadow-lg transition-all"
            >
              {t('আপনার ব্যবসার জন্য লাইভ অডিট নিন', 'Get Live Audit For Your Business')}
            </button>
          </div>
        </div>
      </section>

      {/* 6. CLIENT STORIES SECTION + CONSULTATION CTA BANNER */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('ক্লায়েন্ট রিভিউ', 'Client Reviews')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('উদ্যোক্তারা আমাদের সম্পর্কে যা বলছেন', 'What Entrepreneurs Say About Us')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientReviews.map((rev) => (
            <div key={rev.id} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
              <div className="flex items-center space-x-1 text-[#F5C451]">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed italic">
                "{t(rev.comment.bn, rev.comment.en)}"
              </p>
              <div className="flex items-center space-x-4 pt-4 border-t border-[#E6ECF5]">
                <img src={rev.avatar} alt={rev.name.en} className="w-12 h-12 rounded-full object-cover border-2 border-[#2B3CF2]" />
                <div>
                  <h4 className="font-bold text-sm text-[#080B24]">{t(rev.name.bn, rev.name.en)}</h4>
                  <p className="text-xs text-gray-500">{t(rev.business.bn, rev.business.en)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation CTA Banner */}
        <div className="bg-gradient-to-r from-[#0E1438] via-[#2B3CF2] to-[#EC246B] text-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {t('আপনার প্রজেক্টের জন্য সঠিক স্ট্র্যাটেজি চান?', 'Want the Right Strategy for Your Project?')}
            </h3>
            <p className="text-gray-100 text-xs md:text-sm">
              {t('আজই আমাদের এক্সপার্ট টিমের সাথে ফ্রি কনসালটেশন বুক করুন।', 'Book a free consultation with our expert team today.')}
            </p>
          </div>
          <div>
            <button
              onClick={onOpenConsultation}
              className="bg-white hover:bg-gray-100 text-[#080B24] px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all"
            >
              {t('ফ্রি কনসালটেশন বুক করুন', 'Book Free Consultation')}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
