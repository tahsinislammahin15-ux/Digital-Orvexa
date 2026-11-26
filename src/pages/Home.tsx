import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, TrendingUp, Users, Target, 
  Award, ShieldCheck, Star, MessageSquare, PhoneCall, ChevronRight, 
  Share2, Search, Palette, ShoppingBag, Zap, Check, Play, X, MessageCircle 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices, pricingPackages, portfolioItems, clientReviews, initialBanners } from '../data/agencyData';

interface HomeProps {
  onOpenConsultation: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenConsultation }) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl } = useLanguage();
  const navigate = useNavigate();

  const bn = tStr('bn', 'en') === 'bn';

  // Video / Preview Modal state
  const [modalOpen, setModalOpen] = useState(false);

  // Interactive Chat state for Section 4
  const [chatMessages, setChatMessages] = useState([
    { sender: 'client', text: bn ? 'পেজে হিউজ মেসেজ আসে কিন্তু সেলস কনভার্ট হয় না কেন?' : 'We get lots of messages on page but sales do not convert. Why?' },
    { sender: 'agency', text: bn ? 'আপনার পেজে লিড নার্চারিং ফানেল ও রিটার্গেটিং পিক্সেল সেটআপ মিসিং আছে। আমরা এটি সলভ করে দিচ্ছি।' : 'Your page is missing a lead nurturing funnel and retargeting pixel setup. We can fix this.' }
  ]);

  const handleQuickReply = (questionBn: string, questionEn: string, replyBn: string, replyEn: string) => {
    setChatMessages(prev => [
      ...prev,
      { sender: 'client', text: bn ? questionBn : questionEn },
      { sender: 'agency', text: bn ? replyBn : replyEn }
    ]);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Share2': return <Share2 className="w-6 h-6 text-[#2B3CF2]" />;
      case 'Target': return <Target className="w-6 h-6 text-[#EC246B]" />;
      case 'Search': return <Search className="w-6 h-6 text-[#16A34A]" />;
      case 'Palette': return <Palette className="w-6 h-6 text-[#F5C451]" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-[#2B3CF2]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#EC246B]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#16A34A]" />;
      default: return <Sparkles className="w-6 h-6 text-[#2B3CF2]" />;
    }
  };

  const numeralsBn = ['১', '২', '৩', '৪', '৫', '৬', '৭'];

  return (
    <div className="space-y-24 pb-24 overflow-hidden">
      
      {/* 1. LIGHT SPLIT HERO */}
      <section className="relative bg-gradient-to-b from-[#EEF3FF] via-white to-[#F6F8FC] pt-16 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#2B3CF2]/10 border border-[#2B3CF2]/20 px-4 py-2 rounded-full text-xs font-bold text-[#2B3CF2]">
              <Sparkles className="w-3.5 h-3.5 text-[#2B3CF2]" />
              <span>{t('বাংলাদেশের ব্র্যান্ড গ্রোথ পার্টনার', 'Bangladesh Brand Growth Partner')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#080B24] leading-tight">
              {t(
                <>আপনার ব্যবসাকে দিন <span className="text-[#2B3CF2]">অনলাইনে প্রফেশনাল</span> রূপ!</>,
                <>Give Your Business an <span className="text-[#2B3CF2]">Online Professional</span> Transformation!</>
              )}
            </h1>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(
                'সোশ্যাল মিডিয়া ম্যানেজমেন্ট, কনটেন্ট ক্রিয়েশন, ব্র্যান্ডিং এবং হাই-কনভার্টিং অ্যাডসের মাধ্যমে আপনার ব্যবসাকে নিয়ে যান অনন্য উচ্চতায়।',
                'Take your business to unmatched heights with Social Media Management, Content Creation, Branding, and High-Converting Ads.'
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                to="/services"
                className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-4 rounded-full font-bold text-xs shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>{t('আমাদের সেবা দেখুন →', 'Explore Our Services →')}</span>
              </Link>
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি WhatsApp-এ কথা বলতে চাই।', 'Hello Digital Orvexa, I want to talk on WhatsApp.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white hover:bg-gray-50 text-[#16A34A] border-2 border-[#16A34A] px-8 py-4 rounded-full font-bold text-xs shadow-sm transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-[#16A34A]" />
                <span>{t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}</span>
              </a>
            </div>

            {/* Trust strip using [placeholder: ক্লায়েন্ট সংখ্যা ও রেটিং] */}
            <div className="pt-6 border-t border-[#E6ECF5] flex items-center space-x-6">
              <div className="flex items-center space-x-1 text-[#F5C451]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs text-gray-500 font-semibold">
                {t('[placeholder: ক্লায়েন্ট সংখ্যা ও রেটিং - ২৫০+ সন্তুষ্ট ব্র্যান্ড ও ৪.৯/৫ রেটিং]', '[placeholder: Client Count & Rating - 250+ Satisfied Brands & 4.9/5 Rating]')}
              </div>
            </div>
          </div>

          {/* Right Column: Modern vertical smartphone/agency showcase frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[340px] bg-[#080B24] rounded-[40px] p-4 shadow-2xl border-4 border-[#0E1438]">
              {/* Phone screen content */}
              <div className="bg-gradient-to-br from-[#0E1438] to-[#121B4A] rounded-[30px] p-6 text-white space-y-6 relative overflow-hidden min-h-[420px] flex flex-col justify-between">
                
                {/* Top header inside phone */}
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-[#F5C451]">Digital Orvexa App</span>
                  <span className="w-2.5 h-2.5 bg-[#16A34A] rounded-full animate-ping" />
                </div>

                {/* Center Play Button Modal Trigger */}
                <div className="text-center space-y-3 my-auto">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-16 h-16 bg-[#EC246B] hover:bg-[#d41e5d] text-white rounded-full shadow-2xl flex items-center justify-center mx-auto transition-transform hover:scale-110 active:scale-95 group"
                    aria-label="Play Agency Showcase"
                  >
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </button>
                  <span className="block text-xs text-gray-300 font-medium">
                    {t('এজেন্সি ওভারভিউ ভিডিও দেখুন', 'Watch Agency Overview')}
                  </span>
                </div>

                {/* 3 Floating White/Glass Highlight Chips */}
                <div className="space-y-2">
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs font-bold text-white flex items-center justify-between">
                    <span>{t('কনটেন্ট স্ট্র্যাটেজি', 'Content Strategy')}</span>
                    <span className="text-[#16A34A]">✓ Active</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs font-bold text-white flex items-center justify-between">
                    <span>{t('অ্যাড অপ্টিমাইজেশন', 'Ad Optimization')}</span>
                    <span className="text-[#F5C451]">4.8x ROAS</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs font-bold text-white flex items-center justify-between">
                    <span>{t('ব্র্যান্ড গ্রোথ', 'Brand Growth')}</span>
                    <span className="text-[#EC246B]">Scaling</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. DARK INFINITE MARQUEE STRIP (#080B24) */}
      <section className="bg-[#080B24] py-6 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap animate-marquee items-center space-x-8 text-white text-sm md:text-base font-bold uppercase tracking-widest">
          {coreServices.concat(coreServices).map((srv, i) => (
            <div key={i} className="flex items-center space-x-8">
              <span className="hover:text-[#F5C451] transition-colors cursor-default">
                {t(srv.title.bn, srv.title.en)}
              </span>
              <span className="text-[#EC246B] text-xl">◆</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TRUSTED BRANDS STRIP */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-xs text-center space-y-6">
          <h3 className="text-sm md:text-base font-bold text-gray-500 uppercase tracking-wider">
            {t('যারা আমাদের সাথে কাজ করছেন', 'Trusted By Leading Brands')}
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-80">
            {['Zayra Couture', 'Apex Living', 'PayNova BD', 'Bistro 71', 'Orvexa Mart'].map((brand, idx) => (
              <div key={idx} className="bg-[#F6F8FC] border border-[#E6ECF5] px-6 py-3 rounded-2xl text-sm font-extrabold text-[#080B24] font-english tracking-wide">
                [placeholder: {brand}]
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PAIN-POINT INTERACTIVE CHAT SECTION (2-column) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC246B] bg-[#EC246B]/10 border border-dashed border-[#EC246B] px-3.5 py-1.5 rounded-full inline-block">
              {t('উদ্যোক্তাদের গল্প', 'Entrepreneur Stories')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              {t('আপনার পেজের সমস্যাগুলো কি এমনই?', 'Are These Your Page Problems?')}
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {t(
                'অনেক টাকা খরচ করেও সঠিক রিটার্ন বা সেলস পাচ্ছেন না? নিয়মিত পোস্ট করেও এনগেজমেন্ট জিরো? আমাদের অটোমেটেড ও টার্গেটেড মার্কেটিং ফানেল আপনার এই সমস্যা স্থায়ীভাবে সমাধান করবে।',
                'Spending money on ads without getting expected return or sales? Posting regularly with zero engagement? Our automated and targeted marketing funnels solve these problems permanently.'
              )}
            </p>
            <div className="p-4 bg-[#EEF2FF] border-l-4 border-[#2B3CF2] rounded-2xl text-xs md:text-sm font-bold text-[#080B24]">
              <span className="text-[#EC246B]">{t('মূল কথা:', 'Takeaway:')}</span> {t(' সঠিক স্ট্র্যাটেজি ছাড়া ডিজিটাল মার্কেটিং মানেই অর্থের অপচয়।', 'Digital marketing without the right strategy is just a waste of money.')}
            </div>
          </div>

          {/* Right Column: Realistic Agency Chat Window Mockup */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-[#16A34A] rounded-full" />
                <span className="text-xs font-bold text-[#080B24]">Digital Orvexa Support AI</span>
              </div>
              <span className="text-[10px] text-gray-400">Online 24/7</span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 min-h-[220px] max-h-[260px] overflow-y-auto pr-2">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs ${msg.sender === 'client' ? 'bg-[#2B3CF2] text-white rounded-br-none' : 'bg-[#F6F8FC] text-[#080B24] border border-[#E6ECF5] rounded-bl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Quick-Reply Buttons */}
            <div className="pt-2 border-t border-[#E6ECF5] space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                {t('দ্রুত প্রশ্ন করুন (Quick Reply):', 'Quick Questions:')}
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleQuickReply(
                    'ফেসবুক অ্যাড খরচ কীভাবে কমানো যায়?',
                    'How to lower Facebook ad cost?',
                    'সঠিক কাস্টম অডিয়েন্স ও পিক্সেল অপ্টিমাইজেশনের মাধ্যমে আমরা সিপিএ (CPA) ৩০% পর্যন্ত কমিয়ে দিই।',
                    'By precise custom audience & pixel optimization, we lower CPA by up to 30%.'
                  )}
                  className="bg-[#EEF2FF] hover:bg-[#2B3CF2] hover:text-white text-[#2B3CF2] text-[11px] font-bold px-3 py-1.5 rounded-xl transition-colors"
                >
                  {t('অ্যাড খরচ কমানোর উপায়?', 'Lower Ad Cost?')}
                </button>
                <button
                  onClick={() => handleQuickReply(
                    'মাসিক প্যাকেজ ফি কত?',
                    'What is monthly package fee?',
                    'আমাদের প্যাকেজ শুরু হচ্ছে মাত্র ১৫,০০০ টাকা থেকে। বিস্তারিত জানতে প্যাকেজ পেজ দেখুন।',
                    'Our packages start at just ৳15,000/mo. Check packages page for details.'
                  )}
                  className="bg-[#EEF2FF] hover:bg-[#2B3CF2] hover:text-white text-[#2B3CF2] text-[11px] font-bold px-3 py-1.5 rounded-xl transition-colors"
                >
                  {t('প্যাকেজ ফি কত?', 'Package Fee?')}
                </button>
                <a
                  href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো, চ্যাট থেকে সরাসরি যোগাযোগ করছি।', 'Hello, connecting directly from chat.'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#16A34A] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl hover:bg-[#15803D] transition-colors inline-flex items-center space-x-1"
                >
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. CORE SERVICES GRID (7 Numbered Cards) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('কোর সার্ভিসসমূহ', 'Core Services')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t(
              <>একজন উদ্যোক্তা সবকিছু <span className="text-[#2B3CF2]">এক জায়গায়</span> পেতে চান</>,
              <>Entrepreneurs Want Everything in <span className="text-[#2B3CF2]">One Place</span></>
            )}
          </h2>
          {/* Custom SVG curved #EC246B underline under "এক জায়গায়" */}
          <div className="flex justify-center">
            <svg width="180" height="16" viewBox="0 0 180 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#EC246B]">
              <path d="M2 12C45 4 135 4 178 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((srv, index) => (
            <div 
              key={srv.id}
              className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {srv.popular && (
                <span className="absolute top-4 right-16 bg-[#EC246B]/10 text-[#EC246B] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {t('সর্বাধিক জনপ্রিয়', 'Most Popular')}
                </span>
              )}
              
              {/* Top-Right Large Ghost Bangla/EN Numeral */}
              <div className="absolute top-4 right-4 text-3xl font-extrabold text-gray-200 group-hover:text-[#2B3CF2]/20 transition-colors font-bangla">
                {bn ? numeralsBn[index] : (index + 1)}
              </div>

              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center group-hover:bg-[#2B3CF2] group-hover:text-white transition-colors">
                  {getServiceIcon(srv.iconName)}
                </div>
                <h3 className="text-xl font-bold text-[#080B24] group-hover:text-[#2B3CF2] transition-colors">
                  {t(srv.title.bn, srv.title.en)}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {t(srv.shortDesc.bn, srv.shortDesc.en)}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E6ECF5] flex items-center justify-between">
                <span className="text-xs font-bold text-[#080B24]">{srv.startingPrice}</span>
                <Link
                  to={`/services/${srv.slug}`}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-[#2B3CF2] hover:underline"
                >
                  <span>{t('বিস্তারিত দেখুন →', 'View Details →')}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE DIGITAL ORVEXA (6-item hairline-divided 3x2 grid) */}
      <section className="bg-[#EEF2FF]/60 py-20 border-y border-[#E6ECF5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              <span className="wavy-underline">{t('কাজ শেষে হারিয়ে যাই না, আমরা আপনার ডিজিটাল পার্টনার', 'We Don’t Disappear After Work, We Are Your Digital Partner')}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E6ECF5] rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-sm">
            {[
              {
                title: { bn: 'সার্টিফাইড এক্সপার্ট টিম', en: 'Certified Expert Team' },
                desc: { bn: 'মেটা ও গুগল সার্টিফাইড মার্কেটার দ্বারা আপনার প্রজেক্ট পরিচালিত হয়।', en: 'Your project is managed by Meta & Google certified marketers.' }
              },
              {
                title: { bn: 'ডেটা-ড্রিভেন স্ট্র্যাটেজি', en: 'Data-Driven Strategy' },
                desc: { bn: 'অনুমানের ওপর নয়, সঠিক পিক্সেল ডাটা ও অ্যানালিটিক্সের ওপর ভিত্তি করে কাজ করি।', en: 'We work based on accurate pixel data and analytics, not guesswork.' }
              },
              {
                title: { bn: 'স্বচ্ছ রিপোর্টিং', en: 'Transparent Reporting' },
                desc: { bn: 'প্রতি সপ্তাহে ও মাসে বিস্তারিত পারফরম্যান্স গ্রোথ রিপোর্ট প্রদান করি।', en: 'Detailed weekly and monthly performance growth reports provided.' }
              },
              {
                title: { bn: '২৪/৭ প্রায়োরিটি সাপোর্ট', en: '24/7 Priority Support' },
                desc: { bn: 'যেকোনো প্রয়োজনে হোয়াটসঅ্যাপ ও ডেডিকেটেড ম্যানেজারের মাধ্যমে ইনস্ট্যান্ট সাপোর্ট।', en: 'Instant support via WhatsApp and dedicated manager for any need.' }
              },
              {
                title: { bn: 'সর্বোচ্চ আরওয়াস (ROAS)', en: 'Maximum ROAS' },
                desc: { bn: 'অ্যাড বাজেটের সঠিক ব্যবহার নিশ্চিত করে সর্বোচ্চ রিটার্ন নিয়ে আসি।', en: 'Ensure proper ad budget utilization to deliver maximum return.' }
              },
              {
                title: { bn: 'দীর্ঘমেয়াদী ব্র্যান্ড ভ্যালু', en: 'Long-term Brand Value' },
                desc: { bn: 'সাময়িক সেলসের পাশাপাশি আপনার ব্র্যান্ডকে স্থায়ীভাবে প্রতিষ্ঠিত করি।', en: 'Establish your brand permanently alongside temporary sales.' }
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center font-extrabold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-base text-[#080B24]">
                  {t(item.title.bn, item.title.en)}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {t(item.desc.bn, item.desc.en)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DARK STATS BANNER (#080B24 with indigo radial glow) */}
      <section className="bg-[#080B24] py-20 relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#2B3CF2]/25 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            
            <div className="space-y-2 pt-4 lg:pt-0">
              <div className="text-3xl md:text-5xl font-extrabold text-[#F5C451]">
                {t(siteSettings.stats.happyClients.bn, siteSettings.stats.happyClients.en)}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                {t('সন্তুষ্ট ক্লায়েন্ট ও ব্র্যান্ড', 'Happy Clients & Brands')}
              </div>
            </div>

            <div className="space-y-2 pt-4 lg:pt-0">
              <div className="text-3xl md:text-5xl font-extrabold text-[#EC246B]">
                {t(siteSettings.stats.campaignRoi.bn, siteSettings.stats.campaignRoi.en)}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                {t('গড় ক্যাম্পেইন আরওয়াস', 'Average Campaign ROAS')}
              </div>
            </div>

            <div className="space-y-2 pt-4 lg:pt-0">
              <div className="text-3xl md:text-5xl font-extrabold text-white">
                {t(siteSettings.stats.adSpendManaged.bn, siteSettings.stats.adSpendManaged.en)}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                {t('ম্যানেজড অ্যাড বাজেট', 'Ad Spend Managed')}
              </div>
            </div>

            <div className="space-y-2 pt-4 lg:pt-0">
              <div className="text-3xl md:text-5xl font-extrabold text-[#2B3CF2]">
                {t(siteSettings.stats.expertTeam.bn, siteSettings.stats.expertTeam.en)}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                {t('ডিজিটাল মার্কেটিং এক্সপার্ট', 'Digital Marketing Experts')}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. 3-STEP AGENCY GROWTH FRAMEWORK */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EC246B] bg-[#EC246B]/10 px-3.5 py-1.5 rounded-full">
            {t('গ্রোথ রোডম্যাপ', 'Growth Roadmap')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('শুরু থেকে বড় ব্র্যান্ড হওয়ার পূর্ণাঙ্গ রোডম্যাপ', 'Complete Roadmap from Start to Big Brand')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: { bn: '০১. অডিট ও স্ট্র্যাটেজি', en: '01. Audit & Strategy' },
              color: 'bg-[#2B3CF2]',
              desc: { bn: 'আপনার বর্তমান পেজ, পিক্সেল এবং প্রতিযোগী বিশ্লেষণ করে নিখুঁত স্ট্র্যাটেজি তৈরি করি।', en: 'Analyze your current page, pixel, and competitors to build a precise strategy.' },
              bullets: { bn: ['পিক্সেল ও পেজ অডিট', 'কম্পিটিটর অ্যানালাইসিস', 'টার্গেটেড অডিয়েন্স প্ল্যান'], en: ['Pixel & Page Audit', 'Competitor Analysis', 'Targeted Audience Plan'] }
            },
            {
              step: { bn: '০২. ক্রিয়েটিভ ও ক্যাম্পেইন', en: '02. Creative & Campaign' },
              color: 'bg-[#EC246B]',
              desc: { bn: 'আই-ক্যাচিং অ্যাড ক্রিয়েটিভ, ভিডিও রিলস এবং হাই-কনভার্টিং অ্যাড ক্যাম্পেইন রান করি।', en: 'Run eye-catching ad creatives, video reels, and high-converting ad campaigns.' },
              bullets: { bn: ['হাই-সিটিয়েআর ক্রিয়েটিভ', 'ফেসবুক ও ইনস্টাগ্রাম অ্যাডস', 'এ/বি টেস্টিং ও অপ্টিমাইজেশন'], en: ['High-CTR Creatives', 'FB & IG Paid Ads', 'A/B Testing & Optimization'] }
            },
            {
              step: { bn: '০৩. স্কেল ও গ্রোথ', en: '03. Scale & Growth' },
              color: 'bg-[#16A34A]',
              desc: { bn: 'সফল ক্যাম্পেইনগুলোর বাজেট স্কেল করে আপনার অনলাইন সেলস ও আরওয়াস বহুগুণ বাড়িয়ে দিই।', en: 'Scale successful campaign budgets to multiply your online sales and ROAS.' },
              bullets: { bn: ['বাজেট স্কেলিং ও ফানেল', 'রিটার্গেটিং ক্যাম্পেইন', 'মাসিক গ্রোথ রিপোর্ট'], en: ['Budget Scaling & Funnels', 'Retargeting Campaigns', 'Monthly Growth Report'] }
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className={`${item.color} text-white px-4 py-1.5 rounded-full text-xs font-bold inline-block`}>
                  {t(item.step.bn, item.step.en)}
                </span>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {t(item.desc.bn, item.desc.en)}
                </p>
                <div className="space-y-2 pt-2">
                  {item.bullets.bn.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-center space-x-2 text-xs font-semibold text-[#080B24]">
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                      <span>{t(bullet, item.bullets.en[bIdx])}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6ECF5]">
                <button
                  onClick={onOpenConsultation}
                  className="w-full bg-[#F6F8FC] hover:bg-[#2B3CF2] hover:text-white text-[#080B24] py-2.5 rounded-xl font-bold text-xs transition-colors"
                >
                  {t('এই ধাপে শুরু করুন', 'Start This Step')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 4-Badge Summary Bar */}
        <div className="bg-white rounded-2xl p-6 border border-[#E6ECF5] shadow-xs grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="font-bold text-xs text-[#2B3CF2]">✓ 100% Transparent Tracking</div>
          <div className="font-bold text-xs text-[#EC246B]">✓ Dedicated Strategist</div>
          <div className="font-bold text-xs text-[#16A34A]">✓ Fast ROI Delivery</div>
          <div className="font-bold text-xs text-[#080B24]">✓ 24/7 WhatsApp Support</div>
        </div>
      </section>

      {/* 9. ACTIVE PROMOTIONAL OFFER BANNER */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-[#0E1438] via-[#2B3CF2] to-[#EC246B] text-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3">
            <span className="bg-white/25 text-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {t(initialBanners[0].tag.bn, initialBanners[0].tag.en)}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {t(initialBanners[0].title.bn, initialBanners[0].title.en)}
            </h3>
            <p className="text-gray-100 text-xs md:text-sm max-w-xl">
              {t(initialBanners[0].subtitle.bn, initialBanners[0].subtitle.en)}
            </p>
          </div>
          <div>
            <a
              href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো, আমি চলমান অফারটি ক্লাইম করতে চাই।', 'Hello, I want to claim the active offer.'))}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-[#080B24] px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all inline-flex items-center space-x-2"
            >
              <MessageSquare className="w-4 h-4 text-[#16A34A]" />
              <span>{t('অফারটি ক্লাইম করুন (WhatsApp)', 'Claim Offer via WhatsApp')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. CLIENT STORIES SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('ক্লায়েন্ট স্টোরি', 'Client Stories')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('আমাদের সফল ক্লায়েন্টদের মুখেই শুনুন', 'Hear From Our Successful Clients')}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left rounded testimonial video/story card with #EC246B play button */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl h-[360px] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url(${portfolioItems[0].image})` }}>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" />
            <button
              onClick={() => setModalOpen(true)}
              className="relative z-10 w-16 h-16 bg-[#EC246B] hover:bg-[#d41e5d] text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95 group"
              aria-label="Play Client Success Story"
            >
              <Play className="w-6 h-6 fill-white ml-1" />
            </button>
            <div className="absolute bottom-6 left-6 right-6 text-white z-10">
              <span className="text-xs font-bold text-[#F5C451]">Zayra Couture Dhaka</span>
              <h4 className="text-lg font-bold">{t('৪.৮এক্স আরওয়াস ও মাসিক সেলস ৩ গুণ বৃদ্ধি', '4.8x ROAS & 3x Monthly Sales')}</h4>
            </div>
          </div>

          {/* Right client quote + CTA using placeholder review content */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 md:p-10 border border-[#E6ECF5] shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-1 text-[#F5C451]">
                {[...Array(clientReviews[0].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed italic">
                "{t(clientReviews[0].comment.bn, clientReviews[0].comment.en)}"
              </p>
            </div>

            <div className="pt-6 border-t border-[#E6ECF5] flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-[#080B24]">{t(clientReviews[0].name.bn, clientReviews[0].name.en)}</h4>
                <p className="text-xs text-gray-500">{t(clientReviews[0].business.bn, clientReviews[0].business.en)}</p>
              </div>
              <button
                onClick={onOpenConsultation}
                className="bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-md transition-all"
              >
                {t('ফ্রি কনসালটেশন নিন', 'Get Free Consultation')}
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Video / Preview Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#080B24] text-white rounded-3xl p-8 max-w-lg w-full relative space-y-6 shadow-2xl border border-white/25">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#F5C451] uppercase tracking-wider">
                {t('ডিজিটাল ওরভেসা ওভারভিউ', 'Digital Orvexa Overview')}
              </span>
              <h3 className="text-2xl font-extrabold">
                {t('আমাদের সফল মার্কেটিং ফানেল ও কেস স্টাডি', 'Our Successful Marketing Funnels & Case Studies')}
              </h3>
            </div>
            <div className="bg-[#0E1438] rounded-2xl p-6 text-center space-y-4 border border-white/10">
              <div className="w-16 h-16 bg-[#2B3CF2] text-white rounded-full flex items-center justify-center mx-auto shadow-lg animate-pulse">
                <Play className="w-8 h-8 fill-white ml-1" />
              </div>
              <p className="text-gray-300 text-xs">
                {t(
                  'ভিডিও ওভারভিউ দেখতে আমাদের সাথে হোয়াটসঅ্যাপে বা সরাসরি কনসালটেশনে কথা বলুন।',
                  'To watch the video overview, talk to us on WhatsApp or book a direct consultation.'
                )}
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো, আমি ভিডিও ওভারভিউ দেখতে চাই।', 'Hello, I want to watch the video overview.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 rounded-full font-bold text-xs text-center shadow-lg transition-all"
              >
                {t('হোয়াটসঅ্যাপে ভিডিও লিংক নিন', 'Get Video Link on WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
