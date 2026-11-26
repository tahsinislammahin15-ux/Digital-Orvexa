import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, Mail, Facebook, Send, CheckCircle, Sparkles, 
  Copy, Check, ExternalLink, ChevronDown, ChevronUp, ShieldCheck, Zap 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices } from '../data/agencyData';
import { Inquiry } from '../types';

export const ContactPage: React.FC = () => {
  const { t, tStr, siteSettings, buildWhatsAppUrl, addInquiry } = useLanguage();

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(coreServices[0].id);
  const [message, setMessage] = useState('');
  
  const [submittedInquiry, setSubmittedInquiry] = useState<Inquiry | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopy = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) {
      alert(tStr('দয়া করে নাম, ফোন নম্বর, ইমেইল এবং প্রজেক্টের বিবরণ পূরণ করুন।', 'Please fill in name, phone number, email, and project details.'));
      return;
    }

    const created = addInquiry({
      name,
      businessName,
      phone,
      email,
      serviceId,
      message,
    });
    setSubmittedInquiry(created);
  };

  const faqs = [
    {
      q: { 
        bn: 'মেসেজ পাঠানোর কতক্ষণের মধ্যে আপনাদের টিম যোগাযোগ করে?', 
        en: 'How quickly does your team respond after sending a message?' 
      },
      a: { 
        bn: 'আমরা সাধারণত হোয়াটসঅ্যাপ ও ইমেইলের মাধ্যমে ৩০ মিনিট থেকে সর্বোচ্চ ২ ঘণ্টার মধ্যে (কাজের সময়ে) রেসপন্স করে থাকি।', 
        en: 'We typically respond via WhatsApp and email within 30 minutes to a maximum of 2 hours during business hours.' 
      }
    },
    {
      q: { 
        bn: 'অর্ডার কনফার্ম করার পর কাজ শুরু হতে কতদিন সময় লাগে?', 
        en: 'How long does onboarding take after confirming an order?' 
      },
      a: { 
        bn: 'প্যাকেজ বা সার্ভিস কনফার্ম করার ২৪ ঘণ্টার মধ্যে আমাদের এক্সপার্ট টিম আপনার সাথে কিক-অফ মিটিং করে স্ট্র্যাটেজি দাঁড় করিয়ে কাজ শুরু করে দেয়।', 
        en: 'Within 24 hours of confirming your package or service, our expert team conducts a kick-off meeting and initiates strategy execution.' 
      }
    },
    {
      q: { 
        bn: 'আমার ব্যবসার ধরণ অনুযায়ী কি কাস্টম প্যাকেজ নেওয়া সম্ভব?', 
        en: 'Can I get a custom package tailored to my business?' 
      },
      a: { 
        bn: 'অবশ্যই! আপনি আমাদের প্যাকেজ পেজে গিয়ে কাস্টম প্যাকেজ বিল্ডার ব্যবহার করতে পারেন অথবা সরাসরি হোয়াটসঅ্যাপে আমাদের সাথে কথা বলে নিজের পছন্দমতো প্যাকেজ বানিয়ে নিতে পারেন।', 
        en: 'Absolutely! You can use our Custom Package Builder on the packages page or chat directly with us on WhatsApp to craft a custom quote.' 
      }
    },
    {
      q: { 
        bn: 'পেমেন্ট কীভাবে সম্পন্ন করতে হয়?', 
        en: 'How are payments processed?' 
      },
      a: { 
        bn: 'আমরা বিকাশ, নগদ, ব্যাংক ট্রান্সফার এবং অনলাইন গেটওয়ের মাধ্যমে নিরাপদ পেমেন্ট গ্রহণ করে থাকি।', 
        en: 'We accept secure payments via bKash, Nagad, bank transfer, and online payment gateways.' 
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6F8FC] pb-24">
      
      {/* 1. Dark Navy Hero (#080B24) */}
      <section className="bg-[#080B24] text-white pt-12 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2B3CF2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <Link to="/" className="hover:text-white transition-colors">
                {t('হোম', 'Home')}
              </Link>
              <span>&gt;</span>
              <span className="text-[#F5C451] font-semibold">{t('যোগাযোগ', 'Contact')}</span>
            </div>

            <div className="space-y-4">
              <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#F5C451] bg-[#F5C451]/10 px-3.5 py-1.5 rounded-full border border-[#F5C451]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('২৪/৭ যোগাযোগ সাপোর্ট', '24/7 Communication Support')}</span>
              </span>

              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                {t('আমাদের সাথে', 'Get in')} <span className="text-[#F5C451]">{t('যোগাযোগ করুন', 'Touch With Us')}</span>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
                {t(
                  'আপনার ব্র্যান্ডের সোশ্যাল মিডিয়া গ্রোথ বা ক্যাম্পেইন নিয়ে কথা বলুন আমাদের এক্সপার্ট টিমের সাথে।',
                  'Speak with our expert team about your brand social media growth or ad campaigns.'
                )}
              </p>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি যোগাযোগ করতে চাই।', 'Hello Digital Orvexa, I want to connect.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-4 rounded-full font-bold text-xs shadow-xl transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('WhatsApp-এ মেসেজ দিন', 'Message on WhatsApp')}</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Stacked Dark Translucent Glass Cards (WhatsApp, Facebook, Email ONLY) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Card 1: WhatsApp */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center justify-between shadow-lg hover:border-[#16A34A]/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#16A34A]/20 flex items-center justify-center text-[#16A34A]">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-gray-400 font-medium block">WhatsApp Chat</span>
                  <span className="text-sm font-bold text-white">{siteSettings.whatsappNumber}</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি যোগাযোগ করতে চাই।', 'Hello Digital Orvexa, I want to connect.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#16A34A] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#15803D] transition-colors"
              >
                {t('চ্যাট করুন', 'Chat Now')}
              </a>
            </div>

            {/* Card 2: Facebook Page */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center justify-between shadow-lg hover:border-[#2B3CF2]/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#2B3CF2]/20 flex items-center justify-center text-[#2B3CF2]">
                  <Facebook className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-gray-400 font-medium block">{t('ফেসবুক পেজ', 'Facebook Page')}</span>
                  <span className="text-sm font-bold text-white">Digital Orvexa</span>
                </div>
              </div>
              <a
                href={siteSettings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2B3CF2] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#1E2EDB] transition-colors"
              >
                {t('ভিজিট করুন', 'Visit Page')}
              </a>
            </div>

            {/* Card 3: Email */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex items-center justify-between shadow-lg hover:border-[#EC246B]/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#EC246B]/20 flex items-center justify-center text-[#EC246B]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-gray-400 font-medium block">{t('অফিসিয়াল ইমেইল', 'Official Email')}</span>
                  <span className="text-sm font-bold text-white">{siteSettings.email}</span>
                </div>
              </div>
              <a
                href={`mailto:${siteSettings.email}`}
                className="bg-[#EC246B] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#d61d5e] transition-colors"
              >
                {t('ইমেইল পাঠান', 'Send Email')}
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Main 2-Column Contact Card Container */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 -mt-10 relative z-20 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Dark Navy Card (#0E1438) */}
          <div className="lg:col-span-5 bg-[#0E1438] text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden space-y-8">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#EC246B]/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-3 relative z-10">
              <span className="text-xs text-[#F5C451] uppercase tracking-wider font-bold">
                {t('সরাসরি যোগাযোগ', 'Direct Connect')}
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {t('WhatsApp, ফেসবুক ও ইমেইল', 'WhatsApp, Facebook & Email')}
              </h3>
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                {t(
                  'যেকোনো প্রয়োজনে আমাদের অফিসিয়াল চ্যানেলগুলোতে সরাসরি যোগাযোগ করতে নিচের বাটনগুলো ব্যবহার করুন।',
                  'Use the buttons below to directly connect with us on our official channels for any inquiry.'
                )}
              </p>
            </div>

            {/* 3 Sleek Dark Inner Rows */}
            <div className="space-y-4 relative z-10">
              
              {/* Row 1: WhatsApp */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#16A34A]/20 flex items-center justify-center text-[#16A34A]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-400">WhatsApp</div>
                    <div className="text-xs font-bold text-white">{siteSettings.whatsappNumber}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(siteSettings.whatsappNumber, 'whatsapp')}
                    className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 transition-colors"
                  >
                    {copiedField === 'whatsapp' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedField === 'whatsapp' ? t('কপি হয়েছে', 'Copied') : t('কপি', 'Copy')}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো ডিজিটাল ওরভেসা, আমি যোগাযোগ করতে চাই।', 'Hello Digital Orvexa, I want to connect.'))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#16A34A] hover:bg-[#15803D] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
                  >
                    {t('চ্যাট', 'Chat')}
                  </a>
                </div>
              </div>

              {/* Row 2: Facebook */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2B3CF2]/20 flex items-center justify-center text-[#2B3CF2]">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-400">{t('ফেসবুক পেজ', 'Facebook Page')}</div>
                    <div className="text-xs font-bold text-white">Digital Orvexa</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(siteSettings.facebookUrl, 'facebook')}
                    className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 transition-colors"
                  >
                    {copiedField === 'facebook' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedField === 'facebook' ? t('কপি', 'Copied') : t('কপি', 'Copy')}</span>
                  </button>
                  <a
                    href={siteSettings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
                  >
                    {t('ভিজিট', 'Visit')}
                  </a>
                </div>
              </div>

              {/* Row 3: Email */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EC246B]/20 flex items-center justify-center text-[#EC246B]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-gray-400">{t('ইমেইল', 'Email')}</div>
                    <div className="text-xs font-bold text-white truncate max-w-[150px]">{siteSettings.email}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCopy(siteSettings.email, 'email')}
                    className="bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 transition-colors"
                  >
                    {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedField === 'email' ? t('কপি', 'Copied') : t('কপি', 'Copy')}</span>
                  </button>
                  <a
                    href={`mailto:${siteSettings.email}`}
                    className="bg-[#EC246B] hover:bg-[#d61d5e] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
                  >
                    {t('পাঠান', 'Send')}
                  </a>
                </div>
              </div>

            </div>

            {/* Bottom Social Icon Row (ONLY Facebook & WhatsApp icons) */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between relative z-10">
              <span className="text-xs text-gray-400 font-medium">
                {t('অফিসিয়াল সোশ্যাল হ্যান্ডেল', 'Official Social Handles')}
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr('হ্যালো!', 'Hello!'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#16A34A]/20 hover:bg-[#16A34A] text-[#16A34A] hover:text-white flex items-center justify-center transition-all shadow-md"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
                <a
                  href={siteSettings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#2B3CF2]/20 hover:bg-[#2B3CF2] text-[#2B3CF2] hover:text-white flex items-center justify-center transition-all shadow-md"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right White Inquiry Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-12 border border-[#E6ECF5] shadow-xl">
            {submittedInquiry ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-20 h-20 bg-green-50 text-[#16A34A] rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1 rounded-full">
                    {submittedInquiry.refCode}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-[#080B24]">
                    {t('আপনার বার্তা সফলভাবে জমা হয়েছে!', 'Your Message Has Been Submitted!')}
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
                    {t(
                      'ধন্যবাদ! আপনার ইনকোয়ারি কোড হলো: ',
                      'Thank you! Your inquiry reference code is: '
                    )}
                    <span className="font-bold text-[#080B24]">{submittedInquiry.refCode}</span>। 
                    {t(' আমাদের এক্সপার্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।', ' Our expert team will contact you shortly.')}
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={buildWhatsAppUrl(
                      siteSettings.whatsappNumber,
                      tStr(
                        `হ্যালো ডিজিটাল ওরভেসা, আমার ইনকোয়ারি রেফারেন্স কোড হলো ${submittedInquiry.refCode} (${submittedInquiry.name} - ${submittedInquiry.phone})। আমি সেবা নিতে চাই।`,
                        `Hello Digital Orvexa, my inquiry reference code is ${submittedInquiry.refCode} (${submittedInquiry.name} - ${submittedInquiry.phone}). I would like to proceed.`
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white px-8 py-4 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t('এই তথ্যসহ WhatsApp-এ চ্যাট শুরু করুন', 'Start WhatsApp Chat with Details')}</span>
                  </a>

                  <button
                    onClick={() => setSubmittedInquiry(null)}
                    className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-4 rounded-full font-bold text-xs transition-all"
                  >
                    {t('নতুন মেসেজ পাঠান', 'Send New Message')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#2B3CF2] uppercase tracking-wider">
                    {t('ইনকোয়ারি ফর্ম', 'Inquiry Form')}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#080B24]">
                    {t('আমাদের মেসেজ পাঠান', 'Send Us a Message')}
                  </h3>
                  <p className="text-gray-500 text-xs">
                    {t('আপনার প্রজেক্ট বা ব্র্যান্ডের তথ্য দিন, আমরা দ্রুত রেসপন্স করব।', 'Provide your project or brand details and we will respond promptly.')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-2">
                      {t('আপনার নাম *', 'Your Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder={tStr('যেমন: তানভীর আহমেদ', 'e.g., Tanvir Ahmed')}
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-2">
                      {t('ব্যবসা বা পেজের নাম (ঐচ্ছিক)', 'Business / Page Name (Optional)')}
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={e => setBusinessName(e.target.value)}
                      placeholder={tStr('যেমন: জাইরা ফ্যাশন', 'e.g., Zayra Fashion')}
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-2">
                      {t('ইমেইল অ্যাড্রেস *', 'Email Address *')}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="hello@business.com"
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#080B24] mb-2">
                      {t('WhatsApp নম্বর *', 'WhatsApp Number *')}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+88017XXXXXXXX"
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-2">
                    {t('কোন সেবাটি প্রয়োজন?', 'Service Interested In')}
                  </label>
                  <select
                    value={serviceId}
                    onChange={e => setServiceId(e.target.value)}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  >
                    {coreServices.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        {tStr(srv.title.bn, srv.title.en)}
                      </option>
                    ))}
                    <option value="custom-package">
                      {tStr('কাস্টম প্যাকেজ ও ফুল গ্রোথ সলিউশন', 'Custom Package & Full Growth Solution')}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-2">
                    {t('প্রজেক্ট বা ব্যবসার বিবরণ *', 'Project Details *')}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder={tStr('আপনার বর্তমান সমস্যা বা ব্যবসার লক্ষ্য লিখুন...', 'Write your current challenges or business goals...')}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-4 rounded-full font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('মেসেজ পাঠান', 'Send Message')}</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* 3. Contact FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-8 pt-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-[#2B3CF2] uppercase tracking-wider bg-[#EEF2FF] px-3.5 py-1 rounded-full">
              {t('সাধারণ জিজ্ঞাসা', 'Frequently Asked Questions')}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#080B24]">
              {t('যোগাযোগ ও সার্ভিস সংক্রান্ত প্রশ্ন', 'Contact & Service FAQs')}
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#E6ECF5] shadow-sm overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between font-bold text-sm md:text-base text-[#080B24] hover:bg-gray-50 transition-colors"
                  >
                    <span>{t(faq.q.bn, faq.q.en)}</span>
                    <div className="w-8 h-8 rounded-full bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center flex-shrink-0 ml-4">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-gray-600 text-xs md:text-sm leading-relaxed border-t border-[#E6ECF5] pt-4">
                      {t(faq.a.bn, faq.a.en)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
