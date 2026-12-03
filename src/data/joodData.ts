export type ScreenId =
  | 'splash'
  | 'login'
  | 'home'
  | 'offer-details'
  | 'digital-card'
  | 'offers'
  | 'alerts'
  | 'profile';

export interface OfferItem {
  id: string;
  brand: string;
  initials: string;
  badgeColor: string;
  category: 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
  homeSummary: string;
  offerTag: string;
  headline: string;
  subline: string;
  location: string;
  description: string;
  validTill: string;
  daysLeft: string;
  offerType: string;
  terms: string;
  featuredOnHome?: boolean;
  collectionTags?: ('limited' | 'recent' | 'popular' | 'nearby')[];
  highlightMeta?: string;
  nearbyLabel?: string;
  imageUrl: string;
}

export interface AlertItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  offerId?: string;
}

export interface ClientComment {
  id: string;
  screenId: ScreenId;
  screenLabel: string;
  xPercent?: number;
  yPercent?: number;
  author: string;
  text: string;
  category: 'Copy' | 'Visual' | 'UX Flow' | 'Feature';
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface ScreenMeta {
  id: ScreenId;
  title: string;
  shortTitle: string;
  approvedGroup: boolean;
  description: string;
}

export const MEMBER_PROFILE = {
  firstName: 'Irfan',
  fullName: 'Irfan Ismail',
  designation: 'Project Director Phase II',
  department: 'Application Development',
  tier: 'Project Director Phase II',
  status: 'Active',
  memberId: 'JD-204817',
  organization: 'Qatar Foundation',
  email: 'irfan.ismail@qf.org.qa',
  savedCount: 3,
  redemptionsCount: 14,
};

export const SCREENS_META: ScreenMeta[] = [
  {
    id: 'splash',
    title: 'Splash',
    shortTitle: 'Splash',
    approvedGroup: true,
    description:
      'Soft light launch screen with animated JOOD branding, Sidra tree hanging gifts, Continue blast transition, and Qatar Foundation Procurement attribution.',
  },
  {
    id: 'login',
    title: 'Member Login',
    shortTitle: 'Login',
    approvedGroup: true,
    description:
      'Simple light-themed login with animated JOOD interlocking rings header and Microsoft account sign-in.',
  },
  {
    id: 'home',
    title: 'Home',
    shortTitle: 'Home',
    approvedGroup: true,
    description:
      'Clean light-themed dashboard with time-of-day JOOD logo greeting, Mall of Qatar banner, visual category tiles, and unified Our Offers tabs (Near Me, Featured, Limited, Recently Added, Most Visited, Offline).',
  },
  {
    id: 'offer-details',
    title: 'Offer Details',
    shortTitle: 'Offer',
    approvedGroup: true,
    description: 'Merchant privilege detail sheet with validity strip, offline save, gift, and redeem.',
  },
  {
    id: 'digital-card',
    title: 'Digital JOOD Card',
    shortTitle: 'My Card',
    approvedGroup: true,
    description: 'Fullscreen cashier QR pass with live countdown refresh and Apple/Google Wallet actions.',
  },
  {
    id: 'offers',
    title: 'Offers Catalog',
    shortTitle: 'Catalog',
    approvedGroup: false,
    description: 'Interactive Dining & Shopping privilege explorer accessible from Home categories and Offers tab.',
  },
  {
    id: 'alerts',
    title: 'Alerts & Updates',
    shortTitle: 'Alerts',
    approvedGroup: false,
    description: 'Member notifications and redemption updates.',
  },
  {
    id: 'profile',
    title: 'Member Profile',
    shortTitle: 'Profile',
    approvedGroup: false,
    description:
      'Modern organized Profile hub featuring Digital JOOD Card preview, Apple/Google Wallet actions, English/Arabic language switch, Light/Dark theme selector, newsletter toggle, support requests, and legal/about sheets.',
  },
];

export const OFFERS_DATA: OfferItem[] = [
  {
    id: 'caribou-coffee',
    brand: 'Caribou Coffee',
    initials: 'CC',
    badgeColor: '#0B63CE',
    category: 'Dining',
    homeSummary: '15% off drinks',
    offerTag: 'JOOD member offer',
    headline: '20% OFF',
    subline: 'on all beverages and food items',
    location: 'Villaggio Mall, Doha',
    description: 'Enjoy 20% discount when you dine in or take away at Caribou Coffee.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card to the cashier. One redemption per visit.',
    featuredOnHome: true,
    collectionTags: ['popular', 'limited', 'nearby'],
    highlightMeta: '1.8k visits',
    nearbyLabel: '1.2 km away',
    imageUrl: '/src/assets/images/offer_caribou_coffee_1796291868651.jpg',
  },
  {
    id: 'nike-store',
    brand: 'Nike Store',
    initials: 'NS',
    badgeColor: '#F37021',
    category: 'Shopping',
    homeSummary: '20% off',
    offerTag: 'JOOD member offer',
    headline: '20% OFF',
    subline: 'on full-price footwear and apparel',
    location: 'Place Vendôme, Lusail',
    description: 'Receive 20% off full-price athletic footwear, apparel, and training accessories across Doha locations.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Present your Digital JOOD card at checkout. Excludes limited edition releases.',
    featuredOnHome: true,
    collectionTags: ['popular', 'recent'],
    highlightMeta: '1.4k visits',
    imageUrl: '/src/assets/images/offer_nike_store_1796291868355.jpg',
  },
  {
    id: 'cheesecake-factory',
    brand: 'The Cheesecake Factory',
    initials: 'CF',
    badgeColor: '#9B145C',
    category: 'Dining',
    homeSummary: '10% off',
    offerTag: 'JOOD member offer',
    headline: '10% OFF',
    subline: 'on total dining bill for members',
    location: 'Doha Festival City, Doha',
    description: 'Enjoy 10% savings across all main courses, signature cheesecakes, and handcrafted beverages.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card before requesting the bill. Valid for dine-in up to 6 guests.',
    featuredOnHome: true,
    collectionTags: ['limited', 'popular', 'nearby'],
    highlightMeta: 'Ends in 4 days',
    nearbyLabel: '3.1 km away',
    imageUrl: '/src/assets/images/offer_cheesecake_factory_1796291868916.jpg',
  },
  {
    id: 'fnac-qatar',
    brand: 'Fnac Qatar',
    initials: 'FN',
    badgeColor: '#D97706',
    category: 'Shopping',
    homeSummary: '15% off books & tech',
    offerTag: 'JOOD member offer',
    headline: '15% OFF',
    subline: 'on books, stationery, and lifestyle audio',
    location: 'Lagoona Mall, Doha',
    description: 'Save 15% on curated books, design stationery, and selected consumer electronics.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Valid in-store upon presenting your active Digital JOOD pass.',
    collectionTags: ['recent'],
    highlightMeta: 'Added 2d ago',
    imageUrl: '/src/assets/images/offer_fnac_qatar_1796291868302.jpg',
  },
  {
    id: 'arabica-doha',
    brand: '% Arabica Doha',
    initials: 'AR',
    badgeColor: '#1E293B',
    category: 'Dining',
    homeSummary: '15% off specialty coffee',
    offerTag: 'JOOD member offer',
    headline: '15% OFF',
    subline: 'on espresso bar drinks and beans',
    location: 'Msheireb Downtown, Doha',
    description: 'Enjoy 15% privilege savings on single-origin espresso drinks and packaged coffee beans.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'One redemption per member per day at participating Doha branches.',
    collectionTags: ['limited', 'recent', 'nearby'],
    highlightMeta: 'Ends Sunday',
    nearbyLabel: '2.4 km away',
    imageUrl: '/src/assets/images/offer_arabica_doha_1796291883040.jpg',
  },
  {
    id: 'sephora-doha',
    brand: 'Sephora Middle East',
    initials: 'SP',
    badgeColor: '#7C3AED',
    category: 'Shopping',
    homeSummary: '12% off beauty',
    offerTag: 'JOOD member offer',
    headline: '12% OFF',
    subline: 'on skincare and fragrance collections',
    location: 'City Center Doha',
    description: 'Unlock 12% savings on selected skincare, cosmetics, and fragrance lines.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card at the counter prior to payment.',
    collectionTags: ['popular', 'nearby'],
    highlightMeta: '980 visits',
    nearbyLabel: '3.5 km away',
    imageUrl: '/src/assets/images/offer_sephora_doha_1796291884685.jpg',
  },
  {
    id: 'zulal-wellness',
    brand: 'Zulal Wellness Resort',
    initials: 'ZW',
    badgeColor: '#0E4D3A',
    category: 'Wellness',
    homeSummary: '25% off spa & wellness',
    offerTag: 'JOOD member offer',
    headline: '25% OFF',
    subline: 'on full-day thermal & spa retreat passes',
    location: 'Al Ruwais, North Qatar',
    description:
      'Unwind with 25% exclusive savings on holistic spa rituals, hydrotherapy circuits, and wellness dining.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Wellness privilege',
    terms: 'Advance reservation required using your active Digital JOOD member ID.',
    collectionTags: ['limited', 'recent'],
    highlightMeta: '5 days left',
    imageUrl: '/src/assets/images/offer_zulal_wellness_1796291883715.jpg',
  },
  {
    id: 'qatar-holidays',
    brand: 'Discover Qatar Travel',
    initials: 'DQ',
    badgeColor: '#0B4EA2',
    category: 'Travel',
    homeSummary: '15% off getaways',
    offerTag: 'JOOD member offer',
    headline: '15% OFF',
    subline: 'on curated staycations & desert escapes',
    location: 'Doha & Global Destinations',
    description:
      'Enjoy 15% preferred member rates on luxury weekend staycations, resort transfers, and curated excursions.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Travel privilege',
    terms: 'Book via member portal and present your Digital JOOD card upon check-in.',
    collectionTags: ['recent', 'popular'],
    highlightMeta: 'Added today',
    imageUrl: '/src/assets/images/offer_qatar_holidays_1796291884889.jpg',
  },
  {
    id: 'baskin-robbins-qatar',
    brand: 'Baskin-Robbins',
    initials: 'BR',
    badgeColor: '#E11D74',
    category: 'Dining',
    homeSummary: '25% off ice cream',
    offerTag: 'JOOD member offer',
    headline: '25% OFF',
    subline: 'on ice cream scoops, sundaes & cakes',
    location: 'Al Rayyan & Villaggio Mall, Doha',
    description:
      'Cool down with 25% off double scoops, waffle cones, sundaes, and ice cream cakes for JOOD members.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Present your Digital JOOD card at the counter before ordering.',
    collectionTags: ['nearby', 'popular', 'limited'],
    highlightMeta: '0.8 km away',
    nearbyLabel: '0.8 km away',
    imageUrl: 'custom:ice-cream',
  },
  {
    id: 'villaggio-shopping-pass',
    brand: 'Villaggio Mall Boutiques',
    initials: 'VM',
    badgeColor: '#0B4EA2',
    category: 'Shopping',
    homeSummary: '20% off mall stores',
    offerTag: 'JOOD member offer',
    headline: '20% OFF',
    subline: 'across participating fashion & lifestyle stores',
    location: 'Villaggio Mall, Doha',
    description:
      'Enjoy 20% exclusive savings across participating fashion, accessories, and luxury retail boutiques inside Villaggio Mall.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card at participating Villaggio Mall store checkouts.',
    featuredOnHome: true,
    collectionTags: ['nearby', 'popular'],
    highlightMeta: '2.5 km away',
    nearbyLabel: '2.5 km away',
    imageUrl: '/src/assets/images/category_shopping_1796288428298.jpg',
  },
];

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alert-1',
    title: 'Caribou Coffee offer refreshed',
    body: 'Enjoy 20% OFF all beverages and food items at Villaggio Mall and Education City.',
    time: '18m ago',
    unread: true,
    offerId: 'caribou-coffee',
  },
  {
    id: 'alert-2',
    title: 'New Shopping privilege added',
    body: 'Nike Store at Place Vendôme now offers 20% off full-price collections for JOOD members.',
    time: '2h ago',
    unread: true,
    offerId: 'nike-store',
  },
  {
    id: 'alert-3',
    title: 'Digital JOOD Card verified',
    body: 'Your Family & Friends membership (JD-204817) is active through 31 Dec 2026.',
    time: 'Yesterday',
    unread: false,
  },
];

