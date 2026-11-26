import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Shield, FileText, Settings, Users, CheckCircle2, PhoneCall, Trash2, Sparkles, 
  MessageSquare, LayoutDashboard, Briefcase, Package, Image as ImageIcon, BookOpen, 
  Star, Lock, Check, Plus, Edit2, X, AlertTriangle, ExternalLink, RefreshCw 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Inquiry, Service, PackagePlan, PortfolioItem, Review, BlogPost } from '../types';
import { Banner } from '../data/agencyData';

export const AdminDashboard: React.FC = () => {
  const { 
    t, tStr, currentUser, siteSettings, updateSiteSettings,
    inquiries, updateInquiryStatus, updateInquiryNotes, deleteInquiry,
    services, addService, updateService, deleteService,
    packagesList, addPackage, updatePackage, deletePackage,
    bannersList, addBanner, updateBanner, deleteBanner,
    portfolioList, addPortfolio, updatePortfolio, deletePortfolio,
    blogList, addBlog, updateBlog, deleteBlog,
    reviewsList, addReview, updateReview, deleteReview,
    buildWhatsAppUrl
  } = useLanguage();

  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<
    'overview' | 'inquiries' | 'services' | 'packages' | 'banners' | 'portfolio' | 'blog' | 'reviews' | 'settings'
  >('overview');

  // Inquiries filter states
  const [inqStatusFilter, setInqStatusFilter] = useState<string>('all');
  const [selectedInquiryDetail, setSelectedInquiryDetail] = useState<Inquiry | null>(null);

  // Modal / Editor states for CRUD
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingPackage, setEditingPackage] = useState<PackagePlan | null>(null);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  // Settings form local state
  const [settingsForm, setSettingsForm] = useState({
    whatsappNumber: siteSettings.whatsappNumber,
    email: siteSettings.email,
    facebookUrl: siteSettings.facebookUrl,
    showTeam: siteSettings.showTeam ?? true,
    happyClients: siteSettings.stats.happyClients.bn,
    campaignRoi: siteSettings.stats.campaignRoi.bn,
    adSpendManaged: siteSettings.stats.adSpendManaged.bn,
    expertTeam: siteSettings.stats.expertTeam.bn,
  });
  const [settingsSavedMsg, setSettingsSavedMsg] = useState(false);

  // Access Control check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-[85vh] bg-[#F6F8FC] py-20 px-4 flex items-center justify-center">
        <div className="max-w-[500px] w-full bg-white rounded-3xl p-10 border border-[#E6ECF5] shadow-2xl text-center space-y-6">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Shield className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#080B24]">
              {t('অ্যাক্সেসDenied (অনুমোদিত নয়)', 'Access Denied')}
            </h2>
            <p className="text-gray-600 text-xs md:text-sm">
              {t(
                'এই অ্যাডমিন প্যানেলটি কেবল অনুমোদিত অ্যাডমিনদের জন্য। আপনার অ্যাকাউন্টটি ক্লায়েন্ট রোলভুক্ত।',
                'This admin panel is restricted to authorized administrators only. Your account has client privileges.'
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              to="/account"
              className="w-full sm:w-auto bg-[#2B3CF2] text-white px-6 py-3 rounded-full text-xs font-bold shadow-md"
            >
              {t('ক্লায়েন্ট ড্যাশবোর্ডে যান', 'Go to Client Account')}
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto bg-gray-100 text-gray-700 px-6 py-3 rounded-full text-xs font-bold"
            >
              {t('হোমে ফিরে যান', 'Return Home')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Handle settings save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      whatsappNumber: settingsForm.whatsappNumber,
      email: settingsForm.email,
      facebookUrl: settingsForm.facebookUrl,
      showTeam: settingsForm.showTeam,
      stats: {
        happyClients: { bn: settingsForm.happyClients, en: settingsForm.happyClients },
        campaignRoi: { bn: settingsForm.campaignRoi, en: settingsForm.campaignRoi },
        adSpendManaged: { bn: settingsForm.adSpendManaged, en: settingsForm.adSpendManaged },
        expertTeam: { bn: settingsForm.expertTeam, en: settingsForm.expertTeam },
      }
    });
    setSettingsSavedMsg(true);
    setTimeout(() => setSettingsSavedMsg(false), 3000);
  };

  const filteredInquiries = inquiries.filter(i => {
    if (inqStatusFilter === 'all') return true;
    return i.status.toLowerCase() === inqStatusFilter.toLowerCase();
  });

  const newInquiriesCount = inquiries.filter(i => i.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-[#F6F8FC] flex flex-col lg:flex-row">
      
      {/* SIDEBAR NAVIGATION (Dark Navy #080B24) */}
      <aside className="w-full lg:w-72 bg-[#080B24] text-white flex-shrink-0 p-6 flex flex-col justify-between space-y-8 lg:min-h-screen border-r border-white/10">
        <div className="space-y-6">
          <div className="flex items-center space-x-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2B3CF2] to-[#EC246B] flex items-center justify-center text-white shadow-md">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F5C451]">Admin Panel</div>
              <div className="text-base font-extrabold text-white">Digital Orvexa</div>
            </div>
          </div>

          <nav className="space-y-1.5 pt-4 border-t border-white/10 text-xs font-bold">
            <button
              onClick={() => setActiveSection('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'overview' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{t('ড্যাশবোর্ড ওভারভিউ', 'Dashboard Overview')}</span>
            </button>

            <button
              onClick={() => setActiveSection('inquiries')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                activeSection === 'inquiries' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-4 h-4" />
                <span>{t('ইনকোয়ারি ও অর্ডার', 'Inquiries & Orders')}</span>
              </div>
              {newInquiriesCount > 0 && (
                <span className="bg-[#EC246B] text-white px-2 py-0.5 rounded-full text-[10px] font-extrabold">
                  {newInquiriesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveSection('services')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'services' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>{t('সেবা ম্যানেজার (Services)', 'Services Manager')}</span>
            </button>

            <button
              onClick={() => setActiveSection('packages')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'packages' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>{t('প্যাকেজ ও মূল্যতালিকা', 'Packages & Pricing')}</span>
            </button>

            <button
              onClick={() => setActiveSection('banners')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'banners' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('প্রোমোশনাল ব্যানার', 'Promo Banners')}</span>
            </button>

            <button
              onClick={() => setActiveSection('portfolio')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'portfolio' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>{t('পোর্টফোলিও ম্যানেজার', 'Portfolio Manager')}</span>
            </button>

            <button
              onClick={() => setActiveSection('blog')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'blog' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('ব্লগ পোস্ট ম্যানেজার', 'Blog Posts')}</span>
            </button>

            <button
              onClick={() => setActiveSection('reviews')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'reviews' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>{t('ক্লায়েন্ট রিভিউ', 'Client Reviews')}</span>
            </button>

            <button
              onClick={() => setActiveSection('settings')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeSection === 'settings' ? 'bg-[#2B3CF2] text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>{t('সাইট সেটিংস ও সিক্রেট', 'Site Settings & Secrets')}</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 text-xs">
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{t('লাইভ সাইট দেখুন', 'View Live Website')}</span>
          </Link>
        </div>
      </aside>

      {/* MAIN WORKSPACE AREA */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto">
        
        {/* Top Header Bar */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6ECF5] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2B3CF2] bg-[#EEF2FF] px-3.5 py-1.5 rounded-full">
              {t('অ্যাডমিন কন্ট্রোল সেন্টার', 'Admin Control Center')}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#080B24] mt-2">
              {activeSection === 'overview' && t('ড্যাশবোর্ড ওভারভিউ', 'Dashboard Overview')}
              {activeSection === 'inquiries' && t('ইনকোয়ারি ও হোয়াটসঅ্যাপ অর্ডার', 'Inquiries & WhatsApp Orders')}
              {activeSection === 'services' && t('সেবা ম্যানেজার', 'Services Manager')}
              {activeSection === 'packages' && t('প্যাকেজ ও মূল্যতালিকা ম্যানেজার', 'Packages & Pricing Manager')}
              {activeSection === 'banners' && t('প্রোমোশনাল ব্যানার ও অফার', 'Promo Banners & Offers')}
              {activeSection === 'portfolio' && t('পোর্টফোলিও ও কেস স্টাডি ম্যানেজার', 'Portfolio Manager')}
              {activeSection === 'blog' && t('ব্লগ ও ইনসাইটস ম্যানেজার', 'Blog Posts Manager')}
              {activeSection === 'reviews' && t('ক্লায়েন্ট রিভিউ ও টেস্টিমোনিয়াল', 'Client Reviews Manager')}
              {activeSection === 'settings' && t('সাইট সেটিংস ও সিক্রেট কনফিগারেশন', 'Site Settings & Secret Config')}
            </h1>
          </div>

          <div className="flex items-center space-x-3 text-xs font-bold text-gray-600">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span>{t('ব্যাকএন্ড কানেক্টেড', 'Backend Authorized')}</span>
          </div>
        </div>

        {/* 1. DASHBOARD OVERVIEW */}
        {activeSection === 'overview' && (
          <div className="space-y-8">
            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-2">
                <span className="text-xs text-gray-400 font-bold uppercase">{t('মোট ইনকোয়ারি', 'Total Inquiries')}</span>
                <div className="text-3xl font-extrabold text-[#080B24] font-english">{inquiries.length}</div>
                <div className="text-[11px] text-green-600 font-semibold">{t('সবগুলোভেস অ্যাক্টিভ', 'All active records')}</div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-2">
                <span className="text-xs text-gray-400 font-bold uppercase">{t('নতুন ইনকোয়ারি', 'New Inquiries')}</span>
                <div className="text-3xl font-extrabold text-[#EC246B] font-english">{newInquiriesCount}</div>
                <div className="text-[11px] text-gray-500">{t('অপেক্ষমাণ রিকোয়েস্ট', 'Pending response')}</div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-2">
                <span className="text-xs text-gray-400 font-bold uppercase">{t('অ্যাক্টিভ সেবা', 'Active Services')}</span>
                <div className="text-3xl font-extrabold text-[#2B3CF2] font-english">{services.length}</div>
                <div className="text-[11px] text-gray-500">{t('কোর সার্ভিস ক্যাটাগরি', 'Core service categories')}</div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-2">
                <span className="text-xs text-gray-400 font-bold uppercase">{t('প্রকাশিত ব্লগ', 'Published Blog Posts')}</span>
                <div className="text-3xl font-extrabold text-[#080B24] font-english">{blogList.filter(b => b.status === 'published').length}</div>
                <div className="text-[11px] text-gray-500">{t('নলেজ হাব আর্টিকেল', 'Knowledge hub articles')}</div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-2">
                <span className="text-xs text-gray-400 font-bold uppercase">{t('অ্যাক্টিভ ব্যানার', 'Active Banners')}</span>
                <div className="text-3xl font-extrabold text-[#16A34A] font-english">{bannersList.length}</div>
                <div className="text-[11px] text-gray-500">{t('রানিং অফার', 'Running offers')}</div>
              </div>
            </div>

            {/* Recent Incoming Inquiries Table */}
            <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
                <h3 className="text-lg font-extrabold text-[#080B24]">
                  {t('সাম্প্রতিক ইনকোয়ারি ও অর্ডারসমূহ', 'Recent Incoming Inquiries')}
                </h3>
                <button
                  onClick={() => setActiveSection('inquiries')}
                  className="text-xs font-bold text-[#2B3CF2] hover:underline"
                >
                  {t('সবগুলো দেখুন →', 'View All →')}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F6F8FC] text-gray-500 uppercase tracking-wider border-b border-[#E6ECF5]">
                      <th className="p-4">Ref Code</th>
                      <th className="p-4">{t('ক্লায়েন্ট নাম', 'Client Name')}</th>
                      <th className="p-4">WhatsApp</th>
                      <th className="p-4">{t('সেবা / প্যাকেজ', 'Service')}</th>
                      <th className="p-4">{t('তারিখ', 'Date')}</th>
                      <th className="p-4">{t('স্ট্যাটাস', 'Status')}</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6ECF5]">
                    {inquiries.slice(0, 5).map(inq => (
                      <tr key={inq.id} className="hover:bg-[#EEF2FF]/40 transition-colors">
                        <td className="p-4 font-bold text-[#2B3CF2] font-english">{inq.refCode || 'DOX-1000'}</td>
                        <td className="p-4 font-bold text-[#080B24]">{inq.name}</td>
                        <td className="p-4">
                          <a 
                            href={buildWhatsAppUrl(inq.phone, `Hello ${inq.name}, regarding your inquiry #${inq.refCode}`)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#16A34A] font-bold hover:underline inline-flex items-center space-x-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>{inq.phone}</span>
                          </a>
                        </td>
                        <td className="p-4 font-semibold text-gray-700">{inq.serviceId}</td>
                        <td className="p-4 text-gray-500">{inq.createdAt}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                            inq.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {inq.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => { setSelectedInquiryDetail(inq); setActiveSection('inquiries'); }}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-xl font-bold"
                          >
                            {t('ডিটেইলস', 'Details')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. INCOMING INQUIRIES & WHATSAPP ORDERS MANAGER */}
        {activeSection === 'inquiries' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('সকল ইনকোয়ারি ও অর্ডার তালিকা', 'All Inquiries & Orders List')} ({filteredInquiries.length})
              </h3>

              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 font-bold">{t('স্ট্যাটাস ফিল্টার:', 'Status Filter:')}</span>
                <select
                  value={inqStatusFilter}
                  onChange={e => setInqStatusFilter(e.target.value)}
                  className="bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2 text-xs text-[#080B24] font-bold"
                >
                  <option value="all">{t('সব স্ট্যাটাস', 'All Statuses')}</option>
                  <option value="Pending">Pending / New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <p className="text-gray-400 text-xs py-12 text-center">
                {t('কোনো ইনকোয়ারি পাওয়া যায়নি।', 'No inquiries found matching this filter.')}
              </p>
            ) : (
              <div className="space-y-6">
                {filteredInquiries.map(inq => (
                  <div key={inq.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-3">
                          <span className="bg-[#2B3CF2] text-white text-xs font-extrabold px-3 py-0.5 rounded-full font-english">
                            {inq.refCode || 'DOX-1000'}
                          </span>
                          <span className="text-xs text-gray-500">{inq.createdAt}</span>
                          <span className="bg-gray-200 text-gray-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                            {inq.type || 'contact'}
                          </span>
                        </div>
                        <h4 className="text-lg font-extrabold text-[#080B24] pt-1">
                          {inq.name} {inq.businessName && <span className="text-gray-500 text-sm font-normal">({inq.businessName})</span>}
                        </h4>
                      </div>

                      <div className="flex items-center space-x-3">
                        <select
                          value={inq.status}
                          onChange={e => updateInquiryStatus(inq.id, e.target.value as Inquiry['status'])}
                          className="bg-white border border-[#E6ECF5] rounded-xl px-3 py-2 text-xs font-bold text-[#080B24] shadow-xs"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Archived">Archived</option>
                        </select>

                        <button
                          onClick={() => deleteInquiry(inq.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition-all"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-white p-4 rounded-2xl border border-[#E6ECF5] space-y-2">
                        <div><strong>Email:</strong> <span className="font-english">{inq.email}</span></div>
                        <div><strong>WhatsApp:</strong> <span className="font-english text-[#16A34A] font-bold">{inq.phone}</span></div>
                        <div><strong>Service ID:</strong> {inq.serviceId}</div>
                        <div><strong>Budget:</strong> {inq.budget || 'N/A'}</div>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border border-[#E6ECF5] space-y-2">
                        <div><strong>{t('বার্তা:', 'Message:')}</strong></div>
                        <p className="text-gray-600 italic">"{inq.message}"</p>
                      </div>
                    </div>

                    {/* Admin Notes Box */}
                    <div className="bg-white p-4 rounded-2xl border border-[#E6ECF5] space-y-2">
                      <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        {t('অ্যাডমিন নোটস (Internal Notes)', 'Admin Notes (Internal)')}
                      </label>
                      <input
                        type="text"
                        defaultValue={inq.adminNotes || ''}
                        onBlur={e => updateInquiryNotes(inq.id, e.target.value)}
                        placeholder={tStr('নোট লিখুন এবং বাইরে ক্লিক করুন...', 'Write internal note and click outside...')}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2 text-xs text-[#080B24]"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <a
                        href={buildWhatsAppUrl(
                          inq.phone,
                          tStr(
                            `হ্যালো ${inq.name}, ডিজিটাল ওরভেসা থেকে বলছি। আপনার ইনকোয়ারি #${inq.refCode} সম্পর্কে...`,
                            `Hello ${inq.name}, this is from Digital Orvexa regarding your inquiry #${inq.refCode}...`
                          )
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#16A34A] hover:bg-[#15803D] text-white px-6 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{t('WhatsApp-এ রিপ্লাই করুন', 'Reply on WhatsApp')}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. SERVICES MANAGER */}
        {activeSection === 'services' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('সেবা ম্যানেজার (Core Services)', 'Services Manager')} ({services.length})
              </h3>
              <button
                onClick={() => setEditingService({
                  id: 's-' + Date.now(),
                  slug: 'new-service-slug',
                  title: { bn: 'নতুন সেবা', en: 'New Service' },
                  shortDesc: { bn: 'সংক্ষিপ্ত বিবরণ', en: 'Short description' },
                  fullDesc: { bn: 'পূর্ণাঙ্গ বিবরণ', en: 'Full description' },
                  iconName: 'Sparkles',
                  deliverables: { bn: ['ডেলিভারেবল ১'], en: ['Deliverable 1'] },
                  startingPrice: '[placeholder: ৳১০,০০০/mo]',
                  popular: false,
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন সেবা যোগ করুন', 'Add New Service')}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map(srv => (
                <div key={srv.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold text-[#2B3CF2] uppercase tracking-wider font-english">{srv.slug}</span>
                      {srv.popular && (
                        <span className="bg-[#EC246B]/10 text-[#EC246B] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">Popular</span>
                      )}
                    </div>
                    <h4 className="text-lg font-extrabold text-[#080B24]">{t(srv.title.bn, srv.title.en)}</h4>
                    <p className="text-xs text-gray-600 line-clamp-2">{t(srv.shortDesc.bn, srv.shortDesc.en)}</p>
                    <div className="text-xs font-bold text-[#16A34A]">{srv.startingPrice}</div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E6ECF5]">
                    <button
                      onClick={() => setEditingService(srv)}
                      className="bg-white hover:bg-gray-100 text-[#080B24] border border-[#E6ECF5] px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>{t('এডিট', 'Edit')}</span>
                    </button>

                    <button
                      onClick={() => deleteService(srv.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Service Edit Modal */}
            {editingService && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">
                      {t('সেবা এডিট করুন', 'Edit Service')}
                    </h3>
                    <button onClick={() => setEditingService(null)} className="text-gray-400 hover:text-black">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Slug</label>
                      <input
                        type="text"
                        value={editingService.slug}
                        onChange={e => setEditingService({ ...editingService, slug: e.target.value })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5 font-english"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Title (Bangla)</label>
                        <input
                          type="text"
                          value={editingService.title.bn}
                          onChange={e => setEditingService({ ...editingService, title: { ...editingService.title, bn: e.target.value } })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Title (English)</label>
                        <input
                          type="text"
                          value={editingService.title.en}
                          onChange={e => setEditingService({ ...editingService, title: { ...editingService.title, en: e.target.value } })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Short Description (Bangla)</label>
                      <textarea
                        rows={2}
                        value={editingService.shortDesc.bn}
                        onChange={e => setEditingService({ ...editingService, shortDesc: { ...editingService.shortDesc, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Starting Price</label>
                      <input
                        type="text"
                        value={editingService.startingPrice}
                        onChange={e => setEditingService({ ...editingService, startingPrice: e.target.value })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editingService.popular || false}
                        onChange={e => setEditingService({ ...editingService, popular: e.target.checked })}
                        id="popCheck"
                        className="w-4 h-4 text-[#2B3CF2]"
                      />
                      <label htmlFor="popCheck" className="font-bold text-[#080B24]">Mark as Popular Service</label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button
                        onClick={() => setEditingService(null)}
                        className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold"
                      >
                        {t('বাতিল', 'Cancel')}
                      </button>
                      <button
                        onClick={() => {
                          const exists = services.some(s => s.id === editingService.id);
                          if (exists) {
                            updateService(editingService.id, editingService);
                          } else {
                            addService(editingService);
                          }
                          setEditingService(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        {t('সংরক্ষণ করুন', 'Save Changes')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. PACKAGES & PRICING MANAGER */}
        {activeSection === 'packages' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('প্যাকেজ ও মূল্যতালিকা ম্যানেজার', 'Packages & Pricing Manager')} ({packagesList.length})
              </h3>
              <button
                onClick={() => setEditingPackage({
                  id: 'pkg-' + Date.now(),
                  name: { bn: 'নতুন প্যাকেজ', en: 'New Package Plan' },
                  price: '[placeholder: ৳২০,০০০]',
                  period: { bn: '/মাস', en: '/mo' },
                  description: { bn: 'সংক্ষিপ্ত বিবরণ', en: 'Description' },
                  features: { bn: ['ফিচার ১'], en: ['Feature 1'] },
                  popular: false,
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন প্যাকেজ যোগ করুন', 'Add Package Plan')}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packagesList.map(pkg => (
                <div key={pkg.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-base text-[#080B24]">{t(pkg.name.bn, pkg.name.en)}</h4>
                      {pkg.popular && <span className="bg-[#2B3CF2] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">Featured</span>}
                    </div>
                    <div className="text-xl font-extrabold text-[#2B3CF2] font-english">{pkg.price} <span className="text-xs text-gray-500 font-normal">{t(pkg.period.bn, pkg.period.en)}</span></div>
                    <p className="text-xs text-gray-600">{t(pkg.description.bn, pkg.description.en)}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E6ECF5]">
                    <button
                      onClick={() => setEditingPackage(pkg)}
                      className="bg-white hover:bg-gray-100 text-[#080B24] border border-[#E6ECF5] px-4 py-2 rounded-xl text-xs font-bold"
                    >
                      {t('এডিট', 'Edit')}
                    </button>
                    <button
                      onClick={() => deletePackage(pkg.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Package Edit Modal */}
            {editingPackage && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">
                      {t('প্যাকেজ এডিট করুন', 'Edit Package Plan')}
                    </h3>
                    <button onClick={() => setEditingPackage(null)} className="text-gray-400 hover:text-black">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Name (Bangla)</label>
                        <input
                          type="text"
                          value={editingPackage.name.bn}
                          onChange={e => setEditingPackage({ ...editingPackage, name: { ...editingPackage.name, bn: e.target.value } })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Name (English)</label>
                        <input
                          type="text"
                          value={editingPackage.name.en}
                          onChange={e => setEditingPackage({ ...editingPackage, name: { ...editingPackage.name, en: e.target.value } })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Price Label</label>
                        <input
                          type="text"
                          value={editingPackage.price}
                          onChange={e => setEditingPackage({ ...editingPackage, price: e.target.value })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5 font-english"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#080B24] mb-1">Period</label>
                        <input
                          type="text"
                          value={editingPackage.period.en}
                          onChange={e => setEditingPackage({ ...editingPackage, period: { bn: '/মাস', en: e.target.value } })}
                          className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Description (Bangla)</label>
                      <input
                        type="text"
                        value={editingPackage.description.bn}
                        onChange={e => setEditingPackage({ ...editingPackage, description: { ...editingPackage.description, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={editingPackage.popular || false}
                        onChange={e => setEditingPackage({ ...editingPackage, popular: e.target.checked })}
                        id="pkgPop"
                        className="w-4 h-4 text-[#2B3CF2]"
                      />
                      <label htmlFor="pkgPop" className="font-bold text-[#080B24]">Featured Dark Card (সর্বাধিক জনপ্রিয়)</label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button onClick={() => setEditingPackage(null)} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold">
                        {t('বাতিল', 'Cancel')}
                      </button>
                      <button
                        onClick={() => {
                          const exists = packagesList.some(p => p.id === editingPackage.id);
                          if (exists) {
                            updatePackage(editingPackage.id, editingPackage);
                          } else {
                            addPackage(editingPackage);
                          }
                          setEditingPackage(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        {t('সংরক্ষণ করুন', 'Save Changes')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. PROMOTIONAL BANNERS & OFFERS */}
        {activeSection === 'banners' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('প্রোমোশনাল ব্যানার ও অফার', 'Promo Banners & Offers')} ({bannersList.length})
              </h3>
              <button
                onClick={() => setEditingBanner({
                  id: 'banner-' + Date.now(),
                  tag: { bn: 'স্পেশাল অফার', en: 'Special Offer' },
                  title: { bn: 'নতুন অফার শিরোনাম', en: 'New Offer Title' },
                  subtitle: { bn: 'অফারের বিস্তারিত বিবরণ', en: 'Offer subtitle details' },
                  discount: '20% OFF'
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন ব্যানার যোগ করুন', 'Add Banner')}
              </button>
            </div>

            <div className="space-y-4">
              {bannersList.map(b => (
                <div key={b.id} className="bg-[#080B24] text-white p-6 rounded-3xl flex items-center justify-between shadow-lg">
                  <div className="space-y-1">
                    <span className="bg-[#F5C451]/20 text-[#F5C451] text-[10px] font-bold px-3 py-0.5 rounded-full">
                      {t(b.tag.bn, b.tag.en)}
                    </span>
                    <h4 className="text-lg font-extrabold">{t(b.title.bn, b.title.en)}</h4>
                    <p className="text-gray-300 text-xs">{t(b.subtitle.bn, b.subtitle.en)}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setEditingBanner(b)}
                      className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold"
                    >
                      {t('এডিট', 'Edit')}
                    </button>
                    <button
                      onClick={() => deleteBanner(b.id)}
                      className="bg-red-500/20 hover:bg-red-500/40 text-red-300 p-2.5 rounded-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Banner Edit Modal */}
            {editingBanner && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">{t('ব্যানার এডিট করুন', 'Edit Banner')}</h3>
                    <button onClick={() => setEditingBanner(null)} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Tag (Bangla / English)</label>
                      <input
                        type="text"
                        value={editingBanner.tag.bn}
                        onChange={e => setEditingBanner({ ...editingBanner, tag: { bn: e.target.value, en: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Title (Bangla)</label>
                      <input
                        type="text"
                        value={editingBanner.title.bn}
                        onChange={e => setEditingBanner({ ...editingBanner, title: { ...editingBanner.title, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Subtitle (Bangla)</label>
                      <input
                        type="text"
                        value={editingBanner.subtitle.bn}
                        onChange={e => setEditingBanner({ ...editingBanner, subtitle: { ...editingBanner.subtitle, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button onClick={() => setEditingBanner(null)} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold">Cancel</button>
                      <button
                        onClick={() => {
                          const exists = bannersList.some(b => b.id === editingBanner.id);
                          if (exists) {
                            updateBanner(editingBanner.id, editingBanner);
                          } else {
                            addBanner(editingBanner);
                          }
                          setEditingBanner(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. PORTFOLIO MANAGER */}
        {activeSection === 'portfolio' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('পোর্টফোলিও ম্যানেজার', 'Portfolio Manager')} ({portfolioList.length})
              </h3>
              <button
                onClick={() => setEditingPortfolio({
                  id: 'item-' + Date.now(),
                  title: { bn: 'নতুন কেস স্টাডি', en: 'New Case Study' },
                  client: '[placeholder: Client Brand]',
                  category: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' },
                  categoryKey: 'social',
                  metrics: { bn: '[placeholder: ৫এক্স আরওয়াস]', en: '[placeholder: 5x ROAS]' },
                  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                  description: { bn: '[placeholder: অসাধারণ সেলস গ্রোথ।]', en: '[placeholder: Exceptional sales growth.]' },
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন প্রজেক্ট যোগ করুন', 'Add Portfolio Item')}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolioList.map(item => (
                <div key={item.id} className="bg-[#F6F8FC] rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-xs flex flex-col justify-between">
                  <div className="h-40 overflow-hidden relative">
                    <img src={item.image} alt={item.title.en} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-[#2B3CF2] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {t(item.category.bn, item.category.en)}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h4 className="font-extrabold text-sm text-[#080B24]">{t(item.title.bn, item.title.en)}</h4>
                    <div className="text-xs font-bold text-[#16A34A]">{t(item.metrics.bn, item.metrics.en)}</div>
                  </div>
                  <div className="p-4 bg-white border-t border-[#E6ECF5] flex justify-between items-center">
                    <button
                      onClick={() => setEditingPortfolio(item)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-1.5 rounded-xl text-xs font-bold"
                    >
                      {t('এডিট', 'Edit')}
                    </button>
                    <button onClick={() => deletePortfolio(item.id)} className="text-red-600 p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Portfolio Edit Modal */}
            {editingPortfolio && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">{t('পোর্টফোলিও এডিট করুন', 'Edit Portfolio Item')}</h3>
                    <button onClick={() => setEditingPortfolio(null)} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Title (Bangla)</label>
                      <input
                        type="text"
                        value={editingPortfolio.title.bn}
                        onChange={e => setEditingPortfolio({ ...editingPortfolio, title: { ...editingPortfolio.title, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Image URL</label>
                      <input
                        type="text"
                        value={editingPortfolio.image}
                        onChange={e => setEditingPortfolio({ ...editingPortfolio, image: e.target.value })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5 font-english"
                      />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button onClick={() => setEditingPortfolio(null)} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold">Cancel</button>
                      <button
                        onClick={() => {
                          const exists = portfolioList.some(p => p.id === editingPortfolio.id);
                          if (exists) {
                            updatePortfolio(editingPortfolio.id, editingPortfolio);
                          } else {
                            addPortfolio(editingPortfolio);
                          }
                          setEditingPortfolio(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 7. BLOG POSTS MANAGER */}
        {activeSection === 'blog' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('ব্লগ পোস্ট ম্যানেজার', 'Blog Posts Manager')} ({blogList.length})
              </h3>
              <button
                onClick={() => setEditingBlog({
                  id: 'post-' + Date.now(),
                  slug: 'new-blog-post',
                  title: { bn: 'নতুন ব্লগ আর্টিকেল', en: 'New Blog Article' },
                  excerpt: { bn: 'সংক্ষিপ্ত সারসংক্ষেপ', en: 'Short excerpt' },
                  content: { bn: 'আর্টিকেলের মূল কনটেন্ট...', en: 'Main article content...' },
                  author: 'Digital Orvexa Team',
                  date: new Date().toISOString().split('T')[0],
                  category: { bn: 'ফেসবুক অ্যাডস', en: 'Facebook Ads' },
                  categoryKey: 'ads',
                  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                  status: 'published',
                  readTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' }
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন ব্লগ পোস্ট', 'Create New Post')}
              </button>
            </div>

            <div className="space-y-4">
              {blogList.map(post => (
                <div key={post.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {post.status}
                      </span>
                      <span className="text-xs text-gray-500">{post.date}</span>
                    </div>
                    <h4 className="text-base font-extrabold text-[#080B24]">{t(post.title.bn, post.title.en)}</h4>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setEditingBlog(post)}
                      className="bg-white hover:bg-gray-100 text-[#080B24] border border-[#E6ECF5] px-4 py-2 rounded-xl text-xs font-bold"
                    >
                      {t('এডিট', 'Edit')}
                    </button>
                    <button onClick={() => deleteBlog(post.id)} className="text-red-600 p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Blog Edit Modal */}
            {editingBlog && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">{t('ব্লগ পোস্ট এডিট করুন', 'Edit Blog Post')}</h3>
                    <button onClick={() => setEditingBlog(null)} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Title (Bangla)</label>
                      <input
                        type="text"
                        value={editingBlog.title.bn}
                        onChange={e => setEditingBlog({ ...editingBlog, title: { ...editingBlog.title, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Slug</label>
                      <input
                        type="text"
                        value={editingBlog.slug}
                        onChange={e => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5 font-english"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Status</label>
                      <select
                        value={editingBlog.status}
                        onChange={e => setEditingBlog({ ...editingBlog, status: e.target.value as 'published' | 'draft' })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5 font-bold"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button onClick={() => setEditingBlog(null)} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold">Cancel</button>
                      <button
                        onClick={() => {
                          const exists = blogList.some(b => b.id === editingBlog.id);
                          if (exists) {
                            updateBlog(editingBlog.id, editingBlog);
                          } else {
                            addBlog(editingBlog);
                          }
                          setEditingBlog(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 8. CLIENT REVIEWS MANAGER */}
        {activeSection === 'reviews' && (
          <div className="bg-white rounded-3xl p-8 border border-[#E6ECF5] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6ECF5] pb-4">
              <h3 className="text-xl font-extrabold text-[#080B24]">
                {t('ক্লায়েন্ট রিভিউ ম্যানেজার', 'Client Reviews Manager')} ({reviewsList.length})
              </h3>
              <button
                onClick={() => setEditingReview({
                  id: 'rev-' + Date.now(),
                  name: { bn: '[placeholder: নতুন ক্লায়েন্ট]', en: '[placeholder: New Client]' },
                  business: { bn: '[placeholder: উদ্যোক্তা]', en: '[placeholder: Founder]' },
                  comment: { bn: '[placeholder: দারুণ সার্ভিস!]', en: '[placeholder: Amazing service!]' },
                  rating: 5,
                  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
                })}
                className="bg-[#2B3CF2] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB]"
              >
                + {t('নতুন রিভিউ যোগ করুন', 'Add Review')}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviewsList.map(rev => (
                <div key={rev.id} className="bg-[#F6F8FC] p-6 rounded-3xl border border-[#E6ECF5] space-y-4 shadow-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-[#080B24]">{t(rev.name.bn, rev.name.en)}</h4>
                    <p className="text-xs text-gray-600 italic">"{t(rev.comment.bn, rev.comment.en)}"</p>
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button onClick={() => setEditingReview(rev)} className="bg-white border px-4 py-1.5 rounded-xl text-xs font-bold">Edit</button>
                    <button onClick={() => deleteReview(rev.id)} className="text-red-600 p-2"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>

            {/* Review Edit Modal */}
            {editingReview && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-xl w-full p-8 space-y-6 shadow-2xl">
                  <div className="flex justify-between items-center border-b border-[#E6ECF5] pb-4">
                    <h3 className="text-xl font-extrabold text-[#080B24]">{t('রিভিউ এডিট করুন', 'Edit Review')}</h3>
                    <button onClick={() => setEditingReview(null)} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-[#080B24] mb-1">Comment (Bangla)</label>
                      <textarea
                        rows={3}
                        value={editingReview.comment.bn}
                        onChange={e => setEditingReview({ ...editingReview, comment: { ...editingReview.comment, bn: e.target.value } })}
                        className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-3 py-2.5"
                      />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-[#E6ECF5]">
                      <button onClick={() => setEditingReview(null)} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-bold">Cancel</button>
                      <button
                        onClick={() => {
                          const exists = reviewsList.some(r => r.id === editingReview.id);
                          if (exists) {
                            updateReview(editingReview.id, editingReview);
                          } else {
                            addReview(editingReview);
                          }
                          setEditingReview(null);
                        }}
                        className="bg-[#2B3CF2] text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 9. SITE SETTINGS & SECRET CONFIG */}
        {activeSection === 'settings' && (
          <div className="space-y-8 max-w-3xl mx-auto">
            
            {/* PUBLIC Settings Form (Editable) */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#E6ECF5] shadow-sm space-y-6">
              <div className="border-b border-[#E6ECF5] pb-4 space-y-1">
                <span className="text-xs font-bold text-[#16A34A] uppercase tracking-wider">{t('পাবলিক সেটিংস (Editable)', 'Public Settings (Editable)')}</span>
                <h3 className="text-xl font-extrabold text-[#080B24]">
                  {t('চ্যানেল ও ব্র্যান্ড ইনফরমেশন', 'Channel & Brand Information')}
                </h3>
              </div>

              {settingsSavedMsg && (
                <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-xs font-bold border border-green-100 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span>{t('সেটিংস সফলভাবে আপডেট ও লাইভ করা হয়েছে!', 'Settings updated and published live successfully!')}</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-6 text-xs">
                <div>
                  <label className="block font-bold text-[#080B24] mb-1.5">
                    {t('WhatsApp নম্বর (Strict Rule)', 'WhatsApp Number (Strict Rule)')}
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.whatsappNumber}
                    onChange={e => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 font-english font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#080B24] mb-1.5">
                    {t('অফিসিয়াল ইমেইল', 'Official Email')}
                  </label>
                  <input
                    type="email"
                    required
                    value={settingsForm.email}
                    onChange={e => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 font-english font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#080B24] mb-1.5">
                    {t('Facebook Page URL', 'Facebook Page URL')}
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.facebookUrl}
                    onChange={e => setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })}
                    className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 font-english"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-[#080B24] mb-1.5">Happy Clients Stat</label>
                    <input
                      type="text"
                      value={settingsForm.happyClients}
                      onChange={e => setSettingsForm({ ...settingsForm, happyClients: e.target.value })}
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 font-english"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#080B24] mb-1.5">Campaign ROI Stat</label>
                    <input
                      type="text"
                      value={settingsForm.campaignRoi}
                      onChange={e => setSettingsForm({ ...settingsForm, campaignRoi: e.target.value })}
                      className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 font-english"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white py-4 rounded-full font-bold text-xs shadow-lg transition-all"
                >
                  {t('পাবলিক সেটিংস সেভ ও লাইভ করুন', 'Save & Publish Live')}
                </button>
              </form>
            </div>

            {/* SECRET Configuration Status (Read-Only Masked) */}
            <div className="bg-[#080B24] text-white rounded-3xl p-8 md:p-10 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#2B3CF2]/20 rounded-full blur-2xl"></div>

              <div className="space-y-2 relative z-10">
                <div className="inline-flex items-center space-x-1.5 bg-[#F5C451]/10 text-[#F5C451] px-3 py-1 rounded-full text-xs font-bold">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t('সিক্রেট কনফিগারেশন (Read-Only)', 'Secret Configuration (Read-Only)')}</span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  {t('ব্যাকএন্ড সিক্রেট এনভায়রনমেন্ট স্ট্যাটাস', 'Backend Secret Environment Status')}
                </h3>
              </div>

              <div className="space-y-4 relative z-10 text-xs">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="font-bold">Backend Auth API Key</div>
                    <div className="text-gray-400 text-[11px]">Server-side authentication token</div>
                  </div>
                  <span className="font-english text-[#16A34A] font-bold bg-[#16A34A]/20 px-3 py-1 rounded-xl">
                    •••••••• Configured
                  </span>
                </div>

                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="font-bold">WhatsApp Cloud Webhook Token</div>
                    <div className="text-gray-400 text-[11px]">Automated order sync webhook</div>
                  </div>
                  <span className="font-english text-amber-400 font-bold bg-amber-400/20 px-3 py-1 rounded-xl">
                    •••••••• Not Set
                  </span>
                </div>
              </div>

              {/* AUTO Metadata (Read-Only) */}
              <div className="pt-4 border-t border-white/10 text-[11px] text-gray-400 flex justify-between relative z-10">
                <span>System Version: v2.4.0-prod</span>
                <span>Last Updated: {new Date().toLocaleDateString()}</span>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
};
