import { SiteSettings, Service, PackagePlan, PortfolioItem, Review, BlogPost } from '../types';

export interface Banner {
  id: string;
  title: { bn: string; en: string };
  subtitle: { bn: string; en: string };
  tag: { bn: string; en: string };
  discount: string;
}

export const initialBanners: Banner[] = [
  {
    id: 'banner-1',
    tag: { bn: 'বিশেষ অফার [placeholder: চলমান অফার]', en: 'Special Offer [placeholder: Active Offer]' },
    title: { bn: 'ফেসবুক অ্যাড ও সোশ্যাল মিডিয়া ম্যানেজমেন্টে বিশেষ ছাড়!', en: 'Special Discount on FB Ads & Social Media Management!' },
    subtitle: { bn: 'আপনার প্রথম মাসের প্যাকেজে পান ১৫% ডিসকাউন্ট ও ফ্রি পিক্সেল সেটআপ অডিট।', en: 'Get 15% discount on your first month package & free pixel setup audit.' },
    discount: '15% OFF',
  }
];

export const initialSiteSettings: SiteSettings = {
  whatsappNumber: '+8801712345678',
  email: 'hello@digitalorvexa.com',
  facebookUrl: 'https://facebook.com/digitalorvexa',
  showTeam: true,
  stats: {
    happyClients: { bn: '[placeholder: ২৫০+]', en: '[placeholder: 250+]' },
    campaignRoi: { bn: '[placeholder: ৩২০%]', en: '[placeholder: 320%]' },
    adSpendManaged: { bn: '[placeholder: ৳২.৫ কোটি+]', en: '[placeholder: ৳2.5Cr+]' },
    expertTeam: { bn: '[placeholder: ১৫+]', en: '[placeholder: 15+]' },
  },
};

