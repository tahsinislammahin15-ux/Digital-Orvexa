import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, Inquiry, UserProfile, Service, PackagePlan, PortfolioItem, Review, BlogPost } from '../types';
import { initialSiteSettings, coreServices, pricingPackages, portfolioItems, clientReviews, blogPosts, initialBanners, Banner } from '../data/agencyData';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  t: (bn: React.ReactNode, en: React.ReactNode) => React.ReactNode;
  tStr: (bn: string, en: string) => string;
  buildWhatsAppUrl: (number: string, message: string) => string;
  
  // Auth
  currentUser: UserProfile | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string) => boolean;
  googleLogin: () => void;
  logout: () => void;

  // Inquiries
  inquiries: Inquiry[];
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status' | 'refCode' | 'userId'>) => Inquiry;
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  updateInquiryNotes: (id: string, notes: string) => void;
  deleteInquiry: (id: string) => void;

  // Saved Packages
  savedPackages: string[];
  toggleSavePackage: (packageId: string) => void;

  // Dynamic Agency Data & CRUD
  siteSettings: typeof initialSiteSettings;
  updateSiteSettings: (newSettings: Partial<typeof initialSiteSettings>) => void;

  services: Service[];
  addService: (service: Service) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;

  packagesList: PackagePlan[];
  addPackage: (pkg: PackagePlan) => void;
  updatePackage: (id: string, pkg: Partial<PackagePlan>) => void;
  deletePackage: (id: string) => void;

  bannersList: Banner[];
  addBanner: (banner: Banner) => void;
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;

  portfolioList: PortfolioItem[];
  addPortfolio: (item: PortfolioItem) => void;
  updatePortfolio: (id: string, item: Partial<PortfolioItem>) => void;
  deletePortfolio: (id: string) => void;

  blogList: BlogPost[];
  addBlog: (post: BlogPost) => void;
  updateBlog: (id: string, post: Partial<BlogPost>) => void;
  deleteBlog: (id: string) => void;

  reviewsList: Review[];
  addReview: (review: Review) => void;
  updateReview: (id: string, review: Partial<Review>) => void;
  deleteReview: (id: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('digital_orvexa_lang');
    return (saved === 'en' || saved === 'bn') ? saved : 'bn';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('digital_orvexa_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  useEffect(() => {
    localStorage.setItem('digital_orvexa_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Auth Session
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const savedSession = localStorage.getItem('digital_orvexa_auth_session');
    if (savedSession) {
      try { return JSON.parse(savedSession); } catch (e) { /* fallback */ }
    }
    return null;
  });

  // Inquiries
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_inquiries');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      {
        id: 'inq-1',
        name: 'Rahim Uddin',
        businessName: 'Rahim Mart',
        phone: '+8801811223344',
        email: 'rahim@shop.com.bd',
        serviceId: 's6',
        budget: '৳৩০,০০০ - ৳৫০,০০০',
        message: 'I want to scale my clothing e-commerce business on Facebook.',
        createdAt: '2026-02-24',
        status: 'Pending',
        refCode: 'DOX-1049',
        userId: 'rahim@shop.com.bd',
        type: 'contact',
        adminNotes: 'High potential client for premium ads package.',
      }
    ];
  });

  // Saved Packages
  const [savedPackages, setSavedPackages] = useState<string[]>(() => {
    const activeKey = currentUser ? `digital_orvexa_saved_pkgs_${currentUser.id}` : 'digital_orvexa_saved_pkgs_guest';
    const saved = localStorage.getItem(activeKey);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return ['starter'];
  });

  // Site Settings
  const [siteSettings, setSiteSettings] = useState<typeof initialSiteSettings>(() => {
    const saved = localStorage.getItem('digital_orvexa_site_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return initialSiteSettings;
  });

  // Services
  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_services');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return coreServices;
  });

  // Packages List
  const [packagesList, setPackagesList] = useState<PackagePlan[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_packages');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return pricingPackages;
  });

  // Banners List
  const [bannersList, setBannersList] = useState<Banner[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_banners');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return initialBanners;
  });

  // Portfolio List
  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_portfolio');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return portfolioItems;
  });

  // Blog List
  const [blogList, setBlogList] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_blog');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return blogPosts;
  });

  // Reviews List
  const [reviewsList, setReviewsList] = useState<Review[]>(() => {
    const saved = localStorage.getItem('digital_orvexa_reviews');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return clientReviews;
  });

  // Sync state to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('digital_orvexa_auth_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('digital_orvexa_auth_session');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_site_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_packages', JSON.stringify(packagesList));
  }, [packagesList]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_banners', JSON.stringify(bannersList));
  }, [bannersList]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_portfolio', JSON.stringify(portfolioList));
  }, [portfolioList]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_blog', JSON.stringify(blogList));
  }, [blogList]);

  useEffect(() => {
    localStorage.setItem('digital_orvexa_reviews', JSON.stringify(reviewsList));
  }, [reviewsList]);

  // Saved packages scoped per user
  useEffect(() => {
    const activeKey = currentUser ? `digital_orvexa_saved_pkgs_${currentUser.id}` : 'digital_orvexa_saved_pkgs_guest';
    const saved = localStorage.getItem(activeKey);
    if (saved) {
      try { setSavedPackages(JSON.parse(saved)); } catch (e) { setSavedPackages([]); }
    }
  }, [currentUser]);

  useEffect(() => {
    const activeKey = currentUser ? `digital_orvexa_saved_pkgs_${currentUser.id}` : 'digital_orvexa_saved_pkgs_guest';
    localStorage.setItem(activeKey, JSON.stringify(savedPackages));
  }, [savedPackages, currentUser]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('digital_orvexa_lang', newLang);
  };

  // Auth Methods
  const register = (name: string, email: string, pass: string): boolean => {
    const usersDbRaw = localStorage.getItem('digital_orvexa_users_db');
    let usersDb: UserProfile[] = usersDbRaw ? JSON.parse(usersDbRaw) : [];

    const existing = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return false;

    const role = (email.toLowerCase() === 'admin@digitalorvexa.com' || email.toLowerCase() === 'mahinstudent705@gmail.com') ? 'admin' : 'client';
    
    const newUser: UserProfile = {
      id: email.toLowerCase(),
      name,
      email: email.toLowerCase(),
      role,
      createdAt: new Date().toISOString().split('T')[0],
    };

    usersDb.push(newUser);
    localStorage.setItem('digital_orvexa_users_db', JSON.stringify(usersDb));
    setCurrentUser(newUser);
    return true;
  };

  const login = (email: string, pass: string): boolean => {
    const usersDbRaw = localStorage.getItem('digital_orvexa_users_db');
    let usersDb: UserProfile[] = usersDbRaw ? JSON.parse(usersDbRaw) : [];

    let found = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      const role = (email.toLowerCase() === 'admin@digitalorvexa.com' || email.toLowerCase() === 'mahinstudent705@gmail.com') ? 'admin' : 'client';
      found = {
        id: email.toLowerCase(),
        name: email.split('@')[0],
        email: email.toLowerCase(),
        role,
        createdAt: new Date().toISOString().split('T')[0],
      };
      usersDb.push(found);
      localStorage.setItem('digital_orvexa_users_db', JSON.stringify(usersDb));
    }

    setCurrentUser(found);
    return true;
  };

  const googleLogin = () => {
    const email = 'client.google@digitalorvexa.com';
    const name = 'Google User';
    const usersDbRaw = localStorage.getItem('digital_orvexa_users_db');
    let usersDb: UserProfile[] = usersDbRaw ? JSON.parse(usersDbRaw) : [];

    let found = usersDb.find(u => u.email === email);
    if (!found) {
      found = {
        id: email,
        name,
        email,
        role: 'client',
        createdAt: new Date().toISOString().split('T')[0],
      };
      usersDb.push(found);
      localStorage.setItem('digital_orvexa_users_db', JSON.stringify(usersDb));
    }
    setCurrentUser(found);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('digital_orvexa_auth_session');
  };

  const t = (bn: React.ReactNode, en: React.ReactNode) => (lang === 'bn' ? bn : en);
  const tStr = (bn: string, en: string) => (lang === 'bn' ? bn : en);

  const buildWhatsAppUrl = (number: string, message: string) => {
    const cleanNumber = number.replace(/[^0-9]/g, '');
    const encodedMsg = encodeURIComponent(message);
    return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
  };

  // Inquiry CRUD
  const addInquiry = (data: Omit<Inquiry, 'id' | 'createdAt' | 'status' | 'refCode' | 'userId'>) => {
    const userId = currentUser ? currentUser.id : null;
    const newInq: Inquiry = {
      ...data,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Pending',
      refCode: 'DOX-' + Math.floor(1000 + Math.random() * 9000),
      userId,
      type: 'contact',
    };
    setInquiries(prev => [newInq, ...prev]);
    return newInq;
  };

  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  const updateInquiryNotes = (id: string, adminNotes: string) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, adminNotes } : i));
  };

  const deleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(i => i.id !== id));
  };

  const toggleSavePackage = (pkgId: string) => {
    setSavedPackages(prev => 
      prev.includes(pkgId) ? prev.filter(id => id !== pkgId) : [...prev, pkgId]
    );
  };

  const updateSiteSettings = (newSettings: Partial<typeof initialSiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Services CRUD
  const addService = (s: Service) => setServices(prev => [...prev, s]);
  const updateService = (id: string, data: Partial<Service>) => setServices(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  const deleteService = (id: string) => setServices(prev => prev.filter(s => s.id !== id));

  // Packages CRUD
  const addPackage = (p: PackagePlan) => setPackagesList(prev => [...prev, p]);
  const updatePackage = (id: string, data: Partial<PackagePlan>) => setPackagesList(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  const deletePackage = (id: string) => setPackagesList(prev => prev.filter(p => p.id !== id));

  // Banners CRUD
  const addBanner = (b: Banner) => setBannersList(prev => [...prev, b]);
  const updateBanner = (id: string, data: Partial<Banner>) => setBannersList(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  const deleteBanner = (id: string) => setBannersList(prev => prev.filter(b => b.id !== id));

  // Portfolio CRUD
  const addPortfolio = (item: PortfolioItem) => setPortfolioList(prev => [...prev, item]);
  const updatePortfolio = (id: string, data: Partial<PortfolioItem>) => setPortfolioList(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  const deletePortfolio = (id: string) => setPortfolioList(prev => prev.filter(i => i.id !== id));

  // Blog CRUD
  const addBlog = (post: BlogPost) => setBlogList(prev => [...prev, post]);
  const updateBlog = (id: string, data: Partial<BlogPost>) => setBlogList(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  const deleteBlog = (id: string) => setBlogList(prev => prev.filter(b => b.id !== id));

  // Reviews CRUD
  const addReview = (rev: Review) => setReviewsList(prev => [...prev, rev]);
  const updateReview = (id: string, data: Partial<Review>) => setReviewsList(prev => prev.map(r => r.id === id ? { ...r, ...data } : r));
  const deleteReview = (id: string) => setReviewsList(prev => prev.filter(r => r.id !== id));

  return (
    <LanguageContext.Provider value={{
      lang,
      setLang,
      theme,
      toggleTheme,
      t,
      tStr,
      buildWhatsAppUrl,
      currentUser,
      login,
      register,
      googleLogin,
      logout,
      inquiries,
      addInquiry,
      updateInquiryStatus,
      updateInquiryNotes,
      deleteInquiry,
      savedPackages,
      toggleSavePackage,
      siteSettings,
      updateSiteSettings,
      services: services,
      addService,
      updateService,
      deleteService,
      packagesList,
      addPackage,
      updatePackage,
      deletePackage,
      bannersList,
      addBanner,
      updateBanner,
      deleteBanner,
      portfolioList,
      addPortfolio,
      updatePortfolio,
      deletePortfolio,
      blogList,
      addBlog,
      updateBlog,
      deleteBlog,
      reviewsList,
      addReview,
      updateReview,
      deleteReview,
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
