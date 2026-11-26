import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, Search, Share2, Target, 
  Palette, ShoppingBag, Award, Zap, PhoneCall, MessageSquare, Star, Play 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices, portfolioItems, clientReviews } from '../data/agencyData';

interface ServicesPageProps {
  onOpenConsultation: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenConsultation }) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const bn = tStr('bn', 'en') === 'bn';

  const filteredServices = coreServices.filter(srv => 
    srv.title.bn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    srv.title.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
    srv.shortDesc.bn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    srv.shortDesc.en.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    <div className="space-y-24 pb-24">
      
      {/* 1. DARK NAVY HERO (#080B24 with indigo glow) */}
      <section className="relative bg-[#080B24] text-white pt-16 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#2B3CF2]/25 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs text-gray-400 font-semibold tracking-wide">
              {t('হোম > সেবা সমূহ', 'Home > Services')}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t(
                <>আপনার সাধারণ ব্যবসাকে একটি <span className="bg-[#F5C451]/20 text-[#F5C451] px-2 py-1 rounded-xl border border-[#F5C451]/30">শক্তিশালী ব্র্যান্ডে</span> রূপান্তর করুন</>,
                <>Transform Your Ordinary Business Into a <span className="bg-[#F5C451]/20 text-[#F5C451] px-2 py-1 rounded-xl border border-[#F5C451]/30">Powerful Brand</span></>
              )}
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(
                'ডিজিটাল ওরভেসার ৭টি কোর সার্ভিস ও পেশাদার মার্কেটিং ফানেল দিয়ে আপনার অনলাইন সেলস এবং ব্র্যান্ড ভ্যালু বহুগুণ বৃদ্ধি করুন।',
                'Multiply your online sales and brand value with Digital Orvexa’s 7 core services and professional marketing funnels.'
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t('ফ্রি কনসালটেশন', 'Free Consultation')}</span>
              </button>
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি সার্ভিস সম্পর্কে জানতে চাই।', 'Hello Digital Orvexa, I want to know about services.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Translucent Glass Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#F5C451] font-bold uppercase tracking-wider">01. {t('সোশ্যাল মিডিয়া গ্রোথ', 'Social Media Growth')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('রেগুলার প্রফেশনাল কনটেন্ট ও রিলস দিয়ে ব্র্যান্ড রিচ ও ফলোয়ার বাড়ান।', 'Increase brand reach and followers with regular professional content & reels.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#EC246B] font-bold uppercase tracking-wider">02. {t('হাই-আরওয়াস অ্যাডস', 'High-ROAS Ads')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('ফেসবুক ও ইনস্টাগ্রাম পেড অ্যাডসের মাধ্যমে টার্গেটেড কাস্টমার ও সেলস জেনারেট করুন।', 'Generate targeted customers and sales through Facebook & Instagram paid ads.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#16A34A] font-bold uppercase tracking-wider">03. {t('এসইও ও ফানেল', 'SEO & Funnels')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('গুগল র‍্যাঙ্কিং ও অটোমেটেড সিআরএম ফানেল দিয়ে দীর্ঘমেয়াদী সাকসেস নিশ্চিত করুন।', 'Ensure long-term success with Google ranking and automated CRM funnels.')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. DARK MARQUEE STRIP */}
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

      {/* 3. FULL 7-SERVICE NUMBERED GRID (১–৭) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('৭টি কোর সার্ভিস', '7 Core Services')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('আপনার ব্যবসার জন্য আমাদের কমপ্লিট সলিউশন', 'Complete Solutions for Your Business')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((srv, index) => (
            <Link
              key={srv.id}
              to={`/services/${srv.slug}`}
              className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {srv.popular && (
                <span className="absolute top-4 right-16 bg-[#EC246B]/10 text-[#EC246B] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {t('জনপ্রিয়', 'Popular')}
                </span>
              )}

              {/* Top-Right Large Ghost Numeral */}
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
                <span className="inline-flex items-center space-x-1 text-xs font-bold text-[#2B3CF2] group-hover:translate-x-1 transition-transform">
                  <span>{t('বিস্তারিত দেখুন →', 'View Details →')}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. 6-ITEM "WHY DIGITAL ORVEXA" GRID */}
      <section className="bg-[#EEF2FF]/60 py-20 border-y border-[#E6ECF5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              <span className="wavy-underline">{t('কেন ডিজিটাল ওরভেসা আপনার সেরা চয়েস', 'Why Digital Orvexa is Your Best Choice')}</span>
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

      {/* 5. DARK STATS BANNER ([placeholder] stats) */}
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

      {/* 6. CLIENT STORIES ([placeholder] reviews) */}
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
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl h-[360px] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: `url(${portfolioItems[0].image})` }}>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" />
            <div className="relative z-10 w-16 h-16 bg-[#EC246B] text-white rounded-full shadow-2xl flex items-center justify-center">
              <Play className="w-6 h-6 fill-white ml-1" />
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white z-10">
              <span className="text-xs font-bold text-[#F5C451]">Zayra Couture Dhaka</span>
              <h4 className="text-lg font-bold">{t('৪.৮এক্স আরওয়াস ও মাসিক সেলস ৩ গুণ বৃদ্ধি', '4.8x ROAS & 3x Monthly Sales')}</h4>
            </div>
          </div>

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

    </div>
  );
};
