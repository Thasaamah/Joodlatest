export type ScreenId =
  | 'splash'
  | 'login'
  | 'home'
  | 'offer-details'
  | 'digital-card'
  | 'offers'
  | 'favorites'
  | 'alerts'
  | 'profile'
  | 'family'
  | 'games';

export interface OfferBranch {
  id: string;
  name: string;
  nameAr?: string;
  area: string;
  areaAr?: string;
  distance?: string;
  distanceAr?: string;
  hours?: string;
  isPrimary?: boolean;
}

export interface OfferDocument {
  id: string;
  title: string;
  titleAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  pdfUrl: string;
}

export interface OfferItem {
  id: string;
  brand: string;
  initials: string;
  badgeColor: string;
  category: 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
  scopeTag?: 'local' | 'international' | 'both';
  homeSummary: string;
  offerTag: string;
  headline: string;
  subline: string;
  location: string;
  branches?: OfferBranch[];
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  description: string;
  validTill: string;
  daysLeft: string;
  offerType: string;
  terms?: string;
  featuredOnHome?: boolean;
  collectionTags?: ('limited' | 'recent' | 'popular' | 'nearby' | 'exclusive' | string)[];
  highlightMeta?: string;
  nearbyLabel?: string;
  hours?: string;
  distanceLabel?: string;
  imageUrl?: string;
  pdfUrl?: string;
  pdfDocuments?: OfferDocument[];
  rating: number;
  ratingCount: number;
}

export const CATEGORY_GENERIC_IMAGES: Record<OfferItem['category'], string> = {
  Dining: '/src/assets/images/category_dining_1796288427872.jpg',
  Shopping: '/src/assets/images/category_shopping_1796288428298.jpg',
  Wellness: '/src/assets/images/category_wellness_1796288428384.jpg',
  Travel: '/src/assets/images/category_travel_1796288428843.jpg',
};

export interface AlertItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  offerId?: string;
  category?: 'offer' | 'family' | 'unlocked' | 'card';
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

export interface OurOfferCategoryConfig {
  id: string;
  label: string;
  labelAr: string;
  iconKey: 'near-me' | 'exclusive' | 'limited' | 'recent' | 'most-visited' | 'saved' | 'custom';
  /** Dynamic icon URL uploaded from Admin Portal (optional; falls back to iconKey). */
  iconUrl?: string;
  accentLight: string;
  accentDark: string;
  badgeBgLight: string;
  badgeBgDark: string;
}

export const OUR_OFFERS_CATEGORIES: OurOfferCategoryConfig[] = [
  {
    id: 'near-me',
    label: 'Near Me',
    labelAr: 'قريب مني',
    iconKey: 'near-me',
    accentLight: '#154894',
    accentDark: '#60A5FA',
    badgeBgLight: 'bg-white',
    badgeBgDark: 'bg-[#0B4EA2]/25',
  },
  {
    id: 'exclusive',
    label: 'Exclusive',
    labelAr: 'حصري',
    iconKey: 'exclusive',
    accentLight: '#154894',
    accentDark: '#93C5FD',
    badgeBgLight: 'bg-white',
    badgeBgDark: 'bg-sky-500/20',
  },
  {
    id: 'limited',
    label: 'Limited',
    labelAr: 'محدودة',
    iconKey: 'limited',
    accentLight: '#154894',
    accentDark: '#93C5FD',
    badgeBgLight: 'bg-white',
    badgeBgDark: 'bg-[#0B4EA2]/25',
  },
  {
    id: 'recent',
    label: 'Recently',
    labelAr: 'حديثاً',
    iconKey: 'recent',
    accentLight: '#154894',
    accentDark: '#93C5FD',
    badgeBgLight: 'bg-white',
    badgeBgDark: 'bg-[#0B4EA2]/25',
  },
  {
    id: 'most-visited',
    label: 'Most Visited',
    labelAr: 'الأكثر زيارة',
    iconKey: 'most-visited',
    accentLight: '#154894',
    accentDark: '#60A5FA',
    badgeBgLight: 'bg-white',
    badgeBgDark: 'bg-[#0B4EA2]/25',
  },
];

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
      'Simple light-themed login with animated JOOD header and Microsoft account sign-in.',
  },
  {
    id: 'home',
    title: 'Home',
    shortTitle: 'Home',
    approvedGroup: true,
    description:
      'Clean light-themed dashboard with time-of-day JOOD logo greeting, top-right notification bell, Mall of Qatar banner, and dynamic Our Offers filtration (Near Me, Exclusive, Limited, Recently, Saved).',
  },
  {
    id: 'offer-details',
    title: 'Offer Details',
    shortTitle: 'Offer',
    approvedGroup: true,
    description: 'Merchant privilege detail sheet with validity strip, saved toggle, gift, and redeem.',
  },
  {
    id: 'digital-card',
    title: 'Digital JOOD Card',
    shortTitle: 'My Card',
    approvedGroup: true,
    description: 'Executive Qatar Foundation × JOOD Digital ID Card with device-adaptive Wallet pass action.',
  },
  {
    id: 'offers',
    title: 'Categories',
    shortTitle: 'Categories',
    approvedGroup: false,
    description: 'Interactive Dining, Shopping, Wellness & Travel categories and privilege explorer accessible from the Categories tab.',
  },
  {
    id: 'favorites',
    title: 'Favorites',
    shortTitle: 'Favorites',
    approvedGroup: false,
    description: 'Saved favorite merchant privileges curated by the member.',
  },
  {
    id: 'alerts',
    title: 'Alerts & Updates',
    shortTitle: 'Alerts',
    approvedGroup: false,
    description: 'Member notifications and redemption updates accessible from the top-right bell.',
  },
  {
    id: 'profile',
    title: 'Member Profile',
    shortTitle: 'Profile',
    approvedGroup: false,
    description:
      'Profile hub featuring top Digital JOOD ID Card, unified Add to Wallet action, Prime-only Family access, English/Arabic switch, Light/Dark theme, newsletter toggle, support requests, and legal sheets.',
  },
];

