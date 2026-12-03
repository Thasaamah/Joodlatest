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
  tier: 'Family & Friends member',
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
      'Light-themed dashboard with time-of-day JOOD greeting, pure search, internal advertisements spotlight, quick shortcuts, 4 categories, and Featured Offers carousel.',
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
    description: 'Account preferences, saved offline offers, and membership details.',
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
