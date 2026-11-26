import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, Bookmark, FileText, PhoneCall, LogOut, CheckCircle2, 
  Clock, User, ShieldCheck, ExternalLink, Trash2, MessageSquare, Globe 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pricingPackages, coreServices } from '../data/agencyData';

export const AccountDashboard: React.FC = () => {
  const { 
    t, tStr, lang, setLang, currentUser, logout, 
    inquiries, savedPackages, toggleSavePackage, siteSettings, buildWhatsAppUrl 
  } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'profile' | 'inquiries' | 'packages'>('profile');

  // If not logged in, redirect to auth
  useEffect(() => {
    if (!currentUser) {
      navigate('/auth', { replace: true });
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return null;
  }

  // Filter inquiries for this user
  const userInquiries = inquiries.filter(i => i.userId === currentUser.id);

  // Saved packages
  const savedPkgsList = pricingPackages.filter(p => savedPackages.includes(p.id));

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
        
        {/* Header Profile Summary */}
        <div className="bg-[#080B24] text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2B3CF2]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex items-center space-x-5 relative z-10">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-[#2B3CF2] to-[#EC246B] text-white font-extrabold text-2xl md:text-3xl flex items-center justify-center shadow-xl">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5C451] bg-[#F5C451]/10 px-3 py-1 rounded-full">
                  {currentUser.role === 'admin' ? t('অ্যাডমিন একাউন্ট', 'Admin Account') : t('ক্লায়েন্ট অ্যাকাউন্ট', 'Client Account')}
                </span>
                {currentUser.role === 'admin' && (
                  <span className="inline-flex items-center space-x-1 bg-red-500/20 text-red-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Admin Privileges</span>
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
                {currentUser.name}
              </h1>
              <p className="text-gray-400 text-xs md:text-sm font-english">
                {currentUser.email} • {t('যোগদান:', 'Joined:')} {currentUser.createdAt}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10">
            {currentUser.role === 'admin' && (
              <Link
                to="/admin"
                className="bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-6 py-3 rounded-full text-xs font-bold shadow-lg transition-all flex items-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t('অ্যাডমিন প্যানেলে যান', 'Go to Admin Panel')}</span>
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="bg-white/10 hover:bg-red-600/30 text-white px-6 py-3 rounded-full text-xs font-bold transition-all flex items-center space-x-2"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('লগআউট', 'Logout')}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white p-2 rounded-2xl border border-[#E6ECF5] shadow-sm flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'profile'
                ? 'bg-[#2B3CF2] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t('প্রোফাইল ওভারভিউ', 'Profile Overview')}
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'inquiries'
                ? 'bg-[#2B3CF2] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t('আমার ইনকোয়ারি ও অর্ডার', 'My Inquiries & Orders')} ({userInquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('packages')}
            className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'packages'
                ? 'bg-[#2B3CF2] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t('সংরক্ষিত কাস্টম প্যাকেজ', 'Saved Custom Packages')} ({savedPkgsList.length})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
              <h3 className="text-lg font-extrabold text-[#080B24] border-b border-[#E6ECF5] pb-4">
                {t('অ্যাকাউন্ট ইনফরমেশন', 'Account Information')}
              </h3>
              <div className="space-y-4 text-xs md:text-sm">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">{t('পুরো নাম', 'Full Name')}</span>
                  <span className="font-bold text-[#080B24]">{currentUser.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">{t('ইমেইল অ্যাড্রেস', 'Email Address')}</span>
                  <span className="font-bold text-[#080B24] font-english">{currentUser.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">{t('অ্যাকাউন্ট রোল', 'Account Role')}</span>
                  <span className="font-bold text-[#2B3CF2] uppercase">{currentUser.role}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-500">{t('নিবন্ধন তারিখ', 'Registration Date')}</span>
                  <span className="font-bold text-[#080B24]">{currentUser.createdAt}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
              <h3 className="text-lg font-extrabold text-[#080B24] border-b border-[#E6ECF5] pb-4 flex items-center space-x-2">
                <Globe className="w-5 h-5 text-[#2B3CF2]" />
                <span>{t('ভাষা পছন্দ ও সেটিংস', 'Language & Preferences')}</span>
              </h3>
              <div className="space-y-4">
                <p className="text-xs text-gray-600">
                  {t('আপনার পছন্দের ভাষা সিলেক্ট করুন:', 'Select your preferred language interface:')}
                </p>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setLang('bn')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                      lang === 'bn' ? 'bg-[#2B3CF2] text-white shadow-md' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    বাংলা (Bangla)
                  </button>
                  <button
                    onClick={() => setLang('en')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                      lang === 'en' ? 'bg-[#2B3CF2] text-white shadow-md' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('আপনার সাবমিট করা ইনকোয়ারি ও অর্ডারসমূহ', 'Your Submitted Inquiries & Orders')} ({userInquiries.length})
              </h3>
              <Link
                to="/contact"
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন ইনকোয়ারি', 'New Inquiry')}
              </Link>
            </div>

            {userInquiries.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#EEF2FF] text-[#2B3CF2] rounded-2xl flex items-center justify-center mx-auto">
                  <FileText className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#080B24]">
                  {t('কোনো ইনকোয়ারি পাওয়া যায়নি', 'No Inquiries Found')}
                </h4>
                <p className="text-gray-500 text-xs">
                  {t('আপনি এখনও কোনো প্রজেক্ট বা সার্ভিসের জন্য ইনকোয়ারি পাঠাননি।', 'You have not submitted any project or service inquiry yet.')}
                </p>
                <Link
                  to="/contact"
                  className="inline-block bg-[#16A34A] text-white px-6 py-3 rounded-full text-xs font-bold shadow-md"
                >
                  {t('যোগাযোগ পেজে যান', 'Go to Contact Page')}
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {userInquiries.map(inq => {
                  const srv = coreServices.find(s => s.id === inq.serviceId);
                  return (
                    <div key={inq.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="bg-[#2B3CF2] text-white text-[11px] font-bold px-3 py-0.5 rounded-full font-english">
                              {inq.refCode || 'DOX-1000'}
                            </span>
                            <span className="text-xs text-gray-500 font-medium">{inq.createdAt}</span>
                          </div>
                          <h4 className="text-lg font-extrabold text-[#080B24]">
                            {srv ? t(srv.title.bn, srv.title.en) : inq.serviceId}
                          </h4>
                        </div>

                        <div className="inline-flex items-center space-x-1.5 bg-[#EEF2FF] text-[#2B3CF2] px-3.5 py-1.5 rounded-full text-xs font-bold">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{inq.status}</span>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border border-[#E6ECF5] text-xs md:text-sm text-gray-700 space-y-2">
                        <div><strong>{t('নাম:', 'Name:')}</strong> {inq.name} ({inq.phone})</div>
                        {inq.businessName && <div><strong>{t('ব্যবসা:', 'Business:')}</strong> {inq.businessName}</div>}
                        <div><strong>{t('বিবরণ:', 'Details:')}</strong> {inq.message}</div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <a
                          href={buildWhatsAppUrl(
                            siteSettings.whatsappNumber,
                            tStr(
                              `হ্যালো ডিজিটাল ওরভেসা, আমার ইনকোয়ারি কোড হলো ${inq.refCode}। আমি এ বিষয়ে আপডেট জানতে চাই।`,
                              `Hello Digital Orvexa, my inquiry ref code is ${inq.refCode}. I would like an update.`
                            )
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#16A34A] hover:bg-[#15803D] text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{t('WhatsApp-এ ফলো-আপ করুন', 'Follow-up on WhatsApp')}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'packages' && (
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('আপনার সংরক্ষিত প্যাকেজসমূহ', 'Your Saved Packages')} ({savedPkgsList.length})
              </h3>
              <Link
                to="/packages"
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('প্যাকেজ ব্রাউজ করুন', 'Browse Packages')}
              </Link>
            </div>

            {savedPkgsList.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#EEF2FF] text-[#2B3CF2] rounded-2xl flex items-center justify-center mx-auto">
                  <Bookmark className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#080B24]">
                  {t('কোনো সংরক্ষিত প্যাকেজ নেই', 'No Saved Packages')}
                </h4>
                <p className="text-gray-500 text-xs">
                  {t('প্যাকেজ পেজ থেকে আপনার পছন্দের প্ল্যানগুলো সেভ করে রাখতে পারেন।', 'You can save your favorite plans from the packages page.')}
                </p>
                <Link
                  to="/packages"
                  className="inline-block bg-[#2B3CF2] text-white px-6 py-3 rounded-full text-xs font-bold shadow-md"
                >
                  {t('প্যাকেজ পেজে যান', 'Go to Packages')}
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedPkgsList.map(pkg => (
                  <div key={pkg.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-base text-[#080B24]">{t(pkg.name.bn, pkg.name.en)}</h4>
                        <span className="text-xs font-extrabold text-[#2B3CF2] font-english bg-white px-3 py-1 rounded-full shadow-xs">{pkg.price}</span>
                      </div>
                      <p className="text-xs text-gray-600">{t(pkg.description.bn, pkg.description.en)}</p>
                    </div>

                    <div className="flex items-center space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <a
                        href={buildWhatsAppUrl(
                          siteSettings.whatsappNumber,
                          tStr(`হ্যালো, আমি ${pkg.name.bn} প্যাকেজটি অর্ডার করতে চাই।`, `Hello, I want to order ${pkg.name.en} package.`)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-[#16A34A] hover:bg-[#15803D] text-white py-3 rounded-xl text-xs font-bold text-center shadow-sm transition-all flex items-center justify-center space-x-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{t('WhatsApp-এ অর্ডার', 'Order on WhatsApp')}</span>
                      </a>

                      <button
                        onClick={() => toggleSavePackage(pkg.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-3 rounded-xl transition-all"
                        title={tStr('রিমুভ করুন', 'Remove')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
