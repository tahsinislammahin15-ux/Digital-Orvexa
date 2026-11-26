import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Sparkles, Lock, User, Mail, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AuthPage: React.FC = () => {
  const { t, tStr, login, register, googleLogin } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };

  const [isLoginTab, setIsLoginTab] = useState(true);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const redirectTarget = location.state?.from || '/account';

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) {
      setErrorMsg(tStr('দয়া করে ইমেইল ও পাসওয়ার্ড দিন।', 'Please provide email and password.'));
      return;
    }

    const success = login(email, password);
    if (success) {
      navigate(redirectTarget, { replace: true });
    } else {
      setErrorMsg(tStr('লগইন ব্যর্থ হয়েছে। সঠিক তথ্য দিয়ে আবার চেষ্টা করুন।', 'Login failed. Please check your credentials.'));
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg(tStr('দয়া করে সব ফিল্ড পূরণ করুন।', 'Please fill in all fields.'));
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(tStr('পাসওয়ার্ড দুটি মিলছে না।', 'Passwords do not match.'));
      return;
    }
    if (password.length < 6) {
      setErrorMsg(tStr('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।', 'Password must be at least 6 characters.'));
      return;
    }

    const success = register(name, email, password);
    if (success) {
      setSuccessMsg(tStr('অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! রিডাইরেক্ট করা হচ্ছে...', 'Account created successfully! Redirecting...'));
      setTimeout(() => {
        navigate(redirectTarget, { replace: true });
      }, 1200);
    } else {
      setErrorMsg(tStr('এই ইমেইলে ইতোমধ্যে একটি অ্যাকাউন্ট রয়েছে। লগইন করুন।', 'An account with this email already exists. Please login.'));
    }
  };

  const handleGoogleAuth = () => {
    googleLogin();
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div className="min-h-[85vh] bg-[#F6F8FC] py-16 px-4 flex items-center justify-center">
      <div className="max-w-[480px] w-full bg-white rounded-3xl p-8 md:p-10 border border-[#E6ECF5] shadow-2xl space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] text-[#2B3CF2] flex items-center justify-center mx-auto shadow-inner">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#080B24] tracking-tight">
            {t('ডিজিটাল ওরভেসা ক্লায়েন্ট পোর্টাল', 'Digital Orvexa Client Portal')}
          </h1>
          <p className="text-gray-500 text-xs md:text-sm">
            {t(
              'আপনার ইনকোয়ারি, অর্ডার স্ট্যাটাস এবং সেভ করা প্যাকেজগুলো ট্র্যাক করুন।',
              'Track your inquiries, order status, and saved packages.'
            )}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="bg-[#F6F8FC] p-1.5 rounded-2xl flex items-center border border-[#E6ECF5]">
          <button
            type="button"
            onClick={() => { setIsLoginTab(true); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
              isLoginTab ? 'bg-[#2B3CF2] text-white shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t('লগইন (Login)', 'Login')}
          </button>
          <button
            type="button"
            onClick={() => { setIsLoginTab(false); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
              !isLoginTab ? 'bg-[#2B3CF2] text-white shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t('রেজিস্ট্রেশন (Register)', 'Register')}
          </button>
        </div>

        {/* Error / Success Alerts */}
        {errorMsg && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 text-center">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-xs font-bold border border-green-100 text-center flex items-center justify-center space-x-2">
            <CheckCircle className="w-4 h-4 text-[#16A34A]" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Google OAuth Button */}
        <div>
          <button
            type="button"
            onClick={handleGoogleAuth}
            className="w-full bg-[#F6F8FC] hover:bg-gray-100 text-[#080B24] border border-[#E6ECF5] py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center space-x-3 transition-all shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.1.74-2.5 1.18-4.05 1.18-3.12 0-5.77-2.11-6.71-4.95H1.19v3.15C3.17 21.31 7.23 24 12 24z"/>
              <path fill="#FBBC05" d="M5.29 14.27c-.25-.74-.38-1.54-.38-2.27s.13-1.53.38-2.27V6.58H1.19C.43 8.1 0 9.99 0 12s.43 3.9 1.19 5.42l4.1-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.17 2.69 1.19 6.58l4.1 3.15c.94-2.84 3.59-4.98 6.71-4.98z"/>
            </svg>
            <span>{t('Google দিয়ে চালিয়ে যান', 'Continue with Google')}</span>
          </button>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#E6ECF5]"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-[11px] uppercase tracking-wider">{t('অথবা', 'or')}</span>
          <div className="flex-grow border-t border-[#E6ECF5]"></div>
        </div>

        {/* Tab Forms */}
        {isLoginTab ? (
          /* Login Form */
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                {t('ইমেইল অ্যাড্রেস', 'Email Address')}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="client@business.com"
                className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                {t('পাসওয়ার্ড', 'Password')}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3.5 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white py-4 rounded-full font-bold text-xs shadow-lg transition-all mt-4"
            >
              {t('লগইন করুন', 'Login')}
            </button>
          </form>
        ) : (
          /* Register Form */
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                {t('পুরো নাম', 'Full Name')}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Tanvir Ahmed"
                className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                {t('ইমেইল অ্যাড্রেস', 'Email Address')}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="client@business.com"
                className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                  {t('পাসওয়ার্ড', 'Password')}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min 6 chars"
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#080B24] mb-1.5">
                  {t('কনফার্ম পাসওয়ার্ড', 'Confirm Password')}
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full bg-[#F6F8FC] border border-[#E6ECF5] rounded-xl px-4 py-3 text-xs text-[#080B24] focus:outline-none focus:border-[#2B3CF2]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#2B3CF2] hover:bg-[#1E2EDB] text-white py-4 rounded-full font-bold text-xs shadow-lg transition-all mt-4"
            >
              {t('অ্যাকাউন্ট তৈরি করুন', 'Create Account')}
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-[#E6ECF5] text-center">
          <Link
            to="/"
            className="text-xs font-bold text-gray-500 hover:text-[#2B3CF2] transition-colors"
          >
            ← {t('হোম পেজে ফিরে যান (Guest Mode)', 'Return to Home (Guest Mode)')}
          </Link>
        </div>

      </div>
    </div>
  );
};