export const coreServices: Service[] = [
  {
    id: 's1',
    slug: 'social-media-marketing',
    title: { bn: 'সোশ্যাল মিডিয়া মার্কেটিং', en: 'Social Media Marketing' },
    shortDesc: { bn: 'ফেসবুক, ইনস্টাগ্রাম ও লিঙ্কডইনে ব্র্যান্ড প্রমোশন।', en: 'Brand promotion across Facebook, Instagram & LinkedIn.' },
    fullDesc: { bn: 'ডিজিটাল ওরভেসা সোশ্যাল মিডিয়া মার্কেটিংয়ের মাধ্যমে আপনার ব্র্যান্ডকে সঠিক কাস্টমারদের কাছে পৌঁছে দেয়।', en: 'Digital Orvexa delivers social media marketing to connect your brand with the right customers.' },
    iconName: 'Share2',
    startingPrice: '[placeholder: ৳১৫,০০০/mo]',
    popular: true,
    deliverables: { bn: ['সোশ্যাল মিডিয়া স্ট্র্যাটেজি', 'কনটেন্ট ক্যালেন্ডার'], en: ['Social media strategy', 'Content calendar'] },
  },
  {
    id: 's2',
    slug: 'facebook-instagram-management',
    title: { bn: 'ফেসবুক ও ইনস্টাগ্রাম ম্যানেজমেন্ট', en: 'Facebook & Instagram Management' },
    shortDesc: { bn: 'প্রফেশনাল পেজ সেটআপ ও রিলস এডিটিং।', en: 'Professional page setup and reels editing.' },
    fullDesc: { bn: 'আপনার ফেসবুক ও ইনস্টাগ্রাম পেজকে ব্র্যান্ড শপে রূপান্তর করুন।', en: 'Transform your pages into a brand shop.' },
    iconName: 'Target',
    startingPrice: '[placeholder: ৳১৮,০০০/mo]',
    popular: true,
    deliverables: { bn: ['পেজ অপ্টিমাইজেশন', 'ভাইরাল রিলস'], en: ['Page optimization', 'Viral reels'] },
  },
  {
    id: 's3',
    slug: 'social-media-content-creation',
    title: { bn: 'সোশ্যাল মিডিয়া কনটেন্ট ক্রিয়েশন', en: 'Social Media Content Creation' },
    shortDesc: { bn: 'হাই-কোয়ালিটি গ্রাফিক্স ও কপিরাইটিং।', en: 'High-quality graphics and copywriting.' },
    fullDesc: { bn: 'কনটেন্টই রাজা! আপনার ব্র্যান্ডের জন্য ক্রিয়েটিভ কপিরাইটিং।', en: 'Content is king! Creative copywriting for your brand.' },
    iconName: 'Search',
    startingPrice: '[placeholder: ৳১২,০০০/mo]',
    deliverables: { bn: ['ক্যাপশন ও কপি', 'ভিজ্যুয়াল গ্রাফিক্স'], en: ['Captions & copy', 'Visual graphics'] },
  },
  {
    id: 's4',
    slug: 'graphic-design-promotional-posts',
    title: { bn: 'গ্রাফিক ডিজাইন ও প্রমোশনাল পোস্ট', en: 'Graphic Design & Promotional Posts' },
    shortDesc: { bn: 'আই-ক্যাচিং অ্যাড ব্যানার ও লোগো ডিজাইন।', en: 'Eye-catching ad banners and logo design.' },
    fullDesc: { bn: 'প্রিমিয়াম ও ট্রেন্ডি ডিজাইনের মাধ্যমে প্রথম দর্শনেই মুগ্ধ করুন।', en: 'Mesmerize customers at first sight with premium design.' },
    iconName: 'Palette',
    startingPrice: '[placeholder: ৳১০,০০০/mo]',
    deliverables: { bn: ['অ্যাড ব্যানার', 'লোগো ডিজাইন'], en: ['Ad banners', 'Logo design'] },
  },
  {
    id: 's5',
    slug: 'digital-branding-strategy',
    title: { bn: 'ডিজিটাল ব্র্যান্ডিং স্ট্র্যাটেজি', en: 'Digital Branding Strategy' },
    shortDesc: { bn: 'দীর্ঘমেয়াদী ব্র্যান্ড ভ্যালু ও মার্কেট পজিশনিং।', en: 'Long-term brand value and market positioning.' },
    fullDesc: { bn: 'সাধারণ ব্যবসাকে ট্রাস্টেড ব্র্যান্ডে পরিণত করুন।', en: 'Turn an ordinary business into a trusted brand.' },
    iconName: 'ShoppingBag',
    startingPrice: '[placeholder: ৳২৫,০০০/mo]',
    deliverables: { bn: ['ব্র্যান্ড ভিশন', 'কম্পিটিটর অ্যানালাইসিস'], en: ['Brand vision', 'Competitor analysis'] },
  },
  {
    id: 's6',
    slug: 'advertising-campaign-management',
    title: { bn: 'অ্যাডভারটাইজিং ক্যাম্পেইন ম্যানেজমেন্ট', en: 'Advertising Campaign Management' },
    shortDesc: { bn: 'ফেসবুক ও গুগল পেড অ্যাডস দিয়ে সর্বোচ্চ আরওয়াস।', en: 'Maximum ROAS with Facebook & Google paid ads.' },
    fullDesc: { bn: 'ডেটা-ড্রিভেন পেড অ্যাড ক্যাম্পেইনের মাধ্যমে সেলস বৃদ্ধি করুন।', en: 'Increase sales through data-driven paid ad campaigns.' },
    iconName: 'Award',
    startingPrice: '[placeholder: ৳২০,০০০/mo]',
    popular: true,
    deliverables: { bn: ['পিক্সেল সেটআপ', 'বাজেট অপ্টিমাইজেশন'], en: ['Pixel setup', 'Budget optimization'] },
  },
  {
    id: 's7',
    slug: 'business-growth-solutions',
    title: { bn: 'বিজনেস গ্রোথ সলিউশনস', en: 'Business Growth Solutions' },
    shortDesc: { bn: 'ইকমার্স ফানেল ও লিড জেনারেশন অটোমেশন।', en: 'E-commerce funnels and lead generation automation.' },
    fullDesc: { bn: 'ফুল-স্ট্যাক সেলস ফানেল দিয়ে আপনার ব্যবসা স্কেল করুন।', en: 'Scale your business with full-stack sales funnels.' },
    iconName: 'Zap',
    startingPrice: '[placeholder: ৳৩০,০০০/mo]',
    deliverables: { bn: ['স্টোর অপ্টিমাইজেশন', 'সেলস ফানেল'], en: ['Store optimization', 'Sales funnel'] },
  },
];

export const pricingPackages: PackagePlan[] = [
  {
    id: 'starter',
    name: { bn: 'স্টার্টার ব্র্যান্ড প্ল্যান', en: 'Starter Brand Plan' },
    price: '[placeholder: ৳১৫,০০০]',
    period: { bn: '/মাস', en: '/mo' },
    description: { bn: 'নতুন উদ্যোগ ও ছোট ব্যবসার জন্য আদর্শ প্যাকেজ।', en: 'Ideal package for new startups.' },
    features: { bn: ['১২টি পোস্ট', '৪টি রিলস', 'বেসিক অ্যাডস'], en: ['12 Posts', '4 Reels', 'Basic Ads'] },
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'item-1',
    title: { bn: 'ফ্যাশন ব্র্যান্ডের জন্য সফল ক্যাম্পেইন', en: 'Successful Fashion Brand Campaign' },
    client: '[placeholder: Fashion Brand]',
    category: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' },
    categoryKey: 'social',
    metrics: { bn: '[placeholder: ৪.৮এক্স আরওয়াস]', en: '[placeholder: 4.8x ROAS]' },
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    description: { bn: '[placeholder: অনলাইন অর্ডার ৩ গুণ বৃদ্ধি।]', en: '[placeholder: Tripled online orders.]' },
  },
];