export const OFFERS_DATA: OfferItem[] = [
  {
    id: 'shangrila-istanbul',
    brand: 'Shangri-La Bosphorus, Istanbul',
    initials: 'SL',
    badgeColor: '#B45309',
    category: 'Travel',
    homeSummary: 'Rates from €275',
    offerTag: 'JOOD member offer',
    headline: 'From €275',
    subline: 'with Breakfast included',
    location: 'Istanbul, Turkey',
    branches: [
      {
        id: 'shangrila-besiktas',
        name: 'Shangri-La Bosphorus Flagship',
        nameAr: 'فندق شانغريلا البوسفور الرئيسي',
        area: 'Sinanpaşa, Beşiktaş, Istanbul',
        areaAr: 'سنان باشا، بشيكتاش، إسطنبول',
        distance: 'International Partner',
        distanceAr: 'شريك دولي',
        hours: '24/7 Concierge · Breakfast 6:30 AM – 10:30 AM',
        isPrimary: true,
      },
    ],
    contactPhone: '+90 212 275 8888',
    contactEmail: 'reservations.slib@shangri-la.com',
    website: 'shangri-la.com/istanbul',
    description: 'Special luxury rates starting from €275 per night including daily breakfast at Shangri-La Bosphorus, Istanbul for Qatar Foundation members.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'International offer',
    terms: 'Mention Qatar Foundation JOOD partnership when booking. Subject to availability.',
    featuredOnHome: true,
    collectionTags: ['popular', 'recent'],
    highlightMeta: 'International Partner',
    hours: '24/7 Hotel Concierge · Breakfast 6:30 AM – 10:30 AM',
    distanceLabel: 'Istanbul, Turkey (International)',
    imageUrl: '',
    pdfDocuments: [
      {
        id: 'shangrila-rates',
        title: 'QF & Shangri-La Room Privilege Sheet.pdf',
        titleAr: 'جدول أسعار غرف شانغريلا لقطر فاونديشن.pdf',
        subtitle: 'Seasonal €275 Room Rates',
        subtitleAr: 'أسعار الغرف الموسمية 275 يورو',
        pdfUrl: 'assets/aistudio/Nike_Sample_Discount_Flyer_Landscape_8d688704.pdf',
      },
      {
        id: 'shangrila-spa',
        title: 'CHI Spa & Bosphorus Dining Benefits.pdf',
        titleAr: 'مزايا سبا CHI والمطاعم.pdf',
        subtitle: 'Member Dining & Wellness Guide',
        subtitleAr: 'دليل المطاعم والعافية للأعضاء',
        pdfUrl: 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf',
      },
    ],
    scopeTag: 'international',
    rating: 4.9,
    ratingCount: 118,
  },
  {
    id: 'hilton-the-pearl',
    brand: 'Hilton The Pearl Hotel & Residences',
    initials: 'HP',
    badgeColor: '#0B4EA2',
    category: 'Travel',
    homeSummary: 'Winter rates from QAR 500',
    offerTag: 'JOOD member offer',
    headline: 'From QAR 500',
    subline: 'Special Winter Rates including Breakfast',
    location: 'The Pearl Qatar, Doha',
    branches: [
      {
        id: 'hilton-pearl-main',
        name: 'Abraj Quartier · Tower 1',
        nameAr: 'أبراج كارتييه · البرج 1',
        area: 'The Pearl Qatar, Doha',
        areaAr: 'اللؤلؤة قطر، الدوحة',
        distance: '4.5 km away',
        distanceAr: 'على بُعد 4.5 كم',
        hours: '24/7 Front Desk · Check-in 3:00 PM',
        isPrimary: true,
      },
    ],
    contactPhone: '+974 4492 4444',
    contactEmail: 'doha.pearl@hilton.com',
    website: 'hilton.com/the-pearl',
    description: 'Special winter rates starting from QAR 500 per night including breakfast at Hilton The Pearl Hotel & Residences.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: '',
    featuredOnHome: true,
    collectionTags: ['popular', 'nearby'],
    highlightMeta: 'Hotels & Tourism',
    nearbyLabel: '4.5 km away',
    hours: '24/7 Front Desk · Check-in 3:00 PM',
    distanceLabel: '4.5 km away (~10 min drive)',
    imageUrl: '',
    pdfDocuments: [
      {
        id: 'hilton-winter-brochure',
        title: 'QF & Hilton The Pearl Offer Details.pdf',
        titleAr: 'تفاصيل عروض هيلتون اللؤلؤة وقطر فاونديشن.pdf',
        subtitle: 'Winter Staycation & Breakfast Rates',
        subtitleAr: 'أسعار الإقامة الشتوية شاملة الإفطار',
        pdfUrl: 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf',
      },
      {
        id: 'hilton-residences-guide',
        title: 'Hilton Pearl Residences Suite Packages.pdf',
        titleAr: 'باقات الأجنحة الفندقية هيلتون اللؤلؤة.pdf',
        subtitle: 'Long-Stay & Family Suites',
        subtitleAr: 'باقات الإقامة الطويلة والعائلية',
        pdfUrl: 'assets/aistudio/Nike_Sample_Discount_Flyer_Landscape_8d688704.pdf',
      },
    ],
    scopeTag: 'both',
    rating: 4.5,
    ratingCount: 42,
  },
  {
    id: 'toyota-vehicles',
    brand: 'Toyota Vehicles',
    initials: 'TY',
    badgeColor: '#DC2626',
    category: 'Shopping',
    homeSummary: 'Land Cruiser FJ from QAR 1,395/mo',
    offerTag: 'JOOD member offer',
    headline: 'QAR 1,395 /mo',
    subline: 'Toyota Land Cruiser FJ 2027 at 0% Profit Rate',
    location: 'Doha Showroom, Qatar',
    branches: [
      {
        id: 'toyota-al-wakrah',
        name: 'Al Wakrah Flagship Showroom',
        nameAr: 'معرض الوكرة الرئيسي',
        area: 'Al Wakrah Main Road, Doha',
        areaAr: 'طريق الوكرة الرئيسي، الدوحة',
        distance: '2.8 km away',
        distanceAr: 'على بُعد 2.8 كم',
        hours: 'Sat–Thu 8:00 AM – 9:00 PM · Fri 4:00 PM – 9:00 PM',
        isPrimary: true,
      },
      {
        id: 'toyota-salwa',
        name: 'Salwa Road Showroom',
        nameAr: 'معرض طريق سلوى',
        area: 'Salwa Road, Al Aziziya',
        areaAr: 'طريق سلوى، العزيزية',
        distance: '4.1 km away',
        distanceAr: 'على بُعد 4.1 كم',
        hours: 'Sat–Thu 8:00 AM – 9:00 PM',
      },
      {
        id: 'toyota-lusail',
        name: 'Lusail City Gallery',
        nameAr: 'صالة عرض مدينة لوسيل',
        area: 'Marina District, Lusail',
        areaAr: 'منطقة المارينا، لوسيل',
        distance: '11.4 km away',
        distanceAr: 'على بُعد 11.4 كم',
        hours: 'Daily 10:00 AM – 10:00 PM',
      },
    ],
    contactPhone: '+974 4428 7777',
    contactEmail: 'fleet@toyotaqatar.com.qa',
    website: 'toyotaqatar.com',
    description: 'Exclusive Qatar Foundation member rates: Toyota Land Cruiser FJ 2027 starting from QAR 1,395 per month at 0% profit rate.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Automotive - Car Dealers',
    terms: 'Valid for Qatar Foundation staff and personnel with valid JOOD ID. T&C apply.',
    featuredOnHome: true,
    collectionTags: ['popular', 'recent'],
    highlightMeta: '0% Profit Rate',
    nearbyLabel: '2.8 km away',
    hours: 'Sat–Thu 8:00 AM – 9:00 PM · Fri 4:00 PM – 9:00 PM',
    distanceLabel: '2.8 km away (~8 min drive)',
    imageUrl: '',
    pdfUrl: 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf',
    pdfDocuments: [
      {
        id: 'toyota-fj-flyer',
        title: 'Land Cruiser FJ 2027 Offer Flyer.pdf',
        titleAr: 'نشرة عرض لاندكروزر FJ 2027.pdf',
        subtitle: '0% Profit Rate Breakdown',
        subtitleAr: 'تفاصيل عرض 0% مرابحة',
        pdfUrl: 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf',
      },
      {
        id: 'toyota-fleet-pricing',
        title: 'QF Staff Full Model Lineup & Pricing.pdf',
        titleAr: 'أسعار جميع موديلات تويوتا لأعضاء QF.pdf',
        subtitle: 'SUV & Sedan Monthly Rates',
        subtitleAr: 'الأسعار الشهرية لجميع الفئات',
        pdfUrl: 'assets/aistudio/Nike_Sample_Discount_Flyer_Landscape_8d688704.pdf',
      },
      {
        id: 'toyota-service-pkg',
        title: 'Service & Warranty Package Guide.pdf',
        titleAr: 'دليل باقة الصيانة والضمان.pdf',
        subtitle: 'Showroom & Maintenance Terms',
        subtitleAr: 'تفاصيل الضمان والمعرض',
        pdfUrl: 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf',
      },
    ],
    scopeTag: 'local',
    rating: 4.7,
    ratingCount: 86,
  },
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
    branches: [
      { id: 'cc-villaggio', name: 'Villaggio Mall', nameAr: 'فيلاجيو مول', area: 'Al Waab, Doha', areaAr: 'الوعب، الدوحة', distance: '1.2 km away', distanceAr: '1.2 كم', hours: '7:30 AM – 11:30 PM', isPrimary: true },
      { id: 'cc-ec', name: 'Education City Student Center', nameAr: 'المركز الطلابي - المدينة التعليمية', area: 'Ar-Rayyan, Education City', areaAr: 'المدينة التعليمية، الريان', distance: '0.6 km away', distanceAr: '0.6 كم', hours: '7:00 AM – 9:00 PM' },
      { id: 'cc-moq', name: 'Mall of Qatar', nameAr: 'قطر مول', area: 'Al Jahhaniya, Al Rayyan', areaAr: 'الجهانية، الريان', distance: '5.4 km away', distanceAr: '5.4 كم', hours: '8:00 AM – 12:00 AM' },
      { id: 'cc-dfc', name: 'Doha Festival City', nameAr: 'دوحة فيستيفال سيتي', area: 'Umm Salal Mohammed', areaAr: 'أم صلال محمد', distance: '8.1 km away', distanceAr: '8.1 كم', hours: '8:00 AM – 12:00 AM' },
      { id: 'cc-vendome', name: 'Place Vendôme', nameAr: 'بلاس فاندوم', area: 'Lusail Marina', areaAr: 'مارينا لوسيل', distance: '12.3 km away', distanceAr: '12.3 كم', hours: '8:00 AM – 12:00 AM' },
      { id: 'cc-citycenter', name: 'City Center Doha', nameAr: 'سيتي سنتر الدوحة', area: 'West Bay, Doha', areaAr: 'الخليج الغربي، الدوحة', distance: '7.8 km away', distanceAr: '7.8 كم', hours: '8:00 AM – 11:30 PM' },
      { id: 'cc-lagoona', name: 'Lagoona Mall', nameAr: 'لاجونا مول', area: 'West Bay Lagoon', areaAr: 'بحيرة الخليج الغربي', distance: '9.5 km away', distanceAr: '9.5 كم', hours: '8:00 AM – 11:00 PM' },
      { id: 'cc-msheireb', name: 'Msheireb Downtown', nameAr: 'مشيرب قلب الدوحة', area: 'Msheireb, Doha', areaAr: 'مشيرب، الدوحة', distance: '6.2 km away', distanceAr: '6.2 كم', hours: '7:00 AM – 11:30 PM' },
      { id: 'cc-pearl', name: 'Medina Centrale', nameAr: 'مدينة سنترال - اللؤلؤة', area: 'The Pearl Qatar', areaAr: 'اللؤلؤة قطر', distance: '10.6 km away', distanceAr: '10.6 كم', hours: '7:30 AM – 12:00 AM' },
      { id: 'cc-landmark', name: 'Landmark Mall', nameAr: 'لاندمارك مول', area: 'Al Gharaffa, Doha', areaAr: 'الغرافة، الدوحة', distance: '3.9 km away', distanceAr: '3.9 كم', hours: '8:00 AM – 11:00 PM' },
      { id: 'cc-wakra', name: 'Al Wakrah Boulevard', nameAr: 'بوليفارد الوكرة', area: 'Al Wakrah', areaAr: 'الوكرة', distance: '15.2 km away', distanceAr: '15.2 كم', hours: '7:30 AM – 11:30 PM' },
      { id: 'cc-hmc', name: 'Hamad Medical City', nameAr: 'مدينة حمد الطبية', area: 'Bin Omran, Doha', areaAr: 'بن عمران، الدوحة', distance: '4.4 km away', distanceAr: '4.4 كم', hours: '6:30 AM – 10:00 PM' },
    ],
    contactPhone: '+974 4412 8899',
    contactEmail: 'care@cariboucoffee.com.qa',
    website: 'cariboucoffee.com.qa',
    description: 'Enjoy 20% discount when you dine in or take away at Caribou Coffee.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card to the cashier. One redemption per visit.',
    featuredOnHome: true,
    collectionTags: ['popular', 'limited', 'nearby'],
    highlightMeta: '1.8k visits',
    nearbyLabel: '1.2 km away',
    hours: 'Sun–Wed 7:30 AM – 11:00 PM · Thu–Sat 7:30 AM – 12:00 AM',
    distanceLabel: '1.2 km away (~4 min drive)',
    imageUrl: '/src/assets/images/offer_caribou_coffee_1796291868651.jpg',
    scopeTag: 'local',
    rating: 4.8,
    ratingCount: 214,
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
    branches: [
      { id: 'nike-vendome', name: 'Place Vendôme Flagship', nameAr: 'بلاس فاندوم الرئيسي', area: 'Lusail Marina', areaAr: 'مارينا لوسيل', distance: '8.4 km away', distanceAr: '8.4 كم', hours: '10:00 AM – 11:00 PM', isPrimary: true },
      { id: 'nike-villaggio', name: 'Villaggio Mall', nameAr: 'فيلاجيو مول', area: 'Al Waab, Doha', areaAr: 'الوعب، الدوحة', distance: '2.1 km away', distanceAr: '2.1 كم', hours: '9:30 AM – 11:00 PM' },
      { id: 'nike-dfc', name: 'Doha Festival City', nameAr: 'دوحة فيستيفال سيتي', area: 'Umm Salal Mohammed', areaAr: 'أم صلال محمد', distance: '7.5 km away', distanceAr: '7.5 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'nike-moq', name: 'Mall of Qatar', nameAr: 'قطر مول', area: 'Al Rayyan', areaAr: 'الريان', distance: '5.9 km away', distanceAr: '5.9 كم', hours: '10:00 AM – 11:00 PM' },
    ],
    contactPhone: '+974 4481 3040',
    contactEmail: 'doha.concierge@nike-retail.qa',
    website: 'nike.com/qa',
    description: 'Receive 20% off full-price athletic footwear, apparel, and training accessories across Doha locations.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Present your Digital JOOD card at checkout. Excludes limited edition releases.',
    featuredOnHome: true,
    collectionTags: ['popular', 'recent'],
    highlightMeta: '1.4k visits',
    hours: 'Sun–Wed 10:00 AM – 10:00 PM · Thu–Sat 10:00 AM – 12:00 AM',
    distanceLabel: '8.4 km away (~15 min drive)',
    imageUrl: '/src/assets/images/offer_nike_store_1796291868355.jpg',
    pdfUrl: 'assets/aistudio/Nike_Sample_Discount_Flyer_Landscape_8d688704.pdf',
    scopeTag: 'both',
    rating: 4.6,
    ratingCount: 163,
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
    branches: [
      {
        id: 'cf-dfc',
        name: 'Doha Festival City · Ground Floor',
        nameAr: 'دوحة فيستيفال سيتي · الطابق الأرضي',
        area: 'Umm Salal Mohammed, Doha',
        areaAr: 'أم صلال محمد، الدوحة',
        distance: '3.1 km away',
        distanceAr: '3.1 كم',
        hours: '10:00 AM – 12:30 AM',
        isPrimary: true,
      },
    ],
    contactPhone: '+974 4451 7780',
    contactEmail: 'guestcare.qa@thecheesecakefactory.com',
    website: 'thecheesecakefactory.com',
    description: 'Enjoy 10% savings across all main courses, signature cheesecakes, and handcrafted beverages.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card before requesting the bill. Valid for dine-in up to 6 guests.',
    featuredOnHome: true,
    collectionTags: ['limited', 'popular', 'nearby'],
    highlightMeta: 'Ends in 4 days',
    nearbyLabel: '3.1 km away',
    hours: 'Sun–Wed 10:00 AM – 11:00 PM · Thu–Sat 10:00 AM – 12:30 AM',
    distanceLabel: '3.1 km away (~7 min drive)',
    imageUrl: '/src/assets/images/offer_cheesecake_factory_1796291868916.jpg',
    scopeTag: 'local',
    rating: 4.7,
    ratingCount: 149,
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
    branches: [
      { id: 'fnac-lagoona', name: 'Lagoona Mall', nameAr: 'لاجونا مول', area: 'West Bay Lagoon, Doha', areaAr: 'بحيرة الخليج الغربي، الدوحة', distance: '7.2 km away', distanceAr: '7.2 كم', hours: '10:00 AM – 11:00 PM', isPrimary: true },
      { id: 'fnac-dfc', name: 'Doha Festival City', nameAr: 'دوحة فيستيفال سيتي', area: 'Umm Salal Mohammed', areaAr: 'أم صلال محمد', distance: '8.0 km away', distanceAr: '8.0 كم', hours: '10:00 AM – 11:30 PM' },
    ],
    contactPhone: '+974 4436 2222',
    contactEmail: 'service@fnac.qa',
    website: 'fnac.qa',
    description: 'Save 15% on curated books, design stationery, and selected consumer electronics.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Valid in-store upon presenting your active Digital JOOD pass.',
    collectionTags: ['recent'],
    highlightMeta: 'Added 2d ago',
    hours: 'Sun–Wed 10:00 AM – 10:00 PM · Thu–Sat 10:00 AM – 11:30 PM',
    distanceLabel: '7.2 km away (~14 min drive)',
    imageUrl: '/src/assets/images/offer_fnac_qatar_1796291868302.jpg',
    scopeTag: 'local',
    rating: 4.4,
    ratingCount: 57,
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
    branches: [
      { id: 'ar-msheireb', name: 'Msheireb Downtown', nameAr: 'مشيرب قلب الدوحة', area: 'Barahat Msheireb, Doha', areaAr: 'براحة مشيرب، الدوحة', distance: '2.4 km away', distanceAr: '2.4 كم', hours: '7:00 AM – 11:30 PM', isPrimary: true },
      { id: 'ar-vendome', name: 'Place Vendôme', nameAr: 'بلاس فاندوم', area: 'Lusail', areaAr: 'لوسيل', distance: '11.8 km away', distanceAr: '11.8 كم', hours: '8:00 AM – 12:00 AM' },
      { id: 'ar-pearl', name: 'Porto Arabia', nameAr: 'بورتو أرابيا - اللؤلؤة', area: 'The Pearl Qatar', areaAr: 'اللؤلؤة قطر', distance: '10.2 km away', distanceAr: '10.2 كم', hours: '7:00 AM – 12:00 AM' },
      { id: 'ar-katara', name: 'Katara South Hills', nameAr: 'تلال كتارا الجنوبية', area: 'Katara Cultural Village', areaAr: 'الحي الثقافي كتارا', distance: '8.7 km away', distanceAr: '8.7 كم', hours: '8:00 AM – 11:30 PM' },
    ],
    contactPhone: '+974 4002 1840',
    contactEmail: 'hello@arabica.qa',
    website: 'arabica.coffee',
    description: 'Enjoy 15% privilege savings on single-origin espresso drinks and packaged coffee beans.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: '',
    collectionTags: ['limited', 'recent', 'nearby'],
    highlightMeta: 'Ends Sunday',
    nearbyLabel: '2.4 km away',
    hours: 'Daily 7:00 AM – 11:30 PM',
    distanceLabel: '2.4 km away (~6 min drive)',
    imageUrl: '/src/assets/images/offer_arabica_doha_1796291883040.jpg',
    scopeTag: 'local',
    rating: 4.9,
    ratingCount: 192,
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
    branches: [
      { id: 'sp-citycenter', name: 'City Center Doha', nameAr: 'سيتي سنتر الدوحة', area: 'West Bay, Doha', areaAr: 'الخليج الغربي، الدوحة', distance: '3.5 km away', distanceAr: '3.5 كم', hours: '10:00 AM – 11:00 PM', isPrimary: true },
      { id: 'sp-vendome', name: 'Place Vendôme', nameAr: 'بلاس فاندوم', area: 'Lusail Marina', areaAr: 'مارينا لوسيل', distance: '11.5 km away', distanceAr: '11.5 كم', hours: '10:00 AM – 12:00 AM' },
      { id: 'sp-villaggio', name: 'Villaggio Mall', nameAr: 'فيلاجيو مول', area: 'Al Waab, Doha', areaAr: 'الوعب، الدوحة', distance: '1.9 km away', distanceAr: '1.9 كم', hours: '10:00 AM – 11:00 PM' },
      { id: 'sp-dfc', name: 'Doha Festival City', nameAr: 'دوحة فيستيفال سيتي', area: 'Umm Salal', areaAr: 'أم صلال', distance: '7.9 km away', distanceAr: '7.9 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'sp-moq', name: 'Mall of Qatar', nameAr: 'قطر مول', area: 'Al Rayyan', areaAr: 'الريان', distance: '5.5 km away', distanceAr: '5.5 كم', hours: '10:00 AM – 11:00 PM' },
    ],
    contactPhone: '+974 4449 5900',
    contactEmail: 'concierge.qa@sephora.me',
    website: 'sephora.qa',
    description: 'Unlock 12% savings on selected skincare, cosmetics, and fragrance lines.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: 'Show your Digital JOOD card at the counter prior to payment.',
    collectionTags: ['popular', 'nearby'],
    highlightMeta: '980 visits',
    nearbyLabel: '3.5 km away',
    hours: 'Sat–Wed 10:00 AM – 10:00 PM · Thu–Fri 10:00 AM – 12:00 AM',
    distanceLabel: '3.5 km away (~9 min drive)',
    imageUrl: '/src/assets/images/offer_sephora_doha_1796291884685.jpg',
    scopeTag: 'both',
    rating: 4.6,
    ratingCount: 112,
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
    branches: [
      {
        id: 'zulal-main',
        name: 'Zulal Wellness Resort by Chiva-Som',
        nameAr: 'منتجع زلال الصحي من شيفا سوم',
        area: 'Al Ruwais, North Qatar',
        areaAr: 'الرويس، شمال قطر',
        distance: '85 km north',
        distanceAr: '85 كم شمالاً',
        hours: 'Daily 9:00 AM – 9:00 PM (Advance booking)',
        isPrimary: true,
      },
    ],
    contactPhone: '+974 4477 6500',
    contactEmail: 'reservations@zulal.com',
    website: 'zulal.com',
    description:
      'Unwind with 25% exclusive savings on holistic spa rituals, hydrotherapy circuits, and wellness dining.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Wellness privilege',
    terms: 'Advance reservation required using your active Digital JOOD member ID.',
    collectionTags: ['limited', 'recent'],
    highlightMeta: '5 days left',
    hours: 'Daily 9:00 AM – 9:00 PM (Advance booking)',
    distanceLabel: '85 km north (~55 min highway drive)',
    imageUrl: '/src/assets/images/offer_zulal_wellness_1796291883715.jpg',
    scopeTag: 'local',
    rating: 4.9,
    ratingCount: 64,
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
    branches: [
      {
        id: 'dq-msheireb',
        name: 'Discover Qatar Concierge Desk',
        nameAr: 'مكتب اكتشف قطر للاستقبال',
        area: 'Msheireb & Online Member Portal',
        areaAr: 'مشيرب وبوابة الأعضاء الإلكترونية',
        distance: '4.0 km away',
        distanceAr: '4.0 كم',
        hours: 'Sun–Thu 8:00 AM – 6:00 PM (24/7 Online)',
        isPrimary: true,
      },
    ],
    contactPhone: '+974 4423 7999',
    contactEmail: 'dq.partners@qatarairways.com.qa',
    website: 'discoverqatar.qa',
    description:
      'Enjoy 15% preferred member rates on luxury weekend staycations, resort transfers, and curated excursions.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Travel privilege',
    terms: 'Book via member portal and present your Digital JOOD card upon check-in.',
    collectionTags: ['recent', 'popular'],
    highlightMeta: 'Added today',
    hours: 'Sun–Thu 8:00 AM – 6:00 PM (24/7 Online Booking)',
    distanceLabel: 'Online Portal & Doha Desk (4.0 km)',
    imageUrl: '/src/assets/images/offer_qatar_holidays_1796291884889.jpg',
    scopeTag: 'both',
    rating: 4.7,
    ratingCount: 73,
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
    branches: [
      { id: 'br-rayyan', name: 'Al Rayyan Main Branch', nameAr: 'فرع الريان الرئيسي', area: 'Al Rayyan, Doha', areaAr: 'الريان، الدوحة', distance: '0.8 km away', distanceAr: '0.8 كم', hours: '10:00 AM – 12:00 AM', isPrimary: true },
      { id: 'br-villaggio', name: 'Villaggio Mall', nameAr: 'فيلاجيو مول', area: 'Al Waab, Doha', areaAr: 'الوعب، الدوحة', distance: '1.3 km away', distanceAr: '1.3 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-ec', name: 'Education City Food Court', nameAr: 'ردهه طعام المدينة التعليمية', area: 'Education City', areaAr: 'المدينة التعليمية', distance: '0.9 km away', distanceAr: '0.9 كم', hours: '9:00 AM – 10:00 PM' },
      { id: 'br-moq', name: 'Mall of Qatar', nameAr: 'قطر مول', area: 'Al Jahhaniya', areaAr: 'الجهانية', distance: '5.4 km away', distanceAr: '5.4 كم', hours: '10:00 AM – 12:00 AM' },
      { id: 'br-dfc', name: 'Doha Festival City', nameAr: 'دوحة فيستيفال سيتي', area: 'Umm Salal', areaAr: 'أم صلال', distance: '8.1 km away', distanceAr: '8.1 كم', hours: '10:00 AM – 12:00 AM' },
      { id: 'br-vendome', name: 'Place Vendôme', nameAr: 'بلاس فاندوم', area: 'Lusail', areaAr: 'لوسيل', distance: '12.1 km away', distanceAr: '12.1 كم', hours: '10:00 AM – 12:00 AM' },
      { id: 'br-citycenter', name: 'City Center Doha', nameAr: 'سيتي سنتر الدوحة', area: 'West Bay', areaAr: 'الخليج الغربي', distance: '7.6 km away', distanceAr: '7.6 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-landmark', name: 'Landmark Mall', nameAr: 'لاندمارك مول', area: 'Al Gharaffa', areaAr: 'الغرافة', distance: '3.8 km away', distanceAr: '3.8 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-ezdan-g', name: 'Ezdan Mall Al Gharaffa', nameAr: 'إزدان مول الغرافة', area: 'Al Gharaffa', areaAr: 'الغرافة', distance: '4.1 km away', distanceAr: '4.1 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-ezdan-w', name: 'Ezdan Mall Al Wakrah', nameAr: 'إزدان مول الوكرة', area: 'Al Wakrah', areaAr: 'الوكرة', distance: '14.8 km away', distanceAr: '14.8 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-gulf', name: 'Gulf Mall', nameAr: 'جلف مول', area: 'Al Gharaffa', areaAr: 'الغرافة', distance: '4.3 km away', distanceAr: '4.3 كم', hours: '10:00 AM – 11:00 PM' },
      { id: 'br-tawar', name: 'Tawar Mall', nameAr: 'طوار مول', area: 'Al Duhail', areaAr: 'الدحيل', distance: '5.1 km away', distanceAr: '5.1 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-mirqab', name: 'Mirqab Mall', nameAr: 'المرقاب مول', area: 'Al Nasr, Doha', areaAr: 'النصر، الدوحة', distance: '5.7 km away', distanceAr: '5.7 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-hyatt', name: 'Hyatt Plaza', nameAr: 'حياة بلازا', area: 'Al Waab', areaAr: 'الوعب', distance: '1.5 km away', distanceAr: '1.5 كم', hours: '10:00 AM – 11:30 PM' },
      { id: 'br-dar', name: 'Dar Al Salam Mall', nameAr: 'دار السلام مول', area: 'Abu Hamour', areaAr: 'أبو هامور', distance: '6.3 km away', distanceAr: '6.3 كم', hours: '10:00 AM – 11:00 PM' },
      { id: 'br-alkhor', name: 'Al Khor Mall', nameAr: 'الخور مول', area: 'Al Khor', areaAr: 'الخور', distance: '39.0 km away', distanceAr: '39.0 كم', hours: '10:00 AM – 11:00 PM' },
      { id: 'br-souq', name: 'Souq Waqif Boutique', nameAr: 'فرع سوق واقف', area: 'Al Jasra, Doha', areaAr: 'الجسرة، الدوحة', distance: '6.9 km away', distanceAr: '6.9 كم', hours: '10:00 AM – 12:30 AM' },
      { id: 'br-pearl', name: 'The Pearl Porto Arabia', nameAr: 'بورتو أرابيا - اللؤلؤة', area: 'The Pearl Qatar', areaAr: 'اللؤلؤة قطر', distance: '10.4 km away', distanceAr: '10.4 كم', hours: '10:00 AM – 12:00 AM' },
      { id: 'br-lusail', name: 'Lusail Boulevard', nameAr: 'بوليفارد لوسيل', area: 'Lusail City', areaAr: 'مدينة لوسيل', distance: '11.9 km away', distanceAr: '11.9 كم', hours: '10:00 AM – 12:30 AM' },
      { id: 'br-katara', name: 'Katara Beach Promenade', nameAr: 'كورنيش كتارا', area: 'Katara Cultural Village', areaAr: 'كتارا', distance: '8.8 km away', distanceAr: '8.8 كم', hours: '10:00 AM – 12:00 AM' },
    ],
    contactPhone: '+974 4488 3131',
    contactEmail: 'qatar@baskinrobbins.me',
    website: 'baskinrobbins.me',
    description:
      'Cool down with 25% off double scoops, waffle cones, sundaes, and ice cream cakes for JOOD members.',
    validTill: '31 Dec 2026',
    daysLeft: '52 days',
    offerType: 'Local offer',
    terms: '',
    collectionTags: ['nearby', 'popular', 'limited'],
    highlightMeta: '0.8 km away',
    nearbyLabel: '0.8 km away',
    hours: 'Daily 10:00 AM – 12:00 AM',
    distanceLabel: '0.8 km away (~3 min drive)',
    imageUrl: 'custom:ice-cream',
    scopeTag: 'local',
    rating: 4.5,
    ratingCount: 91,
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
    branches: [
      { id: 'vm-gate1', name: 'Gate 1 Fashion Boulevard', nameAr: 'بوابة 1 للأزياء', area: 'Villaggio Mall North', areaAr: 'فيلاجيو مول الشمالي', distance: '2.1 km away', distanceAr: '2.1 كم', hours: '9:00 AM – 10:30 PM' },
      { id: 'vm-atrium', name: 'Main Atrium Concierge Desk', nameAr: 'مكتب الردهة الرئيسية', area: 'Villaggio Mall, Al Waab', areaAr: 'فيلاجيو مول، الوعب', distance: '2.3 km away', distanceAr: '2.3 كم', hours: '9:00 AM – 11:00 PM', isPrimary: true },
      { id: 'vm-canal', name: 'Canal Walk Boutiques', nameAr: 'متاجر ممشى القناة', area: 'Villaggio Center', areaAr: 'وسط فيلاجيو', distance: '2.4 km away', distanceAr: '2.4 كم', hours: '9:00 AM – 11:00 PM' },
      { id: 'vm-sports', name: 'Sports & Athleisure Wing', nameAr: 'جناح الرياضة', area: 'Villaggio Mall East', areaAr: 'فيلاجيو مول الشرقي', distance: '2.5 km away', distanceAr: '2.5 كم', hours: '9:00 AM – 11:00 PM' },
      { id: 'vm-viadomo', name: 'Via Domo Luxury Wing', nameAr: 'جناح فيا دومو الفاخر', area: 'Villaggio Mall West', areaAr: 'فيلاجيو مول الغربي', distance: '2.6 km away', distanceAr: '2.6 كم', hours: '10:00 AM – 11:00 PM' },
      { id: 'vm-gondola', name: 'Gondolania Lifestyle Zone', nameAr: 'منطقة جندولانيا', area: 'Villaggio Mall South', areaAr: 'فيلاجيو مول الجنوبي', distance: '2.8 km away', distanceAr: '2.8 كم', hours: '10:00 AM – 11:00 PM' },
    ],
    contactPhone: '+974 4422 7400',
    contactEmail: 'concierge@villaggioqatar.com',
    website: 'villaggioqatar.com',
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
    hours: 'Sun–Wed 9:00 AM – 10:00 PM · Thu–Sat 9:00 AM – 11:00 PM',
    distanceLabel: '2.5 km away (~5 min drive)',
    imageUrl: '/src/assets/images/category_shopping_1796288428298.jpg',
    scopeTag: 'local',
    rating: 4.6,
    ratingCount: 105,
  },
];

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alert-1',
    title: 'New offer unlocked',
    body: 'Toyota Vehicles 0% Profit Rate on Land Cruiser FJ 2027 is now unlocked for QF members.',
    time: '12m ago',
    unread: true,
    offerId: 'toyota-vehicles',
    category: 'unlocked',
  },
  {
    id: 'alert-2',
    title: 'Family member added',
    body: 'Amina Ismail joined your Family pass and can now redeem JOOD privileges.',
    time: '1h ago',
    unread: true,
    category: 'family',
  },
  {
    id: 'alert-3',
    title: 'Caribou Coffee · 20% OFF',
    body: 'Enjoy 20% OFF all beverages and food items at Villaggio Mall and Education City.',
    time: '3h ago',
    unread: false,
    offerId: 'caribou-coffee',
    category: 'offer',
  },
  {
    id: 'alert-4',
    title: 'Hilton The Pearl winter rates',
    body: 'Special winter rates from QAR 500 per night including breakfast at The Pearl Qatar.',
    time: 'Yesterday',
    unread: false,
    offerId: 'hilton-the-pearl',
    category: 'offer',
  },
  {
    id: 'alert-5',
    title: 'Digital JOOD Card verified',
    body: 'Your Qatar Foundation membership (JD-204817) is active through 31 Dec 2026.',
    time: '2d ago',
    unread: false,
    category: 'card',
  },
];