export const AR_MEMBER_COPY = {
  firstName: 'عرفان',
  fullName: 'عرفان إسماعيل',
  designation: 'مدير مشروع - المرحلة الثانية',
  department: 'تطوير التطبيقات',
  status: 'نشط',
  organization: 'مؤسسة قطر',
};

const AR_OFFERS_MAP: Record<
  string,
  {
    brand: string;
    categoryLabel: string;
    offerTag: string;
    headline: string;
    subline: string;
    location: string;
    description: string;
    validTill: string;
    daysLeft: string;
    offerType: string;
    terms: string;
    highlightMeta?: string;
    nearbyLabel?: string;
  }
> = {
  'caribou-coffee': {
    brand: 'كاريبو كوفي',
    categoryLabel: 'المطاعم',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 20%',
    subline: 'على جميع المشروبات والمأكولات',
    location: 'فيلاجيو مول، الدوحة',
    description: 'استمتع بخصم 20% عند الطلب الداخلي أو الخارجي لدى فروع كاريبو كوفي.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أظهر بطاقة جود الرقمية لأمين الصندوق. استخدام واحد لكل زيارة.',
    highlightMeta: '1.8 ألف زيارة',
    nearbyLabel: 'على بُعد 1.2 كم',
  },
  'nike-store': {
    brand: 'متجر نايك',
    categoryLabel: 'التسوق',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 20%',
    subline: 'على الأحذية والملابس الرياضية',
    location: 'بلاس فاندوم، لوسيل',
    description: 'احصل على خصم 20% على الأحذية والملابس ومستلزمات التدريب بالسعر الكامل.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أبرز بطاقة جود الرقمية عند الدفع. يستثنى الإصدارات المحدودة.',
    highlightMeta: '1.4 ألف زيارة',
  },
  'cheesecake-factory': {
    brand: 'ذا تشيزكيك فاكتوري',
    categoryLabel: 'المطاعم',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 10%',
    subline: 'على إجمالي فاتورة الطعام للأعضاء',
    location: 'دوحة فيستيفال سيتي، الدوحة',
    description: 'استمتع بتوفير 10% على الأطباق الرئيسية والتشيزكيك والمشروبات المختارة.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أظهر بطاقة جود الرقمية قبل طلب الفاتورة. صالح حتى 6 ضيوف.',
    highlightMeta: 'ينتهي خلال 4 أيام',
    nearbyLabel: 'على بُعد 3.1 كم',
  },
  'fnac-qatar': {
    brand: 'فناك قطر',
    categoryLabel: 'التسوق',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 15%',
    subline: 'على الكتب والقرطاسية والصوتيات',
    location: 'لاجونا مول، الدوحة',
    description: 'وفر 15% على الكتب المختارة والقرطاسية الأنيقة والإلكترونيات المحددة.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'صالح في المتجر عند إبراز بطاقة جود الرقمية النشطة.',
    highlightMeta: 'أضيف قبل يومين',
  },
  'arabica-doha': {
    brand: '% أرابيكا الدوحة',
    categoryLabel: 'المطاعم',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 15%',
    subline: 'على مشروبات الإسبريسو وحبوب القهوة',
    location: 'مشيرب قلب الدوحة',
    description: 'استمتع بخصم 15% على مشروبات الإسبريسو وحبوب القهوة المحمصة.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'استخدام واحد يومياً للعضو في الفروع المشاركة بالدوحة.',
    highlightMeta: 'ينتهي الأحد',
    nearbyLabel: 'على بُعد 2.4 كم',
  },
  'sephora-doha': {
    brand: 'سيفورا الشرق الأوسط',
    categoryLabel: 'التسوق',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 12%',
    subline: 'على العناية بالبشرة ومجموعات العطور',
    location: 'سيتي سنتر الدوحة',
    description: 'احصل على خصم 12% على منتجات العناية بالبشرة ومستحضرات التجميل والعطور.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أظهر بطاقة جود الرقمية عند المحاسبة قبل إتمام الدفع.',
    highlightMeta: '980 زيارة',
    nearbyLabel: 'على بُعد 3.5 كم',
  },
  'zulal-wellness': {
    brand: 'منتجع زلال الصحي',
    categoryLabel: 'العافية',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 25%',
    subline: 'على باقات السبا والعافية ليوم كامل',
    location: 'الرويس، شمال قطر',
    description: 'استرخِ مع خصم حصري 25% على جلسات السبا والعلاجات الحرارية والمأكولات الصحية.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'امتياز عافية',
    terms: 'يتطلب حجزاً مسبقاً باستخدام رقم عضوية جود الرقمي النشط.',
    highlightMeta: 'متبقي 5 أيام',
  },
  'qatar-holidays': {
    brand: 'اكتشف قطر للسفر',
    categoryLabel: 'السفر',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 15%',
    subline: 'على الإقامات الفاخرة والرحلات الصحراوية',
    location: 'الدوحة ووجهات عالمية',
    description: 'استمتع بأسعار تفضيلية للأعضاء بخصم 15% على الإقامات والمنتجعات والرحلات.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'امتياز سفر',
    terms: 'احجز عبر بوابة الأعضاء وأبرز بطاقة جود الرقمية عند تسجيل الوصول.',
    highlightMeta: 'أضيف اليوم',
  },
  'baskin-robbins-qatar': {
    brand: 'باسكن روبنز',
    categoryLabel: 'المطاعم',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 25%',
    subline: 'على كرات الآيس كريم والصنداي والكيك',
    location: 'الريان وفيلاجيو مول، الدوحة',
    description: 'استمتع بخصم 25% على الآيس كريم وكرات الوافل والصنداي وكيك الآيس كريم لأعضاء جود.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أبرز بطاقة جود الرقمية عند المحاسبة قبل إتمام الطلب.',
    highlightMeta: 'على بُعد 0.8 كم',
    nearbyLabel: 'على بُعد 0.8 كم',
  },
  'villaggio-shopping-pass': {
    brand: 'متاجر فيلاجيو مول',
    categoryLabel: 'التسوق',
    offerTag: 'عرض أعضاء جود',
    headline: 'خصم 20%',
    subline: 'لدى متاجر الأزياء والحياة العصرية المشاركة',
    location: 'فيلاجيو مول، الدوحة',
    description: 'استمتع بخصم 20% حصري في متاجر الأزياء والإكسسوارات المشاركة داخل فيلاجيو مول.',
    validTill: '31 ديسمبر 2026',
    daysLeft: '52 يوماً',
    offerType: 'عرض محلي',
    terms: 'أظهر بطاقة جود الرقمية عند الدفع في المتاجر المشاركة بفيلاجيو مول.',
    highlightMeta: 'على بُعد 2.5 كم',
    nearbyLabel: 'على بُعد 2.5 كم',
  },
};

