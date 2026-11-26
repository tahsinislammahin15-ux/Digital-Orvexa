import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, MessageSquare, PhoneCall, 
  ArrowLeft, ShieldCheck, Check, X, Star, ChevronDown, Plus, Minus, CheckCircle, Package 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices, pricingPackages, portfolioItems } from '../data/agencyData';

interface ServiceDetailProps {
  onOpenConsultation: () => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ onOpenConsultation }) => {
  const { slug } = useParams<{ slug: string }>();
  const { t, tStr, siteSettings, buildWhatsAppUrl, addInquiry } = useLanguage();
  const bn = tStr('bn', 'en') === 'bn';

  // Find service by slug, fallback to first service if invalid slug
  const service = coreServices.find(s => s.slug === slug) || coreServices[0];

  // Order Drawer / Confirmation state
  const [selectedPkg, setSelectedPkg] = useState<any | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // FAQ Expandable state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToPackages = () => {
    const el = document.getElementById('pricing-packages-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) {
      alert(tStr('দয়া করে আপনার নাম ও ফোন নম্বর দিন।', 'Please provide your name and phone number.'));
      return;
    }

    addInquiry({
      name: clientName,
      phone: clientPhone,
      email: 'Not provided',
      serviceId: service.id,
      budget: selectedPkg ? selectedPkg.price : 'Custom',
      message: `Ordered package: ${selectedPkg ? selectedPkg.name.en : 'Custom'} for service ${service.title.en}`,
    });

    setOrderConfirmed(true);
  };

  const handleWhatsAppOrder = (pkg: any) => {
    const srvTitle = tStr(service.title.bn, service.title.en);
    const pkgName = tStr(pkg.name.bn, pkg.name.en);
    const msg = tStr(
      `হ্যালো ডিজিটাল ওরভেসা!\nআমি ${srvTitle} সার্ভিসের "${pkgName}" প্যাকেজটি (${pkg.price}) অর্ডার করতে চাই।`,
      `Hello Digital Orvexa!\nI want to order "${pkgName}" package (${pkg.price}) for ${srvTitle}.`
    );
    window.open(buildWhatsAppUrl(siteSettings.whatsappNumber, msg), '_blank');
  };

  const numeralsBn = ['১', '২', '৩', '৪', '৫'];

  const faqs = [
    {
      q: { bn: 'এই সার্ভিসটি চালুর কতদিনের মধ্যে ফলাফল পাওয়া যায়?', en: 'How soon can we see results after starting this service?' },
      a: { bn: 'ফেসবুক অ্যাডস ও সোশ্যাল মিডিয়া ক্যাম্পেইনের ক্ষেত্রে সাধারণত ২৪-৪৮ ঘণ্টার মধ্যে প্রথম এনগেজমেন্ট ও লিড আসতে শুরু করে। এসইও ও ব্র্যান্ডিংয়ের জন্য ৩-৬ মাস সময় প্রয়োজন।', en: 'For Facebook ads and social media campaigns, initial engagement and leads usually start within 24-48 hours. SEO and branding require 3-6 months.' }
    },
    {
      q: { bn: 'প্যাকেজের বাইরে কি কাস্টম রিকোয়ারমেন্ট দেওয়া যাবে?', en: 'Can we add custom requirements outside the package?' },
      a: { bn: 'অবশ্যই! আপনার ব্যবসার ধরন অনুযায়ী আমরা প্যাকেজ কাস্টমাইজ করে নিতে পারি। আমাদের সাথে যোগাযোগ করুন।', en: 'Of course! We can customize packages according to your business type. Get in touch with us.' }
    },
    {
      q: { bn: 'অ্যাড বাজেট কি প্যাকেজ ফির সাথে অন্তর্ভুক্ত?', en: 'Is ad budget included in the package fee?' },
      a: { bn: 'না, প্যাকেজ ফি শুধুমাত্র আমাদের সার্ভিস চার্জ বা এজেন্সি ফি। ফেসবুক বা গুগলে যে অ্যাড বাজেট খরচ হবে তা ক্লায়েন্ট সরাসরি পে করেন।', en: 'No, the package fee is only our agency service charge. The ad budget spent on Facebook or Google is paid directly by the client.' }
    },
  ];

  return (
    <div className="space-y-24 pb-24">
      
      {/* a) DARK NAVY HERO WITH BREADCRUMB */}
      <section className="relative bg-[#080B24] text-white pt-16 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#2B3CF2]/25 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs text-gray-400 font-semibold tracking-wide flex items-center space-x-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>&gt;</span>
              <Link to="/services" className="hover:text-white">Services</Link>
              <span>&gt;</span>
              <span className="text-[#F5C451]">{t(service.title.bn, service.title.en)}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t(service.title.bn, service.title.en)} {' '}
              <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30 block sm:inline-block mt-2 sm:mt-0">
                {t('প্রফেশনাল এক্সিকিউশন', 'Professional Execution')}
              </span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(service.fullDesc.bn, service.fullDesc.en)}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={scrollToPackages}
                className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <Package className="w-4 h-4" />
                <span>{t('প্যাকেজ দেখুন', 'View Packages')}</span>
              </button>
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr(`হ্যালো, আমি ${service.title.bn} সার্ভিসটি সম্পর্কে বিস্তারিত কথা বলতে চাই।`, `Hello, I want to discuss ${service.title.en} service.`))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Glass KPI/Benefit Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#F5C451] font-bold uppercase tracking-wider">01. {t('টার্গেটেড ইমপ্যাক্ট', 'Targeted Impact')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('সঠিক অডিয়েন্স টার্গেটিংয়ের মাধ্যমে সর্বোচ্চ এনগেজমেন্ট ও সেলস নিশ্চিতকরণ।', 'Ensure maximum engagement and sales through precise audience targeting.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#EC246B] font-bold uppercase tracking-wider">02. {t('ডেটা-ড্রিভেন অপ্টিমাইজেশন', 'Data-Driven Optimization')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('পিক্সেল ডাটা ও অ্যানালিটিক্স ট্র্যাক করে প্রতিদিন ক্যাম্পেইন অপ্টিমাইজেশন।', 'Daily campaign optimization tracking pixel data and analytics.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#16A34A] font-bold uppercase tracking-wider">03. {t('ডেডিকেটেড এক্সপার্ট', 'Dedicated Expert')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('আপনার প্রজেক্টের জন্য থাকবে ডেডিকেটেড ম্যানেজার ও প্রায়োরিটি সাপোর্ট।', 'Dedicated manager and priority support for your project.')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* b) DARK MARQUEE STRIP */}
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

      {/* c) SERVICE SCOPE GRID (6 Icon Cards Detailing Deliverables) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('সেবার পরিধি', 'Service Scope')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('এই সার্ভিসের আওতাধীন মূল কাজ ও ডেলিভারেবলস', 'Core Deliverables & Scope for This Service')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {service.deliverables.bn.map((deliv, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-4 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center font-extrabold text-sm">
                ✓
              </div>
              <h3 className="font-bold text-base text-[#080B24]">
                {t(deliv, service.deliverables.en[idx])}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                {t(
                  'প্রফেশনাল এক্সিকিউশন ও মানসম্মত আউটপুট নিশ্চিত করা হয়।',
                  'Ensuring professional execution and quality output.'
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* d) PRICING PACKAGES SECTION */}
      <section id="pricing-packages-section" className="bg-[#EEF2FF]/60 py-20 border-y border-[#E6ECF5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EC246B] bg-[#EC246B]/10 px-3.5 py-1.5 rounded-full">
              {t('প্যাকেজ ও মূল্যতালিকা', 'Packages & Pricing')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              {t('আপনার ব্যবসার জন্য সেরা প্যাকেজ বেছে নিন', 'Choose the Best Package for Your Business')}
            </h2>
            <p className="text-gray-600 text-xs">
              {t('[placeholder: প্যাকেজ মূল্য ও ফি]', '[placeholder: Package Pricing & Fee]')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPackages.map((pkg, index) => {
              const isPopular = pkg.popular;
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
                      onClick={() => handleWhatsAppOrder(pkg)}
                      className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{t('WhatsApp-এ অর্ডার করুন', 'Order via WhatsApp')}</span>
                    </button>
                    <button
                      onClick={() => setSelectedPkg(pkg)}
                      className={`w-full py-2.5 rounded-full font-bold text-xs transition-all border ${isPopular ? 'bg-white/10 hover:bg-white/20 text-white border-white/20' : 'bg-[#F6F8FC] hover:bg-gray-100 text-[#080B24] border-[#E6ECF5]'}`}
                    >
                      {t('ডাইরেক্ট কনফার্মেশন ফর্ম', 'Direct Order Form')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* e) "গুরুত্বপূর্ণ শর্তাবলি ও যা আমাদের প্রয়োজন" white info card */}
      <section className="max-w-[1000px] mx-auto px-4 md:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#E6ECF5] shadow-xl space-y-6">
          <div className="flex items-center space-x-3 border-b border-[#E6ECF5] pb-4">
            <ShieldCheck className="w-6 h-6 text-[#2B3CF2]" />
            <h3 className="text-xl font-bold text-[#080B24]">
              {t('গুরুত্বপূর্ণ শর্তাবলি ও যা আমাদের প্রয়োজন', 'Important Terms & What We Need From You')}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-700">
            <div className="space-y-2 bg-[#F6F8FC] p-5 rounded-2xl border border-[#E6ECF5]">
              <h4 className="font-bold text-[#080B24] text-sm">
                {t('১. ক্লায়েন্টের পক্ষ থেকে যা প্রদান করতে হবে:', '1. What You Need to Provide:')}
              </h4>
              <ul className="space-y-1.5 text-gray-600 list-disc list-inside">
                <li>{t('ফেসবুক পেজ ও বিজনেস ম্যানেজার অ্যাক্সেস (Partner Access)', 'Facebook page & Business Manager access (Partner Access)')}</li>
                <li>{t('প্রোডাক্ট বা সার্ভিসের ছবি, ভিডিও ও লোগো ফাইল', 'Product or service photos, videos & logo files')}</li>
                <li>{t('অ্যাড বাজেট বা পেমেন্ট কার্ড (ভিসা/মাস্টারকার্ড)', 'Ad budget or payment card (Visa/Mastercard)')}</li>
              </ul>
            </div>
            <div className="space-y-2 bg-[#F6F8FC] p-5 rounded-2xl border border-[#E6ECF5]">
              <h4 className="font-bold text-[#080B24] text-sm">
                {t('২. আমাদের কার্যপদ্ধতি ও শর্তাবলি:', '2. Our Working Terms & Conditions:')}
              </h4>
              <ul className="space-y-1.5 text-gray-600 list-disc list-inside">
                <li>{t('পেমেন্ট অগ্রিম প্রযোজ্য (মাসিক ভিত্তিতে)', 'Payment is strictly advance on a monthly basis')}</li>
                <li>{t('অ্যাড বাজেট সম্পূর্ণ আলাদা এবং ক্লায়েন্ট কর্তৃক বহনকৃত', 'Ad budget is completely separate and borne by the client')}</li>
                <li>{t('চুক্তির মেয়াদ ন্যূনতম ৩ মাস (ভালো ফলাফলের জন্য)', 'Minimum contract duration of 3 months for best results')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* f) DARK 5-STEP DELIVERY PROCESS BANNER */}
      <section className="bg-[#080B24] py-20 text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5C451] bg-[#F5C451]/10 px-3.5 py-1.5 rounded-full">
              {t('ডেলিভারি প্রসেস', 'Delivery Process')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              {t('অর্ডার থেকে ডেলিভারি, ৫টি সহজ ধাপে', 'From Order to Delivery in 5 Easy Steps')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { title: { bn: '১. কনসালটেশন', en: '1. Consultation' }, desc: { bn: 'প্রয়োজনীয়তা আলোচনা', en: 'Discuss requirements' } },
              { title: { bn: '২. পেমেন্ট ও বুকিং', en: '2. Payment & Booking' }, desc: { bn: 'প্যাকেজ কনফার্মেশন', en: 'Package confirmation' } },
              { title: { bn: '৩. অ্যাক্সেস ও অডিট', en: '3. Access & Audit' }, desc: { bn: 'পেজ ও পিক্সেল সেটআপ', en: 'Page & pixel setup' } },
              { title: { bn: '৪. এক্সিকিউশন', en: '4. Execution' }, desc: { bn: 'কনটেন্ট ও অ্যাড লাইভ', en: 'Content & ad go live' } },
              { title: { bn: '৫. গ্রোথ ও রিপোর্ট', en: '5. Growth & Report' }, desc: { bn: 'সপ্তাহে পারফরম্যান্স রিপোর্ট', en: 'Weekly performance report' } },
            ].map((step, sIdx) => (
              <div key={sIdx} className="bg-[#0E1438] border border-white/10 rounded-3xl p-6 space-y-3 relative">
                <span className="w-8 h-8 rounded-full bg-[#EC246B] text-white flex items-center justify-center font-extrabold text-xs">
                  {bn ? numeralsBn[sIdx] : (sIdx + 1)}
                </span>
                <h4 className="font-bold text-sm text-white">{t(step.title.bn, step.title.en)}</h4>
                <p className="text-gray-400 text-[11px] leading-relaxed">{t(step.desc.bn, step.desc.en)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* g) RELATED PORTFOLIO SAMPLES & SERVICE FAQ ACCORDION */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-16">
        
        {/* Related Portfolio Samples */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#080B24]">
              {t('সম্পর্কিত কেস স্টাডি ও পোর্টফোলিও', 'Related Portfolio & Case Studies')}
            </h3>
            <p className="text-gray-600 text-xs">
              {t('আমাদের বিগত সফল প্রজেক্টগুলোর এক ঝলক।', 'A glimpse of our past successful projects.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioItems.slice(0, 2).map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-sm flex flex-col group">
                <div className="relative h-56 overflow-hidden">
                  <img src={item.image} alt={item.client} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-4 right-4 bg-[#16A34A] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg">
                    {t(item.metrics.bn, item.metrics.en)}
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs font-bold text-[#2B3CF2]">{item.client}</span>
                  <h4 className="font-bold text-base text-[#080B24]">{t(item.title.bn, item.title.en)}</h4>
                  <p className="text-gray-600 text-xs leading-relaxed">{t(item.description.bn, item.description.en)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service FAQ Accordion */}
        <div className="max-w-[800px] mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-extrabold text-[#080B24]">
              {t('এই সেবা সম্পর্কে সচরাচর জিজ্ঞাসিত প্রশ্নাবলী', 'Frequently Asked Questions About This Service')}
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

      {/* Direct Order Confirmation Modal / Drawer */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-[#E6ECF5] relative animate-in zoom-in-95 duration-200">
            <div className="bg-[#080B24] p-6 text-white relative">
              <button 
                onClick={() => { setSelectedPkg(null); setOrderConfirmed(false); }}
                className="absolute top-5 right-5 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-extrabold">
                {t('প্যাকেজ অর্ডার কনফার্মেশন', 'Package Order Confirmation')}
              </h3>
              <p className="text-gray-300 text-xs mt-1">
                {t(selectedPkg.name.bn, selectedPkg.name.en)} ({selectedPkg.price})
              </p>
            </div>

            <div className="p-6 md:p-8">
              {orderConfirmed ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-[#EEF2FF] text-[#16A34A] rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-[#080B24]">
                    {t('আপনার অর্ডার সফলভাবে সংরক্ষিত হয়েছে!', 'Your Order Has Been Saved Successfully!')}
                  </h4>
                  <p className="text-gray-600 text-xs">
                    {t('আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।', 'Our representative will contact you shortly.')}
                  </p>
                  <button
                    onClick={() => { setSelectedPkg(null); setOrderConfirmed(false); }}
                    className="w-full bg-[#2B3CF2] text-white py-3 rounded-full font-bold text-xs"
                  >
                    {t('বন্ধ করুন', 'Close')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-1">
                      {t('আপনার নাম *', 'Your Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={e => setClientName(e.target.value)}
                      placeholder={tStr('যেমন: তানভীর আহমেদ', 'e.g., Tanvir Ahmed')}
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-1">
                      {t('ফোন নম্বর (WhatsApp) *', 'Phone Number (WhatsApp) *')}
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={e => setClientPhone(e.target.value)}
                      placeholder="+88017XXXXXXXX"
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white py-3.5 rounded-full font-bold text-xs shadow-lg transition-all"
                  >
                    {t('অর্ডার কনফার্ম করুন', 'Confirm Order')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
