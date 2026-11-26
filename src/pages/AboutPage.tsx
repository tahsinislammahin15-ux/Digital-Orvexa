import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, CheckCircle2, MessageSquare, PhoneCall, 
  ArrowLeft, ShieldCheck, Check, Star, Users, Target, Award 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices, clientReviews } from '../data/agencyData';

interface AboutPageProps {
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultation }) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl } = useLanguage();
  const bn = tStr('bn', 'en') === 'bn';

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
              <span className="text-[#F5C451]">{t('আমাদের সম্পর্কে', 'About Us')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight font-english">
              Strategy · Creativity · <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-2xl border border-[#F5C451]/30">Growth</span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              {t(
                'ডিজিটাল ওরভেসা হলো বাংলাদেশের উদীয়মান ব্যবসা ও ই-কমার্স উদ্যোগগুলোর জন্য একটি ডেডিকেটেড ডিজিটাল মার্কেটিং ও ব্র্যান্ড গ্রোথ এজেন্সি।',
                'Digital Orvexa is a dedicated digital marketing and brand growth agency for emerging businesses and e-commerce ventures in Bangladesh.'
              )}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                to="/services"
                className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>{t('আমাদের সেবা দেখুন →', 'Explore Our Services →')}</span>
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-xs shadow-sm transition-all flex items-center justify-center"
              >
                <span>{t('যোগাযোগ করুন', 'Contact Us')}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Glass Agency Highlight Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#F5C451] font-bold uppercase tracking-wider">01. {t('স্বচ্ছ পার্টনারশিপ', 'Transparent Partnership')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('কোনো লুকানো চার্জ ছাড়াই সম্পূর্ণ স্বচ্ছ ডেটা ও রিয়েল-টাইম রিপোর্টিং।', 'Complete transparent data and real-time reporting with zero hidden charges.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#EC246B] font-bold uppercase tracking-wider">02. {t('ক্রিয়েটিভ এক্সিলেন্স', 'Creative Excellence')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('আই-ক্যাচিং গ্রাফিক্স, ভিডিও রিলস ও হুক-বেসড কনটেন্ট ক্রিয়েশন।', 'Eye-catching graphics, video reels, and hook-based content creation.')}
              </p>
            </div>
            <div className="bg-[#0E1438]/80 backdrop-blur-md border border-white/10 p-6 rounded-3xl shadow-xl space-y-2">
              <div className="text-xs text-[#16A34A] font-bold uppercase tracking-wider">03. {t('ফলাফলভিত্তিক ফোকাস', 'Results-Driven Focus')}</div>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t('শুধু লাইক-কমেন্ট নয়, আপনার ব্যবসার রিয়েল সেলস ও আরওয়াস বৃদ্ধি করাই আমাদের লক্ষ্য।', 'Our goal is to grow real sales & ROAS, not just likes and comments.')}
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

      {/* 3. AGENCY MISSION & STORY (2-column) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC246B] bg-[#EC246B]/10 border border-dashed border-[#EC246B] px-3.5 py-1.5 rounded-full inline-block">
              {t('আমাদের সম্পর্কে', 'About Us')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              {t('উদ্যোক্তাদের জন্য তৈরি একটি পূর্ণাঙ্গ ডিজিটাল সলিউশন টিম', 'A Full-Stack Digital Solution Team Built for Entrepreneurs')}
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {t(
                'ডিজিটাল ওরভেসা প্রতিষ্ঠিত হয়েছে এই বিশ্বাস নিয়ে যে, বাংলাদেশের প্রতিটি উদ্যোক্তা যদি সঠিক ডিজিটাল মার্কেটিং ও ব্র্যান্ডিং গাইডলাইন পান, তবে তারা স্থানীয় বাজারের গণ্ডি পেরিয়ে বড় ব্র্যান্ডে পরিণত হতে পারবেন।',
                'Digital Orvexa was founded on the belief that if every entrepreneur in Bangladesh receives proper digital marketing and branding guidelines, they can grow beyond local limits into major brands.'
              )}
            </p>
            
            {/* Bordered Callout Quote Box */}
            <div className="p-6 bg-[#EEF2FF] border-l-4 border-[#2B3CF2] rounded-2xl space-y-2">
              <p className="text-xs md:text-sm font-bold text-[#080B24] italic">
                "{t('আমাদের সাথে কাজ করা মানে কোনো এজেন্সি নয়, বরং আপনার ব্যবসার সত্যিকারের ডিজিটাল গ্রোথ পার্টনার পাওয়া।', 'Working with us means not just hiring an agency, but getting a true digital growth partner for your business.')}"
              </p>
              <span className="text-[11px] text-gray-500 block font-semibold">— Digital Orvexa Strategy Team</span>
            </div>
          </div>

          {/* Right Column: Rounded Agency Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#E6ECF5] bg-gradient-to-tr from-[#080B24] to-[#2B3CF2] p-8 text-white space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#F5C451]">Agency Vision 2026</span>
                <Sparkles className="w-5 h-5 text-[#EC246B]" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold">{t('[placeholder: টিম/এজেন্সি ভিজ্যুয়াল]', '[placeholder: Team / Agency Visual]')}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  {t(
                    'আমাদের দক্ষ মার্কেটার, ডিজাইনার ও ডেভেলপার টিম একত্রিত হয়ে আপনার প্রজেক্টকে সফলতার পথে এগিয়ে নেয়।',
                    'Our skilled team of marketers, designers, and developers unite to drive your project towards success.'
                  )}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-300">
                <span>{t('১৫+ এক্সপার্ট মেম্বার', '15+ Expert Members')}</span>
                <span className="text-[#16A34A] font-bold">● Active in Dhaka</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. 4-CARD CORE VALUES ROW */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('আমাদের মূল্যবোধ', 'Our Core Values')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('যা আমাদের অনন্য করে তোলে', 'What Makes Us Unique')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1: Dark Navy Featured Card (#0E1438) */}
          <div className="bg-[#0E1438] text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="bg-[#F5C451]/20 text-[#F5C451] px-3 py-1 rounded-full text-xs font-bold inline-block">
                {t('আমাদের উদ্দেশ্য', 'Our Purpose')}
              </span>
              <h3 className="text-xl font-bold">
                {t('উদ্যোক্তাদের আত্মবিশ্বাস ও সেলস বৃদ্ধি', 'Boosting Entrepreneur Confidence & Sales')}
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed">
                {t(
                  'প্রতিটি উদ্যোক্তার সফলতাই আমাদের মূল অনুপ্রেরণা। সঠিক ডিজিটাল ফানেল দিয়ে সেলস বাড়িয়ে দেওয়া আমাদের ব্রত।',
                  'Every entrepreneur’s success is our primary inspiration. Boosting sales through proper digital funnels is our mission.'
                )}
              </p>
            </div>
            <div>
              <button
                onClick={onOpenConsultation}
                className="w-full bg-[#EC246B] hover:bg-[#d41e5d] text-white py-3 rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
              >
                <span>{t('ফ্রি কনসালটেশন →', 'Free Consultation →')}</span>
              </button>
            </div>
          </div>

          {/* Cards 2-4: White Cards */}
          {[
            {
              title: { bn: 'এক টিমে সব ক্রিয়েটিভ সমাধান', en: 'All Creative Solutions in One Team' },
              desc: { bn: 'গ্রাফিক ডিজাইন, ভিডিও রিলস, অ্যাডস এবং এসইও—সবকিছু এক ছাদের নিচে।', en: 'Graphic design, video reels, ads, and SEO—everything under one roof.' }
            },
            {
              title: { bn: 'ডেটা ও ক্রিয়েটিভিটির সমন্বয়', en: 'Blend of Data & Creativity' },
              desc: { bn: 'নান্দনিক ডিজাইনের পাশাপাশি সঠিক পিক্সেল ডাটা ও অ্যানালিটিক্স ব্যবহার করি।', en: 'Combining aesthetic design with accurate pixel data and analytics.' }
            },
            {
              title: { bn: 'রেসপন্সিভ WhatsApp সাপোর্ট', en: 'Responsive WhatsApp Support' },
              desc: { bn: 'যেকোনো প্রয়োজনে দ্রুত যোগাযোগের জন্য রয়েছে ডেডিকেটেড হোয়াটসঅ্যাপ চ্যানেল।', en: 'Dedicated WhatsApp channel for fast communication whenever needed.' }
            },
          ].map((card, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center font-extrabold text-sm">
                  0{idx + 2}
                </div>
                <h3 className="font-bold text-lg text-[#080B24]">
                  {t(card.title.bn, card.title.en)}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {t(card.desc.bn, card.desc.en)}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E6ECF5] text-xs font-bold text-[#2B3CF2]">
                {t('প্রফেশনাল এক্সিকিউশন', 'Professional Execution')}
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* 5. 3-CARD AGENCY PILLARS ("শেখা, তৈরি করা ও ব্র্যান্ড বড় করা") */}
      <section className="bg-[#EEF2FF]/60 py-20 border-y border-[#E6ECF5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
              {t('এজেন্সি পিলার্স', 'Agency Pillars')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              {t('শেখা, তৈরি করা ও ব্র্যান্ড বড় করা', 'Learn, Create & Scale Brands')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: { bn: '১. স্ট্র্যাটেজি ও রিসার্চ', en: '1. Strategy & Research' },
                desc: { bn: 'বাজার বিশ্লেষণ ও সঠিক কাস্টমার পারসোভ নির্ধারণ।', en: 'Market analysis and precise customer persona definition.' },
                bullets: { bn: ['কম্পিটিটর অডিট', 'পিক্সেল ও ডেটা ম্যাপিং', 'গ্রোথ রোডম্যাপ'], en: ['Competitor audit', 'Pixel & data mapping', 'Growth roadmap'] }
              },
              {
                title: { bn: '২. ক্রিয়েটিভ প্রোডাকশন', en: '2. Creative Production' },
                desc: { bn: 'হাই-সিটিয়েআর অ্যাড ক্রিয়েটিভ ও ভাইরাল রিলস তৈরি।', en: 'Creating high-CTR ad creatives and viral reels.' },
                bullets: { bn: ['ভিডিও রিলস এডিটিং', 'গ্রাফিক ব্যানার ডিজাইন', 'কপিরাইটিং'], en: ['Video reels editing', 'Graphic banner design', 'Copywriting'] },
              },
              {
                title: { bn: '৩. গ্রোথ স্কেলিং', en: '3. Growth Scaling' },
                desc: { bn: 'অ্যাড বাজেট স্কেল করে সেলস ও আরওয়াস বৃদ্ধি।', en: 'Scaling ad budgets to increase sales & ROAS.' },
                bullets: { bn: ['ফেসবুক ও গুগল অ্যাডস', 'রিটার্গেটিং ফানেল', 'সাপ্তাহিক অপ্টিমাইজেশন'], en: ['Facebook & Google ads', 'Retargeting funnel', 'Weekly optimization'] },
              },
            ].map((pillar, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-[#080B24]">{t(pillar.title.bn, pillar.title.en)}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{t(pillar.desc.bn, pillar.desc.en)}</p>
                </div>
                <div className="space-y-2 pt-2 border-t border-[#E6ECF5]">
                  {pillar.bullets.bn.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-center space-x-2 text-xs font-semibold text-[#080B24]">
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                      <span>{t(b, pillar.bullets.en[bIdx])}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Summary Strip */}
          <div className="bg-white rounded-2xl p-6 border border-[#E6ECF5] shadow-xs text-center text-xs font-bold text-[#080B24]">
            {t('✓ শতভাগ স্বচ্ছতা এবং প্রফেশনাল এক্সিকিউশন নিশ্চিত করা হয়।', '✓ 100% transparency and professional execution guaranteed.')}
          </div>
        </div>
      </section>

      {/* 6. OPTIONAL TEAM SECTION (Controlled by site_settings.showTeam toggle from Admin) */}
      {siteSettings.showTeam && (
        <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EC246B] bg-[#EC246B]/10 px-3.5 py-1.5 rounded-full">
              {t('আমাদের টিম', 'Our Expert Team')}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
              {t('ডিজিটাল ওরভেসা এক্সপার্ট টিম', 'Digital Orvexa Expert Team')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: '[placeholder: সিনিয়র মিডিয়া বাইয়ার]',
                role: { bn: 'লিড মিডিয়া বাইয়ার ও স্ট্র্যাটেজিস্ট', en: 'Lead Media Buyer & Strategist' },
                skills: ['Meta Ads', 'Google Ads', 'ROAS Optimization']
              },
              {
                name: '[placeholder: ক্রিয়েটিভ লিড ডিজাইনার]',
                role: { bn: 'সিনিয়র গ্রাফিক ও ভিডিও এডিটর', en: 'Senior Graphic & Video Editor' },
                skills: ['Motion Graphics', 'Reels Editing', 'Brand Identity']
              },
              {
                name: '[placeholder: এসইও ও গ্রোথ ম্যানেজার]',
                role: { bn: 'এসইও স্পেশালিস্ট ও ফানেল মার্কেটার', en: 'SEO Specialist & Funnel Marketer' },
                skills: ['Technical SEO', 'Shopify Funnels', 'CRM Automation']
              },
            ].map((member, mIdx) => (
              <div key={mIdx} className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-4 text-center">
                <div className="w-20 h-20 rounded-full bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center mx-auto text-xl font-extrabold shadow-inner">
                  👤
                </div>
                <h3 className="font-bold text-base text-[#080B24]">{t(member.name, member.name)}</h3>
                <p className="text-xs text-[#2B3CF2] font-semibold">{t(member.role.bn, member.role.en)}</p>
                <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                  {member.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="bg-[#F6F8FC] text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#E6ECF5]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. CLIENT STORIES ([placeholder] reviews) */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
            {t('ক্লায়েন্ট রিভিউ', 'Client Testimonials')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('আমাদের সম্পর্কে উদ্যোক্তাদের মতামত', 'What Entrepreneurs Say About Us')}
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
      </section>

    </div>
  );
};
