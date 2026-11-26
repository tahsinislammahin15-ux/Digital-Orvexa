import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Clock, Share2, Check, MessageCircle, 
  ArrowRight, Sparkles, ShieldCheck, Target, Zap 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogPosts, coreServices } from '../data/agencyData';

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, tStr, buildWhatsAppUrl, siteSettings } = useLanguage();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find(p => p.slug === slug);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(post ? `${t(post.title.bn, post.title.en)} - Digital Orvexa Blog` : window.location.href);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  if (!post) {
    return (
      <div className="max-w-[800px] mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <Sparkles className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-[#080B24]">
          {t('আর্টিকেলটি পাওয়া যায়নি', 'Article Not Found')}
        </h2>
        <p className="text-gray-500 text-sm">
          {t('আপনি যে ব্লগ পোস্টটি খুঁজছেন তা মুছে ফেলা হয়েছে অথবা লিংক ভুল রয়েছে।', 'The blog post you are looking for does not exist or was removed.')}
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 bg-[#2B3CF2] text-white px-8 py-3.5 rounded-full font-bold text-xs shadow-lg hover:bg-[#1E2EDB] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('ব্লগে ফিরে যান', 'Back to Blog')}</span>
        </Link>
      </div>
    );
  }

  // Related articles (other posts)
  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F6F8FC] py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-[#2B3CF2] transition-colors">
            {t('হোম', 'Home')}
          </Link>
          <span>&gt;</span>
          <Link to="/blog" className="hover:text-[#2B3CF2] transition-colors">
            {t('ব্লগ', 'Blog')}
          </Link>
          <span>&gt;</span>
          <span className="text-[#2B3CF2] font-semibold truncate max-w-[250px]">
            {t(post.title.bn, post.title.en)}
          </span>
        </div>

        {/* 2-Column Layout (70% content, 30% sticky sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Article Content (70% - 8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Article Header Card */}
            <div className="bg-white rounded-3xl p-6 md:p-10 border border-[#E6ECF5] shadow-sm space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="bg-[#EEF2FF] text-[#2B3CF2] px-4 py-1.5 rounded-full text-xs font-bold">
                  {t(post.category.bn, post.category.en)}
                </span>
                
                <div className="flex items-center space-x-4 text-xs text-gray-400 font-medium">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t(post.readTime.bn, post.readTime.en)}</span>
                  </span>
                </div>
              </div>

              <h1 className="text-2xl md:text-4xl font-extrabold text-[#080B24] tracking-tight leading-snug">
                {t(post.title.bn, post.title.en)}
              </h1>

              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-[#2B3CF2] text-white font-bold flex items-center justify-center text-sm shadow-md">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#080B24]">{post.author}</div>
                  <div className="text-[11px] text-gray-400">{t('ডিজিটাল ওরভেসা এক্সপার্ট টিম', 'Digital Orvexa Expert Team')}</div>
                </div>
              </div>
            </div>

            {/* Cover Image */}
            <div className="rounded-3xl overflow-hidden shadow-xl h-[350px] md:h-[450px] bg-gray-100">
              <img 
                src={post.image} 
                alt={post.title.en} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Body */}
            <div className="bg-white rounded-3xl p-6 md:p-12 border border-[#E6ECF5] shadow-sm space-y-6 text-gray-700 text-sm md:text-base leading-relaxed whitespace-pre-line font-normal">
              {t(post.content.bn, post.content.en)}
            </div>

            {/* Share Bar */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6ECF5] shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#080B24]">
                <Share2 className="w-4 h-4 text-[#2B3CF2]" />
                <span>{t('আর্টিকেলটি শেয়ার করুন:', 'Share this article:')}</span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center space-x-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copied ? t('লিংক কপি হয়েছে!', 'Link Copied!') : t('লিংক কপি', 'Copy Link')}</span>
                </button>

                <button
                  onClick={handleShareFacebook}
                  className="bg-[#1877F2] hover:bg-[#166fe5] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all"
                >
                  Facebook
                </button>

                <button
                  onClick={handleShareWhatsApp}
                  className="bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all inline-flex items-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

          </div>

          {/* Sticky Sidebar (30% - 4 cols) */}
          <div className="lg:col-span-4 space-y-6 sticky top-24">
            
            {/* Expert Consultation CTA Card */}
            <div className="bg-[#080B24] text-white rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#2B3CF2]/20 rounded-full blur-2xl"></div>
              
              <div className="space-y-3 relative z-10">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5C451] bg-[#F5C451]/10 px-3 py-1 rounded-full">
                  {t('ফ্রি কনসালটেশন', 'Free Consultation')}
                </span>
                <h3 className="text-xl font-extrabold tracking-tight">
                  {t('আপনার ব্যবসার জন্য এক্সপার্ট পরামর্শ চান?', 'Want Expert Advice for Your Business?')}
                </h3>
                <p className="text-gray-300 text-xs leading-relaxed">
                  {t(
                    'আমাদের ডিজিটাল মার্কেটিং এক্সপার্টদের সাথে সরাসরি কথা বলুন এবং আপনার ব্যবসার জন্য সঠিক গ্রোথ স্ট্র্যাটেজি জানুন।',
                    'Talk directly with our digital marketing experts and discover the right growth strategy for your business.'
                  )}
                </p>
              </div>

              <div className="pt-2 relative z-10">
                <a
                  href={buildWhatsAppUrl(siteSettings.whatsappNumber, tStr(
                    'হ্যালো ডিজিটাল ওরভেসা, আমি ব্লগ পড়ার পর এক্সপার্ট পরামর্শ চাচ্ছি।',
                    'Hello Digital Orvexa, I read your blog and would like expert consultation.'
                  ))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('WhatsApp-এ কথা বলুন', 'Chat on WhatsApp')}</span>
                </a>
              </div>
            </div>

            {/* Related Services Quick Links */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6ECF5] shadow-sm space-y-4">
              <h4 className="text-sm font-extrabold text-[#080B24] uppercase tracking-wider border-b border-[#E6ECF5] pb-3">
                {t('জনপ্রিয় সেবা সমূহ', 'Popular Services')}
              </h4>

              <div className="space-y-3">
                {coreServices.slice(0, 4).map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#F6F8FC] hover:bg-[#EEF2FF] text-xs font-bold text-[#080B24] hover:text-[#2B3CF2] transition-all group"
                  >
                    <span>{t(service.title.bn, service.title.en)}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#2B3CF2] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Related Articles Grid */}
        <div className="space-y-6 pt-10 border-t border-[#E6ECF5]">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-[#080B24]">
              {t('আরও সম্পর্কিত আর্টিকেল', 'Related Articles')}
            </h3>
            <Link
              to="/blog"
              className="text-xs font-bold text-[#2B3CF2] hover:underline flex items-center space-x-1"
            >
              <span>{t('সকল ব্লগ দেখুন', 'View All Blogs')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title.en}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#2B3CF2] text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {t(item.category.bn, item.category.en)}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <div className="text-[11px] text-gray-400 font-medium">
                      {item.date} • {t(item.readTime.bn, item.readTime.en)}
                    </div>
                    <h4 className="text-base font-bold text-[#080B24] group-hover:text-[#2B3CF2] transition-colors line-clamp-2">
                      {t(item.title.bn, item.title.en)}
                    </h4>
                  </div>

                  <Link
                    to={`/blog/${item.slug}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#2B3CF2] group-hover:translate-x-1 transition-transform pt-2"
                  >
                    <span>{t('বিস্তারিত পড়ুন', 'Read Full')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