export const clientReviews: Review[] = [
  {
    id: 'rev-1',
    name: { bn: '[placeholder: তানভীর আহমেদ]', en: '[placeholder: Tanvir Ahmed]' },
    business: { bn: '[placeholder: প্রতিষ্ঠাতা, জাইরা কাউচার]', en: '[placeholder: Founder, Zayra Couture]' },
    comment: {
      bn: '[placeholder: ডিজিটাল ওরভেসা আমাদের ফ্যাশন পেজের সেলস নাটকীয়ভাবে বাড়িয়ে দিয়েছে।]',
      en: '[placeholder: Digital Orvexa dramatically boosted sales for our fashion page.]',
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'facebook-ad-roas-increase-guide',
    title: {
      bn: 'ফেসবুক অ্যাডসে কীভাবে ৩ গুণ আরওয়াস (ROAS) পাবেন: ৫টি প্রমাণিত কৌশল',
      en: 'How to Get 3x ROAS on Facebook Ads: 5 Proven Strategies'
    },
    excerpt: {
      bn: 'বিজ্ঞাপনের খরচ না বাড়িয়ে কীভাবে সঠিক টার্গেটিং ও ক্রিয়েটিভের মাধ্যমে ফেসবুক অ্যাড থেকে সর্বোচ্চ রিটার্ন পাবেন জানুন।',
      en: 'Learn how to maximize return on Facebook ads through precise targeting and creative optimization without increasing ad spend.'
    },
    content: {
      bn: `বাংলাদেশের ই-কমার্স এবং অনলাইন ব্যবসার জন্য ফেসবুক অ্যাড এখন সবচেয়ে বড় সেলস চ্যানেল। তবে সঠিক স্ট্র্যাটেজি ছাড়া অ্যাড চালালে বাজেট অপচয় হওয়া খুব স্বাভাবিক। নিচে ৫টি পরীক্ষিত কৌশল দেওয়া হলো যা আপনার অ্যাড আরওয়াস (ROAS) বাড়াতে সাহায্য করবে:

1. পিক্সেল এবং কনভার্শন এপিআই সেটআপ নিশ্চিত করুন:
আইওএস (iOS) প্রাইভেসি আপডেটের পর শুধু ব্রাউজার পিক্সেল দিয়ে সঠিক ডাটা পাওয়া যায় না। সার্ভার-সাইড কনভার্শন এপিআই (CAPI) সেটআপ করলে প্রতিটি রিয়েল পারচেজ ডাটা ফেসবুক অ্যালগরিদমের কাছে পৌঁছায়।

2. ক্রিয়েটিভ বৈচিত্র্য আনুন (Creative Diversity):
একটি মাত্র ইমেজ বা ভিডিও দিয়ে দীর্ঘদিন অ্যাড চালাবেন না। প্রতি সপ্তাহে অন্তত ৩-৪টি নতুন ক্রিয়েটিভ (যেমন: শর্ট রিলস, ক্যারোসেল, ইউজার রিভিউ ভিডিও) টেস্ট করুন।

3. ব্রড টার্গেটিং বনাম ন্যারো টার্গেটিং:
অতিরিক্ত ন্যারো ইন্টারেস্ট টার্গেটিং না করে ব্রড বা লুকেalike অডিয়েন্সের ওপর ফোকাস করুন। ফেসবুকের এআই এখন আপনার প্রোডাক্টের জন্য সঠিক বায়ার খুঁজে নিতে অনেক বেশি দক্ষ।

4. রি-টার্গেটিং ফানেল তৈরি করুন:
যারা আপনার পেজে ভিজিট করেছে বা কার্ট পর্যন্ত গিয়েও কেনাকাটা সম্পন্ন করেনি, তাদের জন্য স্পেশাল অফার ক্রিয়েটিভ দিয়ে আলাদা রি-টার্গেটিং ক্যাম্পেইন চালান।

5. বাজেট স্কেলিং নিয়ম মেনে চলুন:
যে অ্যাড সেট ভালো পারফর্ম করছে, সেটিতে হুট করে বাজেট দ্বিগুণ না করে প্রতি ২৪-৪৮ ঘণ্টায় ২০% করে বাজেট বাড়ান। এতে অ্যাড ডেলিভারি লার্নিং ফেজে আটকে যায় না।`,
      en: `For e-commerce and online businesses in Bangladesh, Facebook ads remain the primary sales channel. However, running ads without a proper strategy often leads to wasted budget. Here are 5 tested strategies to boost your ad ROAS:

1. Ensure Pixel and Conversion API Setup:
Post iOS privacy updates, browser pixels alone are insufficient. Setting up server-side Conversion API (CAPI) ensures every real purchase event is accurately tracked by Facebook's algorithm.

2. Introduce Creative Diversity:
Never run the same image or video ad for months. Test 3-4 new creatives weekly (e.g., short reels, carousel, user review videos).

3. Broad Targeting vs. Narrow Targeting:
Instead of hyper-narrow interest targeting, focus on broad or lookalike audiences. Facebook's AI is now exceptionally skilled at finding buyers for your products.

4. Build Retargeting Funnels:
Run dedicated retargeting campaigns with special offer creatives for users who visited your page or added items to cart but didn't complete purchase.

5. Follow Proper Budget Scaling Rules:
For winning ad sets, avoid doubling budgets overnight. Instead, increase budgets by 20% every 24-48 hours to prevent the ad delivery from getting stuck in the learning phase.`
    },
    author: 'Digital Orvexa Team',
    date: 'February 20, 2025',
    category: { bn: 'ফেসবুক অ্যাডস', en: 'Facebook Ads' },
    categoryKey: 'ads',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    readTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' }
  },
  {
    id: 'post-2',
    slug: 'e-commerce-branding-bangladesh',
    title: {
      bn: 'সাধারণ পেজ থেকে বিশ্বস্ত ব্র্যান্ড: বাংলাদেশি ই-কমার্সের জন্য ব্র্যান্ডিং গাইড',
      en: 'From Ordinary Page to Trusted Brand: E-Commerce Branding Guide for Bangladesh'
    },
    excerpt: {
      bn: 'কেন কিছু পেজে প্রতিদিন হাজার হাজার অর্ডার পড়ে আর কিছু পেজ ধুঁকে মরে? জানুন ব্র্যান্ড ভ্যালু তৈরির আসল রহস্য।',
      en: 'Discover the secret behind why top e-commerce pages get thousands of daily orders while others struggle.'
    },
    content: {
      bn: `বাংলাদেশের বাজারে হাজার হাজার ফেসবুক পেজ ও ই-কমার্স সাইট প্রতিদিন চালু হচ্ছে। কিন্তু কাস্টমাররা শেষ পর্যন্ত তাদেরকেই বিশ্বাস করে যাদের একটি শক্তিশালী ব্র্যান্ড ইমেজ রয়েছে।

১. প্রফেশনাল ভিজ্যুয়াল আইডেন্টিটি:
আপনার লোগো, কালার প্যালেট এবং ফন্ট যেন সব জায়গায় এক থাকে। কাস্টমার যেন এক পলকেই আপনার পোস্ট চিনতে পারে।

২. কাস্টমার রিভিউ ও সোশ্যাল প্রুফ:
অনলাইন কেনাকাটায় মানুষ মানুষের ওপর ভরসা করে। নিয়মিত ডেলিভারি সফলতার ছবি ও কাস্টমার রিভিউ ভিডিও আকারে প্রকাশ করুন।

৩. দ্রুত কাস্টমার রেসপন্স:
ইনবক্সে মেসেজ আসার সাথে সাথে উত্তর দেওয়া ব্র্যান্ড ট্রাস্ট তৈরি করার অন্যতম বড় শর্ত।`,
      en: `Thousands of Facebook pages and e-commerce sites launch daily in Bangladesh. However, customers ultimately trust those with a powerful brand identity.

1. Professional Visual Identity:
Ensure your logo, color palette, and fonts remain consistent everywhere. Customers should instantly recognize your posts.

2. Customer Reviews & Social Proof:
People trust people in online shopping. Regularly publish successful delivery photos and customer review videos.

3. Fast Customer Response:
Responding to inbox messages promptly is one of the biggest factors in building brand trust.`
    },
    author: 'Brand Strategist',
    date: 'February 18, 2025',
    category: { bn: 'ব্র্যান্ডিং', en: 'Branding' },
    categoryKey: 'branding',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    readTime: { bn: '৪ মিনিট পাঠ', en: '4 min read' }
  },
  {
    id: 'post-3',
    slug: 'social-media-content-ideas-2025',
    title: {
      bn: '২০২৫ সালে সোশ্যাল মিডিয়ায় ভাইরাল হওয়ার সেরা ৫টি কনটেন্ট আইডিয়া',
      en: 'Top 5 Content Ideas to Go Viral on Social Media in 2025'
    },
    excerpt: {
      bn: 'রিলস, কারোসেল এবং বিহাইন্ড দ্য সিন কনটেন্ট কীভাবে আপনার পেজের রিচ ও এনগেজমেন্ট কয়েকগুণ বাড়িয়ে দেবে।',
      en: 'How reels, carousels, and behind-the-scenes content multiply your page reach and engagement.'
    },
    content: {
      bn: `সোশ্যাল মিডিয়া অ্যালগরিদম প্রতিনিয়ত বদলাচ্ছে। ২০২৫ সালে এসে সাধারণ পোস্টের চেয়ে ভিডিও ও ইন্টারেক্টিভ কনটেন্টের চাহিদা সবচেয়ে বেশি।

১. শর্ট রিলস (Short Reels):
১৫ থেকে ৩০ সেকেন্ডের ডায়নামিক ভিডিও যা প্রথম ৩ সেকেন্ডেই দর্শকের নজর কাড়ে।

২. শিক্ষণীয় ক্যারোসেল পোস্ট (Educational Carousels):
স্লাইডভিত্তিক তথ্যমূলক পোস্ট যা মানুষ সেভ করে রাখে এবং শেয়ার করে।

৩. বিহাইন্ড দ্য সিন (Behind The Scenes):
আপনার প্যাকেজিং কীভাবে হচ্ছে বা অফিস টিম কীভাবে কাজ করছে তা দেখালে কাস্টমারদের সাথে ইমোশনাল কানেকশন তৈরি হয়।`,
      en: `Social media algorithms constantly evolve. In 2025, video and interactive content outperform standard text posts by miles.

1. Short Reels:
15-30 second dynamic videos capturing viewer attention in the first 3 seconds.

2. Educational Carousel Posts:
Slide-based informative posts that users save and share.

3. Behind The Scenes:
Showing how your packaging is done or how your team works builds deep emotional connection with customers.`
    },
    author: 'Content Lead',
    date: 'February 15, 2025',
    category: { bn: 'সোশ্যাল মিডিয়া', en: 'Social Media' },
    categoryKey: 'social',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    readTime: { bn: '৬ মিনিট পাঠ', en: '6 min read' }
  },
  {
    id: 'post-4',
    slug: 'graphic-design-tips-for-sales',
    title: {
      bn: 'গ্রাফিক ডিজাইন যা বিক্রি বাড়ায়: কমার্শিয়াল ডিজাইন সিক্রেট',
      en: 'Graphic Design That Boosts Sales: Commercial Design Secrets'
    },
    excerpt: {
      bn: 'অ্যাড ব্যানারে কী ধরনের কালার ও টেক্সট ব্যবহার করলে কাস্টমার সরাসরি কল টু অ্যাকশনে ক্লিক করে?',
      en: 'What colors and text placement in ad banners compel customers to click the call-to-action?'
    },
    content: {
      bn: `একটি সুন্দর ডিজাইনের চেয়েও বেশি জরুরি একটি সেলস-ড্রাইভেন ডিজাইন। অ্যাড ব্যানারে চোখের পলকে মূল মেসেজ পৌঁছে দিতে হয়।

১. হাই কন্ট্রাস্ট কালার:
ব্র্যান্ড কালারের সাথে কনট্রাস্টিং টেক্সট ব্যবহার করুন যাতে মোবাইল স্ক্রিনেও সহজে পড়া যায়।

২. ক্লিয়ার কল-টু-অ্যাকশন (CTA):
ব্যানারে পরিষ্কারভাবে অফার বা ডিসকাউন্ট হাইলাইট করুন।`,
      en: `A sales-driven design is far more crucial than just a pretty design. Ad banners must convey the core message in a fraction of a second.

1. High Contrast Colors:
Use contrasting text against your brand colors so it is easily readable on mobile screens.

2. Clear Call-to-Action (CTA):
Clearly highlight your offer or discount on the banner.`
    },
    author: 'Creative Director',
    date: 'February 10, 2025',
    category: { bn: 'কনটেন্ট ও ডিজাইন', en: 'Content & Design' },
    categoryKey: 'content',
    image: 'https://images.unsplash.com/photo-1542744094-3a31243264d0?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' }
  }
];

