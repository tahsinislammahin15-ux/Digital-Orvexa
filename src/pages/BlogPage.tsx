import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, Clock, Calendar, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogPosts } from '../data/agencyData';

export const BlogPage: React.FC = () => {
  const { t, tStr } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: { bn: 'সব আর্টিকেল', en: 'All Articles' } },
    { key: 'social', label: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' } },
    { key: 'ads', label: { bn: 'ফেসবুক অ্যাডস', en: 'Facebook Ads' } },
    { key: 'content', label: { bn: 'কনটেন্ট ও ডিজাইন', en: 'Content & Design' } },
    { key: 'branding', label: { bn: 'ব্র্যান্ডিং', en: 'Branding' } },
  ];

  const publishedPosts = blogPosts.filter(p => p.status === 'published');

  const filteredPosts = publishedPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.categoryKey === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      post.title.bn.toLowerCase().includes(q) ||
      post.title.en.toLowerCase().includes(q) ||
      post.excerpt.bn.toLowerCase().includes(q) ||
      post.excerpt.en.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F6F8FC] pb-20">
      {/* Dark Navy Hero */}
      <section className="bg-[#080B24] text-white pt-12 pb-16 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2B3CF2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-[1200px] mx-auto relative z-10 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Link to="/" className="hover:text-white transition-colors">
              {t('হোম', 'Home')}
            </Link>
            <span>&gt;</span>
            <span className="text-[#F5C451] font-semibold">{t('ব্লগ ও ইনসাইটস', 'Blog & Insights')}</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#F5C451] bg-[#F5C451]/10 px-3.5 py-1.5 rounded-full border border-[#F5C451]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('এক্সপার্ট নলেজ হাব', 'Expert Knowledge Hub')}</span>
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {t('ডিজিটাল মার্কেটিং ও', 'Digital Marketing &')} <span className="text-[#F5C451]">{t('ব্র্যান্ড গ্রোথ গাইড', 'Brand Growth Guide')}</span>
            </h1>

            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              {t(
                'বাংলাদেশের উদ্যোক্তা ও ই-কমার্স ব্যবসায়ীদের জন্য ফেসবুক অ্যাডস, সোশ্যাল মিডিয়া মার্কেটিং এবং ব্র্যান্ডিংয়ের আধুনিক কৌশল।',
                'Modern strategies on Facebook ads, social media marketing, and branding for entrepreneurs and e-commerce founders in Bangladesh.'
              )}
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tStr('টিউটোরিয়াল বা আর্টিকেল খুঁজুন...', 'Search tutorials or articles...')}
                className="w-full bg-[#0E1438] text-white pl-12 pr-4 py-4 rounded-2xl border border-white/10 focus:outline-none focus:border-[#2B3CF2] text-sm shadow-xl placeholder-gray-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 -mt-6 relative z-20 space-y-10">
        
        {/* Category Filter Pills */}
        <div className="bg-white p-3 rounded-2xl shadow-md border border-[#E6ECF5] flex items-center space-x-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat.key
                  ? 'bg-[#2B3CF2] text-white shadow-md shadow-[#2B3CF2]/20'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t(cat.label.bn, cat.label.en)}
            </button>
          ))}
        </div>

        {/* Articles Grid (3-column desktop) */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E6ECF5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Cover Image */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title.en}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#2B3CF2] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                    {t(post.category.bn, post.category.en)}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-gray-400 font-medium">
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

                    <h3 className="text-lg md:text-xl font-extrabold text-[#080B24] group-hover:text-[#2B3CF2] transition-colors leading-snug line-clamp-2">
                      {t(post.title.bn, post.title.en)}
                    </h3>

                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed line-clamp-2">
                      {t(post.excerpt.bn, post.excerpt.en)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6ECF5] flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">{post.author}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#2B3CF2] group-hover:translate-x-1 transition-transform"
                    >
                      <span>{t('বিস্তারিত পড়ুন', 'Read Full')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl p-16 text-center border border-[#E6ECF5] shadow-sm space-y-4 max-w-xl mx-auto">
            <div className="w-16 h-16 bg-[#EEF2FF] text-[#2B3CF2] rounded-2xl flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#080B24]">
              {t('কোনো আর্টিকেল পাওয়া যায়নি', 'No Articles Found')}
            </h3>
            <p className="text-gray-500 text-sm">
              {t(
                'আপনার অনুসন্ধানের সাথে মিলছে এমন কোনো ব্লগ পোস্ট নেই। অন্য কিওয়ার্ড দিয়ে চেষ্টা করুন।',
                'No blog posts match your search query. Try searching with different keywords.'
              )}
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-2 bg-[#2B3CF2] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#1E2EDB] transition-colors"
            >
              {t('সব আর্টিকেল দেখুন', 'View All Articles')}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
