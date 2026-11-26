export type Language = 'bn' | 'en';

export interface SiteSettings {
  whatsappNumber: string;
  email: string;
  facebookUrl: string;
  showTeam?: boolean;
  stats: {
    happyClients: { bn: string; en: string };
    campaignRoi: { bn: string; en: string };
    adSpendManaged: { bn: string; en: string };
    expertTeam: { bn: string; en: string };
  };
}

export interface Service {
  id: string;
  slug: string;
  title: { bn: string; en: string };
  shortDesc: { bn: string; en: string };
  fullDesc: { bn: string; en: string };
  iconName: string;
  deliverables: { bn: string[]; en: string[] };
  startingPrice: string;
  popular?: boolean;
}

export interface PackagePlan {
  id: string;
  name: { bn: string; en: string };
  price: string;
  period: { bn: string; en: string };
  popular?: boolean;
  description: { bn: string; en: string };
  features: { bn: string[]; en: string[] };
}

export interface PortfolioItem {
  id: string;
  title: { bn: string; en: string };
  client: string;
  category: { bn: string; en: string };
  categoryKey: 'social' | 'ads' | 'seo' | 'ecommerce' | 'branding';
  metrics: { bn: string; en: string };
  image: string;
  description: { bn: string; en: string };
}

export interface Review {
  id: string;
  name: { bn: string; en: string };
  business: { bn: string; en: string };
  comment: { bn: string; en: string };
  rating: number;
  avatar: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: { bn: string; en: string };
  excerpt: { bn: string; en: string };
  content: { bn: string; en: string };
  author: string;
  date: string;
  category: { bn: string; en: string };
  categoryKey: 'social' | 'ads' | 'content' | 'branding';
  image: string;
  status: 'published' | 'draft';
  readTime: { bn: string; en: string };
}

export interface Inquiry {
  id: string;
  name: string;
  businessName?: string;
  phone: string;
  email: string;
  serviceId: string;
  budget?: string;
  message: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'In Progress' | 'Completed' | 'Archived';
  refCode?: string;
  userId?: string | null;
  adminNotes?: string;
  type?: 'contact' | 'package_order' | 'custom_package' | 'consultation';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'admin';
  createdAt: string;
}