const AR_ALERTS_MAP: Record<string, { title: string; body: string; time: string }> = {
  'alert-1': {
    title: 'تم تحديث عرض كاريبو كوفي',
    body: 'استمتع بخصم 20% على جميع المشروبات والمأكولات في فيلاجيو مول والمدينة التعليمية.',
    time: 'منذ 18 دقيقة',
  },
  'alert-2': {
    title: 'إضافة امتياز تسوق جديد',
    body: 'يقدم متجر نايك في بلاس فاندوم الآن خصماً 20% على المجموعات الجديدة لأعضاء جود.',
    time: 'منذ ساعتين',
  },
  'alert-3': {
    title: 'تم التحقق من بطاقة جود الرقمية',
    body: 'عضوية العائلة والأصدقاء الخاصة بك (JD-204817) نشطة حتى 31 ديسمبر 2026.',
    time: 'أمس',
  },
};

export const getLocalizedOffer = (offer: OfferItem, lang: 'en' | 'ar') => {
  if (lang === 'en') {
    return {
      ...offer,
      categoryLabel: offer.category as string,
    };
  }
  const ar = AR_OFFERS_MAP[offer.id];
  if (!ar) {
    return {
      ...offer,
      categoryLabel: offer.category as string,
    };
  }
  return {
    ...offer,
    ...ar,
  };
};

