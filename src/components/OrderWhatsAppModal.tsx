import React, { useState, useEffect } from 'react';
import { MessageSquare, X, CheckCircle2, Sparkles, Send, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface OrderWhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemTitle: string;
  itemPrice?: string;
  itemType?: 'package' | 'custom' | 'portfolio' | 'service';
}

export const OrderWhatsAppModal: React.FC<OrderWhatsAppModalProps> = ({
  isOpen,
  onClose,
  itemTitle,
  itemPrice,
  itemType = 'package'
}) => {
  const { t, tStr, siteSettings, buildWhatsAppUrl, addInquiry, currentUser } = useLanguage();

  const [name, setName] = useState(currentUser?.name || '');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [note, setNote] = useState('');
  const [successRefCode, setSuccessRefCode] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
    }
  }, [currentUser]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !whatsapp) {
      alert(tStr('দয়া করে নাম ও WhatsApp নম্বর দিন।', 'Please provide your name and WhatsApp number.'));
      return;
    }

    const refCode = 'ORV-2026-' + Math.floor(1000 + Math.random() * 9000);

    addInquiry({
      name,
      businessName,
      phone: whatsapp,
      email: currentUser?.email || 'guest@digitalorvexa.com',
      serviceId: itemTitle,
      budget: itemPrice || 'Standard',
      message: `Order/Quote Request for: ${itemTitle}. Price: ${itemPrice || 'N/A'}. Note: ${note}`,
    });

    setSuccessRefCode(refCode);

    const whatsappMsg = tStr(
      `হ্যালো ডিজিটাল ওরভেসা!\nআমি অর্ডার করতে চাই বা কোটেশন চাচ্ছি।\nরেফারেন্স কোড: ${refCode}\nআইটেম: ${itemTitle} (${itemPrice || ''})\nনাম: ${name}\nব্যবসা: ${businessName || 'N/A'}\nনোট: ${note || 'N/A'}`,
      `Hello Digital Orvexa!\nI want to order or request a quote.\nReference Code: ${refCode}\nItem: ${itemTitle} (${itemPrice || ''})\nName: ${name}\nBusiness: ${businessName || 'N/A'}\nNote: ${note || 'N/A'}`
    );

    setTimeout(() => {
      window.open(buildWhatsAppUrl(siteSettings.whatsappNumber, whatsappMsg), '_blank');
    }, 800);
  };

  const handleQuickWhatsApp = () => {
    const refCode = 'ORV-2026-' + Math.floor(1000 + Math.random() * 9000);
    const whatsappMsg = tStr(
      `হ্যালো ডিজিটাল ওরভেসা!\nআমি সরাসরি যোগাযোগ করতে চাই।\nরেফারেন্স: ${refCode}\nআইটেম: ${itemTitle} (${itemPrice || ''})`,
      `Hello Digital Orvexa!\nI want to connect directly.\nReference: ${refCode}\nItem: ${itemTitle} (${itemPrice || ''})`
    );
    window.open(buildWhatsAppUrl(siteSettings.whatsappNumber, whatsappMsg), '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8 space-y-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#16A34A]/10 rounded-full blur-2xl"></div>

        {/* Header */}
        <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4 relative z-10">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#16A34A] uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">
              {t('WhatsApp-ফার্স্ট অর্ডার ও কোটেশন', 'WhatsApp-First Order & Quote')}
            </span>
            <h3 className="text-xl font-extrabold text-[#080B24] tracking-tight">
              {t('WhatsApp-এ অর্ডার কনফার্ম করুন', 'Confirm Order on WhatsApp')}
            </h3>
          </div>
          <button 
            onClick={() => { setSuccessRefCode(null); onClose(); }} 
            className="w-9 h-9 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successRefCode ? (
          <div className="text-center py-8 space-y-6 relative z-10">
            <div className="w-16 h-16 bg-green-50 text-[#16A34A] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-extrabold text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1 rounded-full font-english">
                {successRefCode}
              </span>
              <h4 className="text-xl font-extrabold text-[#080B24]">
                {t('অর্ডার রেকর্ড সংরক্ষিত হয়েছে!', 'Order Record Saved Successfully!')}
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed max-w-sm mx-auto">
                {t(
                  'আপনার হোয়াটসঅ্যাপে অর্ডার মেসেজ ওপেন হচ্ছে। ক্লায়েন্ট ড্যাশবোর্ডেও এটি ট্র্যাক করতে পারবেন।',
                  'Your WhatsApp message is opening. You can also track this in your Client Account dashboard.'
                )}
              </p>
            </div>
            <button
              onClick={() => { setSuccessRefCode(null); onClose(); }}
              className="bg-[#2B3CF2] text-white px-8 py-3 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
            >
              {t('বন্ধ করুন', 'Close Window')}
            </button>
          </div>
        ) : (
          <div className="space-y-6 relative z-10">
            
            {/* Item Summary Card */}
            <div className="bg-[#F6F8FC] p-4 rounded-2xl border border-[#E6ECF5] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase">{t('সিলেক্টেড প্যাকেজ / সার্ভিস', 'Selected Package / Service')}</span>
                <h4 className="font-extrabold text-sm text-[#080B24]">{itemTitle}</h4>
              </div>
              {itemPrice && (
                <span className="text-xs font-extrabold text-[#2B3CF2] font-english bg-white px-3 py-1 rounded-xl shadow-xs">
                  {itemPrice}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#080B24] mb-1">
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
                  <label className="block font-bold text-[#080B24] mb-1">
                    {t('WhatsApp নম্বর *', 'WhatsApp Number *')}
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={e => setWhatsapp(e.target.value)}
                    placeholder="+88017XXXXXXXX"
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#080B24] mb-1">
                  {t('ব্যবসা বা পেজের নাম (ঐচ্ছিক)', 'Business / Page Name (Optional)')}
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  placeholder={tStr('যেমন: জাইরা কাউচার', 'e.g., Zayra Couture')}
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#080B24] mb-1">
                  {t('অতিরিক্ত নোট বা রিকোয়ারমেন্ট', 'Additional Note or Requirement')}
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder={tStr('আপনার বিশেষ কোনো চাহিদা থাকলে লিখুন...', 'Write any special instructions...')}
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full sm:flex-1 bg-[#16A34A] hover:bg-[#15803D] text-white py-4 rounded-2xl font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('অর্ডার সাবমিট করুন ও WhatsApp খুলুন', 'Submit Order & Open WhatsApp')}</span>
                </button>

                <button
                  type="button"
                  onClick={handleQuickWhatsApp}
                  className="w-full sm:w-auto bg-[#EEF2FF] hover:bg-[#e0e7ff] text-[#2B3CF2] px-6 py-4 rounded-2xl font-bold text-xs transition-all flex items-center justify-center space-x-1"
                >
                  <span>{t('সরাসরি WhatsApp', 'Direct WhatsApp')}</span>
                </button>
              </div>
            </form>

          </div>
        )}

      </div>
    </div>
  );
};
