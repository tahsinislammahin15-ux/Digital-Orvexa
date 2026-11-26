import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Sparkles, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] bg-[#F6F8FC] py-20 px-4 flex items-center justify-center">
      <div className="max-w-[550px] w-full bg-white rounded-3xl p-10 md:p-14 border border-[#E6ECF5] shadow-2xl text-center space-y-6">
        <div className="w-20 h-20 bg-[#EEF2FF] text-[#2B3CF2] rounded-3xl flex items-center justify-center mx-auto shadow-inner">
          <Sparkles className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EC246B] bg-[#EC246B]/10 px-3.5 py-1.5 rounded-full">
            Error 404
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#080B24] tracking-tight">
            {t('কাঙ্ক্ষিত পৃষ্ঠাটি পাওয়া যায়নি', 'Page Not Found')}
          </h1>
          <p className="text-gray-600 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
            {t(
              'আপনি যে পেজ বা লিংকে প্রবেশ করার চেষ্টা করেছেন তা মুছে ফেলা হয়েছে অথবা ঠিকানা ভুল রয়েছে।',
              'The page or link you are trying to access has been removed or the URL is incorrect.'
            )}
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white px-8 py-3.5 rounded-full font-bold text-xs shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>{t('হোম পেজে ফিরে যান', 'Return to Home')}</span>
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3.5 rounded-full font-bold text-xs transition-all"
          >
            {t('যোগাযোগ করুন', 'Contact Us')}
          </Link>
        </div>
      </div>
    </div>
  );
};
