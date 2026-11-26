import React, { useState } from 'react';
import { X, PhoneCall, MessageSquare, CheckCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { coreServices } from '../data/agencyData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { t, tStr, addInquiry, siteSettings, buildWhatsAppUrl } = useLanguage();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(coreServices[0].id);
  const [budget, setBudget] = useState('৳১৫,০০০ - ৳৩০,০০০');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert(tStr('দয়া করে আপনার নাম ও ফোন নম্বর দিন।', 'Please provide your name and phone number.'));
      return;
    }

    addInquiry({
      name,
      phone,
      email: email || 'Not provided',
      serviceId,
      budget,
      message: message || 'Free consultation request',
    });

    setSubmitted(true);
  };

  const handleWhatsAppHandoff = () => {
    const srv = coreServices.find(s => s.id === serviceId);
    const srvName = srv ? tStr(srv.title.bn, srv.title.en) : 'Digital Marketing';
    const text = tStr(
      `হ্যালো ডিজিটাল ওরভেসা!\nআমার নাম: ${name}\nফোন: ${phone}\nসার্ভিস: ${srvName}\nবাজেট: ${budget}\nবার্তা: ${message || 'ফ্রি কনসালটেশন চাই'}`,
      `Hello Digital Orvexa!\nName: ${name}\nPhone: ${phone}\nService: ${srvName}\nBudget: ${budget}\nMessage: ${message || 'Want free consultation'}`
    );
    window.open(buildWhatsAppUrl(siteSettings.whatsappNumber, text), '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#E6ECF5] relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#080B24] to-[#0E1438] p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-400 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#2B3CF2] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F5C451]">
              {t('ডিজিটাল ওরভেসা এক্সপার্ট টিম', 'Digital Orvexa Expert Team')}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">
            {t('ফ্রি কনসালটেশন বুক করুন', 'Book Free Consultation')}
          </h3>
          <p className="text-gray-300 text-xs md:text-sm mt-1">
            {t(
              'আপনার ব্যবসার জন্য সঠিক ডিজিটাল মার্কেটিং স্ট্র্যাটেজি পেতে আমাদের সাথে কথা বলুন।',
              'Speak with us to get the right digital marketing strategy for your business.'
            )}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#EEF2FF] text-[#2B3CF2] rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10 text-[#16A34A]" />
              </div>
              <h4 className="text-xl font-bold text-[#080B24]">
                {t('আপনার রিকোয়েস্ট সফলভাবে জমা হয়েছে!', 'Your Request Has Been Submitted!')}
              </h4>
              <p className="text-gray-600 text-xs md:text-sm max-w-sm mx-auto">
                {t(
                  'আমাদের এক্সপার্ট টিম শীঘ্রই আপনার সাথে ফোনে যোগাযোগ করবে। আপনি চাইলে এখনই হোয়াটসঅ্যাপে সরাসরি কথা বলতে পারেন।',
                  'Our expert team will contact you shortly by phone. You can also chat directly on WhatsApp right now.'
                )}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleWhatsAppHandoff}
                  className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3 px-6 rounded-full font-bold text-xs shadow-md flex items-center justify-center space-x-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('হোয়াটসঅ্যাপে চ্যাট করুন', 'Chat on WhatsApp Now')}</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full bg-[#F6F8FC] hover:bg-gray-200 text-[#080B24] py-3 px-6 rounded-full font-bold text-xs transition-all"
                >
                  {t('বন্ধ করুন', 'Close')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#080B24] mb-1">
                  {t('আপনার নাম *', 'Your Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={tStr('যেমন: তানভীর আহমেদ', 'e.g., Tanvir Ahmed')}
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-1">
                    {t('ফোন নম্বর (WhatsApp) *', 'Phone Number (WhatsApp) *')}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+88017XXXXXXXX"
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-1">
                    {t('ইমেইল অ্যাড্রেস', 'Email Address')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="hello@business.com"
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-1">
                    {t('কোন সেবাটি প্রয়োজন?', 'Select Service')}
                  </label>
                  <select
                    value={serviceId}
                    onChange={e => setServiceId(e.target.value)}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  >
                    {coreServices.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        {tStr(srv.title.bn, srv.title.en)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#080B24] mb-1">
                    {t('মাসিক মার্কেটিং বাজেট', 'Monthly Budget')}
                  </label>
                  <select
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  >
                    <option value="৳১০,০০০ - ৳২০,০০০">৳১০,০০০ - ৳২০,০০০</option>
                    <option value="৳২০,০০০ - ৳৫০,০০০">৳২০,০০০ - ৳৫০,০০০</option>
                    <option value="৳৫০,০০০ - ৳১,০০,০০০">৳৫০,০০০ - ৳১,০০,০০০</option>
                    <option value="৳১,০০,০০০+">৳১,০০,০০০+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#080B24] mb-1">
                  {t('আপনার ব্যবসা বা প্রজেক্ট সম্পর্কে কিছু বলুন', 'Tell us about your business or project')}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={tStr('যেমন: আমাদের একটি অনলাইন শপ আছে, সেলস বাড়াতে চাই...', 'e.g., We run an online clothing shop and want to scale sales...')}
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-2 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="w-full bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white py-3 rounded-full font-bold text-xs shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t('কনসালটেশন রিকোয়েস্ট সাবমিট করুন', 'Submit Consultation Request')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppHandoff}
                  className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3 rounded-full font-bold text-xs shadow-lg flex items-center justify-center space-x-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('বা হোয়াটসঅ্যাপে বলুন', 'Or Direct WhatsApp')}</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