export const getLocalizedAlert = (alert: AlertItem, lang: 'en' | 'ar'): AlertItem => {
  if (lang === 'en') return alert;
  const ar = AR_ALERTS_MAP[alert.id];
  return ar ? { ...alert, ...ar } : alert;
};

export interface ClientDemoMoodMatch {
  summary: string;
  suggestedCategory: 'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
  matches: { offerId: string; reason: string }[];
  followUpSuggestions: string[];
}

export const matchClientDemoMood = (
  query: string,
  lang: 'en' | 'ar'
): ClientDemoMoodMatch | null => {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const hasAny = (terms: string[]) => terms.some((t) => q.includes(t));

  if (
    hasAny([
      'stress',
      'stressed',
      'tired',
      'exhausted',
      'overwhelmed',
      'mood',
      'توتر',
      'متوتر',
      'تعبان',
      'إرهاق',
      'مضغوط',
    ]) &&
    !hasAny(['ice cream', 'icecream', 'shop', 'shopping', 'تسوق'])
  ) {
    return lang === 'ar'
      ? {
          summary:
            'هل تشعر بالتوتر؟ كوب قهوة دافئ سيجعلك في مزاج أفضل — إلى جانب خصم سبا للاسترخاء القريب منك.',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'caribou-coffee',
              reason: 'قهوة دافئة تحسّن مزاجك · على بُعد 1.2 كم',
            },
            {
              offerId: 'arabica-doha',
              reason: 'إسبريسو مختص يجدد نشاطك · على بُعد 2.4 كم',
            },
            {
              offerId: 'zulal-wellness',
              reason: 'خصم 25% على السبا للاسترخاء الكامل',
            },
          ],
          followUpSuggestions: ['آيس كريم قريب مني', 'أريد التسوق', 'قهوة قرب فيلاجيو'],
        }
      : {
          summary:
            'Feeling stressed? A warm coffee will put you in a better mood — plus calming spa savings are nearby.',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'caribou-coffee',
              reason: 'Coffee lifts your mood · 1.2 km away',
            },
            {
              offerId: 'arabica-doha',
              reason: 'Specialty espresso recharge · 2.4 km away',
            },
            {
              offerId: 'zulal-wellness',
              reason: '25% off thermal & spa unwind',
            },
          ],
          followUpSuggestions: ['Ice cream nearby', 'Shopping', 'Coffee near Villaggio'],
        };
  }

  if (
    hasAny([
      'ice cream',
      'icecream',
      'gelato',
      'sundae',
      'sweet',
      'dessert',
      'آيس كريم',
      'ايس كريم',
      'بوظة',
      'مثلجات',
      'حلى',
    ])
  ) {
    return lang === 'ar'
      ? {
          summary:
            'تشتهي آيس كريم منعش؟ إليك أقرب عروض الآيس كريم والحلويات المتاحة لك الآن.',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'baskin-robbins-qatar',
              reason: 'خصم 25% آيس كريم قريب · على بُعد 0.8 كم',
            },
            {
              offerId: 'cheesecake-factory',
              reason: 'حلويات وتشيزكيك مميزة · على بُعد 3.1 كم',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'مشروبات مثلجة في فيلاجيو · على بُعد 1.2 كم',
            },
          ],
          followUpSuggestions: ['أشعر بالتوتر', 'أريد التسوق', 'خصم 20% فأكثر'],
        }
      : {
          summary:
            'Craving ice cream? Here are the closest ice cream and chilled dessert offers near you right now.',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'baskin-robbins-qatar',
              reason: 'Ice cream scoops nearby · 0.8 km away',
            },
            {
              offerId: 'cheesecake-factory',
              reason: 'Signature desserts & sundaes · 3.1 km away',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'Iced blended treats at Villaggio · 1.2 km',
            },
          ],
          followUpSuggestions: ["I'm stressed", 'Shopping', '20%+ savings'],
        };
  }

  if (
    hasAny([
      'shop',
      'shopping',
      'villaggio',
      'mall',
      'fashion',
      'retail',
      'تسوق',
      'فيلاجيو',
      'مول',
      'شراء',
    ])
  ) {
    return lang === 'ar'
      ? {
          summary:
            'أنت قريب جداً من فيلاجيو مول — على بُعد 2.5 كم فقط! إليك عروض التسوق في فيلاجيو والمولات القريبة.',
          suggestedCategory: 'Shopping',
          matches: [
            {
              offerId: 'villaggio-shopping-pass',
              reason: 'فيلاجيو مول · على بُعد 2.5 كم فقط',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'استراحة تسوق داخل فيلاجيو مول',
            },
            {
              offerId: 'nike-store',
              reason: 'خصم 20% على الأحذية والملابس الرياضية',
            },
            {
              offerId: 'fnac-qatar',
              reason: 'خصم 15% على الكتب والإلكترونيات والهدايا',
            },
            {
              offerId: 'sephora-doha',
              reason: 'خصم 12% على العطور والعناية بالبشرة',
            },
          ],
          followUpSuggestions: ['أشعر بالتوتر', 'آيس كريم قريب مني', 'خصم 20% فأكثر'],
        }
      : {
          summary:
            "You're very near to Villaggio Mall — only 2.5 km away! Here are your Villaggio & Doha shopping privileges.",
          suggestedCategory: 'Shopping',
          matches: [
            {
              offerId: 'villaggio-shopping-pass',
              reason: 'Villaggio Mall · Only 2.5 km away',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'Shopping coffee break at Villaggio Mall',
            },
            {
              offerId: 'nike-store',
              reason: '20% off footwear & sportswear',
            },
            {
              offerId: 'fnac-qatar',
              reason: '15% off books, audio & gifts',
            },
            {
              offerId: 'sephora-doha',
              reason: '12% off skincare & fragrances',
            },
          ],
          followUpSuggestions: ["I'm stressed", 'Ice cream nearby', '20%+ savings'],
        };
  }

  return null;
};