export const LIVE_DEMO_ALERTS: AlertItem[] = [
  {
    id: 'alert-live-caribou',
    title: 'Caribou Coffee · 1.2 km away',
    body: 'Nearby at Villaggio Mall — show your JOOD pass for 20% OFF drinks & food.',
    time: 'Just now',
    unread: true,
    offerId: 'caribou-coffee',
    category: 'offer',
  },
  {
    id: 'alert-live-unlocked',
    title: 'New offer unlocked · Hilton The Pearl',
    body: 'Winter staycation rates from QAR 500 with breakfast are now unlocked for you.',
    time: 'Just now',
    unread: true,
    offerId: 'hilton-the-pearl',
    category: 'unlocked',
  },
  {
    id: 'alert-live-family',
    title: 'Family member added',
    body: 'Omar Ismail accepted your Family pass (2 of 15 slots active).',
    time: 'Just now',
    unread: true,
    category: 'family',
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
    terms?: string;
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
    terms: '',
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
    terms: '',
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
    title: 'تم فتح عرض جديد',
    body: 'عرض سيارات تويوتا بمرابحة 0% على لاندكروزر FJ 2027 متاح الآن لأعضاء مؤسسة قطر.',
    time: 'منذ 12 دقيقة',
  },
  'alert-2': {
    title: 'تمت إضافة فرد عائلة',
    body: 'انضمت أمينة إسماعيل إلى بطاقة العائلة الخاصة بك ويمكنها الاستفادة من مزايا جود.',
    time: 'منذ ساعة',
  },
  'alert-3': {
    title: 'كاريبو كوفي · خصم 20%',
    body: 'استمتع بخصم 20% على جميع المشروبات والمأكولات في فيلاجيو مول والمدينة التعليمية.',
    time: 'منذ 3 ساعات',
  },
  'alert-4': {
    title: 'عروض الشتاء في هيلتون اللؤلؤة',
    body: 'أسعار شتوية خاصة تبدأ من 500 ر.ق لليلة شاملة الإفطار في اللؤلؤة قطر.',
    time: 'أمس',
  },
  'alert-5': {
    title: 'تم التحقق من بطاقة جود الرقمية',
    body: 'عضوية مؤسسة قطر الخاصة بك (JD-204817) نشطة حتى 31 ديسمبر 2026.',
    time: 'منذ يومين',
  },
  'alert-live-caribou': {
    title: 'كاريبو كوفي · على بُعد 1.2 كم',
    body: 'بالقرب منك في فيلاجيو مول — أبرز بطاقة جود لخصم 20% على المشروبات والمأكولات.',
    time: 'الآن',
  },
  'alert-live-unlocked': {
    title: 'تم فتح عرض جديد · هيلتون اللؤلؤة',
    body: 'تم تفعيل أسعار الإقامة الشتوية من 500 ر.ق لليلة مع الإفطار لك الآن.',
    time: 'الآن',
  },
  'alert-live-family': {
    title: 'تمت إضافة فرد عائلة',
    body: 'قبل عمر إسماعيل دعوة بطاقة العائلة (2 من 15 مقعداً نشطاً).',
    time: 'الآن',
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

const parseBranchDistanceKm = (distance?: string): number => {
  if (!distance) return 9999;
  const match = distance.match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 9999;
};

export const getLocalizedBranches = (offer: OfferItem, lang: 'en' | 'ar'): OfferBranch[] => {
  const rawList =
    offer.branches && offer.branches.length > 0
      ? [...offer.branches].slice(0, 20)
      : [
          {
            id: `${offer.id}-primary`,
            name: offer.location,
            area: offer.location,
            distance: offer.nearbyLabel || offer.distanceLabel || '',
            hours: offer.hours,
            isPrimary: true,
          },
        ];

  const sortedByNearest = rawList.sort(
    (a, b) => parseBranchDistanceKm(a.distance) - parseBranchDistanceKm(b.distance)
  );

  return sortedByNearest.map((b) => ({
    ...b,
    name: lang === 'ar' && b.nameAr ? b.nameAr : b.name,
    area: lang === 'ar' && b.areaAr ? b.areaAr : b.area,
    distance: lang === 'ar' && b.distanceAr ? b.distanceAr : b.distance,
  }));
};

export const getLocalizedDocuments = (
  offer: OfferItem,
  lang: 'en' | 'ar'
): OfferDocument[] => {
  if (offer.pdfDocuments && offer.pdfDocuments.length > 0) {
    return offer.pdfDocuments.map((doc) => ({
      ...doc,
      title: lang === 'ar' && doc.titleAr ? doc.titleAr : doc.title,
      subtitle: lang === 'ar' && doc.subtitleAr ? doc.subtitleAr : doc.subtitle,
    }));
  }
  const singlePdfUrl =
    offer.pdfUrl || 'assets/aistudio/Toyota_Discount_Flyer_2_Page_Portrait_97de8cd3.pdf';
  return [
    {
      id: `${offer.id}-brochure`,
      title:
        lang === 'ar'
          ? `كتيب عرض ${offer.brand}.pdf`
          : `QF & ${offer.brand} Offer Details.pdf`,
      subtitle: lang === 'ar' ? 'كتيب العرض الرسمي' : 'Official Offer Brochure',
      pdfUrl: singlePdfUrl,
    },
  ];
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
  lang: 'en' | 'ar',
  contextOfferIds: string[] = []
): ClientDemoMoodMatch | null => {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const hasAny = (terms: string[]) => terms.some((t) => q.includes(t));

  // Conversational follow-up handling when offers are already on screen
  if (contextOfferIds.length > 0) {
    const contextOffers = contextOfferIds
      .map((id) => OFFERS_DATA.find((o) => o.id === id))
      .filter((o): o is OfferItem => Boolean(o));

    if (contextOffers.length > 0) {
      const isAskingDistance =
        hasAny([
          'how far',
          'distance',
          'far is',
          'km',
          'away',
          'minutes',
          'drive',
          'location',
          'where is',
          'which branch',
          'كم يبعد',
          'المسافة',
          'بعيد',
          'وين',
          'موقع',
        ]) && !hasAny(['ice cream', 'shop', 'shopping', 'stress', 'spa', 'آيس كريم', 'تسوق']);

      if (isAskingDistance) {
        const lines = contextOffers.slice(0, 3).map((o) => {
          const loc = getLocalizedOffer(o, lang);
          const dist = o.distanceLabel || o.nearbyLabel || loc.nearbyLabel || loc.location;
          return `${loc.brand} (${loc.location}): ${dist}`;
        });
        return {
          summary:
            lang === 'ar'
              ? `أكيد! إليك أقرب المسافات من موقعك الحالي:\n• ${lines.join('\n• ')}\nهل تود معرفة أوقات الدوام أو الفروع الأخرى؟`
              : `Of course! Here is how close they are to you right now:\n• ${lines.join('\n• ')}\nWould you like me to check their opening hours or how to redeem?`,
          suggestedCategory: 'All',
          matches: [],
          followUpSuggestions:
            lang === 'ar'
              ? ['ما هي ساعات العمل؟', 'كيف أستخدم العرض؟']
              : ['What is the branch timing?', 'How do I redeem?'],
        };
      }

      const isAskingHours = hasAny([
        'time',
        'timing',
        'hour',
        'hours',
        'open',
        'close',
        'when',
        'schedule',
        'مواعيد',
        'ساعات',
        'وقت',
        'متى',
        'يفتح',
        'يغلق',
        'دوام',
      ]);

      if (isAskingHours) {
        const lines = contextOffers.slice(0, 3).map((o) => {
          const loc = getLocalizedOffer(o, lang);
          const hrs = o.hours || 'Daily 9:00 AM – 11:00 PM';
          return `${loc.brand} (${loc.location}): ${hrs}`;
        });
        return {
          summary:
            lang === 'ar'
              ? `يسعدني مساعدتك! هذه مواعيد العمل الحالية:\n• ${lines.join('\n• ')}\nهل يناسبك أحد هذه الأوقات؟`
              : `Happy to check that for you! Here are today's branch timings:\n• ${lines.join('\n• ')}\nDo any of these fit your schedule?`,
          suggestedCategory: 'All',
          matches: [],
          followUpSuggestions:
            lang === 'ar'
              ? ['كم يبعد المتجر؟', 'كيف أستخدم العرض؟']
              : ['How far is the shop?', 'How do I redeem?'],
        };
      }

      const isAskingRedeem = hasAny([
        'redeem',
        'how to use',
        'how do i',
        'card',
        'digital id',
        'terms',
        'كيف أستخدم',
        'استخدام',
        'بطاقة',
        'شروط',
      ]);

      if (isAskingRedeem) {
        const lines = contextOffers.slice(0, 2).map((o) => {
          const loc = getLocalizedOffer(o, lang);
          return `${loc.brand}: ${loc.terms}`;
        });
        return {
          summary:
            lang === 'ar'
              ? `بكل سهولة! فقط أبرز بطاقة جود الرقمية عند الكاشير:\n• ${lines.join('\n• ')}`
              : `It's super easy! Just show your JOOD Digital Card at checkout:\n• ${lines.join('\n• ')}`,
          suggestedCategory: 'All',
          matches: [],
          followUpSuggestions:
            lang === 'ar'
              ? ['كم يبعد المتجر؟', 'ما هي ساعات العمل؟']
              : ['How far is the shop?', 'What is the branch timing?'],
        };
      }
    }
  }

  if (
    hasAny([
      'stress',
      'stressed',
      'tired',
      'exhausted',
      'overwhelmed',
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
            'أهلاً بك، أتفهم شعورك تماماً بعد يوم طويل. ما رأيك بكوب قهوة دافئ أو جلسة استرخاء سبا قريبة لتجديد طاقتك؟ إليك أنسب الاختيارات لك الآن.',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'caribou-coffee',
              reason: 'قهوة دافئة تحسّن مزاجك · 1.2 كم',
            },
            {
              offerId: 'arabica-doha',
              reason: 'إسبريسو مختص · مشيرب · 2.4 كم',
            },
            {
              offerId: 'zulal-wellness',
              reason: 'خصم 25% على السبا للاسترخاء',
            },
          ],
          followUpSuggestions: ['كم يبعد المتجر؟', 'ما هي ساعات العمل؟', 'كيف أستخدم العرض؟'],
        }
      : {
          summary:
            "I hear you — long days happen, and you deserve a break! A warm coffee or a calm spa session can really lift your spirits. Here are my favorite picks for you right now — would you prefer coffee or wellness?",
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'caribou-coffee',
              reason: 'Coffee lifts your mood · 1.2 km away',
            },
            {
              offerId: 'arabica-doha',
              reason: 'Specialty espresso · 2.4 km away',
            },
            {
              offerId: 'zulal-wellness',
              reason: '25% off thermal & spa unwind',
            },
          ],
          followUpSuggestions: ['How far is the shop?', 'What is the branch timing?', 'How do I redeem?'],
        };
  }

  if (
    hasAny([
      'ice cream',
      'icecream',
      'gelato',
      'sundae',
      'آيس كريم',
      'ايس كريم',
      'بوظة',
      'مثلجات',
    ])
  ) {
    return lang === 'ar'
      ? {
          summary:
            'اختيار رائع! الآيس كريم المنعش مثالي لتحسين المزاج فوراً. إليك أقرب عروض الآيس كريم والحلويات المتاحة لك الآن — أي واحد تفضل؟',
          suggestedCategory: 'Dining',
          matches: [
            {
              offerId: 'baskin-robbins-qatar',
              reason: 'خصم 25% آيس كريم قريب · 0.8 كم',
            },
            {
              offerId: 'cheesecake-factory',
              reason: 'حلويات وتشيزكيك مميزة · 3.1 كم',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'مشروبات مثلجة في فيلاجيو · 1.2 كم',
            },
          ],
          followUpSuggestions: ['كم يبعد المتجر؟', 'ما هي ساعات العمل؟', 'كيف أستخدم العرض؟'],
        }
      : {
          summary:
            'Ooh, great choice! A sweet treat always brightens the day. Here are the closest ice cream and dessert perks near you — which spot sounds best?',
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
              reason: 'Iced blended treats · 1.2 km away',
            },
          ],
          followUpSuggestions: ['How far is the shop?', 'What is the branch timing?', 'How do I redeem?'],
        };
  }

  if (
    q === 'shopping' ||
    q === 'تسوق' ||
    hasAny(['villaggio', 'فيلاجيو'])
  ) {
    return lang === 'ar'
      ? {
          summary:
            'توقيت ممتاز! أنت على بُعد 2.5 كم فقط من فيلاجيو مول. جهزت لك أفضل عروض التسوق والقهوة القريبة — هل تبحث عن أزياء أم استراحة؟',
          suggestedCategory: 'Shopping',
          matches: [
            {
              offerId: 'villaggio-shopping-pass',
              reason: 'فيلاجيو مول · على بُعد 2.5 كم فقط',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'استراحة قهوة داخل فيلاجيو مول · 1.2 كم',
            },
            {
              offerId: 'nike-store',
              reason: 'خصم 20% على الأحذية والملابس الرياضية',
            },
          ],
          followUpSuggestions: ['كم يبعد المتجر؟', 'ما هي ساعات العمل؟', 'كيف أستخدم العرض؟'],
        }
      : {
          summary:
            "Good news — you're only 2.5 km away from Villaggio Mall! Here are your best nearby shopping and coffee privileges. Looking for fashion, sportswear, or a quick coffee break?",
          suggestedCategory: 'Shopping',
          matches: [
            {
              offerId: 'villaggio-shopping-pass',
              reason: 'Villaggio Mall · Only 2.5 km away',
            },
            {
              offerId: 'caribou-coffee',
              reason: 'Coffee break at Villaggio · 1.2 km away',
            },
            {
              offerId: 'nike-store',
              reason: '20% off footwear & sportswear',
            },
          ],
          followUpSuggestions: ['How far is the shop?', 'What is the branch timing?', 'How do I redeem?'],
        };
  }

  if (
    q === 'luxury spa and wellness discounts' ||
    q === 'خصومات السبا والعافية والاسترخاء'
  ) {
    return lang === 'ar'
      ? {
          summary: 'تستحق لحظة هدوء وراحة بال! هذه أفضل عروض السبا والعافية لأعضاء جود — هل تفضل منتجع زلال أم إقامة في اللؤلؤة؟',
          suggestedCategory: 'Wellness',
          matches: [
            {
              offerId: 'zulal-wellness',
              reason: 'خصم 25% سبا وعافية · منتجع زلال',
            },
            {
              offerId: 'hilton-the-pearl',
              reason: 'إقامة شتوية فاخرة مع إفطار · اللؤلؤة',
            },
          ],
          followUpSuggestions: ['كم يبعد المنتجع؟', 'ما هي ساعات العمل؟', 'كيف أستخدم العرض؟'],
        }
      : {
          summary: 'You definitely deserve some peaceful self-care! Here are your top spa and wellness escapes — would you like a day pass or a weekend staycation?',
          suggestedCategory: 'Wellness',
          matches: [
            {
              offerId: 'zulal-wellness',
              reason: '25% off thermal & spa passes',
            },
            {
              offerId: 'hilton-the-pearl',
              reason: 'Winter staycation from QAR 500 · 4.5 km',
            },
          ],
          followUpSuggestions: ['How far is it?', 'What is the branch timing?', 'How do I redeem?'],
        };
  }

  return null;
};


