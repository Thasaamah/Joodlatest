import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AR_MEMBER_COPY,
  AlertItem,
  CATEGORY_GENERIC_IMAGES,
  ClientComment,
  INITIAL_ALERTS,
  LIVE_DEMO_ALERTS,
  MEMBER_PROFILE,
  OFFERS_DATA,
  OUR_OFFERS_CATEGORIES,
  OfferItem,
  OurOfferCategoryConfig,
  ScreenId,
  getLocalizedAlert,
  getLocalizedBranches,
  getLocalizedDocuments,
  getLocalizedOffer,
  matchClientDemoMood,
} from '../data/joodData';
import {
  SubCategoryVendor,
  VendorBranchLocation,
  getFavoriteVendorCards,
  getHomeVendorsForTab,
  getVendorFavoriteKey,
  getVendorsForSubSubCategory,
} from '../data/subCategoryVendors';
import {
  AnimatedLightLoginHeader,
  AnimatedLightSplashContent,
  JoodRoboMascot,
  MicrosoftLogo,
  ModernMallOfQatarBanner,
  SidraTreeIcon,
  TransparentQfLogo,
} from './JoodBrand';
import { OfflineIndicator, PWAInstallButton } from './PWAInstallButton';
import { InlinePdfViewer } from './InlinePdfViewer';
import {
  CategoryBannerWatermark,
  CategoryLineIconBox,
  getCategoryShortLabel,
} from './CategoryArtwork';
import {
  clearJoodSession,
  formatNameFromEmail,
  getValidJoodSession,
  issueOneYearJoodSession,
  isValidQfCorporateEmail,
  JoodAuthSession,
  JoodLoginRole,
} from '../utils/joodAuth';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Fingerprint,
  Gamepad2,
  Gift,
  Globe,
  Headphones,
  Heart,
  HeartPulse,
  Home,
  Hourglass,
  Info,
  KeyRound,
  Layers,
  LayoutGrid,
  List,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Minus,
  Moon,
  MoreVertical,
  Navigation,
  Palette,
  Phone,
  Plane,
  Plus,
  Rocket,
  RotateCcw,
  Search,
  SearchX,
  Send,
  Share2,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Sun,
  Tag,
  Trash2,
  TrendingUp,
  Trophy,
  Truck,
  User,
  UserPlus,
  Users,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';

interface MobileAppPrototypeProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  selectedOfferId: string;
  onSelectOffer: (offerId: string) => void;
  pinMode: boolean;
  showPins: boolean;
  screenComments: ClientComment[];
  activeCommentId: string | null;
  onSelectComment: (commentId: string) => void;
  onCreatePinAt: (xPercent: number, yPercent: number) => void;
  splashReplayKey?: number;
}

export const MobileAppPrototype: React.FC<MobileAppPrototypeProps> = ({
  currentScreen,
  onNavigate,
  selectedOfferId,
  onSelectOffer,
  pinMode,
  showPins,
  screenComments,
  activeCommentId,
  onSelectComment,
  onCreatePinAt,
  splashReplayKey = 0,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [subCategoryFilter, setSubCategoryFilter] = useState<string>('All');
  const [subSubCategoryFilter, setSubSubCategoryFilter] = useState<string>('All');
  const [showCategoryOffersPane, setShowCategoryOffersPane] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<{
    vendor: SubCategoryVendor;
    subLabel: string;
    subSubLabel?: string;
    fromScreen?: 'home' | 'offers' | 'favorites';
  } | null>(null);
  const [favoritesCategoryFilter, setFavoritesCategoryFilter] = useState<string>('All');
  const [vendorHeroSlide, setVendorHeroSlide] = useState(0);
  const [showVendorLocations, setShowVendorLocations] = useState(false);
  const [showVendorInfoPanel, setShowVendorInfoPanel] = useState(false);
  const [expandedVendorOfferId, setExpandedVendorOfferId] = useState<string | null>(null);
  const [selectedVendorOfferBranches, setSelectedVendorOfferBranches] = useState<
    Record<string, string>
  >({});
  const [vendorOfferNavModal, setVendorOfferNavModal] = useState<{
    vendorName: string;
    offerTitle: string;
    offerKey: string;
    branches: VendorBranchLocation[];
    selectedBranchId: string;
    isLimited: boolean;
  } | null>(null);
  const [vendorOfferPdfModal, setVendorOfferPdfModal] = useState<{
    vendorName: string;
    docs: ReturnType<typeof getLocalizedDocuments>;
    activeDocId: string;
  } | null>(null);
  const [vendorOfferBookingModal, setVendorOfferBookingModal] = useState<{
    offerId: string;
    title: string;
    savings: string;
    vendorName: string;
    actionType: 'book' | 'buy';
    date: string;
    timeSlot: string;
    quantity: number;
    branchName: string;
    note: string;
    confirmed: boolean;
    refCode: string;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([
    'caribou-coffee',
    'nike-store',
    'cheesecake-factory',
  ]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    'vendor-divalounge',
    'vendor-four-seasons-spa',
    'arabica-doha',
    'caribou-coffee',
    'nike-store',
    'vendor-ec-golf',
    'hilton-the-pearl',
    'toyota-vehicles',
  ]);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [userRatingComments, setUserRatingComments] = useState<Record<string, string>>({});
  const [draftRatingStars, setDraftRatingStars] = useState<Record<string, number>>({});
  const [draftRatingComments, setDraftRatingComments] = useState<Record<string, string>>({});
  const [ratingComposerOfferId, setRatingComposerOfferId] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [alertsFilter, setAlertsFilter] = useState<'all' | 'unread'>('all');
  const [livePopupAlert, setLivePopupAlert] = useState<AlertItem | null>(null);
  const livePopupIndexRef = useRef(0);
  const autoPoppedOnAlertsRef = useRef(false);
  const livePopupTimerRef = useRef<number | null>(null);
  const [profileCardDesignIdx, setProfileCardDesignIdx] = useState<0 | 1 | 2>(0);
  const profileCardScrollRef = useRef<HTMLDivElement | null>(null);
  const homeVendorsScrollRef = useRef<HTMLDivElement | null>(null);
  const homeVendorsDragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [homeOfferTab, setHomeOfferTab] = useState<string>('near-me');
  const [catalogCollection, setCatalogCollection] = useState<string>('all');
  const [catalogView, setCatalogView] = useState<'cards' | 'list'>('list');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [intentScrollState, setIntentScrollState] = useState({ left: false, right: true });
  const intentPromptsRef = useRef<HTMLDivElement | null>(null);
  const intentDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [activeInternalAd, setActiveInternalAd] = useState<{
    id: string;
    tag: string;
    title: string;
    subtitle: string;
    details: string;
    location: string;
    cta: string;
    accent: string;
    offerId?: string;
  } | null>(null);

  // In-app sheets / overlays inside the mobile device
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showRedeemSheet, setShowRedeemSheet] = useState(false);
  const [showGiftSheet, setShowGiftSheet] = useState(false);
  const [showWalletSheet, setShowWalletSheet] = useState<'apple' | 'google' | null>(null);
  const [showAiFinder, setShowAiFinder] = useState(false);
  const [offerReturnScreen, setOfferReturnScreen] = useState<ScreenId>('home');
  const [offerOpenedFromAiJood, setOfferOpenedFromAiJood] = useState(false);
  type FamilyRelationship = 'Wife' | 'Husband' | 'Daughter' | 'Son' | 'Father' | 'Mother' | 'Sibling';
  type FamilyGroupFilter = 'all' | 'spouse' | 'kids' | 'parents';
  interface FamilyMemberItem {
    id: string;
    fullName: string;
    relationship: FamilyRelationship;
    memberId: string;
    phone: string;
    email: string;
    joinedDate: string;
    status: 'Active' | 'Paused';
  }
  const DEFAULT_FAMILY_MEMBERS: FamilyMemberItem[] = [
    {
      id: 'fam-amina',
      fullName: 'Amina Khalid',
      relationship: 'Wife',
      memberId: 'JD-204817-F1',
      phone: '+974 5518 4209',
      email: 'amina.khalid@mail.com',
      joinedDate: 'Mar 2024',
      status: 'Active',
    },
    {
      id: 'fam-sara',
      fullName: 'Sara Khalid',
      relationship: 'Daughter',
      memberId: 'JD-204817-F2',
      phone: '+974 5527 6340',
      email: 'sara.khalid@mail.com',
      joinedDate: 'Mar 2024',
      status: 'Active',
    },
    {
      id: 'fam-omar',
      fullName: 'Omar Khalid',
      relationship: 'Son',
      memberId: 'JD-204817-F3',
      phone: '+974 5541 9085',
      email: 'omar.khalid@mail.com',
      joinedDate: 'Jun 2024',
      status: 'Active',
    },
    {
      id: 'fam-youssef',
      fullName: 'Youssef Nasser',
      relationship: 'Father',
      memberId: 'JD-204817-F4',
      phone: '+974 5562 1173',
      email: 'youssef.nasser@mail.com',
      joinedDate: 'Mar 2024',
      status: 'Active',
    },
    {
      id: 'fam-nadia',
      fullName: 'Nadia Salem',
      relationship: 'Mother',
      memberId: 'JD-204817-F5',
      phone: '+974 5579 3412',
      email: 'nadia.salem@mail.com',
      joinedDate: 'Mar 2024',
      status: 'Active',
    },
  ];
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberItem[]>(() => {
    try {
      const saved = window.localStorage.getItem('jood_family_members_v2');
      if (saved) {
        const parsed = JSON.parse(saved) as FamilyMemberItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return DEFAULT_FAMILY_MEMBERS;
  });
  const [familyGroupFilter, setFamilyGroupFilter] = useState<FamilyGroupFilter>('all');
  const [expandedFamilyId, setExpandedFamilyId] = useState<string | null>(null);
  const [confirmRemoveFamilyId, setConfirmRemoveFamilyId] = useState<string | null>(null);
  useEffect(() => {
    try {
      window.localStorage.setItem('jood_family_members_v2', JSON.stringify(familyMembers));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [familyMembers]);
  const [showGamesSheet, setShowGamesSheet] = useState(false);
  const [bonusWon, setBonusWon] = useState<string | null>(null);
  const [appLanguage, setAppLanguage] = useState<'en' | 'ar'>('en');
  const [appTheme, setAppTheme] = useState<'light' | 'dark'>('light');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(true);
  const [showSupportSheet, setShowSupportSheet] = useState(false);
  const [supportTopic, setSupportTopic] = useState<
    'Digital Card' | 'Offer Issue' | 'Family Pass' | 'General'
  >('Digital Card');
  const [supportOfferId, setSupportOfferId] = useState('');
  const [supportBranchId, setSupportBranchId] = useState('');
  const [supportKeywords, setSupportKeywords] = useState('');
  const [supportComposingAi, setSupportComposingAi] = useState(false);
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSending, setSupportSending] = useState(false);
  const [supportError, setSupportError] = useState<string | null>(null);
  const [supportSentResult, setSupportSentResult] = useState<{
    ticketId: string;
    to: string;
    delivery: string;
  } | null>(null);
  const [profileDocSheet, setProfileDocSheet] = useState<'about' | 'privacy' | 'terms' | null>(
    null
  );
  const [showRequestVendorSheet, setShowRequestVendorSheet] = useState(false);
  const [vendorReqName, setVendorReqName] = useState('');
  const [vendorReqCategory, setVendorReqCategory] = useState<'Dining' | 'Shopping' | 'Wellness' | 'Travel'>('Dining');
  const [vendorReqLocation, setVendorReqLocation] = useState('');
  const [vendorReqNotes, setVendorReqNotes] = useState('');
  const [vendorReqSubmitted, setVendorReqSubmitted] = useState<{
    brand: string;
    category: string;
    refId: string;
  } | null>(null);
  const [showOfferPollsSheet, setShowOfferPollsSheet] = useState(false);
  const [pollVotes, setPollVotes] = useState<Record<string, string>>({});
  const [showCardMenu, setShowCardMenu] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState('');
  const [showVendorFlierModal, setShowVendorFlierModal] = useState(false);
  const [selectedPdfId, setSelectedPdfId] = useState('');
  const [showNavigationModal, setShowNavigationModal] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [branchSearchQuery, setBranchSearchQuery] = useState('');
  const [aiSearchResult, setAiSearchResult] = useState<{
    query: string;
    summary: string;
    suggestedCategory: 'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
    matches: { offerId: string; reason: string }[];
    followUpSuggestions: string[];
    source?: 'demo' | 'ai';
  } | null>(null);
  const [aiSearchLoading, setAiSearchLoading] = useState(false);
  const [aiSearchError, setAiSearchError] = useState<string | null>(null);
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiChatContextOfferIds, setAiChatContextOfferIds] = useState<string[]>([]);
  const [aiChatMessages, setAiChatMessages] = useState<
    {
      id: string;
      role: 'user' | 'assistant';
      text: string;
      matches?: { offerId: string; reason: string }[];
      followUps?: string[];
      missedOfferTopic?: string;
    }[]
  >([]);
  const [aiFeedbackMode, setAiFeedbackMode] = useState(false);
  const [aiMoodOutcome, setAiMoodOutcome] = useState<'much_better' | 'little_better' | 'same' | null>(null);
  const [aiFeedbackRating, setAiFeedbackRating] = useState<number>(0);
  const [aiFeedbackTags, setAiFeedbackTags] = useState<string[]>([]);
  const [aiFeedbackComment, setAiFeedbackComment] = useState('');
  const [aiFeedbackSubmitted, setAiFeedbackSubmitted] = useState(false);
  const [showMissedQueriesSheet, setShowMissedQueriesSheet] = useState(false);
  const [missedOfferQueries, setMissedOfferQueries] = useState<
    {
      id: string;
      query: string;
      topic: string;
      category: string;
      language: 'en' | 'ar';
      count: number;
      lastAskedAt: string;
    }[]
  >(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('jood_missed_offer_queries_v1');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const aiChatScrollRef = useRef<HTMLDivElement | null>(null);
  const aiRequestSeqRef = useRef(0);
  const [authSession, setAuthSession] = useState<JoodAuthSession | null>(() =>
    getValidJoodSession()
  );
  const [loginRole, setLoginRole] = useState<JoodLoginRole>('employee');
  const [employeeAuthStep, setEmployeeAuthStep] = useState<
    'choice' | 'enter_email' | 'authenticator'
  >('choice');
  const [qfEmailInput, setQfEmailInput] = useState('');
  const [authenticatorCode, setAuthenticatorCode] = useState('48');
  const [authenticatorStatus, setAuthenticatorStatus] = useState<'waiting' | 'verified'>('waiting');
  const [familyContactInput, setFamilyContactInput] = useState('');
  const [familySponsorCode, setFamilySponsorCode] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [biometricDemoActive, setBiometricDemoActive] = useState(false);
  const [biometricDemoStatus, setBiometricDemoStatus] = useState<'scanning' | 'verified'>('scanning');
  const [biometricEnabled, setBiometricEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem('jood_biometric_enabled_v1') !== 'false';
    } catch {
      return true;
    }
  });
  const [internalSplashReplay, setInternalSplashReplay] = useState(0);

  const isDark = appTheme === 'dark';
  const isAr = appLanguage === 'ar';
  const APP_VERSION = '1.0.0';
  const SUPPORT_EMAIL = 'pprogram@qf.org.qa';
  const SUPPORT_PHONE_DISPLAY = '+974 44546480';
  const SUPPORT_PHONE_TEL = '+97444546480';
  const baseProfile = isAr ? { ...MEMBER_PROFILE, ...AR_MEMBER_COPY } : MEMBER_PROFILE;
  const activeProfile = authSession
    ? {
        ...baseProfile,
        fullName: isAr ? baseProfile.fullName : authSession.fullName,
        firstName: isAr
          ? baseProfile.firstName
          : authSession.fullName.split(' ')[0] || baseProfile.firstName,
        email: authSession.email,
        memberId: authSession.memberId,
        designation: authSession.role === 'family' ? '' : baseProfile.designation,
        department: authSession.role === 'family' ? '' : baseProfile.department,
      }
    : baseProfile;

  const isPrimeMember = (authSession?.role ?? loginRole) !== 'family';

  useEffect(() => {
    if (!isPrimeMember) {
      setShowSupportSheet(false);
      if (currentScreen === 'family') {
        onNavigate('profile');
      }
    }
  }, [isPrimeMember, currentScreen, onNavigate]);

  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isAndroidPhone = /Android/i.test(userAgent);
  const isApplePhone = /iPad|iPhone|iPod/i.test(userAgent);
  const isAppleDevice = /iPad|iPhone|iPod|Macintosh/i.test(userAgent) && !isAndroidPhone;
  const detectedWalletPlatform: 'apple' | 'google' = isAppleDevice ? 'apple' : 'google';
  const walletButtonLabel = isApplePhone
    ? isAr
      ? 'إضافة إلى Apple Wallet'
      : 'Add to Apple Wallet'
    : isAndroidPhone
      ? isAr
        ? 'إضافة إلى Google Wallet'
        : 'Add to Google Wallet'
      : isAr
        ? 'إضافة إلى المحفظة الرقمية'
        : 'Add to Wallet';

  // Cohesive Liquid Glassmorphism Tokens (Light & Dark)
  const screenMeshClass = isDark
    ? 'bg-gradient-to-br from-[#051029] via-[#0B1E47] to-[#1A1138] text-white'
    : 'bg-gradient-to-br from-[#EBF3FF] via-[#FCF0F8] to-[#FFF2E5] text-slate-900';

  useEffect(() => {
    const bgHex = isDark ? '#051029' : '#EBF3FF';
    document.documentElement.style.backgroundColor = bgHex;
    document.body.style.backgroundColor = bgHex;
    const themeMeta =
      document.getElementById('app-theme-color') ||
      document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', bgHex);
    }
  }, [isDark]);

  const glassCardClass = isDark
    ? 'border-white/18 bg-white/[0.08] backdrop-blur-xl shadow-[0_14px_32px_-8px_rgba(2,6,23,0.55),inset_0_1px_0_rgba(255,255,255,0.18)]'
    : 'border-white/85 bg-white/58 backdrop-blur-xl shadow-[0_12px_28px_-6px_rgba(11,78,162,0.11),inset_0_1px_0_rgba(255,255,255,0.95)]';

  const glassSubtleClass = isDark
    ? 'border-white/14 bg-white/[0.06] backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
    : 'border-white/80 bg-white/46 backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]';

  const glassPillClass = isDark
    ? 'border-white/20 bg-white/[0.11] backdrop-blur-md shadow-xs'
    : 'border-white/85 bg-white/62 backdrop-blur-md shadow-xs';

  const glassSheetClass = isDark
    ? 'border-t border-white/20 bg-[#0B1E47]/80 backdrop-blur-2xl text-white shadow-[0_-16px_42px_rgba(2,6,23,0.65),inset_0_1px_0_rgba(255,255,255,0.18)]'
    : 'border-t border-white/90 bg-white/78 backdrop-blur-2xl text-slate-900 shadow-[0_-16px_42px_rgba(11,78,162,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]';

  const renderGlassOrbs = () => (
    <>
      <motion.div
        className={`pointer-events-none absolute -top-10 -right-10 h-48 w-48 rounded-full blur-3xl ${
          isDark ? 'bg-[#F57E25]/22' : 'bg-[#F57E25]/20'
        }`}
        animate={{ scale: [1, 1.09, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`pointer-events-none absolute top-28 -left-12 h-44 w-44 rounded-full blur-3xl ${
          isDark ? 'bg-[#38BDF8]/18' : 'bg-[#0B4EA2]/16'
        }`}
        animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.48, 0.78, 0.48] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`pointer-events-none absolute right-2 bottom-20 h-44 w-44 rounded-full blur-3xl ${
          isDark ? 'bg-[#EC4899]/18' : 'bg-[#9E1F63]/14'
        }`}
        animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );

  const activeOfferRaw: OfferItem =
    OFFERS_DATA.find((o) => o.id === selectedOfferId) || OFFERS_DATA[0];
  const activeOffer = getLocalizedOffer(activeOfferRaw, appLanguage);
  const activeOfferBranches = getLocalizedBranches(activeOfferRaw, appLanguage);
  const nearestBranch = activeOfferBranches[0];
  const activeBranch =
    activeOfferBranches.find((b) => b.id === selectedBranchId) ?? nearestBranch;
  const activeOfferPdfs = getLocalizedDocuments(activeOfferRaw, appLanguage);
  const activePdfDoc =
    activeOfferPdfs.find((doc) => doc.id === selectedPdfId) ?? activeOfferPdfs[0];

  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

  const matchesOurOfferCategory = (offer: OfferItem, categoryId: string): boolean => {
    if (categoryId === 'all') return true;
    if (categoryId === 'exclusive' || categoryId === 'featured') {
      return Boolean(offer.featuredOnHome || offer.collectionTags?.includes('exclusive'));
    }
    if (categoryId === 'near-me') {
      return Boolean(
        offer.collectionTags?.includes('nearby') || offer.collectionTags?.includes('near-me')
      );
    }
    if (categoryId === 'saved') {
      return savedIds.includes(offer.id);
    }
    if (categoryId === 'most-visited' || categoryId === 'popular') {
      return Boolean(
        offer.collectionTags?.includes('popular') ||
          offer.collectionTags?.includes('most-visited') ||
          offer.highlightMeta?.toLowerCase().includes('visit')
      );
    }
    return Boolean(offer.collectionTags?.includes(categoryId));
  };

  const renderOurOfferCategoryIcon = (category: OurOfferCategoryConfig) => {
    if (category.iconUrl) {
      return (
        <img
          src={category.iconUrl}
          alt=""
          className="h-4.5 w-4.5 object-contain"
          referrerPolicy="no-referrer"
        />
      );
    }
    switch (category.iconKey) {
      case 'near-me':
        return <MapPin className="h-[19px] w-[19px]" strokeWidth={1.85} />;
      case 'exclusive':
        return <Sparkles className="h-[19px] w-[19px]" strokeWidth={1.85} />;
      case 'limited':
        return <Hourglass className="h-[18px] w-[18px]" strokeWidth={1.85} />;
      case 'recent':
        return <Rocket className="h-[19px] w-[19px]" strokeWidth={1.85} />;
      case 'most-visited':
        return <Heart className="h-[19px] w-[19px]" strokeWidth={1.85} />;
      case 'saved':
        return <Bookmark className="h-[19px] w-[19px]" strokeWidth={1.85} />;
      default:
        return <Tag className="h-[18px] w-[18px]" strokeWidth={1.85} />;
    }
  };

  const homeVisibleOffers = OFFERS_DATA.filter((o) =>
    matchesOurOfferCategory(o, homeOfferTab)
  );

  const triggerLivePopupAlert = () => {
    if (livePopupTimerRef.current) {
      window.clearTimeout(livePopupTimerRef.current);
    }
    const template = LIVE_DEMO_ALERTS[livePopupIndexRef.current % LIVE_DEMO_ALERTS.length];
    livePopupIndexRef.current += 1;

    const nextAlert: AlertItem = { ...template, unread: true };
    setAlerts((prev) => [nextAlert, ...prev.filter((a) => a.id !== nextAlert.id)]);
    setLivePopupAlert(nextAlert);

    livePopupTimerRef.current = window.setTimeout(() => {
      setLivePopupAlert(null);
      livePopupTimerRef.current = null;
    }, 6000);
  };

  useEffect(() => {
    return () => {
      if (livePopupTimerRef.current) {
        window.clearTimeout(livePopupTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (currentScreen === 'alerts' && !autoPoppedOnAlertsRef.current) {
      autoPoppedOnAlertsRef.current = true;
      const t = window.setTimeout(() => {
        triggerLivePopupAlert();
      }, 600);
      return () => window.clearTimeout(t);
    }
  }, [currentScreen]);

  const updateIntentScrollState = () => {
    const el = intentPromptsRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = Math.abs(el.scrollLeft);
    const left = isAr ? offset < maxScroll - 4 : offset > 4;
    const right = isAr ? offset > 4 : offset < maxScroll - 4;
    setIntentScrollState((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  };

  useEffect(() => {
    if (currentScreen !== 'offers') return;
    const id = window.requestAnimationFrame(() => {
      updateIntentScrollState();
    });
    return () => window.cancelAnimationFrame(id);
  }, [currentScreen, catalogCollection, categoryFilter, aiSearchResult, appLanguage]);

  const getJoodTimePeriod = () => {
    const hour = new Date().getHours();
    if (isAr) {
      if (hour >= 5 && hour < 12) return 'صباح الخير';
      return 'مساء الخير';
    }
    if (hour >= 5 && hour < 12) return 'Morning';
    if (hour >= 12 && hour < 17) return 'Afternoon';
    if (hour >= 17 && hour < 21) return 'Evening';
    return 'Night';
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  const completeQfEmployeeSignupRef = useRef<(email: string) => void>(() => {});
  completeQfEmployeeSignupRef.current = (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const derivedName = formatNameFromEmail(cleanEmail);
    const session = issueOneYearJoodSession({
      email: cleanEmail,
      role: 'employee',
      fullName: derivedName,
      memberId: MEMBER_PROFILE.memberId,
      verifiedVia: 'microsoft_authenticator',
    });
    setAuthSession(session);
    setEmployeeAuthStep('choice');
    setAuthenticatorStatus('waiting');
    setLoginError(null);
    showToast(
      isAr
        ? `تم التحقق عبر مايكروسوفت · اشتراك نشط لمدة سنة`
        : `Verified via Microsoft · 1-year pass active`
    );
    onNavigate('home');
  };

  useEffect(() => {
    if (
      currentScreen !== 'login' ||
      loginRole !== 'employee' ||
      employeeAuthStep !== 'authenticator'
    ) {
      return;
    }

    setAuthenticatorStatus('waiting');
    const verifyTimer = window.setTimeout(() => {
      setAuthenticatorStatus('verified');
    }, 1350);

    const signupTimer = window.setTimeout(() => {
      completeQfEmployeeSignupRef.current(qfEmailInput);
    }, 2400);

    return () => {
      window.clearTimeout(verifyTimer);
      window.clearTimeout(signupTimer);
    };
  }, [currentScreen, loginRole, employeeAuthStep, qfEmailInput]);

  // Demo-only: Simulate automatic biometric sign-in on Login page after first-time registration
  useEffect(() => {
    if (currentScreen !== 'login' || !biometricDemoActive) {
      return;
    }

    setBiometricDemoStatus('scanning');
    const verifiedTimer = window.setTimeout(() => {
      setBiometricDemoStatus('verified');
    }, 1350);

    const navigateTimer = window.setTimeout(() => {
      const existing = getValidJoodSession();
      const session =
        existing ??
        issueOneYearJoodSession({
          email: MEMBER_PROFILE.email,
          role: 'employee',
          fullName: MEMBER_PROFILE.fullName,
          memberId: MEMBER_PROFILE.memberId,
          verifiedVia: 'microsoft_authenticator',
        });
      setAuthSession(session);
      setBiometricDemoActive(false);
      setLoginError(null);
      showToast(
        isAr
          ? `تم التحقق بالبصمة · أهلاً ${session.fullName.split(' ')[0]}`
          : `Biometric verified · Welcome back, ${session.fullName.split(' ')[0]}`
      );
      onNavigate('home');
    }, 2250);

    return () => {
      window.clearTimeout(verifiedTimer);
      window.clearTimeout(navigateTimer);
    };
  }, [currentScreen, biometricDemoActive]);

  useEffect(() => {
    setExpandedVendorOfferId(null);
    setSelectedVendorOfferBranches({});
    setVendorOfferNavModal(null);
    setVendorOfferPdfModal(null);
    setVendorOfferBookingModal(null);
  }, [selectedVendor?.vendor.id]);

  const toggleSaveOffer = (offerId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(offerId);
      const next = exists ? prev.filter((id) => id !== offerId) : [...prev, offerId];
      showToast(
        exists
          ? isAr
            ? 'تمت الإزالة من المحفوظات'
            : 'Removed from saved offers'
          : isAr
            ? 'تم الحفظ في قائمة المحفوظات'
            : 'Saved for quick access'
      );
      return next;
    });
  };

  const toggleFavorite = (offerId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(offerId);
      const next = exists ? prev.filter((id) => id !== offerId) : [...prev, offerId];
      showToast(
        exists
          ? isAr
            ? 'تمت الإزالة من المفضلة'
            : 'Removed from favorites'
          : isAr
            ? 'تمت الإضافة إلى المفضلة'
            : 'Added to favorites'
      );
      return next;
    });
  };

  const getOfferRatingStats = (offer: { id: string; rating: number; ratingCount: number }) => {
    const userScore = userRatings[offer.id];
    const userComment = userRatingComments[offer.id] ?? '';
    const count = userScore ? offer.ratingCount + 1 : offer.ratingCount;
    const avg = userScore
      ? Number(((offer.rating * offer.ratingCount + userScore) / count).toFixed(1))
      : offer.rating;
    return { avg, userScore, userComment };
  };

  const handleSelectRatingStar = (offerId: string, stars: number) => {
    setDraftRatingStars((prev) => ({ ...prev, [offerId]: stars }));
    setDraftRatingComments((prev) => ({
      ...prev,
      [offerId]: prev[offerId] ?? userRatingComments[offerId] ?? '',
    }));
    setRatingComposerOfferId(offerId);
  };

  const handleSubmitOfferRating = (offerId: string) => {
    const stars = draftRatingStars[offerId] ?? userRatings[offerId];
    if (!stars) return;
    const cleanComment = (draftRatingComments[offerId] ?? '').trim();
    setUserRatings((prev) => ({ ...prev, [offerId]: stars }));
    setUserRatingComments((prev) => ({ ...prev, [offerId]: cleanComment }));
    setRatingComposerOfferId(null);
    showToast(
      isAr
        ? `تم إرسال تقييمك (${stars} من 5) · شكراً لك!`
        : `Rated ${stars} out of 5 · Thank you!`
    );
  };

  const handleShareOffer = async (offer: { brand: string; headline: string; location: string }) => {
    const shareText = isAr
      ? `${offer.brand} · ${offer.headline} (${offer.location}) عبر برنامج جود للامتيازات`
      : `${offer.brand} · ${offer.headline} (${offer.location}) via JOOD Privilege Program`;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title: offer.brand,
          text: shareText,
          url: window.location.href,
        });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      }
    } catch {
      // Fall back quietly to toast confirmation
    }
    showToast(
      isAr ? `تم نسخ رابط ومشاركة عرض ${offer.brand}` : `Share link copied for ${offer.brand}`
    );
  };

  const handleOpenOffer = (
    offerId: string,
    options?: { fromAiJood?: boolean }
  ) => {
    const fromAi = options?.fromAiJood ?? showAiFinder;
    if (currentScreen !== 'offer-details') {
      setOfferReturnScreen(currentScreen);
    }
    setOfferOpenedFromAiJood(fromAi);
    if (fromAi) {
      setShowAiFinder(false);
    }
    setSelectedBranchId('');
    setSelectedPdfId('');
    setRatingComposerOfferId(null);
    setBranchSearchQuery('');
    setShowNavigationModal(false);
    setShowVendorFlierModal(false);
    onSelectOffer(offerId);
    onNavigate('offer-details');
  };

  const handleBackFromOfferDetails = () => {
    const targetScreen =
      offerReturnScreen && offerReturnScreen !== 'offer-details'
        ? offerReturnScreen
        : 'home';
    const shouldReopenAi = offerOpenedFromAiJood;
    setOfferOpenedFromAiJood(false);
    onNavigate(targetScreen);
    if (shouldReopenAi) {
      setShowAiFinder(true);
    }
  };

  useEffect(() => {
    if (!showAiFinder) return;
    const el = aiChatScrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [aiChatMessages, aiSearchLoading, showAiFinder]);

  const persistMissedQueries = (
    next: {
      id: string;
      query: string;
      topic: string;
      category: string;
      language: 'en' | 'ar';
      count: number;
      lastAskedAt: string;
    }[]
  ) => {
    setMissedOfferQueries(next);
    try {
      window.localStorage.setItem('jood_missed_offer_queries_v1', JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const trackMissedOfferQuery = (params: {
    query: string;
    topic?: string;
    category?: string;
    language: 'en' | 'ar';
  }) => {
    const cleanQuery = params.query.trim();
    if (!cleanQuery) return;
    const cleanTopic = (params.topic || cleanQuery).trim().slice(0, 80);
    const nowIso = new Date().toISOString();

    setMissedOfferQueries((prev) => {
      const normTopic = cleanTopic.toLowerCase();
      const idx = prev.findIndex(
        (item) =>
          item.topic.toLowerCase() === normTopic ||
          item.query.toLowerCase() === cleanQuery.toLowerCase()
      );
      let next;
      if (idx >= 0) {
        const updated = {
          ...prev[idx],
          query: cleanQuery,
          count: prev[idx].count + 1,
          lastAskedAt: nowIso,
        };
        next = [updated, ...prev.filter((_, i) => i !== idx)];
      } else {
        next = [
          {
            id: `mq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            query: cleanQuery,
            topic: cleanTopic,
            category: params.category || 'General',
            language: params.language,
            count: 1,
            lastAskedAt: nowIso,
          },
          ...prev,
        ].slice(0, 60);
      }
      try {
        window.localStorage.setItem('jood_missed_offer_queries_v1', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    void fetch('/api/ai-jood/missed-queries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: cleanQuery,
        topic: cleanTopic,
        category: params.category || 'General',
        language: params.language,
        memberName: activeProfile.fullName,
      }),
    }).catch(() => {});
  };

  const clearAiSearch = () => {
    aiRequestSeqRef.current += 1;
    setSearchQuery('');
    setAiChatInput('');
    setAiSearchResult(null);
    setAiSearchError(null);
    setAiSearchLoading(false);
    setAiChatMessages([]);
    setAiChatContextOfferIds([]);
    setAiFeedbackMode(false);
    setAiMoodOutcome(null);
    setAiFeedbackRating(0);
    setAiFeedbackTags([]);
    setAiFeedbackComment('');
    setAiFeedbackSubmitted(false);
  };

  const handleRequestCloseAiFinder = () => {
    const hasConversation = aiChatMessages.some((m) => m.role === 'assistant');
    if (hasConversation && !aiFeedbackSubmitted && !aiFeedbackMode) {
      setAiFeedbackMode(true);
      return;
    }
    setAiFeedbackMode(false);
    setShowAiFinder(false);
  };

  const handleSubmitAiFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const moodOutcome = aiMoodOutcome ?? 'little_better';
    const rating = aiFeedbackRating > 0 ? aiFeedbackRating : 5;
    const comment = aiFeedbackComment.trim();
    const payload = {
      moodOutcome,
      rating,
      tags: aiFeedbackTags,
      comment,
      messageCount: aiChatMessages.length,
      language: appLanguage,
    };

    try {
      const existingRaw = window.localStorage.getItem('jood_ai_feedback_history_v1');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const next = [
        { id: `fb-${Date.now()}`, ...payload, createdAt: new Date().toISOString() },
        ...(Array.isArray(existing) ? existing : []),
      ].slice(0, 40);
      window.localStorage.setItem('jood_ai_feedback_history_v1', JSON.stringify(next));
    } catch {
      // ignore
    }

    void fetch('/api/ai-jood/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});

    setAiFeedbackSubmitted(true);
    setAiFeedbackMode(false);
    setShowAiFinder(false);
    showToast(
      isAr
        ? 'شكراً لمشاركتنا رأيك! يسعدنا دعم مزاجك مع جود'
        : moodOutcome === 'much_better'
          ? 'Thank you! So glad JOOD lifted your mood today'
          : 'Thank you for rating AI JOOD!'
    );
  };

  const runAiJoodSearch = async (
    promptText: string,
    options?: { navigateToOffers?: boolean; languageOverride?: 'en' | 'ar' }
  ) => {
    const trimmed = promptText.trim();
    const targetLang = options?.languageOverride ?? appLanguage;

    if (!trimmed) {
      clearAiSearch();
      if (options?.navigateToOffers) {
        setCategoryFilter('All');
        onNavigate('offers');
      }
      return;
    }

    const requestSeq = ++aiRequestSeqRef.current;
    const activeContextIds =
      aiChatContextOfferIds.length > 0
        ? aiChatContextOfferIds
        : aiSearchResult?.matches.map((m) => m.offerId) ?? [];

    setSearchQuery(trimmed);
    setAiChatInput('');
    setAiSearchError(null);
    setAiFeedbackMode(false);

    const userMsgId = `u-${Date.now()}-${requestSeq}`;
    const nextHistory = [...aiChatMessages, { id: userMsgId, role: 'user' as const, text: trimmed }];
    setAiChatMessages(nextHistory);

    if (options?.navigateToOffers) {
      setCatalogCollection('all');
      setCategoryFilter('All');
      setFavoritesOnly(false);
      onNavigate('offers');
    }

    const demoMatch = matchClientDemoMood(trimmed, targetLang, activeContextIds);
    if (demoMatch) {
      setAiSearchLoading(false);
      setCatalogCollection('all');
      setCategoryFilter('All');
      setFavoritesOnly(false);

      if (demoMatch.matches.length > 0) {
        setAiChatContextOfferIds(demoMatch.matches.map((m) => m.offerId));
        setAiSearchResult({
          query: trimmed,
          summary: demoMatch.summary,
          suggestedCategory: demoMatch.suggestedCategory,
          matches: demoMatch.matches,
          followUpSuggestions: demoMatch.followUpSuggestions,
          source: 'demo',
        });
      } else if (aiSearchResult) {
        setAiSearchResult({
          ...aiSearchResult,
          query: trimmed,
          summary: demoMatch.summary,
          followUpSuggestions: demoMatch.followUpSuggestions,
          source: 'demo',
        });
      }

      const assistantId = `a-${Date.now()}-${requestSeq}`;
      setAiChatMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          text: demoMatch.summary,
          matches: demoMatch.matches,
          followUps: demoMatch.followUpSuggestions,
        },
      ]);
      return;
    }

    setAiSearchLoading(true);

    try {
      const response = await fetch('/api/ai-jood/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          language: targetLang,
          memberName: activeProfile.firstName,
          savedIds,
          contextOfferIds: activeContextIds,
          chatHistory: nextHistory.slice(-10).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (requestSeq !== aiRequestSeqRef.current) return;

      if (!response.ok) {
        const errMsg =
          typeof data?.error === 'string' && data.error
            ? data.error
            : targetLang === 'ar'
              ? 'تعذر الاتصال بخدمة البحث الذكي.'
              : 'Unable to reach AI JOOD search.';
        setAiSearchError(errMsg);
        setAiChatMessages((prev) => [
          ...prev,
          { id: `e-${Date.now()}-${requestSeq}`, role: 'assistant', text: errMsg },
        ]);
        return;
      }

      const nextMatches = Array.isArray(data.matches) ? data.matches : [];
      const nextFollowUps = Array.isArray(data.followUpSuggestions)
        ? data.followUpSuggestions
        : [];
      const nextSummary = typeof data.summary === 'string' ? data.summary : '';
      const isMissedOffer = Boolean(data.isMissedOffer);
      const missedOfferTopic =
        typeof data.missedOfferTopic === 'string' && data.missedOfferTopic.trim()
          ? data.missedOfferTopic.trim()
          : isMissedOffer
            ? trimmed
            : '';

      if (isMissedOffer) {
        trackMissedOfferQuery({
          query: trimmed,
          topic: missedOfferTopic,
          category: data.suggestedCategory ?? 'General',
          language: targetLang,
        });
      }

      setCatalogCollection('all');
      setCategoryFilter('All');
      setFavoritesOnly(false);

      if (nextMatches.length > 0) {
        setAiChatContextOfferIds(nextMatches.map((m: { offerId: string }) => m.offerId));
        setAiSearchResult({
          query: trimmed,
          summary: nextSummary,
          suggestedCategory: data.suggestedCategory ?? 'All',
          matches: nextMatches,
          followUpSuggestions: nextFollowUps,
          source: 'ai',
        });
      } else if (aiSearchResult) {
        setAiSearchResult({
          ...aiSearchResult,
          query: trimmed,
          summary: nextSummary,
          followUpSuggestions: nextFollowUps,
          source: 'ai',
        });
      }

      const assistantId = `a-${Date.now()}-${requestSeq}`;
      setAiChatMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: 'assistant',
          text: nextSummary,
          matches: nextMatches,
          followUps: nextFollowUps,
          missedOfferTopic: isMissedOffer ? missedOfferTopic : undefined,
        },
      ]);
    } catch {
      if (requestSeq !== aiRequestSeqRef.current) return;
      const netErr =
        targetLang === 'ar'
          ? 'تعذر الاتصال بخدمة جود الذكية. يرجى المحاولة مجدداً.'
          : 'Network error reaching AI JOOD. Please try again.';
      setAiSearchError(netErr);
      setAiChatMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}-${requestSeq}`, role: 'assistant', text: netErr },
      ]);
    } finally {
      if (requestSeq === aiRequestSeqRef.current) {
        setAiSearchLoading(false);
      }
    }
  };



  const renderOfferMedia = (
    offer: { brand: string; category?: OfferItem['category']; imageUrl?: string },
    className: string
  ) => {
    if (offer.imageUrl === 'custom:ice-cream') {
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFE4EC] via-[#FFF6E9] to-[#E0F2FE] ${className}`}
          aria-label={offer.brand}
        >
          <div className="pointer-events-none absolute -top-6 -left-6 h-20 w-20 rounded-full bg-[#F472B6]/35 blur-md" />
          <div className="pointer-events-none absolute -right-4 -bottom-6 h-20 w-20 rounded-full bg-[#FB923C]/30 blur-md" />
          <svg viewBox="0 0 120 80" className="h-[82%] w-auto drop-shadow-sm" aria-hidden="true">
            <path d="M50 42 L70 42 L60 72 Z" fill="#E6A96B" />
            <path d="M52 44 L68 44 L60 67 Z" fill="#D48B45" opacity="0.35" />
            <circle cx="52" cy="34" r="11" fill="#F472B6" />
            <circle cx="67" cy="34" r="11" fill="#38BDF8" />
            <circle cx="60" cy="24" r="11.5" fill="#FFFBEB" />
            <circle cx="60" cy="13" r="3.5" fill="#E11D48" />
            <circle cx="56" cy="22" r="1.2" fill="#9E1F63" />
            <circle cx="64" cy="24" r="1.2" fill="#F57E25" />
            <circle cx="50" cy="32" r="1.2" fill="#FFFBEB" />
          </svg>
        </div>
      );
    }

    const categoryFallback =
      CATEGORY_GENERIC_IMAGES[offer.category || 'Shopping'] ??
      CATEGORY_GENERIC_IMAGES.Shopping;
    const primarySrc =
      offer.imageUrl && offer.imageUrl.trim().length > 0
        ? offer.imageUrl
        : categoryFallback;

    return (
      <img
        src={primarySrc}
        alt={offer.brand}
        referrerPolicy="no-referrer"
        onError={(e) => {
          const target = e.currentTarget;
          if (target.dataset.fallbackApplied !== '1') {
            target.dataset.fallbackApplied = '1';
            target.src = categoryFallback;
          }
        }}
        className={className}
      />
    );
  };

  const renderBrandEmblem = (offerId: string, initials: string, className = 'h-3.5 w-3.5') => {
    switch (offerId) {
      case 'caribou-coffee':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {/* Caribou Antlers & Coffee Bean Silhouette */}
            <path d="M5 4c0 3 2 5 5 6m9-6c0 3-2 5-5 6" />
            <path d="M7.5 3.5c.3 1.8 1.3 3.2 2.7 4m6.3-4c-.3 1.8-1.3 3.2-2.7 4" />
            <path d="M12 10c-3.2 0-5 2.4-5 5.3 0 2.7 2.2 4.7 5 4.7s5-2 5-4.7C17 12.4 15.2 10 12 10z" fill="currentColor" fillOpacity="0.22" />
            <path d="M12 10.5c-.8 2.2.8 4.4 0 9" />
          </svg>
        );
      case 'toyota-vehicles':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <ellipse cx="12" cy="12" rx="10" ry="6.5" />
            <ellipse cx="12" cy="9.2" rx="6.2" ry="2.6" />
            <ellipse cx="12" cy="12" rx="2.5" ry="6.2" />
          </svg>
        );
      case 'hilton-the-pearl':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6.5 4.5c1.5 2 1.5 13 0 15" />
            <path d="M17.5 4.5c-1.5 2-1.5 13 0 15" />
            <path d="M7.5 12h9" />
            <path d="M5 4.5h3.2M15.8 4.5H19M5 19.5h3.2M15.8 19.5H19" />
          </svg>
        );
      case 'shangrila-istanbul':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.3-4.5 2.3.9-5-3.6-3.5 5-.7z" fill="currentColor" fillOpacity="0.2" />
            <path d="M7 20h10" />
          </svg>
        );
      case 'nike-store':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21 7.5L8.7 12.8c-1.5.6-2.7.5-3.3-.2-.7-.8-.4-2.3.6-3.7-.9.6-2.3 2.1-2.5 3.9-.2 2.1 1.4 3.6 4.2 2.7L21 7.5z" />
          </svg>
        );
      case 'cheesecake-factory':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5z" fill="currentColor" fillOpacity="0.2" />
            <path d="M4 13l14-6c1.1.9 2 2.6 2 6" />
            <circle cx="13" cy="7" r="1.5" fill="currentColor" />
          </svg>
        );
      case 'fnac-qatar':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v16H6.5A2.5 2.5 0 0 1 4 17.5v-11z" />
            <path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v16h5.5a2.5 2.5 0 0 0 2.5-2.5v-11z" />
          </svg>
        );
      case 'arabica-doha':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
            <circle cx="7.5" cy="7.5" r="2.5" />
            <circle cx="16.5" cy="16.5" r="2.5" />
            <path d="M18 6L6 18" />
          </svg>
        );
      case 'sephora-doha':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.5 3C9.5 6.5 8 9.2 9.5 12c1.2 2.2 4 3 4.5 5.2.4 1.6-.6 2.9-2 3.8 3.2-.8 5.3-3.2 4.8-6.4-.5-3-3.5-4.3-4.2-6.8-.5-1.7.1-3.3-.1-4.8z" />
          </svg>
        );
      case 'zulal-wellness':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4c2.5 3 2.5 6.5 0 9.5-2.5-3-2.5-6.5 0-9.5z" fill="currentColor" fillOpacity="0.2" />
            <path d="M12 13.5c-3.5-1-6.5.5-7.5 3.5 3.2 1 6 .2 7.5-3.5z" />
            <path d="M12 13.5c3.5-1 6.5.5 7.5 3.5-3.2 1-6 .2-7.5-3.5z" />
          </svg>
        );
      case 'qatar-holidays':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M14.8 9.2l-1.9 5.6-5.7 1.9 1.9-5.6 5.7-1.9z" fill="currentColor" fillOpacity="0.25" />
          </svg>
        );
      case 'baskin-robbins-qatar':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 12h8l-4 9-4-9z" />
            <path d="M7.5 12a4.5 4.5 0 0 1 9 0" fill="currentColor" fillOpacity="0.25" />
          </svg>
        );
      case 'villaggio-shopping-pass':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9h12l1 11H5L6 9z" fill="currentColor" fillOpacity="0.2" />
            <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
          </svg>
        );
      default:
        return <span className="text-[9px] font-extrabold">{initials}</span>;
    }
  };

  const handlePhoneClickForPin = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pinMode) return;
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
    const yPercent = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
    onCreatePinAt(xPercent, yPercent);
  };

  const renderDigitalIdCard = (options?: {
    interactive?: boolean;
    contextOffer?: OfferItem;
  }) => {
    const memberCard = (
      <div
        dir="ltr"
        role={options?.interactive ? 'button' : undefined}
        tabIndex={options?.interactive ? 0 : undefined}
        onClick={options?.interactive ? () => onNavigate('digital-card') : undefined}
        onKeyDown={
          options?.interactive
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') onNavigate('digital-card');
              }
            : undefined
        }
        className={`@container relative aspect-[743/397] w-full drop-shadow-[0_14px_24px_rgba(15,23,42,0.16)] transition select-none ${
          options?.interactive ? 'cursor-pointer hover:drop-shadow-[0_18px_30px_rgba(15,23,42,0.22)] active:scale-[0.99]' : ''
        }`}
      >
        <img
          src="/assets/jood-card-template.png"
          alt={isAr ? 'بطاقة عضوية جود' : 'JOOD Privilege Program Membership Card'}
          draggable={false}
          className="pointer-events-none block h-full w-full"
        />

        {/* Member Name — exact client placement & blue (#093F8F) */}
        <p
          className={`pointer-events-none absolute top-[43.6%] right-[22%] left-[10.63%] truncate text-[5.2cqw] leading-[1.08] font-bold tracking-[-0.015em] text-[#093F8F] ${
            isAr ? 'text-right' : 'text-left'
          }`}
        >
          {activeProfile.fullName}
        </p>

        {/* MEMBERSHIP NO. label — exact client placement & blue (#124693) */}
        <p
          className={`pointer-events-none absolute top-[61%] right-[22%] left-[10.63%] text-[2.15cqw] leading-none font-normal text-[#124693] uppercase ${
            isAr ? 'text-right tracking-normal' : 'text-left tracking-[0.02em]'
          }`}
        >
          {isAr ? 'رقم العضوية' : 'MEMBERSHIP NO.'}
        </p>

        {/* Membership Number — exact client placement & blue (#073D8E); tap copies ID */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard?.writeText(activeProfile.memberId);
            showToast(
              isAr
                ? `تم نسخ المعرّف: ${activeProfile.memberId}`
                : `Copied ID: ${activeProfile.memberId}`
            );
          }}
          className={`absolute top-[67.2%] right-[22%] left-[10.63%] cursor-pointer text-[3.75cqw] leading-none font-normal tracking-[0.01em] text-[#073D8E] tabular-nums transition hover:opacity-75 active:scale-[0.98] ${
            isAr ? 'text-right' : 'text-left'
          }`}
          aria-label={isAr ? 'نسخ رقم العضوية' : 'Copy Member ID'}
        >
          {activeProfile.memberId}
        </button>
      </div>
    );

    if (!options?.contextOffer) {
      return memberCard;
    }

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#0B4EA2]/15 bg-white/85 px-3 py-1.5 backdrop-blur-md">
          <span className="truncate text-[10px] font-bold text-[#082B6B]">
            {options.contextOffer.brand}
          </span>
          <span className="shrink-0 text-[10px] font-extrabold text-[#9E1F63]">
            {options.contextOffer.headline}
          </span>
        </div>
        {memberCard}
      </div>
    );
  };

  /**
   * Profile-only card design variants for side-by-side comparison.
   * Design 1 keeps the existing renderDigitalIdCard() untouched.
   * Design 2 matches attachment 1 (clean sweeping layered ribbon + gold edge line + white ID pill).
   * Design 3 matches attachment 2 (luminous flowing aurora silk waves + frosted glass ID pill).
   */
  const renderProfileCardVariant = (variant: 2 | 3) => {
    const isAurora = variant === 3;
    const handleCopyId = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      navigator.clipboard?.writeText(activeProfile.memberId);
      showToast(
        isAr
          ? `تم نسخ المعرّف: ${activeProfile.memberId}`
          : `Copied ID: ${activeProfile.memberId}`
      );
    };

    return (
      <div
        dir="ltr"
        role="button"
        tabIndex={0}
        onClick={() => onNavigate('digital-card')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onNavigate('digital-card');
        }}
        className={`@container relative w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/90 select-none transition active:scale-[0.99] ${
          isAurora
            ? 'aspect-[692/338] bg-[#F4F5FB] shadow-[0_14px_30px_rgba(37,56,120,0.16)]'
            : 'aspect-[695/338] bg-[#FFFFFF] shadow-[0_14px_30px_rgba(15,23,42,0.12)]'
        }`}
      >
        {/* Pixel-exact approved card artwork (Design 2 & Design 3 preserved verbatim) */}
        <img
          src={
            isAurora
              ? '/assets/jood-card-design-3-bg.png'
              : '/assets/jood-card-design-2-bg.png'
          }
          alt={isAr ? 'بطاقة عضوية جود' : 'JOOD Privilege Program Membership Card'}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Member Details Stack */}
        <div
          className={`pointer-events-none absolute right-[36%] left-[4.2%] ${
            isAurora ? 'top-[45.0%]' : 'top-[43.8%]'
          }`}
        >
          <p className="truncate text-[5.5cqw] leading-[1.08] font-extrabold tracking-[-0.02em] text-[#082B6B]">
            {activeProfile.fullName}
          </p>
          {activeProfile.designation ? (
            <p className="mt-[1.15cqw] truncate text-[3.0cqw] leading-[1.2] font-semibold text-[#1E3A5F]">
              {activeProfile.designation}
            </p>
          ) : null}
          {activeProfile.department ? (
            <p className="mt-[0.55cqw] truncate text-[2.6cqw] leading-[1.2] font-medium text-[#526581]">
              {activeProfile.department}
            </p>
          ) : null}
        </div>

        {/* Member ID Pill Badge with tap-to-copy (same dynamic sizing & placement as Design 2) */}
        <button
          type="button"
          onClick={handleCopyId}
          aria-label={isAr ? 'نسخ رقم العضوية' : 'Copy Member ID'}
          className={`absolute bottom-[7.5%] left-[4.2%] inline-flex items-center gap-[1.8cqw] rounded-full px-[3.3cqw] py-[1.65cqw] text-[3.15cqw] leading-none font-bold tracking-[0.01em] text-[#0F1E3D] tabular-nums whitespace-nowrap transition active:scale-[0.96] ${
            isAurora
              ? 'border border-white/85 bg-white/55 shadow-[0_2px_10px_rgba(15,23,42,0.06)] backdrop-blur-md hover:bg-white/75'
              : 'border border-slate-200/60 bg-[#FAFBFD] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:bg-white'
          }`}
        >
          <span>ID - {activeProfile.memberId}</span>
          <Copy className="h-[3.1cqw] w-[3.1cqw] shrink-0 text-[#475569]" strokeWidth={2.2} />
        </button>
      </div>
    );
  };

  const isDarkStatus =
    isDark ||
    currentScreen === 'offer-details' ||
    currentScreen === 'digital-card';

  const statusTextColor = isDarkStatus ? 'text-white' : 'text-slate-900';

  const renderStatusBar = (_customTextClass?: string) => (
    <div className="relative z-20 shrink-0 pt-[max(0.75rem,env(safe-area-inset-top))]" />
  );

  const renderBottomNav = () => {
    const navItems: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
      { id: 'home', label: isAr ? 'الرئيسية' : 'Home', icon: <Home className="h-4 w-4" /> },
      { id: 'offers', label: isAr ? 'الفئات' : 'Categories', icon: <LayoutGrid className="h-4 w-4" /> },
    ];
    const rightItems: { id: ScreenId; label: string; icon: React.ReactNode; badge?: number }[] = [
      {
        id: 'favorites',
        label: isAr ? 'المفضلة' : 'Favorites',
        icon: (
          <Heart
            className={`h-4 w-4 ${currentScreen === 'favorites' ? 'fill-white' : ''}`}
          />
        ),
      },
      { id: 'profile', label: isAr ? 'حسابي' : 'Profile', icon: <User className="h-4 w-4" /> },
    ];

    return (
      <div
        className={`relative z-20 border-t px-2.5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-2xl transition-colors ${
          isDark
            ? 'border-white/18 bg-[#08173A]/68 text-slate-200 shadow-[0_-10px_28px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]'
            : 'border-white/85 bg-white/62 text-slate-900 shadow-[0_-10px_28px_rgba(11,78,162,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]'
        }`}
      >
        <div className="grid grid-cols-5 items-center gap-1">
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedVendor(null);
                  onNavigate(item.id);
                }}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-all ${
                  active
                    ? 'bg-[#154894] text-white shadow-sm shadow-[#154894]/25'
                    : isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-800'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
              </button>
            );
          })}

          {/* Center AI JOOD Button */}
          <button
            type="button"
            onClick={() => setShowAiFinder(true)}
            className={`group relative flex min-h-[44px] flex-col items-center justify-end gap-0.5 rounded-2xl pb-1 transition active:scale-95 ${
              isDark
                ? 'text-slate-200 hover:text-[#FB923C]'
                : 'text-slate-600 hover:text-[#F57E25]'
            }`}
            aria-label={isAr ? 'فتح باحث عروض جود الذكية' : 'Open AI JOOD quick offer finder'}
          >
            <div
              className={`relative -mt-4 flex h-11 w-11 items-center justify-center rounded-full border shadow-md backdrop-blur-xl transition-transform group-hover:scale-105 ${
                isDark
                  ? 'border-white/25 bg-gradient-to-br from-[#0B4EA2]/55 via-[#9E1F63]/45 to-[#F57E25]/45 shadow-[#0B4EA2]/35'
                  : 'border-white/95 bg-gradient-to-br from-white/95 via-[#FDF2F8]/90 to-[#FFF7ED]/95 shadow-[#9E1F63]/18'
              }`}
            >
              <JoodRoboMascot
                size="sm"
                state={aiSearchLoading ? 'thinking' : 'idle'}
                className="h-9.5 w-9.5 drop-shadow-xs"
              />
            </div>
            <span
              className={`bg-gradient-to-r bg-clip-text text-[10px] leading-none font-extrabold tracking-tight text-transparent ${
                isDark
                  ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                  : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
              }`}
            >
              {isAr ? 'جود الذكية' : 'AI JOOD'}
            </span>
          </button>

          {rightItems.map((item) => {
            const active =
              currentScreen === item.id ||
              (item.id === 'profile' && currentScreen === 'family');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedVendor(null);
                  onNavigate(item.id);
                }}
                className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-all ${
                  active
                    ? 'bg-[#154894] text-white shadow-sm shadow-[#154894]/25'
                    : isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && item.badge > 0 ? (
                    <span className="absolute -top-1 -right-1.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#F57E25] px-1 text-[8.5px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSplash = () => {
    const existingSession = getValidJoodSession();
    const autoLoginHint = existingSession
      ? biometricEnabled
        ? isAr
          ? `الدخول بالبصمة · ${existingSession.email}`
          : `Biometric sign-in · ${existingSession.email}`
        : isAr
          ? `تسجيل دخول تلقائي · ${existingSession.email}`
          : `Signing in automatically · ${existingSession.email}`
      : null;

    return (
      <div
        className={`relative flex h-full flex-col justify-between overflow-hidden transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}
        <AnimatedLightSplashContent
          onEnter={() => {
            const validSession = getValidJoodSession();
            if (validSession) {
              setAuthSession(validSession);
              setLoginRole(validSession.role);
              if (biometricEnabled) {
                setEmployeeAuthStep('choice');
                setLoginError(null);
                setBiometricDemoStatus('scanning');
                setBiometricDemoActive(true);
                onNavigate('login');
              } else {
                setBiometricDemoActive(false);
                showToast(
                  isAr
                    ? `أهلاً بعودتك، ${validSession.fullName.split(' ')[0]}`
                    : `Welcome back, ${validSession.fullName.split(' ')[0]}`
                );
                onNavigate('home');
              }
            } else {
              setBiometricDemoActive(false);
              setAuthSession(null);
              onNavigate('login');
            }
          }}
          replayKey={splashReplayKey + internalSplashReplay}
          theme={appTheme}
          language={appLanguage}
          autoLoginHint={autoLoginHint}
        />
      </div>
    );
  };

  const renderLogin = () => {
    const handleStartQfEmailEntry = () => {
      setLoginError(null);
      setEmployeeAuthStep('enter_email');
    };

    const handleQfEmailSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const cleaned = qfEmailInput.trim();
      if (!cleaned) {
        setLoginError(
          isAr
            ? 'يرجى إدخال بريدك الإلكتروني في مؤسسة قطر.'
            : 'Please enter your Qatar Foundation email address.'
        );
        return;
      }
      if (!isValidQfCorporateEmail(cleaned)) {
        setLoginError(
          isAr
            ? 'يرجى استخدام بريد مؤسسة قطر الرسمي (مثل name@qf.org.qa).'
            : 'Please use a valid Qatar Foundation email (e.g. name@qf.org.qa).'
        );
        return;
      }
      setLoginError(null);
      setAuthenticatorCode(String(Math.floor(18 + Math.random() * 79)));
      setAuthenticatorStatus('waiting');
      setEmployeeAuthStep('authenticator');
    };

    const handleInstantApproveAuthenticator = () => {
      if (authenticatorStatus === 'verified') return;
      setAuthenticatorStatus('verified');
      window.setTimeout(() => {
        completeQfEmployeeSignupRef.current(qfEmailInput);
      }, 650);
    };

    const handleFamilyLoginSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const contact = familyContactInput.trim();
      const sponsorCode = familySponsorCode.trim().toUpperCase();
      if (!contact || !sponsorCode) {
        setLoginError(
          isAr
            ? 'يرجى إدخال البريد الإلكتروني ومعرّف عضوية الموظف الراعي.'
            : 'Please enter your email and QF Sponsor Member ID.'
        );
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
        setLoginError(
          isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
        );
        return;
      }
      if (sponsorCode.length < 4) {
        setLoginError(
          isAr
            ? 'يرجى إدخال معرّف عضوية موظف راعٍ صحيح (مثل JD-204817).'
            : 'Please enter a valid QF Sponsor Member ID (e.g. JD-204817).'
        );
        return;
      }
      const derivedFamilyName = formatNameFromEmail(contact);
      const session = issueOneYearJoodSession({
        email: contact,
        role: 'family',
        fullName: derivedFamilyName,
        memberId: sponsorCode,
        verifiedVia: 'family_pass',
      });
      setAuthSession(session);
      setLoginError(null);
      showToast(
        isAr
          ? 'تم تفعيل بطاقة العائلة · صالحة لمدة سنة'
          : 'Family Pass verified · Active for 1 year'
      );
      onNavigate('home');
    };

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}

        {/* JOOD Animated Header (Same Satin-Glass Logo as Splash Screen) */}
        <AnimatedLightLoginHeader
          topSlot={renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}
          onBack={() => {
            setLoginError(null);
            if (loginRole === 'employee' && employeeAuthStep !== 'choice') {
              setEmployeeAuthStep('choice');
              return;
            }
            onNavigate('splash');
          }}
          theme={appTheme}
          language={appLanguage}
        />

        {/* Role-Specific Verification Area */}
        <div className="no-scrollbar relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="space-y-4">
            {/* Membership Role Selector: QF Community ID vs Family Member */}
            <div
              className={`grid grid-cols-2 gap-1 rounded-2xl p-1 ${
                isDark
                  ? `border ${glassSubtleClass}`
                  : 'bg-white/95 shadow-[0_6px_20px_rgba(11,78,162,0.06)]'
              }`}
              role="tablist"
              aria-label={isAr ? 'نوع الحساب' : 'Membership Type'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={loginRole === 'employee'}
                onClick={() => {
                  setLoginRole('employee');
                  setEmployeeAuthStep('choice');
                  setLoginError(null);
                }}
                className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-[11.5px] font-bold transition ${
                  loginRole === 'employee'
                    ? 'bg-[#154894] text-white shadow-xs'
                    : isDark
                      ? 'text-slate-300 hover:bg-white/10'
                      : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Building2 className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? 'هوية مجتمع مؤسسة قطر' : 'QF Community ID'}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={loginRole === 'family'}
                onClick={() => {
                  setLoginRole('family');
                  setEmployeeAuthStep('choice');
                  setLoginError(null);
                }}
                className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-[11.5px] font-bold transition ${
                  loginRole === 'family'
                    ? 'bg-[#154894] text-white shadow-xs'
                    : isDark
                      ? 'text-slate-300 hover:bg-white/10'
                      : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">
                  {isAr ? 'فرد من العائلة' : 'Family Member'}
                </span>
              </button>
            </div>

            {loginError ? (
              <div
                className={`flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 backdrop-blur-lg ${
                  isDark
                    ? 'border-rose-400/35 bg-rose-500/20 text-rose-100'
                    : 'border-rose-200/90 bg-rose-50/85 text-rose-800'
                }`}
              >
                <AlertCircle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isDark ? 'text-rose-300' : 'text-rose-600'
                  }`}
                />
                <p className="text-[11px] leading-snug font-semibold">{loginError}</p>
              </div>
            ) : null}

            {/* DEMO: AUTOMATIC BIOMETRIC SIGN-IN ON LOGIN SCREEN */}
            {biometricDemoActive ? (
              <div className={`space-y-3.5 rounded-[24px] border p-4 text-center ${glassCardClass}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold tracking-wide uppercase ${
                      isDark
                        ? 'bg-[#F57E25]/25 text-[#FDBA74]'
                        : 'bg-[#FFF5EE] text-[#C8530E]'
                    }`}
                  >
                    {isAr ? 'عرض توضيحي' : 'Demo Presentation'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBiometricDemoActive(false);
                      setBiometricDemoStatus('scanning');
                    }}
                    className={`text-[11px] font-bold hover:underline ${
                      isDark ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {isAr ? 'إلغاء' : 'Cancel'}
                  </button>
                </div>

                <div
                  className={`flex flex-col items-center rounded-2xl border px-3.5 py-5 ${glassSubtleClass}`}
                >
                  <div className="relative mb-3 flex h-16 w-16 items-center justify-center">
                    {biometricDemoStatus === 'scanning' ? (
                      <motion.span
                        className={`absolute inset-0 rounded-full border-2 ${
                          isDark ? 'border-sky-400/50' : 'border-[#0B4EA2]/40'
                        }`}
                        animate={{ scale: [1, 1.35], opacity: [0.85, 0] }}
                        transition={{ duration: 1.15, repeat: Infinity, ease: 'easeOut' }}
                      />
                    ) : null}
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors ${
                        biometricDemoStatus === 'verified'
                          ? isDark
                            ? 'border-emerald-400/40 bg-emerald-500/25 text-emerald-300'
                            : 'border-emerald-300 bg-emerald-100 text-[#0E4D3A]'
                          : isDark
                            ? 'border-sky-400/35 bg-sky-500/20 text-sky-300'
                            : 'border-[#0B4EA2]/25 bg-[#0B4EA2]/10 text-[#0B4EA2]'
                      }`}
                    >
                      {biometricDemoStatus === 'verified' ? (
                        <CheckCircle2 className="h-7 w-7" />
                      ) : (
                        <Fingerprint className="h-7 w-7 animate-pulse" />
                      )}
                    </div>
                  </div>

                  <p
                    className={`text-xs font-extrabold ${
                      biometricDemoStatus === 'verified'
                        ? isDark
                          ? 'text-emerald-300'
                          : 'text-[#0E4D3A]'
                        : isDark
                          ? 'text-white'
                          : 'text-[#082B6B]'
                    }`}
                  >
                    {biometricDemoStatus === 'verified'
                      ? isAr
                        ? 'تم التحقق بالبصمة · دخول تلقائي'
                        : 'Biometric Verified · Signing In'
                      : isAr
                        ? 'جارٍ التحقق التلقائي بالبصمة...'
                        : 'Automatic Biometric Sign-In...'}
                  </p>
                  <p
                    className={`mt-1 text-[11px] font-semibold ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                    dir="ltr"
                  >
                    {authSession?.email || MEMBER_PROFILE.email}
                  </p>
                  <p
                    className={`mt-1.5 text-[10px] ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {biometricDemoStatus === 'verified'
                      ? isAr
                        ? 'جارٍ الانتقال إلى الصفحة الرئيسية...'
                        : 'Navigating to Home screen...'
                      : isAr
                        ? 'تم العثور على جلسة مسجلة مسبقاً (صالحة لمدة سنة)'
                        : 'Saved 1-year registration detected · Face ID / Touch ID'}
                  </p>
                </div>
              </div>
            ) : /* QF EMPLOYEE AUTH FLOW */
            loginRole === 'employee' ? (
              employeeAuthStep === 'choice' ? (
                <div
                  className={`space-y-5 rounded-[24px] p-5 ${
                    isDark
                      ? `border ${glassCardClass}`
                      : 'bg-white/95 shadow-[0_14px_34px_rgba(11,78,162,0.08)]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isDark
                          ? 'border-sky-400/30 bg-sky-500/15 text-sky-300'
                          : 'border-[#DCE6FA] bg-[#F1F5FF] text-[#0B4EA2]'
                      }`}
                    >
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2
                        className={`text-[13.5px] font-extrabold ${
                          isDark ? 'text-white' : 'text-[#0B4EA2]'
                        }`}
                      >
                        {isAr ? 'التحقق لمجتمع مؤسسة قطر' : 'QF Community Verification'}
                      </h2>
                      <p
                        className={`mt-1.5 text-[11.5px] leading-[1.45] ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {isAr
                          ? 'تحقق ببريدك الإلكتروني المؤسسي وتطبيق مايكروسوفت للوصول إلى امتيازات جود.'
                          : 'Verify with your corporate email and Microsoft Authenticator to access your JOOD privileges.'}
                      </p>
                    </div>
                  </div>

                  {/* Primary Corporate Email Registration Button */}
                  <button
                    type="button"
                    onClick={handleStartQfEmailEntry}
                    className={`group flex min-h-[50px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-[12.5px] font-extrabold transition active:scale-[0.98] ${
                      isDark
                        ? 'border-white/25 bg-white/14 text-white hover:bg-white/20'
                        : 'border-[#C7D3E8] bg-white text-slate-900 hover:border-[#0B4EA2]/45 hover:bg-slate-50/50'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <MicrosoftLogo className="h-5 w-5 shrink-0" />
                      <span>
                        {isAr ? 'التسجيل بالبريد الإلكتروني المؤسسي' : 'Sign up with Corporate Email'}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 ${
                        isDark ? 'text-sky-300' : 'text-[#0B4EA2]'
                      }`}
                    />
                  </button>
                </div>
              ) : employeeAuthStep === 'enter_email' ? (
                <form
                  onSubmit={handleQfEmailSubmit}
                  className={`space-y-3.5 rounded-[24px] border p-4 ${glassCardClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MicrosoftLogo className="h-4.5 w-4.5 shrink-0" />
                      <span
                        className={`text-xs font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'التسجيل بالبريد الإلكتروني المؤسسي' : 'Sign up with Corporate Email'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEmployeeAuthStep('choice');
                        setLoginError(null);
                      }}
                      className={`text-[11px] font-bold hover:underline ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {isAr ? 'تغيير' : 'Back'}
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="qf-email-input"
                      className={`block text-[11px] font-bold ${
                        isDark ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {isAr ? 'البريد الإلكتروني المؤسسي' : 'Corporate Email Address'}
                    </label>
                    <div
                      className={`mt-1.5 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition focus-within:ring-2 ${glassSubtleClass} ${
                        isDark
                          ? 'focus-within:border-[#60A5FA] focus-within:ring-[#60A5FA]/20'
                          : 'focus-within:border-[#0B4EA2] focus-within:bg-white/85 focus-within:ring-[#0B4EA2]/15'
                      }`}
                    >
                      <Mail
                        className={`h-4 w-4 shrink-0 ${
                          isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'
                        }`}
                      />
                      <input
                        id="qf-email-input"
                        type="email"
                        dir="ltr"
                        autoFocus
                        value={qfEmailInput}
                        onChange={(e) => {
                          setQfEmailInput(e.target.value);
                          setLoginError(null);
                        }}
                        placeholder="name@qf.org.qa"
                        className={`w-full bg-transparent text-xs font-semibold focus:outline-none ${
                          isDark
                            ? 'text-white placeholder:text-slate-400'
                            : 'text-slate-900 placeholder:text-slate-400'
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>
                      {isAr
                        ? 'التحقق عبر مصادقة مايكروسوفت'
                        : 'Verify with Microsoft Authenticator'}
                    </span>
                  </button>
                </form>
              ) : (
                /* MICROSOFT AUTHENTICATOR VERIFICATION STEP */
                <div className={`space-y-3.5 rounded-[24px] border p-4 ${glassCardClass}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MicrosoftLogo className="h-4.5 w-4.5 shrink-0" />
                      <span
                        className={`text-xs font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'مصادقة مايكروسوفت' : 'Microsoft Authenticator'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEmployeeAuthStep('enter_email');
                        setAuthenticatorStatus('waiting');
                      }}
                      className={`text-[11px] font-bold hover:underline ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {isAr ? 'تعديل البريد' : 'Edit email'}
                    </button>
                  </div>

                  <div
                    className={`flex flex-col items-center rounded-2xl border px-3.5 py-4 text-center ${glassSubtleClass}`}
                  >
                    <div
                      className={`mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl ${
                        authenticatorStatus === 'verified'
                          ? isDark
                            ? 'bg-emerald-500/25 text-emerald-300'
                            : 'bg-emerald-100 text-[#0E4D3A]'
                          : isDark
                            ? 'bg-[#60A5FA]/20 text-[#60A5FA]'
                            : 'bg-[#0B4EA2]/12 text-[#0B4EA2]'
                      }`}
                    >
                      {authenticatorStatus === 'verified' ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : (
                        <Smartphone className="h-6 w-6 animate-pulse" />
                      )}
                    </div>

                    <p
                      className={`text-[11px] font-semibold ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                      dir="ltr"
                    >
                      {qfEmailInput}
                    </p>

                    {authenticatorStatus === 'waiting' ? (
                      <>
                        <div
                          className={`my-3 flex h-12 w-16 items-center justify-center rounded-2xl border text-xl font-extrabold tracking-wider tabular-nums ${
                            isDark
                              ? 'border-sky-400/35 bg-sky-500/15 text-white'
                              : 'border-[#0B4EA2]/25 bg-white text-[#0B4EA2]'
                          }`}
                        >
                          {authenticatorCode}
                        </div>
                        <p
                          className={`text-[11px] leading-snug font-medium ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {isAr
                            ? `جارٍ التحقق تلقائياً من بريدك عبر مصادقة مايكروسوفت (#${authenticatorCode})...`
                            : `Verifying your QF email with Microsoft Authenticator (#${authenticatorCode})...`}
                        </p>
                      </>
                    ) : (
                      <div className="mt-2 space-y-1">
                        <p
                          className={`text-xs font-extrabold ${
                            isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
                          }`}
                        >
                          {isAr
                            ? 'تم التحقق من البريد الإلكتروني بنجاح'
                            : 'Email verified via Microsoft Authenticator'}
                        </p>
                        <p
                          className={`text-[11px] ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {isAr
                            ? 'جارٍ إنشاء حساب جود وإصدار رمز دخول صالح لمدة سنة...'
                            : 'Completing automatic JOOD sign-up & issuing 1-year pass...'}
                        </p>
                      </div>
                    )}
                  </div>

                  {authenticatorStatus === 'waiting' ? (
                    <button
                      type="button"
                      onClick={handleInstantApproveAuthenticator}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>
                        {isAr
                          ? `تأكيد الطلب #${authenticatorCode} الآن`
                          : `Approve Request #${authenticatorCode} Now`}
                      </span>
                    </button>
                  ) : null}
                </div>
              )
            ) : (
              /* FAMILY MEMBER AUTH FLOW */
              <form
                onSubmit={handleFamilyLoginSubmit}
                className={`space-y-3 rounded-[24px] border p-4 ${glassCardClass}`}
              >
                <div>
                  <label
                    htmlFor="family-contact-input"
                    className={`block text-[11px] font-bold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <div
                    className={`mt-1.5 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition focus-within:ring-2 ${glassSubtleClass} ${
                      isDark
                        ? 'focus-within:border-[#F472B6] focus-within:ring-[#F472B6]/20'
                        : 'focus-within:border-[#9E1F63] focus-within:bg-white/85 focus-within:ring-[#9E1F63]/15'
                    }`}
                  >
                    <Mail
                      className={`h-4 w-4 shrink-0 ${
                        isDark ? 'text-[#F472B6]' : 'text-[#9E1F63]'
                      }`}
                    />
                    <input
                      id="family-contact-input"
                      type="email"
                      dir="ltr"
                      value={familyContactInput}
                      onChange={(e) => {
                        setFamilyContactInput(e.target.value);
                        setLoginError(null);
                      }}
                      placeholder="name@example.com"
                      className={`w-full bg-transparent text-xs font-semibold focus:outline-none ${
                        isDark
                          ? 'text-white placeholder:text-slate-400'
                          : 'text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="family-sponsor-input"
                    className={`block text-[11px] font-bold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {isAr
                      ? 'معرّف عضوية الموظف الراعي'
                      : 'QF Sponsor Member ID'}
                  </label>
                  <div
                    className={`mt-1.5 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition focus-within:ring-2 ${glassSubtleClass} ${
                      isDark
                        ? 'focus-within:border-[#F472B6] focus-within:ring-[#F472B6]/20'
                        : 'focus-within:border-[#9E1F63] focus-within:bg-white/85 focus-within:ring-[#9E1F63]/15'
                    }`}
                  >
                    <KeyRound
                      className={`h-4 w-4 shrink-0 ${
                        isDark ? 'text-[#FB923C]' : 'text-[#E66517]'
                      }`}
                    />
                    <input
                      id="family-sponsor-input"
                      type="text"
                      dir="ltr"
                      value={familySponsorCode}
                      onChange={(e) => {
                        setFamilySponsorCode(e.target.value);
                        setLoginError(null);
                      }}
                      placeholder="JD-204817"
                      className={`w-full bg-transparent text-xs font-semibold uppercase focus:outline-none ${
                        isDark
                          ? 'text-white placeholder:text-slate-400'
                          : 'text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1.5 text-[10px] ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {isAr
                      ? 'أدخل معرّف العضوية المشارك من عضو مؤسسة قطر الراعي.'
                      : 'Use the Member ID shared by your QF sponsor.'}
                  </p>
                </div>

                <button
                  type="submit"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                >
                  <span>
                    {isAr ? 'دخول كفرد من العائلة' : 'Sign In as Family Member'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>

          {/* Powered by Qatar Foundation Procurement Footer */}
          <div className="mt-6 flex flex-col items-center text-center">
            <p
              className={`text-[10.5px] font-bold tracking-tight ${
                isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
              }`}
            >
              {isAr
                ? 'بدعم من إدارة المشتريات في مؤسسة قطر'
                : 'Powered by Qatar Foundation Procurement'}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const categoryTiles: {
    id: string;
    label: string;
    badgeColor: string;
    icon: React.ReactNode;
    subcategories?: {
      id: string;
      label: string;
      labelAr: string;
      count: number;
      children?: {
        id: string;
        label: string;
        labelAr: string;
        count: number;
      }[];
    }[];
  }[] = [
    {
      id: 'Automotive',
      label: isAr ? 'السيارات' : 'Automotive',
      badgeColor: '#912A85',
      icon: <Car className="h-[19px] w-[19px]" strokeWidth={1.85} />,
      subcategories: [
        { id: 'bike-dealers', label: 'Bike Dealers', labelAr: 'معارض الدراجات', count: 4 },
        {
          id: 'car-accessories',
          label: 'Car Accessories',
          labelAr: 'إكسسوارات السيارات',
          count: 19,
          children: [
            { id: 'detailing', label: 'Detailing & Polish', labelAr: 'التلميع والعناية', count: 7 },
            { id: 'tinting', label: 'Window Tinting', labelAr: 'تظليل الزجاج', count: 6 },
            { id: 'interior', label: 'Interior & Audio', labelAr: 'التجهيزات الداخلية', count: 6 },
          ],
        },
        { id: 'car-dealers', label: 'Car Dealers', labelAr: 'وكالات السيارات', count: 30 },
        {
          id: 'car-rental',
          label: 'Car Rental',
          labelAr: 'تأجير السيارات',
          count: 28,
          children: [
            { id: 'short-term', label: 'Short-Term Rental', labelAr: 'تأجير قصير الأجل', count: 12 },
            { id: 'leasing', label: 'Long-Term Leasing', labelAr: 'تأجير طويل الأجل', count: 10 },
            { id: 'luxury-chauffeur', label: 'Luxury & Chauffeur', labelAr: 'سيارات فاخرة وسائق', count: 6 },
          ],
        },
        {
          id: 'car-service-center',
          label: 'Car Service Center',
          labelAr: 'مراكز صيانة السيارات',
          count: 29,
          children: [
            { id: 'car-wash', label: 'Car Wash', labelAr: 'غسيل السيارات', count: 4 },
            { id: 'tires', label: 'Tires', labelAr: 'الإطارات', count: 7 },
          ],
        },
        { id: 'driving-school', label: 'Driving School', labelAr: 'مدارس تعليم القيادة', count: 1 },
        { id: 'golf-car', label: 'Golf Car', labelAr: 'سيارات الجولف', count: 1 },
      ],
    },
    {
      id: 'Beauty and SPA',
      label: isAr ? 'التجميل والسبا' : 'Beauty and SPA',
      badgeColor: '#8E1B70',
      icon: <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'salons-spa',
          label: 'Salons & Spa',
          labelAr: 'الصالونات والسبا',
          count: 14,
          children: [
            { id: 'ladies-spa', label: 'Ladies Spa', labelAr: 'سبا للسيدات', count: 8 },
            { id: 'mens-grooming', label: "Men's Grooming", labelAr: 'عناية للرجال', count: 6 },
          ],
        },
        { id: 'perfumes-cosmetics', label: 'Perfumes & Cosmetics', labelAr: 'العطور ومستحضرات التجميل', count: 11 },
      ],
    },
    {
      id: 'Education',
      label: isAr ? 'التعليم' : 'Education',
      badgeColor: '#7A1254',
      icon: <BookOpen className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'schools-nurseries',
          label: 'Schools & Nurseries',
          labelAr: 'المدارس والحضانات',
          count: 9,
          children: [
            { id: 'nurseries', label: 'Nurseries', labelAr: 'الحضانات', count: 5 },
            { id: 'tutoring', label: 'Tutoring Centers', labelAr: 'مراكز التدريب', count: 4 },
          ],
        },
        { id: 'books-stationery', label: 'Books & Stationery', labelAr: 'الكتب والقرطاسية', count: 6 },
      ],
    },
    {
      id: 'Fashion',
      label: isAr ? 'الأزياء' : 'Fashion',
      badgeColor: '#1E3A8A',
      icon: <Shirt className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'apparel',
          label: 'Apparel & Sportswear',
          labelAr: 'الملابس والرياضة',
          count: 18,
          children: [
            { id: 'sportswear', label: 'Sportswear', labelAr: 'الملابس الرياضية', count: 8 },
            { id: 'everyday', label: 'Everyday Wear', labelAr: 'الملابس اليومية', count: 10 },
          ],
        },
        { id: 'accessories-eyewear', label: 'Watches & Eyewear', labelAr: 'الساعات والنظارات', count: 9 },
      ],
    },
    {
      id: 'Health',
      label: isAr ? 'الصحة' : 'Health',
      badgeColor: '#25539E',
      icon: <HeartPulse className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'clinics',
          label: 'Clinics & Dental',
          labelAr: 'العيادات والأسنان',
          count: 12,
          children: [
            { id: 'dental', label: 'Dental Care', labelAr: 'طب الأسنان', count: 6 },
            { id: 'optical', label: 'Optical Centers', labelAr: 'مراكز البصريات', count: 6 },
          ],
        },
        { id: 'wellness-retreats', label: 'Wellness & Fitness', labelAr: 'العافية واللياقة', count: 8 },
      ],
    },
    {
      id: 'Hotels and Tourism',
      label: isAr ? 'الفنادق والسياحة' : 'Hotels and Tourism',
      badgeColor: '#1F356A',
      icon: <Briefcase className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'hotels-resorts',
          label: 'Hotels & Resorts',
          labelAr: 'الفنادق والمنتجعات',
          count: 22,
          children: [
            { id: 'local-hotels', label: 'Local Staycations', labelAr: 'إقامات محلية', count: 12 },
            { id: 'intl-hotels', label: 'International Hotels', labelAr: 'فنادق دولية', count: 10 },
          ],
        },
        { id: 'travel-agencies', label: 'Travel & Tours', labelAr: 'السفر والرحلات', count: 15 },
      ],
    },
    {
      id: 'Households',
      label: isAr ? 'المنزل والأثاث' : 'Households',
      badgeColor: '#CF651D',
      icon: <Home className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'furniture-decor',
          label: 'Furniture & Decor',
          labelAr: 'الأثاث والديكور',
          count: 11,
          children: [
            { id: 'living', label: 'Living & Bedroom', labelAr: 'غرف المعيشة والنوم', count: 6 },
            { id: 'electronics', label: 'Home Electronics', labelAr: 'الإلكترونيات المنزلية', count: 5 },
          ],
        },
        { id: 'home-services', label: 'Home Services', labelAr: 'الخدمات المنزلية', count: 7 },
      ],
    },
    {
      id: 'Others',
      label: isAr ? 'أخرى' : 'Others',
      badgeColor: '#1A1B58',
      icon: <LayoutGrid className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        { id: 'events-organizing', label: 'Events Organizing', labelAr: 'تنظيم الفعاليات', count: 5 },
        { id: 'printing-gifts', label: 'Printing & Gifts', labelAr: 'الطباعة والهدايا', count: 6 },
      ],
    },
    {
      id: 'Restaurants and Cafes',
      label: isAr ? 'المطاعم والمقاهي' : 'Restaurants and Cafes',
      badgeColor: '#8C88BE',
      icon: <Utensils className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        {
          id: 'cafes-desserts',
          label: 'Cafes & Desserts',
          labelAr: 'المقاهي والحلويات',
          count: 19,
          children: [
            { id: 'coffee', label: 'Specialty Coffee', labelAr: 'القهوة المختصة', count: 11 },
            { id: 'ice-cream', label: 'Ice Cream & Bakery', labelAr: 'المثلجات والمخبوزات', count: 8 },
          ],
        },
        { id: 'fine-casual-dining', label: 'Restaurants & Dining', labelAr: 'المطاعم', count: 24 },
      ],
    },
    {
      id: 'Shipping and Cargo',
      label: isAr ? 'الشحن والتوصيل' : 'Shipping and Cargo',
      badgeColor: '#294093',
      icon: <Truck className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        { id: 'courier-services', label: 'Courier Services', labelAr: 'خدمات التوصيل', count: 6 },
        { id: 'international-freight', label: 'International Cargo', labelAr: 'الشحن الدولي', count: 4 },
      ],
    },
    {
      id: 'Sports and Entertainment',
      label: isAr ? 'الرياضة والترفيه' : 'Sports and Entertainment',
      badgeColor: '#853F10',
      icon: <Trophy className="h-[18px] w-[18px]" strokeWidth={1.85} />,
      subcategories: [
        { id: 'beach-clubs', label: 'Beach Clubs', labelAr: 'نوادي الشاطئ', count: 3 },
        { id: 'cinemas', label: 'Cinemas', labelAr: 'السينما', count: 5 },
        {
          id: 'entertainment',
          label: 'Entertainment',
          labelAr: 'الترفيه',
          count: 4,
          children: [
            { id: 'family-parks', label: 'Family Attractions', labelAr: 'معالم عائلية', count: 2 },
            { id: 'bowling-arcade', label: 'Arcade & Gaming', labelAr: 'الألعاب والترفيه', count: 2 },
          ],
        },
      ],
    },
  ];

  const matchesBrowseCategory = (offer: OfferItem, selectedCategory: string): boolean => {
    if (selectedCategory === 'All') return true;
    if (offer.category === selectedCategory) return true;
    switch (selectedCategory) {
      case 'Automotive':
        return offer.id === 'toyota-vehicles';
      case 'Beauty and SPA':
        return ['sephora-doha', 'zulal-wellness'].includes(offer.id);
      case 'Education':
        return ['fnac-qatar', 'arabica-doha'].includes(offer.id);
      case 'Fashion':
        return ['nike-store', 'villaggio-shopping-pass'].includes(offer.id);
      case 'Health':
        return offer.category === 'Wellness' || offer.id === 'zulal-wellness';
      case 'Hotels and Tourism':
        return offer.category === 'Travel';
      case 'Households':
        return ['fnac-qatar', 'villaggio-shopping-pass'].includes(offer.id);
      case 'Others':
        return ['fnac-qatar', 'villaggio-shopping-pass'].includes(offer.id);
      case 'Restaurants and Cafes':
        return offer.category === 'Dining';
      case 'Shipping and Cargo':
        return ['qatar-holidays', 'toyota-vehicles'].includes(offer.id);
      case 'Sports and Entertainment':
        return ['nike-store', 'qatar-holidays', 'baskin-robbins-qatar'].includes(offer.id);
      default:
        return true;
    }
  };

  const orderedMainCategories = [
    'Automotive',
    'Beauty and SPA',
    'Education',
    'Fashion',
    'Health',
    'Hotels and Tourism',
    'Households',
    'Restaurants and Cafes',
    'Shipping and Cargo',
    'Sports and Entertainment',
    'Others',
  ]
    .map((id) => categoryTiles.find((c) => c.id === id))
    .filter((c): c is (typeof categoryTiles)[number] => Boolean(c));

  const allCategoryNavItems = [
    {
      id: 'All',
      label: isAr ? 'الكل' : 'All',
      badgeColor: '#0B4393',
    },
    ...orderedMainCategories.map((c) => ({
      id: c.id,
      label: getCategoryShortLabel(c.id, c.label, isAr),
      badgeColor: c.badgeColor,
    })),
  ];

  const renderLogoShowcaseVendorCard = (
    vendor: SubCategoryVendor,
    options: {
      subLabel: string;
      fromScreen: 'home' | 'favorites' | 'offers';
      layoutMode: 'carousel' | 'grid';
      favKey?: string;
    }
  ) => {
    const resolvedFavKey = options.favKey ?? getVendorFavoriteKey(vendor);
    const isFav = favoriteIds.includes(resolvedFavKey);
    const hasLogoImage = Boolean(vendor.logoImage);
    const isDarkLogoStage = hasLogoImage ? Boolean(vendor.logoTileBg) : true;
    const isGrid = options.layoutMode === 'grid';
    const formattedDist = Number.isInteger(vendor.distanceKm)
      ? `${vendor.distanceKm} km`
      : `${vendor.distanceKm.toFixed(1)} km`;

    const openVendor = () => {
      setVendorHeroSlide(0);
      setShowVendorLocations(false);
      setShowVendorInfoPanel(false);
      setSelectedVendor({
        vendor,
        subLabel: options.subLabel,
        fromScreen: options.fromScreen,
      });
      onNavigate('offers');
    };

    return (
      <div
        key={`${options.fromScreen}-${vendor.id}`}
        role="button"
        tabIndex={0}
        onClick={openVendor}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openVendor();
          }
        }}
        className={`group flex cursor-pointer flex-col overflow-hidden rounded-[18px] border transition-all duration-200 active:scale-[0.98] ${
          isGrid ? 'w-full' : 'w-[calc(46.5%-3px)] min-w-[152px] shrink-0 snap-start'
        } ${
          isDark
            ? 'border-white/12 bg-[#0F2450]/85 shadow-[0_6px_14px_-8px_rgba(2,6,23,0.55)] hover:border-white/25'
            : 'border-[#E3EAF4] bg-white shadow-[0_6px_14px_-8px_rgba(8,43,107,0.14)] hover:border-[#C5D5EC] hover:shadow-[0_10px_18px_-8px_rgba(21,72,148,0.2)]'
        }`}
      >
        {/* Logo-as-Background Brand Showcase Stage */}
        <div
          className={`relative flex w-full shrink-0 items-center justify-center overflow-hidden border-b px-2.5 pt-3.5 pb-1 ${
            isGrid ? 'h-[58px]' : 'h-[62px]'
          } ${
            isDarkLogoStage
              ? 'border-white/10'
              : isDark
                ? 'border-white/10'
                : 'border-[#EEF2F7]'
          }`}
          style={
            hasLogoImage
              ? vendor.logoTileBg
                ? { backgroundColor: vendor.logoTileBg }
                : {
                    background: `radial-gradient(circle at 50% 58%, #FFFFFF 42%, ${vendor.badgeColor}18 100%)`,
                  }
              : {
                  background: `linear-gradient(135deg, ${vendor.badgeColor} 0%, ${vendor.badgeColor}DD 58%, #082B6B 100%)`,
                }
          }
        >
          {/* Ambient Decorative Geometry / Oversized Logo Watermark */}
          {hasLogoImage ? (
            <>
              {!vendor.logoTileBg ? (
                <img
                  src={vendor.logoImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full scale-150 object-contain opacity-[0.06] blur-[1.5px]"
                />
              ) : null}
              <img
                src={vendor.logoImage}
                alt={isAr ? vendor.nameAr : vendor.name}
                draggable={false}
                className={`relative z-[1] transition-transform duration-300 group-hover:scale-105 ${
                  vendor.logoTileBg
                    ? isGrid
                      ? 'h-[38px] w-[38px] object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)]'
                      : 'h-[42px] w-[42px] object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)]'
                    : isGrid
                      ? 'h-[33px] max-w-[78%] object-contain'
                      : 'h-[36px] max-w-[78%] object-contain'
                }`}
              />
            </>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 -bottom-5 h-20 w-20 rounded-full border border-white/15 bg-white/[0.06]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -left-5 h-14 w-14 rounded-full bg-white/[0.08]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 text-white opacity-[0.14] transition-transform duration-300 group-hover:scale-110"
              >
                {renderBrandEmblem(vendor.offerId, vendor.initials, 'h-14 w-14')}
              </span>
              <span className="relative z-[1] flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-white/16 text-white ring-1 ring-white/25 backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
                {renderBrandEmblem(vendor.offerId, vendor.initials, 'h-4.5 w-4.5')}
              </span>
            </>
          )}

          {/* Top Row: Distance Readout + Favorite Button */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-1 px-2 pt-1.5">
            <span
              className={`inline-flex items-center gap-0.5 text-[9px] font-bold ${
                isDarkLogoStage
                  ? 'text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]'
                  : 'text-[#082B6B]/85'
              }`}
            >
              <MapPin
                className={`h-2.5 w-2.5 shrink-0 ${
                  isDarkLogoStage ? 'text-white/90' : 'text-[#154894]'
                }`}
              />
              <span className="font-mono-num tabular-nums">{formattedDist}</span>
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(resolvedFavKey);
              }}
              aria-label={isAr ? 'إضافة إلى المفضلة' : 'Toggle favorite'}
              className={`flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full transition active:scale-90 ${
                isFav
                  ? 'bg-[#9E1F63] text-white shadow-xs'
                  : isDarkLogoStage
                    ? 'bg-slate-950/30 text-white backdrop-blur-xs hover:bg-slate-950/45'
                    : 'bg-[#082B6B]/[0.06] text-[#082B6B]/75 hover:bg-[#082B6B]/[0.12]'
              }`}
            >
              <Heart className={`h-2.5 w-2.5 ${isFav ? 'fill-white' : ''}`} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Editorial Vendor Details */}
        <div className={`flex flex-1 flex-col pt-1.5 pb-1.5 ${isGrid ? 'px-2' : 'px-2.5'}`}>
          <p
            className={`truncate font-extrabold tracking-[-0.01em] ${
              isGrid ? 'text-[10.5px] leading-[1.2]' : 'text-[11px] leading-[1.2]'
            } ${isDark ? 'text-white' : 'text-[#082B6B]'}`}
          >
            {isAr ? vendor.nameAr : vendor.name}
          </p>

          <p
            className={`mt-0.5 truncate leading-[1.2] font-medium ${
              isGrid ? 'text-[8.5px]' : 'text-[9px]'
            } ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
          >
            {isAr ? vendor.addressAr : vendor.address}
          </p>

          <p
            className={`mt-1 mb-1.5 truncate leading-[1.2] font-bold ${
              isGrid ? 'text-[9px]' : 'text-[9.5px]'
            } ${isDark ? 'text-sky-300' : 'text-[#154894]'}`}
          >
            {isAr ? vendor.offerSummaryAr : vendor.offerSummary}
          </p>

          {/* Rating & Action Chevron Row */}
          <div
            className={`mt-auto flex items-center justify-between gap-1 border-t pt-1.5 ${
              isDark ? 'border-white/10 text-slate-200' : 'border-slate-100 text-slate-700'
            }`}
          >
            <span className="inline-flex min-w-0 items-center gap-0.5 text-[9.5px] font-bold tabular-nums">
              <Star className="h-2.5 w-2.5 shrink-0 fill-amber-400 text-amber-400" />
              <span>{vendor.rating.toFixed(1)}</span>
              <span className="text-[8.5px] font-medium text-slate-400">
                ({vendor.ratingCount})
              </span>
              {vendor.trending ? (
                <TrendingUp
                  className={`ml-0.5 h-2.5 w-2.5 shrink-0 ${
                    isDark ? 'text-amber-300' : 'text-[#F57E25]'
                  }`}
                  aria-hidden="true"
                />
              ) : null}
            </span>

            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                isDark
                  ? 'bg-white/10 text-sky-300 group-hover:bg-[#154894] group-hover:text-white'
                  : 'bg-[#EEF3FB] text-[#154894] group-hover:bg-[#154894] group-hover:text-white'
              }`}
            >
              <ChevronRight className="h-2.5 w-2.5 rtl:rotate-180" />
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => {
    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}

        {/* Subtle Top-Right Coral Dot Matrix echoing Splash */}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-20' : 'opacity-30'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`hd-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Scrollable Content — Airy, Uncrowded Layout */}
        <div className="no-scrollbar relative z-10 flex-1 overflow-x-clip overflow-y-auto px-4 pt-3 pb-6">
          {/* Dynamic Time-Based Greeting with Inline JOOD Logo + Top-Right Notification Bell */}
          <div className="relative flex items-center justify-between gap-2">
            <h1
              className={`flex flex-wrap items-baseline gap-2 text-[22px] leading-tight font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              <span
                dir="ltr"
                className="inline-flex items-baseline text-[25px] leading-none font-extrabold tracking-[-0.04em] select-none"
                aria-label="JOOD"
              >
                <span className={isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}>J</span>
                <span
                  className={`-ml-0.5 inline-block ${
                    isDark ? 'text-[#F472B6]' : 'text-[#9E1F63] mix-blend-multiply'
                  }`}
                >
                  O
                </span>
                <span
                  className={`-ml-1 inline-block ${
                    isDark ? 'text-[#FB923C]' : 'text-[#F57E25] mix-blend-multiply'
                  }`}
                >
                  O
                </span>
                <span className={`-ml-0.5 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}>D</span>
              </span>
              <span>
                {getJoodTimePeriod()} {activeProfile.firstName}
              </span>
            </h1>
            <div className="flex shrink-0 items-center gap-2">
              <PWAInstallButton
                variant="pill"
                isDark={isDark}
                isAr={isAr}
                onToast={showToast}
              />
              <button
                type="button"
                onClick={() => onNavigate('alerts')}
                className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                  isDark
                    ? 'text-white hover:bg-white/20'
                    : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/85'
                }`}
                aria-label={isAr ? 'الإشعارات' : 'Notifications'}
                title={isAr ? 'الإشعارات' : 'Notifications'}
              >
                <Bell className="h-4.5 w-4.5" />
                {unreadAlertsCount > 0 ? (
                  <span
                    className={`font-mono-num absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F57E25] px-1 text-[9.5px] leading-none font-extrabold text-white shadow-sm ring-2 rtl:-left-1 rtl:right-auto ${
                      isDark ? 'ring-[#08173A]' : 'ring-white/90'
                    }`}
                  >
                    {unreadAlertsCount}
                  </span>
                ) : null}
              </button>
            </div>
          </div>

          {/* AI JOOD Smart Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!searchQuery.trim()) {
                setShowAiFinder(true);
                return;
              }
              void runAiJoodSearch(searchQuery, { navigateToOffers: true });
            }}
            className={`mt-3.5 flex items-center gap-2 rounded-2xl border px-2.5 py-1.5 shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition ${
              isDark
                ? 'border-white/15 bg-[#0D214A]/90'
                : 'border-[#E6EBF2] bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowAiFinder(true)}
              className="flex shrink-0 items-center justify-center transition active:scale-95"
              aria-label={isAr ? 'فتح مساعد جود الذكي' : 'Open AI JOOD Robo'}
            >
              <JoodRoboMascot size="xs" state={aiSearchLoading ? 'thinking' : 'idle'} className="h-7 w-7" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr ? 'أخبر جود بمزاجك اليوم' : 'Tell JOOD your MOOD'
              }
              className={`w-full bg-transparent text-xs font-medium focus:outline-none ${
                isDark
                  ? 'text-white placeholder:text-slate-400'
                  : 'text-slate-800 placeholder:text-slate-400'
              }`}
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#154894] px-3.5 py-1.5 text-[10px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
            >
              <span>{isAr ? 'اسأل' : 'Ask AI'}</span>
            </button>
          </form>

          {/* Compact Mall of Qatar x JOOD Partnership Banner */}
          <div className="mt-3.5">
            <ModernMallOfQatarBanner
              theme={appTheme}
              language={appLanguage}
              onExplore={() =>
                setActiveInternalAd({
                  id: 'mall-of-qatar',
                  tag: isAr ? 'مول قطر × جود' : 'Mall of Qatar × JOOD',
                  title: isAr
                    ? 'خصومات حصرية لدى أكثر من 100 متجر'
                    : '100+ Stores Exclusive Discounts',
                  subtitle: isAr
                    ? 'لديك بطاقة جود! افتح مزايا الأعضاء الخاصة في مول قطر.'
                    : 'You have a JOOD card! Unlock special member perks at Mall of Qatar.',
                  details: isAr
                    ? 'أبرز بطاقة جود الرقمية النشطة لدى أكثر من 100 متجر للأزياء والمطاعم والحياة العصرية داخل مول قطر للحصول على خصومات فورية.'
                    : 'Present your active JOOD Digital Card at over 100 participating fashion, dining, and lifestyle stores inside Mall of Qatar for instant member discounts.',
                  location: isAr ? 'مول قطر، الريان' : 'Mall of Qatar, Al Rayyan',
                  cta: isAr ? 'استكشف الخصومات' : 'Explore Discounts',
                  accent: '#9E1F63',
                  offerId: 'caribou-coffee',
                })
              }
            />
          </div>

          {/* Our Offers — Dynamic Admin-Configurable Category Filter + Downward Vertical Feed */}
          {(() => {
            const offerTabs = OUR_OFFERS_CATEGORIES.map((cat) => ({
              ...cat,
              displayLabel: isAr ? cat.labelAr : cat.label,
              accent: isDark ? cat.accentDark : cat.accentLight,
              badgeBg: isDark ? cat.badgeBgDark : cat.badgeBgLight,
            }));

            const visibleOffers = homeVisibleOffers;
            const activeHomeTabMeta = offerTabs.find((t) => t.id === homeOfferTab);

            return (
              <>
                <div className="mt-5 flex items-center justify-between px-0.5">
                  <h2
                    className={`text-[15.5px] font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#154894]'
                    }`}
                  >
                    {isAr ? 'عروضنا' : 'Our Offers'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('All');
                      setCatalogCollection(homeOfferTab);
                      setFavoritesOnly(false);
                      setSelectedVendor(null);
                      setSearchQuery('');
                      onNavigate('offers');
                    }}
                    className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#FF7F33] hover:underline"
                  >
                    <span>{isAr ? 'عرض الكل' : 'See all'}</span>
                    <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </div>

                {/* Clean 5-Button Our Offers Bar (Solid White Tiles + Solid #154894 Active) */}
                <div className="mt-3 grid grid-cols-5 items-start gap-1">
                  {offerTabs.map((tab) => {
                    const active = homeOfferTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHomeOfferTab(tab.id)}
                        className="group flex min-h-[44px] w-full flex-col items-center gap-1.5 text-center transition active:scale-95"
                      >
                        <span
                          className={`relative flex h-11 w-11 items-center justify-center rounded-[15px] transition-all ${
                            active
                              ? 'bg-[#154894] text-white shadow-[0_6px_14px_rgba(21,72,148,0.2)]'
                              : isDark
                                ? 'border border-white/12 bg-white/10 text-sky-200 group-hover:border-white/25'
                                : 'border border-[#E6EBF2] bg-white text-[#154894] shadow-[0_3px_10px_rgba(15,23,42,0.035)] group-hover:border-[#CFD8E6]'
                          }`}
                        >
                          {renderOurOfferCategoryIcon(tab)}
                        </span>
                        <span
                          className={`w-full text-center text-[9.5px] leading-[1.15] tracking-[-0.015em] whitespace-nowrap transition ${
                            active
                              ? isDark
                                ? 'font-bold text-white'
                                : 'font-bold text-[#154894]'
                              : isDark
                                ? 'font-medium text-slate-300'
                                : 'font-medium text-[#5E687A]'
                          }`}
                        >
                          {tab.displayLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Available Offers Header (Clean Single-Line, Swipe-First) */}
                {(() => {
                  const homeVendors = getHomeVendorsForTab(
                    homeOfferTab,
                    visibleOffers,
                    isAr
                  );

                  return (
                    <>
                      <div className="mt-6 flex items-center justify-between">
                        <h3
                          className={`truncate text-[13px] leading-tight font-extrabold tracking-tight ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {activeHomeTabMeta
                            ? isAr
                              ? `العروض المتاحة · ${activeHomeTabMeta.displayLabel}`
                              : `Available Offers · ${activeHomeTabMeta.displayLabel}`
                            : isAr
                              ? 'العروض المتاحة'
                              : 'Available Offers'}
                        </h3>
                      </div>

                      {/* Horizontal 2-Up Rich Vendor Carousel */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={homeOfferTab}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          onAnimationComplete={() => {
                            if (homeVendorsScrollRef.current) {
                              homeVendorsScrollRef.current.scrollLeft = 0;
                            }
                          }}
                          className="mt-2.5"
                        >
                          {homeVendors.length === 0 ? (
                            <div
                              className={`w-full rounded-[22px] border p-6 text-center ${glassCardClass} ${
                                isDark ? 'text-white' : ''
                              }`}
                            >
                              <Bookmark
                                className={`mx-auto h-5 w-5 ${
                                  isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'
                                }`}
                              />
                              <p
                                className={`mt-2 text-xs font-bold ${
                                  isDark ? 'text-white' : 'text-[#082B6B]'
                                }`}
                              >
                                {homeOfferTab === 'saved'
                                  ? isAr
                                    ? 'لا توجد عروض محفوظة بعد'
                                    : 'No saved offers yet'
                                  : isAr
                                    ? 'لا توجد متاجر متاحة حالياً'
                                    : 'No vendors available right now'}
                              </p>
                              <p
                                className={`mt-1 text-[11px] ${
                                  isDark ? 'text-slate-300' : 'text-slate-500'
                                }`}
                              >
                                {homeOfferTab === 'saved'
                                  ? isAr
                                    ? 'اضغط على أيقونة الحفظ في أي عرض للوصول السريع.'
                                    : 'Tap Save on any offer for quick access here.'
                                  : isAr
                                    ? 'تحقق مرة أخرى قريباً للاطلاع على أحدث المتاجر.'
                                    : 'Check back soon for newly added partner vendors.'}
                              </p>
                            </div>
                          ) : (
                            <div
                              ref={homeVendorsScrollRef}
                              onPointerDown={(e) => {
                                if (e.pointerType !== 'mouse' || e.button !== 0) return;
                                const el = homeVendorsScrollRef.current;
                                if (!el) return;
                                homeVendorsDragRef.current = {
                                  active: true,
                                  startX: e.clientX,
                                  scrollLeft: el.scrollLeft,
                                  moved: false,
                                };
                                el.style.scrollSnapType = 'none';
                              }}
                              onPointerMove={(e) => {
                                const drag = homeVendorsDragRef.current;
                                if (!drag.active || e.pointerType !== 'mouse') return;
                                const el = homeVendorsScrollRef.current;
                                if (!el) return;
                                const dx = e.clientX - drag.startX;
                                if (!drag.moved && Math.abs(dx) > 6) {
                                  drag.moved = true;
                                  if (!el.hasPointerCapture(e.pointerId)) {
                                    el.setPointerCapture(e.pointerId);
                                  }
                                }
                                if (drag.moved) {
                                  el.scrollLeft = drag.scrollLeft - dx;
                                }
                              }}
                              onPointerUp={(e) => {
                                const drag = homeVendorsDragRef.current;
                                if (!drag.active) return;
                                drag.active = false;
                                const el = homeVendorsScrollRef.current;
                                if (el) {
                                  el.style.scrollSnapType = '';
                                  if (el.hasPointerCapture(e.pointerId)) {
                                    el.releasePointerCapture(e.pointerId);
                                  }
                                }
                              }}
                              onPointerCancel={(e) => {
                                const drag = homeVendorsDragRef.current;
                                drag.active = false;
                                const el = homeVendorsScrollRef.current;
                                if (el) {
                                  el.style.scrollSnapType = '';
                                  if (el.hasPointerCapture(e.pointerId)) {
                                    el.releasePointerCapture(e.pointerId);
                                  }
                                }
                              }}
                              onClickCapture={(e) => {
                                if (homeVendorsDragRef.current.moved) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  homeVendorsDragRef.current.moved = false;
                                }
                              }}
                              onWheel={(e) => {
                                const el = homeVendorsScrollRef.current;
                                if (!el || el.scrollWidth <= el.clientWidth) return;
                                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                                  el.scrollLeft += e.deltaY;
                                  e.preventDefault();
                                }
                              }}
                              className="no-scrollbar flex cursor-grab touch-pan-x snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain pt-0.5 pb-1 select-none active:cursor-grabbing"
                              style={{ WebkitOverflowScrolling: 'touch' }}
                            >
                              {homeVendors.map((vendor) =>
                                renderLogoShowcaseVendorCard(vendor, {
                                  subLabel:
                                    activeHomeTabMeta?.displayLabel ||
                                    (isAr ? 'القريبة مني' : 'Near Me'),
                                  fromScreen: 'home',
                                  layoutMode: 'carousel',
                                })
                              )}
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </>
                  );
                })()}
              </>
            );
          })()}
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderOfferDetails = () => {
    const isSaved = savedIds.includes(activeOffer.id);
    const isFav = favoriteIds.includes(activeOffer.id);
    const activeRatingStats = getOfferRatingStats(activeOffer);

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-35'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`od-det-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 pb-1">
          <button
            type="button"
            onClick={handleBackFromOfferDetails}
            className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border transition ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35'
            }`}
            aria-label={
              offerOpenedFromAiJood
                ? isAr
                  ? 'العودة إلى جود الذكية'
                  : 'Back to AI JOOD'
                : isAr
                  ? 'رجوع'
                  : 'Back'
            }
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>

          <div className="min-w-0 text-center">
            <h1
              className={`truncate text-[14.5px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {activeOffer.brand}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleFavorite(activeOffer.id)}
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border transition ${
                isFav
                  ? 'border-[#9E1F63] bg-[#9E1F63] text-white shadow-xs'
                  : `${glassPillClass} ${
                      isDark
                        ? 'text-slate-200 hover:bg-white/20'
                        : 'text-slate-600 hover:border-[#9E1F63]/40 hover:text-[#9E1F63]'
                    }`
              }`}
              aria-label={isAr ? 'تبديل المفضلة' : 'Toggle favorite'}
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-white' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => void handleShareOffer(activeOffer)}
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border transition ${glassPillClass} ${
                isDark
                  ? 'text-slate-200 hover:bg-white/20'
                  : 'text-[#082B6B] hover:border-[#0B4EA2]/40 hover:text-[#0B4EA2]'
              }`}
              aria-label={isAr ? 'مشاركة العرض' : 'Share offer'}
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Offer Details Content */}
        <div className="no-scrollbar relative z-10 flex-1 space-y-3 overflow-y-auto px-4 pt-1.5 pb-4">
          {/* Visual Store Hero Banner */}
          <div className="relative h-[130px] w-full overflow-hidden rounded-[22px] border border-white/15 shadow-[0_8px_24px_rgba(11,78,162,0.12)]">
            {renderOfferMedia(
              activeOffer,
              'h-full w-full object-cover transition-transform duration-500 hover:scale-105'
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-slate-950/15" />

            {/* Top-Start Frosted Rating Chip (Clean Score Only, No People Count) */}
            <div className="absolute top-2.5 start-3 flex items-center gap-1 rounded-full bg-slate-950/60 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-md">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="font-mono-num font-extrabold">
                {activeRatingStats.avg.toFixed(1)}
              </span>
            </div>

            {/* Bottom Headline & Location */}
            <div className="absolute right-3 bottom-3 left-3 flex items-baseline justify-between gap-2">
              <p className="font-mono-num text-[24px] leading-none font-extrabold tracking-tight text-white drop-shadow-xs">
                {activeOffer.headline}
              </p>
              <p className="truncate text-[10.5px] font-semibold text-white/90 drop-shadow-xs">
                {activeBranch.name}
                {activeBranch.distance ? ` · ${activeBranch.distance}` : ''}
              </p>
            </div>
          </div>

          {/* Merchant Identity & Nearest Branch Glass Card */}
          <div className={`rounded-[20px] border p-3.5 ${glassCardClass}`}>
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white shadow-xs"
                  style={{ backgroundColor: activeOffer.badgeColor }}
                >
                  {renderBrandEmblem(activeOffer.id, activeOffer.initials, 'h-5 w-5')}
                </span>
                <div className="min-w-0">
                  <h2
                    className={`truncate text-xs font-extrabold ${
                      isDark ? 'text-white' : 'text-[#082B6B]'
                    }`}
                  >
                    {activeOffer.brand}
                  </h2>
                  <p
                    className={`mt-0.5 flex items-center gap-1 text-[10.5px] font-medium ${
                      isDark ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    <MapPin className="h-3 w-3 shrink-0 text-[#F57E25]" />
                    <span className="truncate">
                      {activeBranch.area}
                      {activeBranch.distance ? ` · ${activeBranch.distance}` : ''}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBranchSearchQuery('');
                  setShowNavigationModal(true);
                }}
                className={`flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[10px] font-extrabold whitespace-nowrap backdrop-blur-md transition active:scale-95 ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-[#93C5FD] hover:bg-white/15'
                    : 'border-white/80 bg-[#EFF5FF]/85 text-[#0B4EA2] hover:bg-white'
                }`}
              >
                <Building2 className="h-3 w-3 shrink-0" />
                <span>
                  {activeOfferBranches.length > 1
                    ? isAr
                      ? `${activeOfferBranches.length} فروع`
                      : `${activeOfferBranches.length} Branches`
                    : isAr
                      ? 'فرع واحد'
                      : '1 Branch'}
                </span>
              </button>
            </div>

            {/* Description & Subline */}
            <p
              className={`mt-3 text-[11.5px] leading-relaxed font-medium ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {activeOffer.description}
            </p>

            {/* Nearest / Selected Store Location Card (Branches opened in sorted modal) */}
            <div className={`mt-3.5 rounded-2xl border p-3 ${glassSubtleClass}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold">
                  <span className={`whitespace-nowrap ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {activeBranch.id === nearestBranch.id
                      ? isAr
                        ? 'أقرب فرع لك'
                        : 'Nearest Store Location'
                      : isAr
                        ? 'الفرع المختار'
                        : 'Selected Store Location'}
                  </span>
                  {activeOfferBranches.length === 1 ? (
                    <>
                      <span className="text-slate-400" aria-hidden="true">·</span>
                      <span className={`whitespace-nowrap ${isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'}`}>
                        {isAr ? 'فرع واحد فقط' : '1 Branch Only'}
                      </span>
                    </>
                  ) : null}
                </div>

                {activeOfferBranches.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setBranchSearchQuery('');
                      setShowNavigationModal(true);
                    }}
                    className={`inline-flex shrink-0 items-center gap-0.5 text-[10.5px] font-extrabold whitespace-nowrap transition hover:underline ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                    }`}
                  >
                    <span>
                      {isAr
                        ? `كل الفروع (${activeOfferBranches.length})`
                        : `All ${activeOfferBranches.length} Branches`}
                    </span>
                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                  </button>
                ) : null}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F57E25]/15 text-[#F57E25]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`truncate text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                      {activeBranch.name}
                    </p>
                    <p className={`mt-0.5 truncate text-[10.5px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {activeBranch.area}
                      {activeBranch.distance ? ` · ${activeBranch.distance}` : ''}
                    </p>
                    {activeBranch.hours ? (
                      <p className={`mt-0.5 flex items-center gap-1 truncate text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Clock className="h-2.5 w-2.5 shrink-0" />
                        <span className="truncate">{activeBranch.hours}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBranchSearchQuery('');
                    setShowNavigationModal(true);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#154894] px-3 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs whitespace-nowrap transition hover:bg-[#0F3A7A] active:scale-95"
                >
                  <Navigation className="h-3 w-3" />
                  <span>{isAr ? 'التوجيه' : 'Navigate'}</span>
                </button>
              </div>
            </div>

            {/* Offer Documents / Multi-PDF Card (Mirrors Multi-Branch UX & Navigate Button Style) */}
            <div className={`mt-3 rounded-2xl border p-3 ${glassSubtleClass}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold">
                  <span className={`whitespace-nowrap ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isAr ? 'مستندات وكتيبات العرض' : 'Official PDF Brochure'}
                  </span>
                  {activeOfferPdfs.length === 1 ? (
                    <>
                      <span className="text-slate-400" aria-hidden="true">·</span>
                      <span className={`whitespace-nowrap ${isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'}`}>
                        {isAr ? 'ملف واحد فقط' : '1 PDF Only'}
                      </span>
                    </>
                  ) : null}
                </div>

                {activeOfferPdfs.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPdfId(activePdfDoc.id);
                      setShowVendorFlierModal(true);
                    }}
                    className={`inline-flex shrink-0 items-center gap-0.5 text-[10.5px] font-extrabold whitespace-nowrap transition hover:underline ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                    }`}
                  >
                    <span>
                      {isAr
                        ? `كل الملفات (${activeOfferPdfs.length})`
                        : `All ${activeOfferPdfs.length} PDFs`}
                    </span>
                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                  </button>
                ) : null}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E66517]/15 text-[#E66517]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`truncate text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                      {activePdfDoc.title}
                    </p>
                    {activePdfDoc.subtitle || activeOfferPdfs.length > 1 ? (
                      <p className={`mt-0.5 truncate text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {activeOfferPdfs.length > 1
                          ? isAr
                            ? `${activeOfferPdfs.length} ملفات PDF متاحة للعرض`
                            : `${activeOfferPdfs.length} PDF documents available`
                          : activePdfDoc.subtitle}
                      </p>
                    ) : null}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPdfId(activePdfDoc.id);
                    setShowVendorFlierModal(true);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#154894] px-3 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs whitespace-nowrap transition hover:bg-[#0F3A7A] active:scale-95"
                >
                  <FileText className="h-3 w-3" />
                  <span>{isAr ? 'عرض المزيد' : 'View More'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Validity, Offer Type & Offer Category Glass Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className={`rounded-2xl border p-2.5 text-center ${glassCardClass}`}>
              <p className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAr ? 'صالح حتى' : 'Valid Till'}
              </p>
              <p
                className={`font-mono-num mt-0.5 text-[11px] font-extrabold ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {activeOffer.validTill}
              </p>
            </div>
            <div className={`rounded-2xl border p-2.5 text-center ${glassCardClass}`}>
              <p className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAr ? 'نوع العرض' : 'Offer Type'}
              </p>
              <p
                className={`mt-0.5 text-[11px] font-extrabold ${
                  isDark ? 'text-[#FDBA74]' : 'text-[#E66517]'
                }`}
              >
                {activeOffer.offerType.includes('International') || activeOffer.offerType.includes('دولي')
                  ? (isAr ? 'دولي' : 'International')
                  : activeOffer.offerType.includes('Wellness') || activeOffer.offerType.includes('عافية')
                  ? (isAr ? 'امتياز عافية' : 'Wellness')
                  : activeOffer.offerType.includes('Travel') || activeOffer.offerType.includes('سفر')
                  ? (isAr ? 'امتياز سفر' : 'Travel')
                  : (isAr ? 'محلي' : 'Local')}
              </p>
            </div>
            <div className={`rounded-2xl border p-2.5 text-center ${glassCardClass}`}>
              <p className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAr ? 'الفئة' : 'Category'}
              </p>
              <p
                className={`mt-0.5 text-[11px] font-extrabold ${
                  isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                }`}
              >
                {activeOffer.categoryLabel}
              </p>
            </div>
          </div>

          {/* Vendor Contact Info Card (Main Offer Screen, Vendor-wide) */}
          {(activeOfferRaw.contactPhone || activeOfferRaw.contactEmail || activeOfferRaw.website) ? (
            <div className={`rounded-[20px] border p-3.5 ${glassCardClass}`}>
              <div className="flex items-center justify-between gap-2 pb-2">
                <p
                  className={`text-[10.5px] font-extrabold tracking-wide uppercase ${
                    isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                  }`}
                >
                  {isAr ? 'معلومات التواصل مع المتجر' : 'Vendor Contact Info'}
                </p>
                <span className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {activeOffer.brand}
                </span>
              </div>

              <div
                className={`divide-y ${
                  isDark ? 'divide-white/10' : 'divide-slate-200/70'
                }`}
              >
                {activeOfferRaw.contactPhone ? (
                  <a
                    href={`tel:${activeOfferRaw.contactPhone.replace(/\s+/g, '')}`}
                    onClick={() =>
                      showToast(
                        isAr
                          ? `جاري الاتصال بـ ${activeOffer.brand}`
                          : `Calling ${activeOffer.brand}...`
                      )
                    }
                    className="flex min-h-[42px] items-center justify-between gap-2.5 py-2 transition hover:opacity-85 active:scale-[0.99]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isDark ? 'bg-[#0B4EA2]/25 text-[#93C5FD]' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                        }`}
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[9.5px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {isAr ? 'هاتف خدمة العملاء' : 'Phone'}
                        </p>
                        <p
                          dir="ltr"
                          className={`font-mono-num truncate text-[11.5px] font-bold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {activeOfferRaw.contactPhone}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10.5px] font-extrabold text-[#F57E25] whitespace-nowrap">
                      {isAr ? 'اتصال' : 'Call'}
                    </span>
                  </a>
                ) : null}

                {activeOfferRaw.contactEmail ? (
                  <a
                    href={`mailto:${activeOfferRaw.contactEmail}`}
                    onClick={() =>
                      showToast(
                        isAr
                          ? `فتح البريد لمراسلة ${activeOffer.brand}`
                          : `Opening email to ${activeOffer.brand}`
                      )
                    }
                    className="flex min-h-[42px] items-center justify-between gap-2.5 py-2 transition hover:opacity-85 active:scale-[0.99]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isDark ? 'bg-[#9E1F63]/25 text-[#F472B6]' : 'bg-[#FDF2F8] text-[#9E1F63]'
                        }`}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[9.5px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {isAr ? 'البريد الإلكتروني' : 'Email'}
                        </p>
                        <p
                          dir="ltr"
                          className={`truncate text-[11.5px] font-bold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {activeOfferRaw.contactEmail}
                        </p>
                      </div>
                    </div>
                    <span className={`shrink-0 text-[10.5px] font-extrabold whitespace-nowrap ${isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'}`}>
                      {isAr ? 'مراسلة' : 'Email'}
                    </span>
                  </a>
                ) : null}

                {activeOfferRaw.website ? (
                  <a
                    href={`https://${activeOfferRaw.website.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[42px] items-center justify-between gap-2.5 pt-2 pb-0.5 transition hover:opacity-85 active:scale-[0.99]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isDark ? 'bg-[#F57E25]/20 text-[#FDBA74]' : 'bg-[#FFF5EE] text-[#E66517]'
                        }`}
                      >
                        <Globe className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[9.5px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {isAr ? 'الموقع الإلكتروني' : 'Website'}
                        </p>
                        <p
                          dir="ltr"
                          className={`truncate text-[11.5px] font-bold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {activeOfferRaw.website}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Interactive Member Rating & Optional Comment Card (No Dummy Counts / Dummy 5-Star Row) */}
          {(() => {
            const isComposerOpen = ratingComposerOfferId === activeOffer.id;
            const selectedDraftStars =
              draftRatingStars[activeOffer.id] ?? activeRatingStats.userScore ?? 0;
            const draftCommentValue = draftRatingComments[activeOffer.id] ?? '';

            return (
              <div className={`rounded-[20px] border p-3.5 ${glassCardClass}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl ${
                        isDark
                          ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25'
                          : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80'
                      }`}
                    >
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-mono-num text-[14px] leading-none font-extrabold">
                        {activeRatingStats.avg.toFixed(1)}
                      </span>
                    </div>

                    <div>
                      <p
                        className={`text-[11.5px] font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'تقييم العرض' : 'Offer Rating'}
                      </p>
                      <p
                        className={`mt-0.5 text-[10px] font-medium ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {activeRatingStats.userScore
                          ? isAr
                            ? `تقييمك المحفوظ: ${activeRatingStats.userScore} / 5`
                            : `Your saved rating: ${activeRatingStats.userScore} / 5`
                          : isAr
                            ? 'اضغط على النجوم لتقييم العرض'
                            : 'Tap stars to rate this offer'}
                      </p>
                    </div>
                  </div>

                  <div className="text-end">
                    <p
                      className={`text-[9.5px] font-bold uppercase tracking-wide ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {selectedDraftStars > 0
                        ? isAr
                          ? `${selectedDraftStars} / 5`
                          : `${selectedDraftStars} / 5 selected`
                        : isAr
                          ? 'قيّم العرض'
                          : 'Rate offer'}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-0.5">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const filled = selectedDraftStars >= starValue;
                        return (
                          <button
                            key={`rate-star-${starValue}`}
                            type="button"
                            onClick={() => handleSelectRatingStar(activeOffer.id, starValue)}
                            className="flex h-7 w-6 items-center justify-center rounded-md transition hover:scale-110 active:scale-95"
                            aria-label={
                              isAr ? `تقييم ${starValue} من 5` : `Rate ${starValue} out of 5`
                            }
                          >
                            <Star
                              className={`h-4 w-4 transition ${
                                filled
                                  ? 'fill-[#F57E25] text-[#F57E25]'
                                  : isDark
                                    ? 'text-slate-500 hover:text-amber-300'
                                    : 'text-slate-300 hover:text-amber-400'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {isComposerOpen && selectedDraftStars > 0 ? (
                  <div
                    className={`mt-3 space-y-2 border-t pt-3 ${
                      isDark ? 'border-white/10' : 'border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`rating-comment-${activeOffer.id}`}
                        className={`text-[10.5px] font-bold ${
                          isDark ? 'text-slate-200' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'ملاحظاتك على العرض' : 'Share your thoughts'}
                      </label>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                          isDark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isAr ? 'اختياري' : 'Optional'}
                      </span>
                    </div>
                    <textarea
                      id={`rating-comment-${activeOffer.id}`}
                      rows={2}
                      value={draftCommentValue}
                      onChange={(e) =>
                        setDraftRatingComments((prev) => ({
                          ...prev,
                          [activeOffer.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        selectedDraftStars <= 3
                          ? isAr
                            ? 'أضف ملاحظة تساعدنا في التحسين (اختياري)...'
                            : 'Tell us how we can improve (optional)...'
                          : isAr
                            ? 'أضف تعليقاً حول تجربتك (اختياري)...'
                            : 'Add a comment about your experience (optional)...'
                      }
                      className={`w-full resize-none rounded-xl border px-3 py-2 text-[11px] focus:outline-none ${glassSubtleClass} ${
                        isDark
                          ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                          : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                      }`}
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setRatingComposerOfferId(null)}
                        className={`rounded-xl px-3 py-1.5 text-[10.5px] font-bold transition ${
                          isDark
                            ? 'text-slate-300 hover:bg-white/10'
                            : 'text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        {isAr ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSubmitOfferRating(activeOffer.id)}
                        className="rounded-xl bg-[#154894] px-3.5 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
                      >
                        {isAr ? 'إرسال التقييم' : 'Submit Rating'}
                      </button>
                    </div>
                  </div>
                ) : activeRatingStats.userComment ? (
                  <div
                    className={`mt-2.5 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[10.5px] ${glassSubtleClass}`}
                  >
                    <p className={`line-clamp-2 ${isDark ? 'text-slate-200' : 'text-slate-600'}`}>
                      “{activeRatingStats.userComment}”
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectRatingStar(activeOffer.id, activeRatingStats.userScore || 5)
                      }
                      className="shrink-0 text-[10px] font-bold text-[#F57E25]"
                    >
                      {isAr ? 'تعديل' : 'Edit'}
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })()}

          {/* Dynamically Hidden Privilege Terms & Conditions Glass Card */}
          {activeOffer.terms && activeOffer.terms.trim().length > 0 ? (
            <div className={`rounded-2xl border p-3 ${glassCardClass}`}>
              <p
                className={`text-[10px] font-extrabold tracking-wide uppercase ${
                  isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                }`}
              >
                {isAr ? 'شروط وأحكام العرض' : 'Privilege Terms & Conditions'}
              </p>
              <p className={`mt-1 text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {activeOffer.terms}
              </p>
            </div>
          ) : null}

          {isPrimeMember ? (
            <button
              type="button"
              onClick={() => {
                setSupportTopic('Offer Issue');
                setSupportOfferId(activeOffer.id);
                setSupportBranchId(activeBranch.id);
                setSupportKeywords('');
                setSupportSubject('');
                setSupportMessage('');
                setSupportError(null);
                setSupportSentResult(null);
                setShowSupportSheet(true);
              }}
              className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-start transition active:scale-[0.99] ${glassSubtleClass} ${
                isDark ? 'hover:bg-white/12' : 'hover:border-[#0B4EA2]/35 hover:bg-white/90'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#0B4EA2]/12 text-[#0B4EA2] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                  <Headphones className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className={`text-[11px] font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? 'هل واجهت مشكلة في هذا العرض؟' : 'Issue with this offer?'}
                  </p>
                  <p className={`truncate text-[9.5px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isAr
                      ? 'افتح طلب دعم مرتبط بهذا العرض مباشرة'
                      : `Report an issue for ${activeOffer.brand}`}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
            </button>
          ) : null}
        </div>

        {/* Sticky Frosted Glass Action Footer */}
        <div
          className={`relative z-10 border-t p-4 backdrop-blur-2xl ${
            isDark
              ? 'border-white/18 bg-[#08173A]/70 shadow-[0_-10px_28px_rgba(2,6,23,0.45)]'
              : 'border-white/85 bg-white/65 shadow-[0_-10px_28px_rgba(11,78,162,0.08)]'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowRedeemSheet(true)}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#154894] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.25)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
          >
            <CreditCard className="h-4 w-4" />
            <span>{isAr ? 'استخدم العرض الآن' : 'Redeem Offer Now'}</span>
          </button>
        </div>

        {/* Official Offer Documents Inline Viewer Modal (Supports Multiple PDFs Like Multi-Branch) */}
        {showVendorFlierModal ? (
          <div
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-md"
            onClick={() => setShowVendorFlierModal(false)}
          >
            <div
              className={`relative flex h-[96%] w-full flex-col overflow-hidden rounded-[30px] border backdrop-blur-2xl shadow-2xl transition-colors duration-300 ${screenMeshClass} ${
                isDark
                  ? 'border-white/22 bg-[#08173A]/98 text-white shadow-[0_25px_60px_rgba(2,6,23,0.9)]'
                  : 'border-white/90 bg-white/95 text-slate-900 shadow-[0_25px_60px_rgba(11,78,162,0.25)]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {renderGlassOrbs()}

              {/* Clean Header Bar */}
              <div
                className={`relative z-10 border-b px-4 py-3 backdrop-blur-xl ${
                  isDark
                    ? 'border-white/15 bg-[#08173A]/70'
                    : 'border-white/80 bg-white/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-white shadow-md">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className={`truncate text-xs font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                        {activeOffer.brand}
                      </h3>
                      <p className={`truncate text-[10px] font-semibold ${isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'}`}>
                        {activeOfferPdfs.length > 1
                          ? isAr
                            ? `${activeOfferPdfs.length} ملفات PDF متاحة`
                            : `${activeOfferPdfs.length} PDF Documents`
                          : activePdfDoc.title}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowVendorFlierModal(false)}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                      isDark ? 'text-slate-200 hover:bg-white/20' : 'text-[#082B6B] hover:bg-white'
                    }`}
                    aria-label={isAr ? 'إغلاق' : 'Close'}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Multi-PDF Selector Bar (Mirrors Multiple Branches Picker) */}
                {activeOfferPdfs.length > 1 ? (
                  <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
                    {activeOfferPdfs.map((doc, idx) => {
                      const isDocSelected = doc.id === activePdfDoc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setSelectedPdfId(doc.id)}
                          className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-start transition active:scale-95 ${
                            isDocSelected
                              ? 'border-transparent bg-[#154894] text-white shadow-xs'
                              : `${glassCardClass} ${
                                  isDark
                                    ? 'text-slate-200 hover:border-white/30'
                                    : 'text-[#082B6B] hover:border-[#0B4EA2]/35'
                                }`
                          }`}
                        >
                          <span
                            className={`font-mono-num flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md text-[9px] font-extrabold ${
                              isDocSelected
                                ? 'bg-white/20 text-white'
                                : isDark
                                  ? 'bg-white/10 text-slate-300'
                                  : 'bg-[#EFF5FF] text-[#0B4EA2]'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="max-w-[140px] truncate text-[10px] font-bold">
                            {doc.title.replace(/\.pdf$/i, '')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Scrollable Inline PDF Preview for Active Document */}
              <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
                <InlinePdfViewer
                  key={activePdfDoc.id}
                  url={`${import.meta.env.BASE_URL}${activePdfDoc.pdfUrl}`}
                  isDark={isDark}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  const renderDigitalCard = () => (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden transition-colors duration-300 ${screenMeshClass}`}
    >
      {renderGlassOrbs()}
      {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

      {/* Top Navigation */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-1.5">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${glassPillClass} ${
            isDark
              ? 'text-white hover:bg-white/20'
              : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
          }`}
          aria-label={isAr ? 'رجوع' : 'Back'}
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <h1 className={`text-sm font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
          {isAr ? 'بطاقة جود' : 'My JOOD'}
        </h1>
        <button
          type="button"
          onClick={() => setShowCardMenu((v) => !v)}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${glassPillClass} ${
            isDark
              ? 'text-white hover:bg-white/20'
              : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
          }`}
          aria-label={isAr ? 'خيارات البطاقة' : 'Card options'}
        >
          <MoreVertical className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Optional Card Menu Glass Dropdown */}
      {showCardMenu ? (
        <div
          className={`absolute top-24 z-30 w-48 rounded-2xl border p-1.5 backdrop-blur-2xl shadow-xl ${
            isAr ? 'left-4' : 'right-4'
          } ${
            isDark
              ? 'border-white/20 bg-[#0D214A]/85 text-white'
              : 'border-white/85 bg-white/85 text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(activeProfile.memberId);
              setShowCardMenu(false);
              showToast(
                isAr
                  ? `تم نسخ المعرّف: ${activeProfile.memberId}`
                  : `Copied ID: ${activeProfile.memberId}`
              );
            }}
            className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
              isAr ? 'text-right' : 'text-left'
            } ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
          >
            <Copy className={`h-3.5 w-3.5 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B3B8C]'}`} />
            {isAr ? 'نسخ رقم العضوية' : 'Copy Member ID'}
          </button>
        </div>
      ) : null}

      {/* Home-Banner Styled Digital ID Card */}
      <div className="relative z-10 mx-4 my-auto space-y-3">
        {renderDigitalIdCard()}
        <p className={`px-2 text-center text-[11px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {isAr
            ? 'أبرز بطاقة جود الرقمية للكاشير للاستفادة من العروض الحصرية'
            : 'Present this Digital ID Card to the cashier when redeeming offers'}
        </p>
      </div>

      {/* Single Unified Wallet Button */}
      <div className="relative z-10 px-5 pb-6">
        <button
          type="button"
          onClick={() => setShowWalletSheet(detectedWalletPlatform)}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
        >
          <Wallet className="h-4 w-4" />
          <span>{walletButtonLabel}</span>
        </button>
      </div>
    </div>
  );

  const renderOffersCatalog = () => {
    const matchesCollectionFilter = (offer: OfferItem, collection: string) =>
      matchesOurOfferCategory(offer, collection);

    const sourceList: OfferItem[] = aiSearchResult
      ? aiSearchResult.matches
          .map((m) => OFFERS_DATA.find((o) => o.id === m.offerId))
          .filter((o): o is OfferItem => Boolean(o))
      : OFFERS_DATA;

    const filtered = sourceList.filter((offer) => {
      const matchesCat = matchesBrowseCategory(offer, categoryFilter);
      const matchesCollection = matchesCollectionFilter(offer, catalogCollection);
      const matchesFav = !favoritesOnly || favoriteIds.includes(offer.id);
      return matchesCat && matchesCollection && matchesFav;
    });

    const aiReasonMap = new Map<string, string>(
      aiSearchResult ? aiSearchResult.matches.map((m) => [m.offerId, m.reason]) : []
    );

    const offerFilterTabs = OUR_OFFERS_CATEGORIES.map((cat) => ({
      ...cat,
      label: isAr ? cat.labelAr : cat.label,
      accent: isDark ? cat.accentDark : cat.accentLight,
      badgeBg: isDark ? cat.badgeBgDark : cat.badgeBgLight,
    }));

    const activeCollectionMeta = offerFilterTabs.find((t) => t.id === catalogCollection);
    const activeCategoryMeta = categoryTiles.find((c) => c.id === categoryFilter);
    const activeSubCategoryMeta = activeCategoryMeta?.subcategories?.find(
      (s) => s.id === subCategoryFilter
    );
    const activeSubSubCategoryMeta = activeSubCategoryMeta?.children?.find(
      (c) => c.id === subSubCategoryFilter
    );

    const activePathLabel = [
      activeCategoryMeta?.label ?? (categoryFilter !== 'All' ? categoryFilter : ''),
      activeSubCategoryMeta
        ? isAr
          ? activeSubCategoryMeta.labelAr
          : activeSubCategoryMeta.label
        : '',
      activeSubSubCategoryMeta
        ? isAr
          ? activeSubSubCategoryMeta.labelAr
          : activeSubSubCategoryMeta.label
        : '',
    ]
      .filter(Boolean)
      .join(' · ');

    const offersListHeading = aiSearchResult
      ? isAr
        ? 'اختيارات جود الذكية'
        : 'AI JOOD Picks'
      : activeSubSubCategoryMeta
        ? isAr
          ? `عروض ${activeSubSubCategoryMeta.labelAr} القريبة منك`
          : `${activeSubSubCategoryMeta.label} Offers Near You`
        : activeSubCategoryMeta
          ? isAr
            ? `عروض ${activeSubCategoryMeta.labelAr} القريبة منك`
            : `${activeSubCategoryMeta.label} Offers Near You`
          : activeCategoryMeta
            ? isAr
              ? `عروض ${activeCategoryMeta.label} القريبة منك`
              : `${activeCategoryMeta.label} Offers Near You`
            : activeCollectionMeta
              ? isAr
                ? `عروض ${activeCollectionMeta.label}`
                : `${activeCollectionMeta.label} Offers`
              : isAr
                ? 'العروض المتاحة'
                : 'Offers Near You';

    const resetCatalogFilters = () => {
      setCatalogCollection('all');
      setCategoryFilter('All');
      setSubCategoryFilter('All');
      setSubSubCategoryFilter('All');
      setShowCategoryOffersPane(false);
      setSelectedVendor(null);
      setFavoritesOnly(false);
      clearAiSearch();
    };

    const renderExistingOfferCard = (
      rawOffer: OfferItem,
      overrides?: {
        cardKey?: string;
        openOfferId?: string;
        logoImage?: string;
        logoTileBg?: string;
        displayBrand?: string;
        displayLocation?: string;
        displayHeadline?: string;
        displaySubline?: string;
        displayContext?: string;
      }
    ) => {
      const offer = getLocalizedOffer(rawOffer, appLanguage);
      const targetOfferId = overrides?.openOfferId ?? offer.id;
      const isSaved = savedIds.includes(targetOfferId);
      const isFav = favoriteIds.includes(targetOfferId);
      const aiReason = overrides ? undefined : aiReasonMap.get(offer.id);
      const ratingStats = getOfferRatingStats(offer);
      const contextNote =
        overrides?.displayContext ??
        (offer.daysLeft || offer.nearbyLabel || offer.highlightMeta);

      return (
        <div
          key={overrides?.cardKey ?? offer.id}
          role="button"
          tabIndex={0}
          onClick={() => handleOpenOffer(targetOfferId)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(targetOfferId);
          }}
          className={`group relative w-full cursor-pointer overflow-hidden rounded-[22px] border transition active:scale-[0.99] ${
            isAr ? 'text-right' : 'text-left'
          } ${
            isDark
              ? `${glassCardClass} hover:border-white/30`
              : 'border-white bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] hover:border-[#DCE6F5]'
          }`}
        >
          {/* Full-Width Visual Cover */}
          <div className="relative h-[126px] w-full overflow-hidden bg-slate-100">
            {renderOfferMedia(
              offer,
              'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/82 via-slate-950/15 to-slate-950/10" />

            {/* Top Bar: Days Left + Scope Pill + Heart & Bookmark */}
            <div className="absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-slate-950/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                  {contextNote}
                </span>
                {rawOffer.scopeTag ? (
                  <span
                    className={`rounded-full px-2.5 py-1 text-[9.5px] font-extrabold tracking-wide text-white uppercase shadow-xs ${
                      rawOffer.scopeTag === 'international'
                        ? 'bg-amber-600'
                        : rawOffer.scopeTag === 'both'
                          ? 'bg-[#0B4393]'
                          : 'bg-[#00A862]'
                    }`}
                  >
                    {rawOffer.scopeTag === 'international'
                      ? isAr
                        ? 'دولي'
                        : 'International'
                      : rawOffer.scopeTag === 'both'
                        ? isAr
                          ? 'محلي ودولي'
                          : 'Local & Intl'
                        : isAr
                          ? 'محلي'
                          : 'Local'}
                  </span>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(targetOfferId);
                  }}
                  className={`flex h-7.5 w-7.5 items-center justify-center rounded-full backdrop-blur-md transition active:scale-90 ${
                    isFav
                      ? 'bg-[#9E1F63] text-white shadow-xs'
                      : 'bg-slate-950/48 text-white hover:bg-slate-950/70'
                  }`}
                  aria-label={isAr ? 'تبديل المفضلة' : 'Toggle favorite'}
                >
                  <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-white' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveOffer(targetOfferId);
                  }}
                  className={`flex h-7.5 w-7.5 items-center justify-center rounded-full backdrop-blur-md transition active:scale-90 ${
                    isSaved
                      ? 'bg-[#0B4393] text-white shadow-xs'
                      : 'bg-slate-950/48 text-white hover:bg-slate-950/70'
                  }`}
                  aria-label={isAr ? 'حفظ العرض' : 'Toggle saved'}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`} />
                </button>
              </div>
            </div>

            {/* Bottom Overlay: Circular Brand Emblem + Brand Name & Headline */}
            <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                {overrides?.logoImage ? (
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-xs ring-[1.5px] ring-white/75"
                    style={{ backgroundColor: overrides.logoTileBg || '#FFFFFF' }}
                  >
                    <img
                      src={overrides.logoImage}
                      alt={overrides.displayBrand ?? rawOffer.brand}
                      className={
                        overrides.logoTileBg
                          ? 'h-full w-full object-cover'
                          : 'h-full w-full object-contain p-1'
                      }
                    />
                  </span>
                ) : (
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white shadow-xs ring-[1.5px] ring-white/65"
                    style={{ backgroundColor: rawOffer.badgeColor }}
                  >
                    {renderBrandEmblem(offer.id, rawOffer.initials, 'h-4.5 w-4.5')}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-extrabold text-white drop-shadow-xs">
                    {overrides?.displayBrand ?? offer.brand}
                  </p>
                  <p className="truncate text-[10px] font-medium text-white/90">
                    {overrides?.displayLocation ??
                      (rawOffer.id === 'zulal-wellness'
                        ? isAr
                          ? 'عافية · سبا · لياقة'
                          : 'Wellness · Spa · Fitness'
                        : `${offer.categoryLabel} · ${getLocalizedBranches(rawOffer, appLanguage)[0]?.name || offer.location}`)}
                  </p>
                </div>
              </div>

              <p
                className={`shrink-0 leading-none font-extrabold tracking-tight text-white drop-shadow-xs ${
                  overrides?.displayHeadline ? 'text-[15.5px]' : 'text-[19px]'
                }`}
              >
                {overrides?.displayHeadline ?? offer.headline}
              </p>
            </div>
          </div>

          {/* Clean White Card Footer matching Reference */}
          <div className="px-3.5 py-2.5">
            {aiReason ? (
              <p
                className={`mb-1 flex items-center gap-1 truncate text-[10.5px] font-bold ${
                  isDark ? 'text-[#93C5FD]' : 'text-[#0B4393]'
                }`}
              >
                <Sparkles className="h-3 w-3 shrink-0 text-[#F57E25]" />
                <span className="truncate">{aiReason}</span>
              </p>
            ) : null}
            <p
              className={`truncate text-[11.5px] font-medium ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {overrides?.displaySubline ?? offer.subline}
            </p>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1">
                <Star className="h-3.5 w-3.5 shrink-0 fill-[#FFC107] text-[#FFC107]" />
                <span
                  className={`font-mono-num text-[11.5px] font-extrabold ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {overrides ? rawOffer.rating.toFixed(1) : ratingStats.avg.toFixed(1)}
                </span>
                <span
                  className={`text-[10.5px] font-medium ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  ({rawOffer.ratingCount} {isAr ? 'تقييم' : 'reviews'})
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenOffer(targetOfferId);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#154894] px-4.5 py-1.5 text-[10.5px] font-bold text-white shadow-[0_4px_12px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-95"
              >
                <span>{isAr ? 'استخدم' : 'Redeem'}</span>
                <ChevronRight className="h-3 w-3 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      );
    };

    const showInlineOffersFeed =
      aiSearchLoading ||
      Boolean(aiSearchError) ||
      Boolean(aiSearchResult) ||
      favoritesOnly ||
      catalogCollection !== 'all';

    const isSplitCategoryMode =
      !aiSearchLoading && !aiSearchResult && categoryFilter !== 'All' && Boolean(activeCategoryMeta);

    const categoryOffersBase = sourceList.filter(
      (offer) =>
        matchesBrowseCategory(offer, categoryFilter) &&
        matchesCollectionFilter(offer, catalogCollection)
    );

    const getFilteredSubVendors = (subId: string): SubCategoryVendor[] => {
      const vendors = getVendorsForSubSubCategory(subId, OFFERS_DATA, categoryOffersBase, isAr);
      if (!favoritesOnly) return vendors;
      return vendors.filter((v) => favoriteIds.includes(getVendorFavoriteKey(v)));
    };

    const visibleSubcategories = (activeCategoryMeta?.subcategories ?? [])
      .map((sub) => {
        if (!favoritesOnly) return sub;
        if (sub.children && sub.children.length > 0) {
          const matchingChildren = sub.children
            .map((child) => {
              const favVendors = getFilteredSubVendors(child.id);
              return favVendors.length > 0 ? { ...child, count: favVendors.length } : null;
            })
            .filter((c): c is NonNullable<typeof c> => Boolean(c));
          if (matchingChildren.length === 0) return null;
          return {
            ...sub,
            children: matchingChildren,
            count: matchingChildren.reduce((sum, c) => sum + c.count, 0),
          };
        }
        const favVendors = getFilteredSubVendors(sub.id);
        if (favVendors.length === 0) return null;
        return { ...sub, count: favVendors.length };
      })
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    const activeTotalVendors = visibleSubcategories.reduce((sum, s) => sum + s.count, 0);
    const activeHasTypes = visibleSubcategories.some((s) => s.children && s.children.length > 0);

    if (selectedVendor) {
      const { vendor, subLabel, subSubLabel } = selectedVendor;
      const vendorFavKey = getVendorFavoriteKey(vendor);
      const vendorIsFav = favoriteIds.includes(vendorFavKey);
      const formattedDist = Number.isInteger(vendor.distanceKm)
        ? `${vendor.distanceKm} km`
        : `${vendor.distanceKm.toFixed(1)} km`;
      const bannerGradients = [
        'linear-gradient(125deg, #1E325C 0%, #5B2854 55%, #84452B 100%)',
        'linear-gradient(125deg, #154894 0%, #7C2262 58%, #C45C24 100%)',
        'linear-gradient(125deg, #0E2B5C 0%, #3E3068 55%, #6F3B42 100%)',
        'linear-gradient(125deg, #1E3A5F 0%, #6D294D 55%, #9C5123 100%)',
      ];
      const activeGradient = bannerGradients[vendorHeroSlide % bannerGradients.length];

      return (
        <div
          className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
        >
          {renderGlassOrbs()}
          <svg
            viewBox="0 0 90 70"
            className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
              isDark ? 'opacity-20' : 'opacity-30'
            }`}
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <rect
                  key={`vd-${r}-${c}`}
                  x={12 + c * 15}
                  y={8 + r * 14}
                  width={3}
                  height={3}
                  rx={0.8}
                  fill="#F57E25"
                  fillOpacity={Math.max(0.14, (c + (4 - r)) * 0.08)}
                />
              ))
            )}
          </svg>
          {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

          {/* Vendor Page Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 pb-1.5">
            <button
              type="button"
              onClick={() => {
                const returnScreen =
                  selectedVendor.fromScreen === 'home' ||
                  selectedVendor.fromScreen === 'favorites'
                    ? selectedVendor.fromScreen
                    : null;
                setSelectedVendor(null);
                setShowVendorLocations(false);
                setShowVendorInfoPanel(false);
                if (returnScreen) onNavigate(returnScreen);
              }}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
                isDark
                  ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                  : 'border-white bg-white text-[#082B6B] shadow-[0_3px_12px_rgba(15,23,42,0.08)] hover:bg-slate-50'
              }`}
              aria-label={isAr ? 'رجوع' : 'Back'}
            >
              <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" strokeWidth={2.3} />
            </button>

            <h1
              className={`min-w-0 truncate text-center text-[16.5px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {isAr ? vendor.nameAr : vendor.name}
            </h1>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleFavorite(vendorFavKey)}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${
                  vendorIsFav
                    ? 'border-[#9E1F63] bg-[#9E1F63] text-white shadow-xs'
                    : isDark
                      ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                      : 'border-white bg-white text-[#0F172A] shadow-[0_3px_12px_rgba(15,23,42,0.08)] hover:text-[#9E1F63]'
                }`}
                aria-label={isAr ? 'إضافة إلى المفضلة' : 'Toggle favorite'}
              >
                <Heart className={`h-4 w-4 ${vendorIsFav ? 'fill-white' : ''}`} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedVendor(null);
                  setShowVendorLocations(false);
                  setShowVendorInfoPanel(false);
                  setCategoryFilter('All');
                  setSubCategoryFilter('All');
                  setSubSubCategoryFilter('All');
                }}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'border-white bg-white text-[#0F172A] shadow-[0_3px_12px_rgba(15,23,42,0.08)] hover:text-[#154894]'
                }`}
                aria-label={isAr ? 'بحث' : 'Search categories'}
              >
                <Search className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="relative z-10 flex items-center gap-1 overflow-x-auto px-4 pt-0.5 pb-2 text-[10.5px] font-semibold whitespace-nowrap no-scrollbar">
            <button
              type="button"
              onClick={() => {
                const returnScreen =
                  selectedVendor.fromScreen === 'home' ||
                  selectedVendor.fromScreen === 'favorites'
                    ? selectedVendor.fromScreen
                    : null;
                setSelectedVendor(null);
                setShowVendorLocations(false);
                setShowVendorInfoPanel(false);
                if (returnScreen) onNavigate(returnScreen);
              }}
              className={`transition hover:opacity-80 ${
                isDark ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {subLabel}
            </button>
            <ChevronRight className="h-3 w-3 shrink-0 text-slate-400 rtl:rotate-180" />
            {subSubLabel ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVendor(null);
                    setShowVendorLocations(false);
                    setShowVendorInfoPanel(false);
                  }}
                  className={`transition hover:opacity-80 ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {subSubLabel}
                </button>
                <ChevronRight className="h-3 w-3 shrink-0 text-slate-400 rtl:rotate-180" />
              </>
            ) : null}
            <span
              className={`truncate font-extrabold ${
                isDark ? 'text-sky-300' : 'text-[#154894]'
              }`}
            >
              {isAr ? vendor.nameAr : vendor.name}
            </span>
          </div>

          {/* Scrollable Body */}
          <motion.div
            key={`vendor-page-${vendor.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="no-scrollbar relative z-10 flex-1 space-y-4 overflow-y-auto px-4 pb-6"
          >
            {/* Hero Vendor Summary Card */}
            <div
              className={`overflow-hidden rounded-[24px] border ${
                isDark
                  ? 'border-white/12 bg-[#0D214A]/92 shadow-[0_12px_30px_rgba(2,6,23,0.45)]'
                  : 'border-white bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)]'
              }`}
            >
              {/* Banner Media Area */}
              <div
                className="relative h-[138px] w-full transition-all duration-300"
                style={{ background: activeGradient }}
              >
                {/* Translucent Concentric Ring Watermark */}
                <div
                  className="pointer-events-none absolute top-1/2 right-5 h-28 w-28 -translate-y-1/2 rounded-full border-[11px] border-white/12 rtl:right-auto rtl:left-5"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 m-auto h-4 w-4 rounded-full bg-white/16" />
                </div>

                {/* Top-Left Rating Pill */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0F172A]/62 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-xs rtl:left-auto rtl:right-3">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="font-mono-num">{vendor.rating.toFixed(1)} / 5</span>
                  <span className="opacity-65">·</span>
                  <span className="font-medium text-white/90">
                    {vendor.ratingCount} {isAr ? 'تقييم' : 'rated'}
                  </span>
                </div>

                {/* Bottom-Right Carousel Dots */}
                <div className="absolute right-3.5 bottom-3 flex items-center gap-1.5 rtl:right-auto rtl:left-3.5">
                  {[0, 1, 2, 3].map((dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setVendorHeroSlide(dotIdx)}
                      aria-label={`Slide ${dotIdx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        vendorHeroSlide === dotIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/45'
                      }`}
                    />
                  ))}
                </div>

                {/* Overlapping Circular Vendor Logo */}
                <div
                  className={`absolute -bottom-7 left-4 flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-full border-[3.5px] shadow-[0_6px_16px_rgba(15,23,42,0.18)] rtl:left-auto rtl:right-4 ${
                    isDark ? 'border-[#0D214A]' : 'border-white'
                  } ${vendor.logoTileBg ? 'p-0' : vendor.logoImage ? 'bg-white p-1.5' : ''}`}
                  style={
                    vendor.logoTileBg
                      ? { backgroundColor: vendor.logoTileBg }
                      : !vendor.logoImage
                        ? { backgroundColor: vendor.badgeColor }
                        : undefined
                  }
                >
                  {vendor.logoImage ? (
                    <img
                      src={vendor.logoImage}
                      alt={isAr ? vendor.nameAr : vendor.name}
                      className={`h-full w-full ${
                        vendor.logoTileBg ? 'object-cover' : 'object-contain'
                      }`}
                    />
                  ) : (
                    <span className="text-[19px] font-extrabold tracking-tight text-white">
                      {vendor.initials}
                    </span>
                  )}
                </div>
              </div>

              {/* Body Details */}
              <div className="px-4 pt-9 pb-4">
                <h2
                  className={`text-[19px] leading-tight font-extrabold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#082B6B]'
                  }`}
                >
                  {isAr ? vendor.nameAr : vendor.name}
                </h2>

                <p
                  className={`mt-1 flex items-center gap-1 text-[11px] font-medium ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E86D1F]" />
                  <span className="truncate">
                    {isAr ? vendor.addressAr : vendor.address} · {formattedDist}
                  </span>
                </p>

                {/* Stars */}
                <div className="mt-2 flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= Math.round(vendor.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`text-[10.5px] font-medium ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    ({vendor.ratingCount} {isAr ? 'مراجعة' : 'reviews'})
                  </span>
                </div>

                <div
                  className={`my-3 border-t ${isDark ? 'border-white/10' : 'border-slate-100'}`}
                />

                {/* Phone & Hours */}
                <div
                  className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-medium ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Phone
                      className={`h-3 w-3 ${isDark ? 'text-sky-300' : 'text-[#154894]'}`}
                    />
                    <span className="font-mono-num">{vendor.phone}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-slate-400" />
                    <span className="font-bold text-[#00875A]">
                      {isAr ? 'مفتوح الآن' : 'Open now'}
                    </span>
                    <span>
                      · {isAr ? `حتى ${vendor.openUntilAr}` : `until ${vendor.openUntil}`}
                    </span>
                  </span>
                </div>

                {/* Call & Info Buttons */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${vendor.phone.replace(/\s+/g, '')}`}
                    className="inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.24)] transition hover:bg-[#0F3A7A] active:scale-95"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{isAr ? 'اتصال' : 'Call'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowVendorInfoPanel((v) => !v)}
                    className={`inline-flex h-[40px] items-center justify-center gap-1.5 rounded-[14px] border text-[12.5px] font-extrabold transition active:scale-95 ${
                      showVendorInfoPanel
                        ? isDark
                          ? 'border-sky-400/50 bg-sky-400/15 text-sky-300'
                          : 'border-[#154894]/40 bg-[#EDF3FC] text-[#154894]'
                        : isDark
                          ? 'border-white/15 bg-white/6 text-white hover:bg-white/12'
                          : 'border-slate-200 bg-white text-[#082B6B] hover:bg-slate-50'
                    }`}
                  >
                    <Info className="h-3.5 w-3.5" />
                    <span>{isAr ? 'معلومات' : 'Info'}</span>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {showVendorInfoPanel ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`mt-3 rounded-[14px] border p-3 text-[11px] leading-relaxed ${
                          isDark
                            ? 'border-white/10 bg-white/5 text-slate-300'
                            : 'border-slate-100 bg-[#F8FAFC] text-slate-600'
                        }`}
                      >
                        {isAr ? vendor.aboutAr : vendor.about}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            {/* AVAILABLE OFFERS Section — Simple Expandable Cards (No Background Images) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <p
                  className={`text-[10.5px] font-extrabold tracking-[0.06em] uppercase ${
                    isDark ? 'text-sky-300' : 'text-[#0B4EA2]'
                  }`}
                >
                  {isAr
                    ? `العروض المتاحة (${vendor.offers.length})`
                    : `AVAILABLE OFFERS (${vendor.offers.length})`}
                </p>
                <span
                  className={`text-[10px] font-medium ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {isAr ? 'اضغط للتفاصيل' : 'Tap to expand'}
                </span>
              </div>

              {vendor.offers.map((item) => {
                const baseOffer =
                  OFFERS_DATA.find((o) => o.id === vendor.offerId) ?? OFFERS_DATA[0];
                const offerDocs = getLocalizedDocuments(baseOffer, appLanguage);
                const localizedBase = getLocalizedOffer(baseOffer, appLanguage);
                const isExpanded = expandedVendorOfferId === item.id;
                const ratingKey = `${vendor.id}:${item.id}`;
                const offerRatingStats = getOfferRatingStats({
                  id: ratingKey,
                  rating: vendor.rating,
                  ratingCount: vendor.ratingCount,
                });
                const isComposerOpen = ratingComposerOfferId === ratingKey;
                const currentDraftStars =
                  draftRatingStars[ratingKey] ?? offerRatingStats.userScore ?? 0;
                const currentDraftComment =
                  draftRatingComments[ratingKey] ?? offerRatingStats.userComment ?? '';
                const saveKey = vendor.offerId;
                const isSaved = savedIds.includes(saveKey);

                const actionType: 'book' | 'buy' = (() => {
                  const hay = `${vendor.mainCategoryId ?? ''} ${subLabel} ${subSubLabel ?? ''} ${vendor.name} ${item.title}`.toLowerCase();
                  if (
                    /(spa|hotel|tourism|resort|wellness|salon|clinic|medical|dental|restaurant|cafe|coffee|dining|golf|fitness|gym|sport|entertainment|rental|travel|airline|club|massage)/.test(
                      hay
                    )
                  ) {
                    return 'book';
                  }
                  return 'buy';
                })();
                const actionLabel =
                  actionType === 'book'
                    ? isAr
                      ? 'احجز الآن'
                      : 'Book Now'
                    : isAr
                      ? 'اشترِ الآن'
                      : 'Buy Now';

                const rawVendorBranches: VendorBranchLocation[] =
                  vendor.locations.length > 0
                    ? vendor.locations
                    : [
                        {
                          id: `${vendor.id}-main`,
                          name: vendor.address,
                          nameAr: vendor.addressAr,
                          address: vendor.address,
                          addressAr: vendor.addressAr,
                          distanceKm: vendor.distanceKm,
                          hours: vendor.openUntil
                            ? `Open until ${vendor.openUntil}`
                            : '9:00 AM – 10:00 PM',
                        },
                      ];
                const sortedAllBranches = [...rawVendorBranches].sort(
                  (a, b) => a.distanceKm - b.distanceKm
                );
                const restrictedBranches =
                  item.branchIds && item.branchIds.length > 0
                    ? sortedAllBranches.filter((b) => item.branchIds!.includes(b.id))
                    : sortedAllBranches;
                const offerBranches =
                  restrictedBranches.length > 0 ? restrictedBranches : sortedAllBranches;
                const isBranchLimited =
                  offerBranches.length < sortedAllBranches.length ||
                  (offerBranches.length === 1 && sortedAllBranches.length > 1);
                const nearestOfferBranch = offerBranches[0];
                const offerBranchKey = `${vendor.id}:${item.id}`;
                const selectedOfferBranchId =
                  selectedVendorOfferBranches[offerBranchKey] ?? nearestOfferBranch.id;
                const activeOfferBranch =
                  offerBranches.find((b) => b.id === selectedOfferBranchId) ?? nearestOfferBranch;
                const formattedBranchDist = Number.isInteger(activeOfferBranch.distanceKm)
                  ? `${activeOfferBranch.distanceKm} km`
                  : `${activeOfferBranch.distanceKm.toFixed(1)} km`;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[20px] border transition-colors ${
                      isExpanded
                        ? isDark
                          ? 'border-sky-400/45 bg-[#0D214A]/95 shadow-[0_12px_28px_rgba(2,6,23,0.45)]'
                          : 'border-[#154894]/35 bg-white shadow-[0_10px_26px_rgba(21,72,148,0.12)]'
                        : isDark
                          ? 'border-white/12 bg-[#0D214A]/85 hover:border-white/25'
                          : 'border-white bg-white shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:border-[#DCE6F5]'
                    }`}
                  >
                    {/* Simple Image-Free Collapsed Header */}
                    <div
                      className={`flex w-full items-center gap-2 px-4 py-3.5 transition ${
                        isExpanded
                          ? isDark
                            ? 'bg-white/[0.04]'
                            : 'bg-[#F5F9FF]'
                          : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedVendorOfferId(isExpanded ? null : item.id);
                          if (isExpanded && ratingComposerOfferId === ratingKey) {
                            setRatingComposerOfferId(null);
                          }
                        }}
                        aria-expanded={isExpanded}
                        className={`flex min-w-0 flex-1 items-center justify-between gap-2 ${
                          isAr ? 'text-right' : 'text-left'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          {(() => {
                            const rawSavings = (isAr ? item.savingsAr : item.savings).trim();
                            const isGenericTag =
                              /^(jood member offer|member exclusive|exclusive offer|عرض جود|عرض أعضاء جود|حصري للأعضاء)$/i.test(
                                rawSavings
                              );
                            return (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {!isGenericTag && rawSavings.length > 0 ? (
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase ${
                                      isDark
                                        ? 'bg-[#154894] text-white'
                                        : 'bg-[#EDF3FC] text-[#154894]'
                                    }`}
                                  >
                                    <Tag className="h-2.5 w-2.5" />
                                    <span>{rawSavings}</span>
                                  </span>
                                ) : null}
                                <span
                                  className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                  }`}
                                >
                                  <Clock className="h-2.5 w-2.5" />
                                  <span>{isAr ? item.validityAr : item.validity}</span>
                                </span>
                              </div>
                            );
                          })()}

                          <p
                            className={`text-[13.5px] leading-snug font-extrabold tracking-tight ${
                              isDark ? 'text-white' : 'text-[#082B6B]'
                            }`}
                          >
                            {isAr ? item.titleAr : item.title}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          void handleShareOffer({
                            brand: isAr ? vendor.nameAr : vendor.name,
                            headline: isAr ? item.savingsAr : item.savings,
                            location: isAr ? vendor.addressAr : vendor.address,
                          })
                        }
                        aria-label={isAr ? 'مشاركة العرض' : 'Share offer'}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
                          isDark
                            ? 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15'
                            : 'border-slate-200 bg-white text-[#154894] hover:bg-slate-50'
                        }`}
                      >
                        <Share2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setExpandedVendorOfferId(isExpanded ? null : item.id);
                          if (isExpanded && ratingComposerOfferId === ratingKey) {
                            setRatingComposerOfferId(null);
                          }
                        }}
                        aria-label={
                          isExpanded
                            ? isAr
                              ? 'إغلاق التفاصيل'
                              : 'Collapse details'
                            : isAr
                              ? 'عرض التفاصيل'
                              : 'Expand details'
                        }
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                          isExpanded
                            ? 'rotate-180 border-[#154894] bg-[#154894] text-white'
                            : isDark
                              ? 'border-white/15 bg-white/8 text-slate-200'
                              : 'border-slate-200 bg-slate-50 text-[#154894]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" strokeWidth={2.4} />
                      </button>
                    </div>

                    {/* Expandable Details Drawer: Terms, PDF View, Rating, Buy/Book Action */}
                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          key={`vendor-offer-body-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div
                            className={`space-y-3 border-t px-4 py-3.5 ${
                              isDark ? 'border-white/10' : 'border-slate-100'
                            }`}
                          >
                            {/* 1. Privilege Terms & Conditions Card */}
                            <div
                              className={`rounded-[18px] border p-3.5 ${
                                isDark
                                  ? 'border-white/10 bg-white/[0.04]'
                                  : 'border-slate-100 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]'
                              }`}
                            >
                              <p
                                className={`text-[10px] font-extrabold tracking-wide uppercase ${
                                  isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                                }`}
                              >
                                {isAr ? 'شروط وأحكام العرض' : 'Privilege Terms & Conditions'}
                              </p>
                              <p
                                className={`mt-1 text-[11px] leading-relaxed ${
                                  isDark ? 'text-slate-300' : 'text-slate-600'
                                }`}
                              >
                                {localizedBase.terms && localizedBase.terms.trim().length > 0
                                  ? localizedBase.terms
                                  : isAr
                                    ? 'يسري لموظفي ومنتسبي مؤسسة قطر ممن يحملون بطاقة جود سارية المفعول. تطبق الشروط والأحكام.'
                                    : 'Valid for Qatar Foundation staff and personnel with valid JOOD ID. T&C apply.'}
                              </p>
                            </div>

                            {/* 2. Flyer View (PDF Brochure Preview Row) */}
                            <button
                              type="button"
                              onClick={() =>
                                setVendorOfferPdfModal({
                                  vendorName: isAr ? vendor.nameAr : vendor.name,
                                  docs: offerDocs,
                                  activeDocId: offerDocs[0]?.id ?? '',
                                })
                              }
                              className={`flex w-full items-center justify-between gap-2.5 rounded-[18px] border px-3.5 py-2.5 text-start transition active:scale-[0.99] ${
                                isDark
                                  ? 'border-white/10 bg-white/[0.04] hover:bg-white/10'
                                  : 'border-slate-100 bg-[#F8FAFC] hover:border-[#0B4EA2]/35 hover:bg-[#F5F9FF]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E66517]/15 text-[#E66517]">
                                  <FileText className="h-4.5 w-4.5" />
                                </div>
                                <div className="min-w-0">
                                  <p
                                    className={`truncate text-[11.5px] font-extrabold ${
                                      isDark ? 'text-white' : 'text-[#082B6B]'
                                    }`}
                                  >
                                    {offerDocs[0]?.title ||
                                      (isAr ? 'منشور العرض الرسمي' : 'Official Offer Flyer')}
                                  </p>
                                  <p
                                    className={`truncate text-[10px] font-medium ${
                                      isDark ? 'text-slate-400' : 'text-slate-500'
                                    }`}
                                  >
                                    {offerDocs.length > 1
                                      ? isAr
                                        ? `${offerDocs.length} منشورات متاحة`
                                        : `${offerDocs.length} flyers available`
                                      : isAr
                                        ? 'منشور العرض · اضغط للعرض'
                                        : 'Offer Flyer · Tap to preview'}
                                  </p>
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                            </button>

                            {/* 3. Nearest Branch Selection & External Navigation Card */}
                            <div
                              className={`rounded-[18px] border p-3 ${
                                isDark
                                  ? 'border-white/10 bg-white/[0.04]'
                                  : 'border-slate-100 bg-[#F8FAFC]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-[10px] font-bold">
                                  <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                                    {activeOfferBranch.id === nearestOfferBranch.id
                                      ? isAr
                                        ? 'أقرب فرع لك'
                                        : 'Nearest Branch'
                                      : isAr
                                        ? 'الفرع المختار'
                                        : 'Selected Branch'}
                                  </span>
                                  {isBranchLimited ? (
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                                        isDark
                                          ? 'bg-amber-400/18 text-amber-300'
                                          : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80'
                                      }`}
                                    >
                                      {offerBranches.length === 1
                                        ? isAr
                                          ? 'فرع واحد فقط'
                                          : '1 branch only'
                                        : isAr
                                          ? `${offerBranches.length} فروع فقط`
                                          : `${offerBranches.length} branches only`}
                                    </span>
                                  ) : null}
                                </div>

                                {offerBranches.length > 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setVendorOfferNavModal({
                                        vendorName: isAr ? vendor.nameAr : vendor.name,
                                        offerTitle: isAr ? item.titleAr : item.title,
                                        offerKey: offerBranchKey,
                                        branches: offerBranches,
                                        selectedBranchId: activeOfferBranch.id,
                                        isLimited: isBranchLimited,
                                      })
                                    }
                                    className={`inline-flex shrink-0 items-center gap-0.5 text-[10.5px] font-extrabold whitespace-nowrap transition hover:underline ${
                                      isDark ? 'text-sky-300' : 'text-[#154894]'
                                    }`}
                                  >
                                    <span>
                                      {isAr
                                        ? `كل الفروع (${offerBranches.length})`
                                        : `All ${offerBranches.length} Branches`}
                                    </span>
                                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                                  </button>
                                ) : null}
                              </div>

                              <div className="mt-2 flex items-center justify-between gap-2.5">
                                <div className="flex min-w-0 items-start gap-2.5">
                                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F57E25]/15 text-[#F57E25]">
                                    <MapPin className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <p
                                        className={`truncate text-[11.5px] font-extrabold ${
                                          isDark ? 'text-white' : 'text-[#082B6B]'
                                        }`}
                                      >
                                        {isAr ? activeOfferBranch.nameAr : activeOfferBranch.name}
                                      </p>
                                      {activeOfferBranch.id === nearestOfferBranch.id &&
                                      offerBranches.length > 1 ? (
                                        <span className="shrink-0 text-[9px] font-extrabold text-[#F57E25]">
                                          · {isAr ? 'الأقرب' : 'Nearest'}
                                        </span>
                                      ) : null}
                                    </div>
                                    <p
                                      className={`mt-0.5 truncate text-[10px] font-medium ${
                                        isDark ? 'text-slate-300' : 'text-slate-600'
                                      }`}
                                    >
                                      {isAr ? activeOfferBranch.addressAr : activeOfferBranch.address} ·{' '}
                                      <span className="font-mono-num">{formattedBranchDist}</span>
                                    </p>
                                    {activeOfferBranch.hours ? (
                                      <p
                                        className={`mt-0.5 flex items-center gap-1 truncate text-[9.5px] font-medium ${
                                          isDark ? 'text-slate-400' : 'text-slate-500'
                                        }`}
                                      >
                                        <Clock className="h-2.5 w-2.5 shrink-0" />
                                        <span className="truncate">{activeOfferBranch.hours}</span>
                                      </p>
                                    ) : null}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setVendorOfferNavModal({
                                      vendorName: isAr ? vendor.nameAr : vendor.name,
                                      offerTitle: isAr ? item.titleAr : item.title,
                                      offerKey: offerBranchKey,
                                      branches: offerBranches,
                                      selectedBranchId: activeOfferBranch.id,
                                      isLimited: isBranchLimited,
                                    })
                                  }
                                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#154894] px-3 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs whitespace-nowrap transition hover:bg-[#0F3A7A] active:scale-95"
                                >
                                  <Navigation className="h-3 w-3" />
                                  <span>{isAr ? 'التوجيه' : 'Navigate'}</span>
                                </button>
                              </div>
                            </div>

                            {/* 4. Offer Rating Card */}
                            <div
                              className={`rounded-[20px] border p-3 ${
                                isDark
                                  ? 'border-white/10 bg-white/[0.04]'
                                  : 'border-slate-100 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2.5">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <div
                                    className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl ${
                                      isDark
                                        ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/25'
                                        : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/80'
                                    }`}
                                  >
                                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                    <span className="font-mono-num text-[14px] leading-none font-extrabold">
                                      {offerRatingStats.avg.toFixed(1)}
                                    </span>
                                  </div>

                                  <div className="min-w-0">
                                    <p
                                      className={`text-[11.5px] font-extrabold ${
                                        isDark ? 'text-white' : 'text-[#082B6B]'
                                      }`}
                                    >
                                      {isAr ? 'تقييم العرض' : 'Offer Rating'}
                                    </p>
                                    <p
                                      className={`mt-0.5 truncate text-[10px] font-medium ${
                                        isDark ? 'text-slate-400' : 'text-slate-500'
                                      }`}
                                    >
                                      {offerRatingStats.userScore
                                        ? isAr
                                          ? `تقييمك المحفوظ: ${offerRatingStats.userScore} / 5`
                                          : `Your saved rating: ${offerRatingStats.userScore} / 5`
                                        : isAr
                                          ? 'اضغط على النجوم لتقييم العرض'
                                          : 'Tap stars to rate this offer'}
                                    </p>
                                  </div>
                                </div>

                                <div className="shrink-0 text-end">
                                  <p
                                    className={`text-[9px] font-bold tracking-wide uppercase ${
                                      isDark ? 'text-slate-400' : 'text-slate-500'
                                    }`}
                                  >
                                    {currentDraftStars > 0 && isComposerOpen
                                      ? isAr
                                        ? `${currentDraftStars} / 5`
                                        : `${currentDraftStars} / 5 selected`
                                      : isAr
                                        ? 'قيّم العرض'
                                        : 'Rate offer'}
                                  </p>
                                  <div className="mt-1 flex items-center justify-end gap-0.5">
                                    {[1, 2, 3, 4, 5].map((starValue) => {
                                      const filled =
                                        starValue <=
                                        (isComposerOpen
                                          ? currentDraftStars
                                          : offerRatingStats.userScore ?? 0);
                                      return (
                                        <button
                                          key={`vendor-rate-star-${item.id}-${starValue}`}
                                          type="button"
                                          onClick={() => handleSelectRatingStar(ratingKey, starValue)}
                                          className="flex h-6 w-5 items-center justify-center rounded-md transition hover:scale-110 active:scale-95"
                                          aria-label={
                                            isAr
                                              ? `تقييم ${starValue} من 5`
                                              : `Rate ${starValue} out of 5`
                                          }
                                        >
                                          <Star
                                            className={`h-4 w-4 transition ${
                                              filled
                                                ? 'fill-[#F57E25] text-[#F57E25]'
                                                : isDark
                                                  ? 'text-slate-500 hover:text-amber-300'
                                                  : 'text-slate-300 hover:text-amber-400'
                                            }`}
                                          />
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>

                              {isComposerOpen && currentDraftStars > 0 ? (
                                <div
                                  className={`mt-2.5 space-y-2 border-t pt-2.5 ${
                                    isDark ? 'border-white/10' : 'border-slate-200/70'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <label
                                      htmlFor={`vendor-rating-comment-${ratingKey}`}
                                      className={`text-[10.5px] font-bold ${
                                        isDark ? 'text-slate-200' : 'text-[#082B6B]'
                                      }`}
                                    >
                                      {isAr ? 'ملاحظاتك على العرض' : 'Share your thoughts'}
                                    </label>
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                                        isDark
                                          ? 'bg-white/10 text-slate-300'
                                          : 'bg-slate-100 text-slate-500'
                                      }`}
                                    >
                                      {isAr ? 'اختياري' : 'Optional'}
                                    </span>
                                  </div>
                                  <textarea
                                    id={`vendor-rating-comment-${ratingKey}`}
                                    rows={2}
                                    value={currentDraftComment}
                                    onChange={(e) =>
                                      setDraftRatingComments((prev) => ({
                                        ...prev,
                                        [ratingKey]: e.target.value,
                                      }))
                                    }
                                    placeholder={
                                      currentDraftStars <= 3
                                        ? isAr
                                          ? 'أضف ملاحظة تساعدنا في التحسين (اختياري)...'
                                          : 'Tell us how we can improve (optional)...'
                                        : isAr
                                          ? 'أضف تعليقاً حول تجربتك (اختياري)...'
                                          : 'Add a comment about your experience (optional)...'
                                    }
                                    className={`w-full resize-none rounded-xl border px-3 py-2 text-[11px] focus:outline-none ${
                                      isDark
                                        ? 'border-white/15 bg-[#08173A] text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                                        : 'border-slate-200 bg-[#F8FAFC] text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                                    }`}
                                  />
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setRatingComposerOfferId(null)}
                                      className={`rounded-xl px-3 py-1.5 text-[10.5px] font-bold transition ${
                                        isDark
                                          ? 'text-slate-300 hover:bg-white/10'
                                          : 'text-slate-500 hover:bg-slate-100'
                                      }`}
                                    >
                                      {isAr ? 'إلغاء' : 'Cancel'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleSubmitOfferRating(ratingKey)}
                                      className="rounded-xl bg-[#154894] px-3.5 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
                                    >
                                      {isAr ? 'إرسال التقييم' : 'Submit Rating'}
                                    </button>
                                  </div>
                                </div>
                              ) : offerRatingStats.userComment ? (
                                <div
                                  className={`mt-2.5 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[10.5px] ${
                                    isDark
                                      ? 'border-white/10 bg-white/[0.04]'
                                      : 'border-slate-100 bg-[#F8FAFC]'
                                  }`}
                                >
                                  <p
                                    className={`line-clamp-2 ${
                                      isDark ? 'text-slate-200' : 'text-slate-600'
                                    }`}
                                  >
                                    “{offerRatingStats.userComment}”
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleSelectRatingStar(
                                        ratingKey,
                                        offerRatingStats.userScore || 5
                                      )
                                    }
                                    className="shrink-0 text-[10px] font-bold text-[#F57E25]"
                                  >
                                    {isAr ? 'تعديل' : 'Edit'}
                                  </button>
                                </div>
                              ) : null}
                            </div>

                            {/* Issue with this offer? Card (Exact Match to Attached Reference) */}
                            <button
                              type="button"
                              onClick={() => {
                                setSupportTopic('Offer Issue');
                                setSupportOfferId(vendor.offerId);
                                setSupportBranchId(baseOffer.branches?.[0]?.id ?? '');
                                setSupportKeywords('');
                                setSupportSubject('');
                                setSupportMessage('');
                                setSupportError(null);
                                setSupportSentResult(null);
                                setShowSupportSheet(true);
                              }}
                              className={`flex w-full items-center justify-between rounded-[18px] border px-3.5 py-2.5 text-start transition active:scale-[0.99] ${
                                isDark
                                  ? 'border-white/10 bg-white/[0.04] hover:bg-white/10'
                                  : 'border-slate-100 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-[#0B4EA2]/35 hover:bg-[#F5F9FF]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <div
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                                    isDark
                                      ? 'bg-sky-400/15 text-sky-300'
                                      : 'bg-[#0B4EA2]/12 text-[#0B4EA2]'
                                  }`}
                                >
                                  <Headphones className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p
                                    className={`text-[11.5px] font-extrabold ${
                                      isDark ? 'text-white' : 'text-[#082B6B]'
                                    }`}
                                  >
                                    {isAr
                                      ? 'هل واجهت مشكلة في هذا العرض؟'
                                      : 'Issue with this offer?'}
                                  </p>
                                  <p
                                    className={`truncate text-[10px] font-medium ${
                                      isDark ? 'text-slate-400' : 'text-slate-500'
                                    }`}
                                  >
                                    {isAr
                                      ? `الإبلاغ عن مشكلة في ${vendor.nameAr}`
                                      : `Report an issue for ${vendor.name}`}
                                  </p>
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                            </button>

                            {/* Primary Action Row: Buy / Book */}
                            <div className="pt-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setVendorOfferBookingModal({
                                    offerId: item.id,
                                    title: isAr ? item.titleAr : item.title,
                                    savings: isAr ? item.savingsAr : item.savings,
                                    vendorName: isAr ? vendor.nameAr : vendor.name,
                                    actionType,
                                    date: '2026-12-26',
                                    timeSlot: '4:00 PM',
                                    quantity: 1,
                                    branchName: isAr
                                      ? activeOfferBranch.nameAr
                                      : activeOfferBranch.name,
                                    note: '',
                                    confirmed: false,
                                    refCode: `JD-${Math.floor(100000 + Math.random() * 900000)}`,
                                  })
                                }
                                className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.28)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                              >
                                {actionType === 'book' ? (
                                  <Calendar className="h-4 w-4" />
                                ) : (
                                  <ShoppingBag className="h-4 w-4" />
                                )}
                                <span>{actionLabel}</span>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Per-Offer Branch Selection & External Navigation Sheet Modal */}
          {vendorOfferNavModal ? (() => {
            const modalBranches = vendorOfferNavModal.branches;
            const modalNearest = modalBranches[0];
            const modalSelected =
              modalBranches.find((b) => b.id === vendorOfferNavModal.selectedBranchId) ??
              modalNearest;
            const destQuery = encodeURIComponent(
              `${vendorOfferNavModal.vendorName} ${modalSelected.name} ${modalSelected.address}`
            );
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${destQuery}`;

            return (
              <div
                className="absolute inset-0 z-50 flex items-end bg-slate-950/55 backdrop-blur-xs"
                onClick={() => setVendorOfferNavModal(null)}
              >
                <div
                  className={`relative flex max-h-[82%] w-full flex-col overflow-hidden rounded-t-[28px] border-t ${screenMeshClass} ${
                    isDark
                      ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.75)]'
                      : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {renderGlassOrbs()}

                  <div
                    className={`relative z-10 border-b px-4 pt-2.5 pb-3 backdrop-blur-xl ${
                      isDark
                        ? 'border-white/15 bg-[#08173A]/60'
                        : 'border-white/80 bg-white/60'
                    }`}
                  >
                    <div
                      className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                        isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h3
                          className={`truncate text-sm font-extrabold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {vendorOfferNavModal.vendorName}
                        </h3>
                        <p
                          className={`mt-0.5 truncate text-[10.5px] font-semibold ${
                            isDark ? 'text-sky-300' : 'text-[#154894]'
                          }`}
                        >
                          {modalBranches.length > 1
                            ? isAr
                              ? `${modalBranches.length} فروع متاحة · الأقرب أولاً`
                              : `${modalBranches.length} Branches · Nearest first`
                            : isAr
                              ? 'متاح في فرع واحد فقط'
                              : 'Valid at 1 branch only'}
                          {vendorOfferNavModal.isLimited && modalBranches.length > 1
                            ? isAr
                              ? ' · محدد لهذا العرض'
                              : ' · Limited for this offer'
                            : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setVendorOfferNavModal(null)}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                          isDark ? 'text-slate-200 hover:bg-white/20' : 'text-[#082B6B] hover:bg-white'
                        }`}
                        aria-label={isAr ? 'إغلاق' : 'Close'}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Sorted Branches List (Nearest First) */}
                  <div className="no-scrollbar relative z-10 flex-1 space-y-2 overflow-y-auto px-4 py-3">
                    {modalBranches.map((branch, idx) => {
                      const isPicked = branch.id === modalSelected.id;
                      const isClosest = branch.id === modalNearest.id;
                      const distLabel = Number.isInteger(branch.distanceKm)
                        ? `${branch.distanceKm} km`
                        : `${branch.distanceKm.toFixed(1)} km`;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => {
                            setSelectedVendorOfferBranches((prev) => ({
                              ...prev,
                              [vendorOfferNavModal.offerKey]: branch.id,
                            }));
                            setVendorOfferNavModal((prev) =>
                              prev ? { ...prev, selectedBranchId: branch.id } : null
                            );
                          }}
                          className={`flex w-full items-start justify-between gap-2.5 rounded-2xl border p-3 text-start transition active:scale-[0.99] ${
                            isPicked
                              ? isDark
                                ? 'border-sky-400/60 bg-[#154894]/35'
                                : 'border-[#154894]/50 bg-white shadow-sm'
                              : isDark
                                ? 'border-white/12 bg-white/[0.04] hover:border-white/25'
                                : 'border-white bg-white/80 hover:border-[#154894]/30'
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span
                              className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                                isPicked
                                  ? 'bg-[#154894] text-white'
                                  : isDark
                                    ? 'bg-white/10 text-slate-300'
                                    : 'bg-[#EFF5FF] text-[#154894]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <p
                                  className={`truncate text-xs font-extrabold ${
                                    isDark ? 'text-white' : 'text-[#082B6B]'
                                  }`}
                                >
                                  {isAr ? branch.nameAr : branch.name}
                                </p>
                                {isClosest && modalBranches.length > 1 ? (
                                  <span className="shrink-0 text-[9.5px] font-bold text-[#F57E25]">
                                    · {isAr ? 'الأقرب' : 'Nearest'}
                                  </span>
                                ) : null}
                              </div>
                              <p
                                className={`mt-0.5 truncate text-[10.5px] font-medium ${
                                  isDark ? 'text-slate-300' : 'text-slate-600'
                                }`}
                              >
                                {isAr ? branch.addressAr : branch.address} ·{' '}
                                <span className="font-mono-num">{distLabel}</span>
                              </p>
                              {branch.hours ? (
                                <p
                                  className={`mt-0.5 flex items-center gap-1 truncate text-[10px] ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                  }`}
                                >
                                  <Clock className="h-2.5 w-2.5 shrink-0" />
                                  <span className="truncate">{branch.hours}</span>
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                              isPicked
                                ? 'border-[#154894] bg-[#154894] text-white'
                                : isDark
                                  ? 'border-white/20 text-transparent'
                                  : 'border-slate-300 text-transparent'
                            }`}
                          >
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* External Navigation App Launcher Footer */}
                  <div
                    className={`relative z-10 border-t px-4 pt-3 pb-4 backdrop-blur-xl ${
                      isDark
                        ? 'border-white/15 bg-[#08173A]/75'
                        : 'border-white/85 bg-white/75'
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <p
                        className={`truncate text-[10.5px] font-bold ${
                          isDark ? 'text-slate-200' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'التوجيه إلى: ' : 'Route to: '}
                        <span className="text-[#F57E25]">
                          {isAr ? modalSelected.nameAr : modalSelected.name}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(
                            `${vendorOfferNavModal.vendorName} — ${modalSelected.name}, ${modalSelected.address}`
                          );
                          showToast(isAr ? 'تم نسخ عنوان الفرع' : 'Branch address copied');
                        }}
                        className={`inline-flex shrink-0 items-center gap-1 text-[10px] font-bold ${
                          isDark ? 'text-sky-300' : 'text-[#154894]'
                        }`}
                      >
                        <Copy className="h-3 w-3" />
                        <span>{isAr ? 'نسخ' : 'Copy'}</span>
                      </button>
                    </div>

                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        showToast(
                          isAr ? 'جاري فتح التوجيه...' : 'Opening directions...'
                        )
                      }
                      className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#154894] px-4 text-[12.5px] font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.28)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      <Navigation className="h-4 w-4 shrink-0" />
                      <span>{isAr ? 'التوجيه' : 'Navigate'}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })() : null}

          {/* Inline PDF Brochure Viewer Modal for Vendor Offers */}
          {vendorOfferPdfModal ? (
            <div
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-2 backdrop-blur-md"
              onClick={() => setVendorOfferPdfModal(null)}
            >
              <div
                className={`relative flex h-[96%] w-full flex-col overflow-hidden rounded-[30px] border shadow-2xl backdrop-blur-2xl ${screenMeshClass} ${
                  isDark
                    ? 'border-white/22 bg-[#08173A]/98 text-white'
                    : 'border-white/90 bg-white/95 text-slate-900'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {renderGlassOrbs()}
                <div
                  className={`relative z-10 border-b px-4 py-3 backdrop-blur-xl ${
                    isDark ? 'border-white/15 bg-[#08173A]/70' : 'border-white/80 bg-white/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-[#154894] text-white shadow-md">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`truncate text-xs font-extrabold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {vendorOfferPdfModal.vendorName}
                        </h3>
                        <p
                          className={`truncate text-[10px] font-semibold ${
                            isDark ? 'text-sky-300' : 'text-[#154894]'
                          }`}
                        >
                          {vendorOfferPdfModal.docs.find(
                            (d) => d.id === vendorOfferPdfModal.activeDocId
                          )?.title ??
                            (isAr ? 'منشور العرض الرسمي' : 'Official Offer Flyer')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVendorOfferPdfModal(null)}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                        isDark ? 'text-slate-200 hover:bg-white/20' : 'text-[#082B6B] hover:bg-white'
                      }`}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {vendorOfferPdfModal.docs.length > 1 ? (
                    <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
                      {vendorOfferPdfModal.docs.map((doc) => {
                        const selected = doc.id === vendorOfferPdfModal.activeDocId;
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() =>
                              setVendorOfferPdfModal((prev) =>
                                prev ? { ...prev, activeDocId: doc.id } : null
                              )
                            }
                            className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold transition ${
                              selected
                                ? 'border-[#154894] bg-[#154894] text-white'
                                : isDark
                                  ? 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15'
                                  : 'border-slate-200 bg-white text-[#082B6B] hover:bg-slate-50'
                            }`}
                          >
                            {doc.title.replace(/\.pdf$/i, '')}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
                  {(() => {
                    const currentDoc =
                      vendorOfferPdfModal.docs.find(
                        (d) => d.id === vendorOfferPdfModal.activeDocId
                      ) ?? vendorOfferPdfModal.docs[0];
                    if (!currentDoc) return null;
                    return (
                      <InlinePdfViewer
                        key={currentDoc.id}
                        url={`${import.meta.env.BASE_URL}${currentDoc.pdfUrl}`}
                        isDark={isDark}
                      />
                    );
                  })()}
                </div>
              </div>
            </div>
          ) : null}

          {/* Buy / Book Action Sheet Modal */}
          {vendorOfferBookingModal ? (
            <div
              className="absolute inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm"
              onClick={() => setVendorOfferBookingModal(null)}
            >
              <div
                className={`w-full max-w-[390px] rounded-[26px] border p-4 shadow-2xl ${
                  isDark
                    ? 'border-white/15 bg-[#0D214A] text-white'
                    : 'border-white bg-white text-slate-900'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {vendorOfferBookingModal.confirmed ? (
                  <div className="space-y-3 py-2 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <h3
                        className={`text-[16px] font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {vendorOfferBookingModal.actionType === 'book'
                          ? isAr
                            ? 'تم تأكيد الحجز!'
                            : 'Booking Confirmed!'
                          : isAr
                            ? 'تم تأكيد الطلب!'
                            : 'Order Confirmed!'}
                      </h3>
                      <p
                        className={`mt-1 text-[11px] ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {vendorOfferBookingModal.vendorName}
                        {!/^(jood member offer|member exclusive|exclusive offer|عرض جود|عرض أعضاء جود|حصري للأعضاء)$/i.test(
                          vendorOfferBookingModal.savings.trim()
                        )
                          ? ` · ${vendorOfferBookingModal.savings}`
                          : ''}
                      </p>
                    </div>

                    <div
                      className={`rounded-[14px] border p-3 text-[11px] ${
                        isDark
                          ? 'border-white/10 bg-white/5 text-slate-200'
                          : 'border-slate-100 bg-[#F8FAFC] text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="opacity-75">
                          {isAr ? 'رقم المرجع' : 'Reference'}
                        </span>
                        <span className="font-mono-num font-extrabold">
                          {vendorOfferBookingModal.refCode}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="opacity-75">
                          {vendorOfferBookingModal.actionType === 'book'
                            ? isAr
                              ? 'الموعد'
                              : 'Schedule'
                            : isAr
                              ? 'الفرع'
                              : 'Branch'}
                        </span>
                        <span className="font-bold">
                          {vendorOfferBookingModal.actionType === 'book'
                            ? `${vendorOfferBookingModal.date} · ${vendorOfferBookingModal.timeSlot}`
                            : vendorOfferBookingModal.branchName}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVendorOfferBookingModal(null)}
                      className="inline-flex h-[42px] w-full items-center justify-center rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white transition hover:bg-[#0F3A7A]"
                    >
                      {isAr ? 'تم' : 'Done'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        {!/^(jood member offer|member exclusive|exclusive offer|عرض جود|عرض أعضاء جود|حصري للأعضاء)$/i.test(
                          vendorOfferBookingModal.savings.trim()
                        ) ? (
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-[9.5px] font-extrabold uppercase ${
                              isDark
                                ? 'bg-[#154894] text-white'
                                : 'bg-[#EDF3FC] text-[#154894]'
                            }`}
                          >
                            {vendorOfferBookingModal.savings}
                          </span>
                        ) : null}
                        <h3
                          className={`mt-1 text-[15px] leading-tight font-extrabold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {vendorOfferBookingModal.actionType === 'book'
                            ? isAr
                              ? 'إتمام الحجز'
                              : 'Book This Offer'
                            : isAr
                              ? 'إتمام الشراء'
                              : 'Buy This Offer'}
                        </h3>
                        <p
                          className={`truncate text-[11px] ${
                            isDark ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {vendorOfferBookingModal.vendorName} · {vendorOfferBookingModal.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setVendorOfferBookingModal(null)}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                          isDark
                            ? 'border-white/15 bg-white/8 text-slate-200'
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                        aria-label={isAr ? 'إغلاق' : 'Close'}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {vendorOfferBookingModal.actionType === 'book' ? (
                      <>
                        <div>
                          <label
                            className={`mb-1 block text-[10px] font-bold uppercase ${
                              isDark ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {isAr ? 'التاريخ' : 'Preferred Date'}
                          </label>
                          <input
                            type="date"
                            value={vendorOfferBookingModal.date}
                            onChange={(e) =>
                              setVendorOfferBookingModal((prev) =>
                                prev ? { ...prev, date: e.target.value } : null
                              )
                            }
                            className={`w-full rounded-xl border px-3 py-2 text-[12px] font-semibold focus:outline-none ${
                              isDark
                                ? 'border-white/15 bg-[#08173A] text-white'
                                : 'border-slate-200 bg-[#F8FAFC] text-[#082B6B]'
                            }`}
                          />
                        </div>
                        <div>
                          <p
                            className={`mb-1.5 text-[10px] font-bold uppercase ${
                              isDark ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {isAr ? 'الوقت' : 'Time Slot'}
                          </p>
                          <div className="grid grid-cols-4 gap-1.5">
                            {['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'].map((slot) => {
                              const activeSlot = vendorOfferBookingModal.timeSlot === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() =>
                                    setVendorOfferBookingModal((prev) =>
                                      prev ? { ...prev, timeSlot: slot } : null
                                    )
                                  }
                                  className={`rounded-xl border px-1 py-1.5 text-[10px] font-bold transition ${
                                    activeSlot
                                      ? 'border-[#154894] bg-[#154894] text-white'
                                      : isDark
                                        ? 'border-white/15 bg-white/6 text-slate-200'
                                        : 'border-slate-200 bg-white text-[#082B6B]'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div>
                        <p
                          className={`mb-1.5 text-[10px] font-bold uppercase ${
                            isDark ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {isAr ? 'الفرع المفضل' : 'Select Branch'}
                        </p>
                        <div className="space-y-1.5">
                          {(vendor.locations.length > 0
                            ? vendor.locations.slice(0, 3)
                            : [
                                {
                                  id: 'main',
                                  name: vendor.address,
                                  nameAr: vendor.addressAr,
                                  address: vendor.address,
                                  addressAr: vendor.addressAr,
                                  distanceKm: vendor.distanceKm,
                                  hours: vendor.openUntil,
                                },
                              ]
                          ).map((loc) => {
                            const locLabel = isAr ? loc.nameAr : loc.name;
                            const isPicked = vendorOfferBookingModal.branchName === locLabel;
                            return (
                              <button
                                key={loc.id}
                                type="button"
                                onClick={() =>
                                  setVendorOfferBookingModal((prev) =>
                                    prev ? { ...prev, branchName: locLabel } : null
                                  )
                                }
                                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-[11px] font-bold transition ${
                                  isPicked
                                    ? isDark
                                      ? 'border-sky-400/50 bg-sky-400/15 text-sky-300'
                                      : 'border-[#154894] bg-[#154894]/12 text-[#154894]'
                                    : isDark
                                      ? 'border-white/12 bg-white/5 text-slate-200'
                                      : 'border-slate-200 bg-white text-[#082B6B]'
                                }`}
                              >
                                <span
                                  className={`truncate ${
                                    isPicked && isDark ? 'text-sky-300' : ''
                                  }`}
                                >
                                  {locLabel}
                                </span>
                                {isPicked ? (
                                  <Check
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      isDark ? 'text-sky-300' : 'text-[#154894]'
                                    }`}
                                  />
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Quantity / Guests Stepper */}
                    <div
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 ${
                        isDark
                          ? 'border-white/12 bg-white/[0.04]'
                          : 'border-slate-200/80 bg-[#F8FAFC]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold ${
                          isDark ? 'text-slate-200' : 'text-[#082B6B]'
                        }`}
                      >
                        {vendorOfferBookingModal.actionType === 'book'
                          ? isAr
                            ? 'عدد الأشخاص'
                            : 'Guests'
                          : isAr
                            ? 'الكمية'
                            : 'Quantity'}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setVendorOfferBookingModal((prev) =>
                              prev ? { ...prev, quantity: Math.max(1, prev.quantity - 1) } : null
                            )
                          }
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            isDark
                              ? 'border-white/15 bg-white/10 text-white'
                              : 'border-slate-200 bg-slate-50 text-[#082B6B]'
                          }`}
                          aria-label={isAr ? 'تقليل' : 'Decrease'}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-num w-5 text-center text-[12.5px] font-extrabold">
                          {vendorOfferBookingModal.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setVendorOfferBookingModal((prev) =>
                              prev ? { ...prev, quantity: Math.min(10, prev.quantity + 1) } : null
                            )
                          }
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            isDark
                              ? 'border-white/15 bg-white/10 text-white'
                              : 'border-slate-200 bg-slate-50 text-[#082B6B]'
                          }`}
                          aria-label={isAr ? 'زيادة' : 'Increase'}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setVendorOfferBookingModal((prev) =>
                          prev ? { ...prev, confirmed: true } : null
                        );
                        showToast(
                          vendorOfferBookingModal.actionType === 'book'
                            ? isAr
                              ? 'تم تأكيد حجزك بنجاح!'
                              : 'Booking confirmed!'
                            : isAr
                              ? 'تم تأكيد طلبك بنجاح!'
                              : 'Order confirmed!'
                        );
                      }}
                      className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.28)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {vendorOfferBookingModal.actionType === 'book'
                          ? isAr
                            ? 'تأكيد الحجز'
                            : 'Confirm Booking'
                          : isAr
                            ? 'تأكيد الشراء'
                            : 'Confirm Purchase'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {renderBottomNav()}
        </div>
      );
    }

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}
        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Top Bar (Exact Reference Style) */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 pb-1.5">
          <button
            type="button"
            onClick={() => {
              setCatalogCollection('all');
              onNavigate('home');
            }}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
              isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-white bg-white text-[#082B6B] shadow-[0_3px_12px_rgba(15,23,42,0.08)] hover:bg-slate-50'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" strokeWidth={2.3} />
          </button>

          <div className="min-w-0 text-center">
            <h1
              className={`truncate text-[17.5px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {activeCollectionMeta
                ? activeCollectionMeta.label
                : isAr
                  ? 'الفئات'
                  : 'Categories'}
            </h1>
          </div>

          <div className="flex shrink-0 items-center justify-end">
            {showInlineOffersFeed || isSplitCategoryMode ? (
              <button
                type="button"
                onClick={() => setCatalogView((v) => (v === 'cards' ? 'list' : 'cards'))}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'border-white bg-white text-[#0F172A] shadow-[0_3px_12px_rgba(15,23,42,0.08)] hover:text-[#082B6B]'
                }`}
                aria-label={
                  catalogView === 'cards'
                    ? isAr
                      ? 'التبديل إلى عرض القائمة'
                      : 'Switch to compact list view'
                    : isAr
                      ? 'التبديل إلى عرض البطاقات'
                      : 'Switch to card view'
                }
              >
                {catalogView === 'cards' ? (
                  <List className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <LayoutGrid className="h-4 w-4" strokeWidth={2} />
                )}
              </button>
            ) : (
              <span className="h-9 w-9" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Sticky Pill Search Bar */}
        <div className="relative z-10 px-4 pt-1.5 pb-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAiJoodSearch(searchQuery);
            }}
            className={`flex items-center gap-2 rounded-full border px-2 py-1.5 transition ${
              isDark
                ? 'border-white/15 bg-[#0D214A]/90'
                : 'border-white bg-white shadow-[0_6px_22px_rgba(15,23,42,0.07)]'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowAiFinder(true)}
              className="flex shrink-0 items-center justify-center pl-0.5 transition active:scale-95"
              aria-label={isAr ? 'مساعد جود الذكي' : 'AI JOOD Robo'}
            >
              <JoodRoboMascot size="xs" state={aiSearchLoading ? 'thinking' : 'idle'} className="h-8 w-8" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'أخبر جود بمزاجك اليوم' : 'Tell JOOD your MOOD'}
              className={`w-full bg-transparent text-[12px] font-medium focus:outline-none ${
                isDark
                  ? 'text-white placeholder:text-slate-400'
                  : 'text-slate-800 placeholder:text-slate-400'
              }`}
            />
            {searchQuery || aiSearchResult || aiSearchError ? (
              <button
                type="button"
                onClick={clearAiSearch}
                className={`rounded-full p-1 transition ${
                  isDark
                    ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                }`}
                aria-label={isAr ? 'مسح بحث الذكاء الاصطناعي' : 'Clear AI search'}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <button
              type="submit"
              disabled={aiSearchLoading}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#154894] px-3.5 py-2 text-[10.5px] font-bold text-white shadow-[0_4px_12px_rgba(21,72,148,0.28)] transition hover:bg-[#0F3A7A] active:scale-95 disabled:opacity-60"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>{aiSearchLoading ? (isAr ? 'جاري...' : 'Wait') : isAr ? 'اسأل' : 'Ask AI'}</span>
            </button>
          </form>
        </div>

        {/* Main Body: Animated transition between 4x3 Grid and Split Left-Rail Explorer */}
        <AnimatePresence mode="wait" initial={false}>
        {isSplitCategoryMode && activeCategoryMeta ? (
          <motion.div
            key="category-split-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 flex min-h-0 flex-1 overflow-hidden pt-1"
          >
            {/* Left Vertical Category Rail (Slides in smoothly from left) */}
            <motion.div
              initial={{ x: isAr ? 64 : -64, opacity: 0.2 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isAr ? 48 : -48, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.85 }}
              className={`no-scrollbar flex w-[78px] shrink-0 flex-col gap-1.5 overflow-y-auto px-1.5 pt-2 pb-6 ${
                isAr ? 'rounded-tl-[24px] border-l' : 'rounded-tr-[24px] border-r'
              } ${
                isDark
                  ? 'border-white/10 bg-[#08173A]/55 backdrop-blur-md'
                  : 'border-white/85 bg-white/68 backdrop-blur-md'
              }`}
            >
              {allCategoryNavItems.map((cat, idx) => {
                const active = categoryFilter === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    initial={{ x: isAr ? 16 : -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: Math.min(idx * 0.025, 0.22),
                      type: 'spring',
                      stiffness: 360,
                      damping: 26,
                    }}
                    onClick={() => {
                      if (cat.id === 'All') {
                        setCategoryFilter('All');
                        setSubCategoryFilter('All');
                        setSubSubCategoryFilter('All');
                        setShowCategoryOffersPane(false);
                        setSelectedVendor(null);
                      } else {
                        setCategoryFilter(cat.id);
                        setSubCategoryFilter('All');
                        setSubSubCategoryFilter('All');
                        setShowCategoryOffersPane(false);
                        setSelectedVendor(null);
                      }
                    }}
                    className={`relative flex w-full flex-col items-center justify-center gap-1.5 rounded-[16px] px-1 py-2.5 text-center transition active:scale-95 ${
                      active
                        ? ''
                        : isDark
                          ? 'hover:bg-white/10'
                          : 'hover:bg-white/55'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="categoryRailActiveCard"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="pointer-events-none absolute inset-0 rounded-[16px] bg-[#154894] shadow-[0_8px_20px_rgba(21,72,148,0.34)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">
                      <CategoryLineIconBox id={cat.id} active={active} isDark={isDark} size="rail" />
                    </span>
                    <span
                      className={`relative z-10 line-clamp-2 w-full text-center text-[8.8px] leading-[1.15] tracking-[-0.01em] ${
                        active
                          ? 'font-extrabold text-white'
                          : isDark
                            ? 'font-semibold text-slate-200'
                            : 'font-semibold text-[#1E293B]'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Right Pane: Solid Blue #154894 Banner + Grouped List / Inline Accordion / Offers */}
            <motion.div
              key={`right-pane-${activeCategoryMeta.id}`}
              initial={{ x: isAr ? -20 : 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28, delay: 0.04 }}
              className="no-scrollbar min-w-0 flex-1 space-y-3 overflow-y-auto px-3 pt-1.5 pb-6"
            >
              {/* Selected Category Hero Banner (Solid Blue #154894) */}
              <div className="relative overflow-hidden rounded-[22px] bg-[#154894] px-4 py-3.5 text-white shadow-[0_10px_24px_rgba(21,72,148,0.28)]">
                <div className="pointer-events-none absolute -top-2 -right-3 opacity-90 rtl:right-auto rtl:-left-3">
                  <CategoryBannerWatermark id={activeCategoryMeta.id} />
                </div>

                <div className="relative z-10 max-w-[82%]">
                  <h2 className="truncate text-[21px] leading-tight font-extrabold tracking-tight text-white">
                    {getCategoryShortLabel(
                      activeCategoryMeta.id,
                      activeCategoryMeta.label,
                      isAr
                    )}
                  </h2>
                  <p className="mt-0.5 text-[10.5px] font-medium text-white/90">
                    {activeTotalVendors}{' '}
                    {favoritesOnly
                      ? isAr
                        ? 'مفضلة'
                        : activeTotalVendors === 1
                          ? 'favorite offer'
                          : 'favorite offers'
                      : isAr
                        ? 'عرض'
                        : activeTotalVendors === 1
                          ? 'offer'
                          : 'offers'}
                  </p>
                </div>
              </div>

              {showCategoryOffersPane ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between px-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCategoryOffersPane(false);
                        if (subSubCategoryFilter !== 'All') {
                          setSubSubCategoryFilter('All');
                        } else if (
                          !(
                            activeSubCategoryMeta?.children &&
                            activeSubCategoryMeta.children.length > 0
                          )
                        ) {
                          setSubCategoryFilter('All');
                        }
                      }}
                      className={`inline-flex items-center gap-1 text-[10.5px] font-extrabold tracking-wide uppercase transition hover:opacity-80 ${
                        isDark ? 'text-sky-300' : 'text-[#154894]'
                      }`}
                    >
                      <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                      <span className="truncate">
                        {activeSubSubCategoryMeta
                          ? isAr
                            ? activeSubSubCategoryMeta.labelAr
                            : activeSubSubCategoryMeta.label
                          : activeSubCategoryMeta
                            ? isAr
                              ? activeSubCategoryMeta.labelAr
                              : activeSubCategoryMeta.label
                            : getCategoryShortLabel(
                                activeCategoryMeta.id,
                                activeCategoryMeta.label,
                                isAr
                              )}
                      </span>
                    </button>
                    <span
                      className={`text-[10px] font-semibold ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {filtered.length} {isAr ? 'عرض' : filtered.length === 1 ? 'offer' : 'offers'}
                    </span>
                  </div>

                  {filtered.length === 0 ? (
                    <div
                      className={`rounded-[20px] border p-5 text-center ${
                        isDark
                          ? `${glassCardClass} text-slate-200`
                          : 'border-white bg-white text-slate-600 shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
                      }`}
                    >
                      <p
                        className={`text-xs font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'لا توجد عروض مطابقة' : 'No offers available here yet'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowCategoryOffersPane(false)}
                        className="mt-2.5 inline-flex items-center rounded-full bg-[#154894] px-4 py-1.5 text-[10.5px] font-bold text-white"
                      >
                        {isAr ? 'رجوع' : 'Back to Categories'}
                      </button>
                    </div>
                  ) : (
                    filtered.map((rawOffer) => renderExistingOfferCard(rawOffer))
                  )}
                </div>
              ) : favoritesOnly && visibleSubcategories.length === 0 ? (
                <div
                  className={`rounded-[20px] border p-5 text-center ${
                    isDark
                      ? `${glassCardClass} text-slate-200`
                      : 'border-white bg-white text-slate-600 shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
                  }`}
                >
                  <div
                    className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                      isDark ? 'bg-[#9E1F63]/25 text-pink-300' : 'bg-[#FDF0F6] text-[#9E1F63]'
                    }`}
                  >
                    <Heart className="h-5 w-5" />
                  </div>
                  <p
                    className={`mt-2.5 text-xs font-extrabold ${
                      isDark ? 'text-white' : 'text-[#082B6B]'
                    }`}
                  >
                    {isAr
                      ? `لا توجد عروض مفضلة في ${getCategoryShortLabel(activeCategoryMeta.id, activeCategoryMeta.label, true)}`
                      : `No favorite offers in ${getCategoryShortLabel(activeCategoryMeta.id, activeCategoryMeta.label, false)} yet`}
                  </p>
                  <p className={`mt-1 text-[10.5px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                    {isAr
                      ? 'اضغط على أيقونة القلب بجانب أي عرض لإضافته إلى مفضلتك.'
                      : 'Tap the heart on any vendor to save it here.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFavoritesOnly(false)}
                    className="mt-3 inline-flex items-center rounded-full bg-[#154894] px-4 py-1.5 text-[10.5px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A]"
                  >
                    {isAr ? 'عرض جميع العروض' : 'Show All Offers'}
                  </button>
                </div>
              ) : catalogView === 'cards' ? (
                <div className="space-y-2.5">
                  {activeHasTypes ? (
                    <div className="flex items-center justify-end px-0.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <Layers className={`h-3 w-3 ${isDark ? 'text-pink-400' : 'text-[#9E1F63]'}`} />
                        <span>{isAr ? 'يحتوي على أنواع' : 'has types'}</span>
                      </span>
                    </div>
                  ) : null}

                  {/* 2-Column Subcategory Tile Grid (Cards/Grid View) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {visibleSubcategories.map((sub) => {
                      const typeCount = sub.children?.length ?? 0;
                      const isExpanded = subCategoryFilter === sub.id;
                      return (
                        <button
                          key={`grid-sub-${sub.id}`}
                          type="button"
                          onClick={() => {
                            setSubCategoryFilter(isExpanded ? 'All' : sub.id);
                            setSubSubCategoryFilter('All');
                            setShowCategoryOffersPane(false);
                            setSelectedVendor(null);
                          }}
                          aria-expanded={isExpanded}
                          className={`flex min-h-[82px] w-full flex-col justify-between rounded-[18px] border p-3 transition active:scale-[0.98] ${
                            isAr ? 'text-right' : 'text-left'
                          } ${
                            isExpanded
                              ? 'border-[#154894] bg-[#154894] text-white shadow-[0_8px_20px_rgba(21,72,148,0.3)]'
                              : isDark
                                ? 'border-white/12 bg-[#0D214A]/90 text-white hover:border-sky-400/35 hover:bg-[#122B5E]'
                                : 'border-white bg-white text-[#082B6B] shadow-[0_4px_14px_rgba(15,23,42,0.06)] hover:border-[#DCE6F5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1.5">
                            <p className="line-clamp-2 text-[11.5px] leading-[1.2] font-extrabold tracking-tight">
                              {isAr ? sub.labelAr : sub.label}
                            </p>
                            {isExpanded ? (
                              <ChevronDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/90" />
                            ) : (
                              <ChevronRight
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 rtl:rotate-180 ${
                                  isDark ? 'text-slate-400' : 'text-slate-400'
                                }`}
                              />
                            )}
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-1">
                            <span
                              className={`text-[10px] font-semibold ${
                                isExpanded
                                  ? 'text-white/85'
                                  : isDark
                                    ? 'text-slate-400'
                                    : 'text-slate-500'
                              }`}
                            >
                              {sub.count} {isAr ? 'عرض' : sub.count === 1 ? 'offer' : 'offers'}
                            </span>
                            {typeCount > 0 ? (
                              <span
                                className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                                  isExpanded
                                    ? 'bg-white/20 text-white'
                                    : isDark
                                      ? 'bg-[#9E1F63]/28 text-pink-200'
                                      : 'bg-[#F8E2EE] text-[#9E1F63]'
                                }`}
                              >
                                <Layers className="h-2.5 w-2.5" />
                                <span>{typeCount}</span>
                              </span>
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Expanded Subcategory Vendors as 2-Column Logo-Showcase Cards */}
                  {(() => {
                    const expandedSub = visibleSubcategories.find((s) => s.id === subCategoryFilter);
                    if (!expandedSub) return null;
                    const hasChildren = Boolean(expandedSub.children && expandedSub.children.length > 0);
                    return (
                      <div
                        className={`space-y-2.5 rounded-[20px] border p-3 ${
                          isDark
                            ? 'border-white/12 bg-[#0A1B3E]/85'
                            : 'border-[#DCE6F5] bg-[#F5F9FF]'
                        }`}
                      >
                        <div className="flex items-center justify-between px-0.5">
                          <p
                            className={`text-[11.5px] font-extrabold ${
                              isDark ? 'text-sky-300' : 'text-[#154894]'
                            }`}
                          >
                            {isAr ? expandedSub.labelAr : expandedSub.label}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSubCategoryFilter('All');
                              setSubSubCategoryFilter('All');
                            }}
                            className={`text-[10px] font-bold ${
                              isDark ? 'text-slate-300 hover:text-white' : 'text-slate-500 hover:text-[#154894]'
                            }`}
                          >
                            {isAr ? 'إغلاق' : 'Close'}
                          </button>
                        </div>

                        {hasChildren ? (
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap gap-1.5">
                              {expandedSub.children!.map((child) => {
                                const childActive = subSubCategoryFilter === child.id;
                                return (
                                  <button
                                    key={`chip-${child.id}`}
                                    type="button"
                                    onClick={() =>
                                      setSubSubCategoryFilter(childActive ? 'All' : child.id)
                                    }
                                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-bold transition ${
                                      childActive
                                        ? 'bg-[#154894] text-white shadow-xs'
                                        : isDark
                                          ? 'border border-white/15 bg-[#0D214A] text-slate-200 hover:bg-[#143066]'
                                          : 'border border-slate-200 bg-white text-[#082B6B] hover:border-[#154894]/40'
                                    }`}
                                  >
                                    <span>{isAr ? child.labelAr : child.label}</span>
                                    <span className="opacity-70">{child.count}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {(() => {
                              const activeChild = expandedSub.children!.find(
                                (c) => c.id === subSubCategoryFilter
                              );
                              if (!activeChild) {
                                return (
                                  <p
                                    className={`py-2 text-center text-[10.5px] font-medium ${
                                      isDark ? 'text-slate-400' : 'text-slate-500'
                                    }`}
                                  >
                                    {isAr
                                      ? 'اختر نوعاً لعرض البطاقات'
                                      : 'Select a type above to view vendor cards'}
                                  </p>
                                );
                              }
                              const childVendors = getFilteredSubVendors(activeChild.id);
                              return (
                                <div className="grid grid-cols-2 gap-2.5">
                                  {childVendors.map((vendor) =>
                                    renderLogoShowcaseVendorCard(vendor, {
                                      subLabel: isAr ? activeChild.labelAr : activeChild.label,
                                      fromScreen: 'offers',
                                      layoutMode: 'grid',
                                    })
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-2.5">
                            {getFilteredSubVendors(expandedSub.id).map((vendor) =>
                              renderLogoShowcaseVendorCard(vendor, {
                                subLabel: isAr ? expandedSub.labelAr : expandedSub.label,
                                fromScreen: 'offers',
                                layoutMode: 'grid',
                              })
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <div className="space-y-2">
                  {activeHasTypes ? (
                    <div className="flex items-center justify-end px-0.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <Layers className={`h-3 w-3 ${isDark ? 'text-pink-400' : 'text-[#9E1F63]'}`} />
                        <span>{isAr ? 'يحتوي على أنواع' : 'has types'}</span>
                      </span>
                    </div>
                  ) : null}

                  {/* Single White Grouped List Card with Inline Accordion Expansion */}
                  <div
                    className={`divide-y overflow-hidden rounded-[20px] border ${
                      isDark
                        ? 'divide-white/10 border-white/12 bg-[#0D214A]/90'
                        : 'divide-slate-100 border-white bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    {visibleSubcategories.map((sub) => {
                      const typeCount = sub.children?.length ?? 0;
                      const isExpanded = subCategoryFilter === sub.id;
                      const directSubVendors =
                        isExpanded && typeCount === 0 ? getFilteredSubVendors(sub.id) : [];

                      const renderVendorRow = (
                        vendor: SubCategoryVendor,
                        subSubLabel?: string
                      ) => {
                        const vendorFavKey = getVendorFavoriteKey(vendor);
                        const isFav = favoriteIds.includes(vendorFavKey);
                        const formattedDist = Number.isInteger(vendor.distanceKm)
                          ? `${vendor.distanceKm} km`
                          : `${vendor.distanceKm.toFixed(1)} km`;
                        const openVendor = () => {
                          setVendorHeroSlide(0);
                          setShowVendorLocations(false);
                          setShowVendorInfoPanel(false);
                          setSelectedVendor({
                            vendor,
                            subLabel: isAr ? sub.labelAr : sub.label,
                            subSubLabel,
                          });
                        };
                        return (
                          <div
                            key={vendor.id}
                            role="button"
                            tabIndex={0}
                            onClick={openVendor}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openVendor();
                              }
                            }}
                            className={`cursor-pointer px-2.5 py-2.5 transition active:scale-[0.99] ${
                              isDark ? 'hover:bg-white/[0.05]' : 'hover:bg-[#F5F9FF]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {/* Circular White Vendor Logo */}
                              <div
                                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
                                  vendor.logoTileBg
                                    ? 'border-transparent p-0'
                                    : 'border-slate-100 bg-white p-1'
                                } shadow-[0_2px_8px_rgba(15,23,42,0.08)]`}
                                style={
                                  vendor.logoTileBg
                                    ? { backgroundColor: vendor.logoTileBg }
                                    : undefined
                                }
                              >
                                {vendor.logoImage ? (
                                  <img
                                    src={vendor.logoImage}
                                    alt={isAr ? vendor.nameAr : vendor.name}
                                    className={`h-full w-full ${
                                      vendor.logoTileBg ? 'object-cover' : 'object-contain'
                                    }`}
                                  />
                                ) : (
                                  <span
                                    className="flex h-full w-full items-center justify-center rounded-full text-white"
                                    style={{
                                      backgroundColor: vendor.badgeColor,
                                    }}
                                  >
                                    {renderBrandEmblem(
                                      vendor.offerId,
                                      vendor.initials,
                                      'h-4 w-4'
                                    )}
                                  </span>
                                )}
                              </div>

                              {/* Vendor Details */}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-1.5">
                                  <p
                                    className={`line-clamp-2 text-[11px] leading-[1.22] font-extrabold ${
                                      isDark ? 'text-white' : 'text-[#082B6B]'
                                    }`}
                                  >
                                    {isAr ? vendor.nameAr : vendor.name}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleFavorite(vendorFavKey);
                                    }}
                                    aria-label={isAr ? 'إضافة إلى المفضلة' : 'Toggle favorite'}
                                    className="shrink-0 p-0.5 transition active:scale-90"
                                  >
                                    <Heart
                                      className={`h-3.5 w-3.5 ${
                                        isFav
                                          ? 'fill-[#9E1F63] text-[#9E1F63]'
                                          : isDark
                                            ? 'text-slate-400'
                                            : 'text-[#0D9488]'
                                      }`}
                                      strokeWidth={2}
                                    />
                                  </button>
                                </div>

                                <p
                                  className={`mt-0.5 truncate text-[9.5px] font-medium ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                  }`}
                                >
                                  {isAr ? vendor.addressAr : vendor.address}
                                </p>

                                {/* Nearest Distance + Rating + Trending */}
                                <div
                                  className={`mt-1 flex items-center justify-between gap-1.5 text-[9.5px] font-semibold ${
                                    isDark ? 'text-slate-300' : 'text-slate-700'
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                    <span className="inline-flex items-center gap-0.5">
                                      <MapPin
                                        className={`h-2.5 w-2.5 ${
                                          isDark ? 'text-sky-300' : 'text-[#154894]'
                                        }`}
                                      />
                                      <span className="font-mono-num">{formattedDist}</span>
                                    </span>
                                    <span className="opacity-40">•</span>
                                    <span className="inline-flex items-center gap-0.5">
                                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                                      <span className="font-mono-num">
                                        {vendor.rating.toFixed(1)} ({vendor.ratingCount})
                                      </span>
                                    </span>
                                    {vendor.trending ? (
                                      <>
                                        <span className="opacity-40">•</span>
                                        <TrendingUp
                                          className={`h-2.5 w-2.5 ${
                                            isDark ? 'text-sky-300' : 'text-[#154894]'
                                          }`}
                                        />
                                      </>
                                    ) : null}
                                  </div>
                                  <ChevronRight
                                    className={`h-3.5 w-3.5 shrink-0 rtl:rotate-180 ${
                                      isDark ? 'text-slate-400' : 'text-[#154894]/70'
                                    }`}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      };

                      return (
                        <div
                          key={sub.id}
                          className={
                            isExpanded
                              ? isDark
                                ? 'bg-white/[0.06]'
                                : 'bg-[#F3F6FB]'
                              : ''
                          }
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSubCategoryFilter(isExpanded ? 'All' : sub.id);
                              setSubSubCategoryFilter('All');
                              setShowCategoryOffersPane(false);
                              setSelectedVendor(null);
                            }}
                            aria-expanded={isExpanded}
                            className={`flex w-full items-center justify-between gap-2.5 px-3.5 py-3 transition active:scale-[0.99] ${
                              isAr ? 'text-right' : 'text-left'
                            } ${
                              isExpanded
                                ? ''
                                : isDark
                                  ? 'hover:bg-white/6'
                                  : 'hover:bg-[#F8FAFC]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p
                                className={`truncate text-[12.5px] font-extrabold tracking-tight ${
                                  isExpanded
                                    ? isDark
                                      ? 'text-sky-300'
                                      : 'text-[#154894]'
                                    : isDark
                                      ? 'text-white'
                                      : 'text-[#082B6B]'
                                }`}
                              >
                                {isAr ? sub.labelAr : sub.label}
                              </p>
                              <p
                                className={`mt-0.5 text-[10.5px] font-medium ${
                                  isDark ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                {sub.count} {isAr ? 'عرض' : sub.count === 1 ? 'offer' : 'offers'}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              {typeCount > 0 ? (
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    isDark
                                      ? 'bg-[#9E1F63]/28 text-pink-200'
                                      : 'bg-[#F8E2EE] text-[#9E1F63]'
                                  }`}
                                >
                                  <Layers className="h-2.5 w-2.5" />
                                  <span>{typeCount}</span>
                                </span>
                              ) : null}
                              {isExpanded ? (
                                <ChevronDown
                                  className={`h-4 w-4 shrink-0 ${
                                    isDark ? 'text-sky-300' : 'text-[#154894]'
                                  }`}
                                />
                              ) : (
                                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                              )}
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded ? (
                              <motion.div
                                key={`accordion-${sub.id}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                {sub.children && sub.children.length > 0 ? (
                                  <div className="space-y-2 px-3 pt-0.5 pb-3">
                                    {sub.children.map((subSub) => {
                                      const isSubSubExpanded = subSubCategoryFilter === subSub.id;
                                      const subSubVendors = isSubSubExpanded
                                        ? getFilteredSubVendors(subSub.id)
                                        : [];
                                      return (
                                        <div
                                          key={subSub.id}
                                          className={`overflow-hidden rounded-[14px] border transition ${
                                            isSubSubExpanded
                                              ? isDark
                                                ? 'border-sky-400/45 bg-[#0D214A]'
                                                : 'border-[#154894]/35 bg-white shadow-[0_6px_18px_rgba(21,72,148,0.1)]'
                                              : isDark
                                                ? 'border-white/10 bg-[#0D214A]'
                                                : 'border-white bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                                          }`}
                                        >
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSubCategoryFilter(sub.id);
                                              setSubSubCategoryFilter(
                                                isSubSubExpanded ? 'All' : subSub.id
                                              );
                                              setShowCategoryOffersPane(false);
                                              setSelectedVendor(null);
                                            }}
                                            aria-expanded={isSubSubExpanded}
                                            className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 transition active:scale-[0.99] ${
                                              isAr ? 'text-right' : 'text-left'
                                            } ${
                                              isSubSubExpanded
                                                ? isDark
                                                  ? 'bg-white/[0.04]'
                                                  : 'bg-[#F3F7FD]'
                                                : isDark
                                                  ? 'hover:bg-[#132C60]'
                                                  : 'hover:bg-[#F8FAFC]'
                                            }`}
                                          >
                                            <div className="min-w-0">
                                              <p
                                                className={`truncate text-[12px] font-extrabold tracking-tight ${
                                                  isSubSubExpanded
                                                    ? isDark
                                                      ? 'text-sky-300'
                                                      : 'text-[#154894]'
                                                    : isDark
                                                      ? 'text-white'
                                                      : 'text-[#082B6B]'
                                                }`}
                                              >
                                                {isAr ? subSub.labelAr : subSub.label}
                                              </p>
                                              <p
                                                className={`mt-0.5 text-[10px] font-medium ${
                                                  isDark ? 'text-slate-400' : 'text-slate-500'
                                                }`}
                                              >
                                                {subSub.count}{' '}
                                                {isAr
                                                  ? 'عرض'
                                                  : subSub.count === 1
                                                    ? 'offer'
                                                    : 'offers'}
                                              </p>
                                            </div>
                                            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#154894] px-2.5 py-1 text-[10px] font-bold text-white shadow-[0_3px_8px_rgba(21,72,148,0.22)]">
                                              <span>{isAr ? 'العروض' : 'Offers'}</span>
                                              {isSubSubExpanded ? (
                                                <ChevronDown className="h-3 w-3" />
                                              ) : (
                                                <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                                              )}
                                            </span>
                                          </button>

                                          <AnimatePresence initial={false}>
                                            {isSubSubExpanded ? (
                                              <motion.div
                                                key={`vendors-${subSub.id}`}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                                className="overflow-hidden"
                                              >
                                                <div
                                                  className={`divide-y border-t ${
                                                    isDark
                                                      ? 'divide-white/10 border-white/10'
                                                      : 'divide-slate-100 border-slate-100'
                                                  }`}
                                                >
                                                  {subSubVendors.map((vendor) =>
                                                    renderVendorRow(
                                                      vendor,
                                                      isAr ? subSub.labelAr : subSub.label
                                                    )
                                                  )}
                                                </div>
                                              </motion.div>
                                            ) : null}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <div className="px-3 pt-0.5 pb-3">
                                    <div
                                      className={`divide-y overflow-hidden rounded-[14px] border ${
                                        isDark
                                          ? 'divide-white/10 border-white/10 bg-[#0D214A]'
                                          : 'divide-slate-100 border-white bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                                      }`}
                                    >
                                      {directSubVendors.map((vendor) => renderVendorRow(vendor))}
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : (
        /* Full-Screen 3x4 Category Grid (or inline filtered/AI results when active) */
        <motion.div
          key="category-grid-view"
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, x: isAr ? 24 : -24, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className={`no-scrollbar relative z-10 min-h-0 flex-1 px-4 pt-1 pb-4 ${
            showInlineOffersFeed
              ? 'space-y-3.5 overflow-y-auto'
              : 'flex flex-col overflow-y-auto'
          }`}
        >
          {!showInlineOffersFeed ? (
            <div className="flex min-h-0 flex-1 flex-col gap-2.5">
              {/* Section Heading */}
              <div className="flex shrink-0 items-center justify-between px-0.5 pt-0.5">
                <p
                  className={`text-[10.5px] font-extrabold tracking-[0.06em] uppercase ${
                    isDark ? 'text-sky-300' : 'text-[#0B4EA2]'
                  }`}
                >
                  {isAr ? 'استكشف حسب الفئة' : 'EXPLORE BY CATEGORY'}
                </p>
              </div>

              {/* Full-Screen 3x4 Main Categories Grid (Single Clean Tile, Larger Unboxed Icon) */}
              <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-4 gap-2.5">
                {allCategoryNavItems.map((cat) => {
                  const active = categoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategoryFilter(cat.id);
                        setSubCategoryFilter('All');
                        setSubSubCategoryFilter('All');
                        setShowCategoryOffersPane(false);
                      }}
                      className={`group flex h-full min-h-[108px] w-full flex-col items-center justify-center gap-2.5 rounded-[22px] border px-2 py-3 text-center transition active:scale-[0.97] ${
                        active
                          ? 'border-[#154894] bg-[#154894] shadow-[0_10px_24px_rgba(21,72,148,0.34)]'
                          : isDark
                            ? 'border-white/15 bg-[#0D214A]/85 shadow-[0_6px_18px_rgba(2,6,23,0.35)] hover:border-sky-400/35 hover:bg-[#122B5E]'
                            : 'border-white/95 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.055)] hover:border-[#DCE6F5]'
                      }`}
                    >
                      <span className="transition-transform duration-200 group-hover:scale-105">
                        <CategoryLineIconBox id={cat.id} active={active} isDark={isDark} size="grid" />
                      </span>
                      <span
                        className={`line-clamp-2 w-full text-center text-[10.8px] leading-[1.2] tracking-[-0.01em] ${
                          active
                            ? 'font-extrabold text-white'
                            : isDark
                              ? 'font-bold text-slate-100'
                              : 'font-bold text-[#1E293B]'
                        }`}
                      >
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Inline Heading only when AI search, favorites filter, or collection view is active */}
          {showInlineOffersFeed && !aiSearchLoading ? (
            <div className="flex items-center justify-between px-0.5 pt-1">
              <h2
                className={`text-[15px] font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {offersListHeading}
              </h2>
              <button
                type="button"
                onClick={resetCatalogFilters}
                className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#C0006E] transition hover:opacity-80"
              >
                <span>{isAr ? 'الكل' : 'Categories'}</span>
                <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={2.4} />
              </button>
            </div>
          ) : null}

          {/* AI JOOD Live Loading State */}
          {aiSearchLoading ? (
            <div
              className={`rounded-[20px] border p-3.5 backdrop-blur-xl ${
                isDark
                  ? 'border-[#60A5FA]/35 bg-gradient-to-r from-[#0B4EA2]/30 via-[#9E1F63]/25 to-[#F57E25]/25'
                  : 'border-white/85 bg-gradient-to-r from-[#EFF5FF]/75 via-[#FDF2F8]/75 to-[#FFF7ED]/75 shadow-[0_10px_24px_rgba(11,78,162,0.08)]'
              }`}
            >
              <div className="flex items-center gap-3">
                <JoodRoboMascot size="sm" state="thinking" />
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[11.5px] font-bold ${
                      isDark ? 'text-white' : 'text-[#082B6B]'
                    }`}
                  >
                    {isAr
                      ? `جود الذكية تبحث لك عن "${searchQuery}"...`
                      : `AI JOOD is matching "${searchQuery}"...`}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <div
                      className={`h-2 w-4/5 animate-pulse rounded-full ${
                        isDark ? 'bg-white/15' : 'bg-[#0B4EA2]/15'
                      }`}
                    />
                    <div
                      className={`h-2 w-3/5 animate-pulse rounded-full ${
                        isDark ? 'bg-white/10' : 'bg-[#9E1F63]/15'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* AI JOOD Honest Error State */}
          {aiSearchError && !aiSearchLoading ? (
            <div
              className={`rounded-[20px] border p-3.5 backdrop-blur-xl ${
                isDark
                  ? 'border-rose-400/35 bg-rose-950/45 text-rose-100'
                  : 'border-rose-200/90 bg-rose-50/75 text-rose-900'
              }`}
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold">{aiSearchError}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10.5px] font-bold">
                    <button
                      type="button"
                      onClick={() => void runAiJoodSearch(searchQuery)}
                      className="text-[#F57E25] hover:underline"
                    >
                      {isAr ? 'إعادة المحاولة' : 'Retry'}
                    </button>
                    <button
                      type="button"
                      onClick={clearAiSearch}
                      className="opacity-75 hover:opacity-100 hover:underline"
                    >
                      {isAr ? 'إغلاق' : 'Dismiss'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* AI JOOD Insight Summary Card */}
          {aiSearchResult && !aiSearchLoading && !aiSearchError ? (
            <div
              className={`rounded-[20px] border p-3 backdrop-blur-xl ${
                isDark
                  ? 'border-[#60A5FA]/35 bg-gradient-to-r from-[#0B4EA2]/30 via-[#9E1F63]/25 to-[#F57E25]/25'
                  : 'border-white/85 bg-gradient-to-r from-[#EFF5FF]/75 via-[#FDF2F8]/75 to-[#FFF7ED]/75 shadow-[0_10px_24px_rgba(11,78,162,0.08)]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <JoodRoboMascot size="sm" state="happy" />
                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-extrabold tracking-wide uppercase ${
                        isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                      }`}
                    >
                      {aiSearchResult.source === 'demo'
                        ? isAr
                          ? 'جود الذكية · توصية المزاج'
                          : 'AI JOOD · Mood Match'
                        : isAr
                          ? 'تحليل جود الذكية'
                          : 'AI JOOD Match'}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] leading-snug font-medium ${
                        isDark ? 'text-slate-100' : 'text-slate-700'
                      }`}
                    >
                      {aiSearchResult.summary}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearAiSearch}
                  className="shrink-0 text-[10px] font-bold text-[#F57E25] hover:underline"
                >
                  {isAr ? 'مسح' : 'Clear'}
                </button>
              </div>
            </div>
          ) : null}

          {showInlineOffersFeed && !aiSearchLoading && filtered.length === 0 ? (
            <div
              className={`mt-2 rounded-[22px] border p-6 text-center ${glassCardClass} ${
                isDark ? 'text-slate-200' : 'text-slate-600'
              }`}
            >
              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                  isDark ? 'bg-white/10 text-[#60A5FA]' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                }`}
              >
                {catalogCollection === 'saved' ? (
                  <Bookmark className="h-5 w-5" />
                ) : favoritesOnly ? (
                  <Heart className="h-5 w-5 text-[#9E1F63]" />
                ) : (
                  <Sparkles className="h-5 w-5 text-[#F57E25]" />
                )}
              </div>
              <p
                className={`mt-2.5 text-xs font-extrabold ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {isAr ? 'لا توجد عروض مطابقة' : 'No matching privileges found'}
              </p>
              <p className={`mt-1 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? 'جرب صياغة سؤال جديد لجود الذكية أو إعادة ضبط التصفية لعرض جميع المزايا.'
                  : 'Try another AI JOOD prompt or reset your filters to explore all privileges.'}
              </p>
              <button
                type="button"
                onClick={resetCatalogFilters}
                className="mt-3.5 inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#154894] px-4 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A]"
              >
                {isAr ? 'عرض جميع العروض' : 'Reset All Filters'}
              </button>
            </div>
          ) : showInlineOffersFeed && !aiSearchLoading && catalogView === 'cards' ? (
            filtered.map((rawOffer) => renderExistingOfferCard(rawOffer))
          ) : showInlineOffersFeed && !aiSearchLoading ? (
            filtered.map((rawOffer) => {
              const offer = getLocalizedOffer(rawOffer, appLanguage);
              const isFav = favoriteIds.includes(offer.id);
              const aiReason = aiReasonMap.get(offer.id);
              const ratingStats = getOfferRatingStats(offer);
              return (
                <div
                  key={offer.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenOffer(offer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(offer.id);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl border p-2.5 transition active:scale-[0.99] ${glassCardClass} ${
                    isAr ? 'text-right' : 'text-left'
                  } ${
                    isDark
                      ? 'text-white hover:border-white/25'
                      : 'text-slate-900 hover:border-[#0B4EA2]/35'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      {renderOfferMedia(offer, 'h-full w-full object-cover')}
                      <span
                        className="absolute bottom-1 left-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white text-[8px] font-extrabold text-white shadow-xs"
                        style={{ backgroundColor: offer.badgeColor }}
                      >
                        {renderBrandEmblem(offer.id, offer.initials, "h-2.5 w-2.5")}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p
                          className={`truncate text-[13px] font-bold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {offer.brand}
                        </p>
                        <span
                          className={`inline-flex shrink-0 items-center gap-0.5 text-[10px] font-extrabold ${
                            isDark ? 'text-amber-300' : 'text-amber-600'
                          }`}
                        >
                          <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                          <span className="font-mono-num">{ratingStats.avg.toFixed(1)}</span>
                        </span>
                      </div>
                      <p
                        className={`truncate text-[11px] font-medium ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {offer.headline} ·{' '}
                        {getLocalizedBranches(rawOffer, appLanguage)[0]?.name || offer.location}
                      </p>
                      {aiReason ? (
                        <p
                          className={`mt-0.5 flex items-center gap-1 truncate text-[10px] font-bold ${
                            isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                          }`}
                        >
                          <Sparkles className="h-2.5 w-2.5 shrink-0 text-[#F57E25]" />
                          <span className="truncate">{aiReason}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(offer.id);
                      }}
                      className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                        isFav
                          ? 'text-[#9E1F63]'
                          : isDark
                            ? 'text-slate-400 hover:text-white'
                            : 'text-slate-400 hover:text-[#9E1F63]'
                      }`}
                      aria-label={isAr ? 'تبديل المفضلة' : 'Toggle favorite'}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-[#9E1F63]' : ''}`} />
                    </button>
                    <ChevronRight className="h-4 w-4 text-slate-400 rtl:rotate-180" />
                  </div>
                </div>
              );
            })
          ) : null}
        </motion.div>
        )}
        </AnimatePresence>

        {renderBottomNav()}
      </div>
    );
  };

  const renderFavorites = () => {
    const favoriteEntries = getFavoriteVendorCards(favoriteIds, OFFERS_DATA, isAr);

    const categoryCounts = new Map<string, number>();
    for (const entry of favoriteEntries) {
      categoryCounts.set(
        entry.mainCategoryId,
        (categoryCounts.get(entry.mainCategoryId) ?? 0) + 1
      );
    }

    const activeCategoryObj = orderedMainCategories.find(
      (c) => c.id === favoritesCategoryFilter
    );

    const visibleEntries =
      favoritesCategoryFilter === 'All'
        ? favoriteEntries
        : favoriteEntries.filter((e) => e.mainCategoryId === favoritesCategoryFilter);

    const groupedCategories = orderedMainCategories
      .map((cat) => ({
        category: cat,
        shortLabel: getCategoryShortLabel(cat.id, cat.label, isAr),
        items: favoriteEntries.filter((e) => e.mainCategoryId === cat.id),
      }))
      .filter((group) => group.items.length > 0);

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-35'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`fd-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Top Bar with Back, Title & Notification Bell */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-1.5">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>

          <h1
            className={`text-[16.5px] font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#082B6B]'
            }`}
          >
            {isAr ? 'المفضلة' : 'Favorites'}
          </h1>

          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'الإشعارات' : 'Notifications'}
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadAlertsCount > 0 ? (
              <span
                className={`font-mono-num absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F57E25] px-1 text-[9.5px] leading-none font-extrabold text-white shadow-sm ring-2 rtl:-left-1 rtl:right-auto ${
                  isDark ? 'ring-[#08173A]' : 'ring-white/90'
                }`}
              >
                {unreadAlertsCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Split Layout: Main Category Side Navigation (left) + Downward 2-Column Grouped Cards (right) */}
        <div className="relative z-10 flex min-h-0 flex-1 overflow-hidden pt-1">
          {/* Left Vertical Main Category Side Navigation Rail */}
          <div
            className={`no-scrollbar flex w-[78px] shrink-0 flex-col gap-1.5 overflow-y-auto px-1.5 pt-2 pb-6 ${
              isAr ? 'rounded-tl-[24px] border-l' : 'rounded-tr-[24px] border-r'
            } ${
              isDark
                ? 'border-white/10 bg-[#08173A]/55 backdrop-blur-md'
                : 'border-white/85 bg-white/68 backdrop-blur-md'
            }`}
          >
            {allCategoryNavItems.map((cat) => {
              const active = favoritesCategoryFilter === cat.id;
              const catCount =
                cat.id === 'All'
                  ? favoriteEntries.length
                  : categoryCounts.get(cat.id) ?? 0;
              const isEmptyCat = cat.id !== 'All' && catCount === 0;

              return (
                <button
                  key={`fav-rail-${cat.id}`}
                  type="button"
                  onClick={() => setFavoritesCategoryFilter(cat.id)}
                  className={`relative flex w-full flex-col items-center justify-center gap-1.5 rounded-[16px] px-1 py-2.5 text-center transition active:scale-95 ${
                    active
                      ? ''
                      : isEmptyCat
                        ? isDark
                          ? 'opacity-55 hover:bg-white/10 hover:opacity-90'
                          : 'opacity-55 hover:bg-white/50 hover:opacity-90'
                        : isDark
                          ? 'hover:bg-white/10'
                          : 'hover:bg-white/55'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="favoritesRailActiveCard"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-[16px] bg-[#154894] shadow-[0_8px_20px_rgba(21,72,148,0.34)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">
                    <CategoryLineIconBox id={cat.id} active={active} isDark={isDark} size="rail" />
                    {catCount > 0 ? (
                      <span
                        className={`font-mono-num absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[8.5px] leading-none font-extrabold ring-1.5 ${
                          active
                            ? 'bg-[#F57E25] text-white ring-[#154894]'
                            : isDark
                              ? 'bg-[#154894] text-white ring-[#08173A]'
                              : 'bg-[#154894] text-white ring-white'
                        }`}
                      >
                        {catCount}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`relative z-10 line-clamp-2 w-full text-center text-[8.8px] leading-[1.15] tracking-[-0.01em] ${
                      active
                        ? 'font-extrabold text-white'
                        : isDark
                          ? 'font-semibold text-slate-200'
                          : 'font-semibold text-[#1E293B]'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Pane: Solid Blue Category Hero Banner + Downward 2-Column Grouped Cards */}
          <div className="no-scrollbar min-w-0 flex-1 space-y-3.5 overflow-y-auto px-3 pt-1.5 pb-6">
            {/* Solid Blue #154894 Hero Banner */}
            <div className="relative overflow-hidden rounded-[22px] bg-[#154894] px-4 py-3 text-white shadow-[0_10px_24px_rgba(21,72,148,0.28)]">
              <div className="pointer-events-none absolute -top-2 -right-3 opacity-90 rtl:right-auto rtl:-left-3">
                <CategoryBannerWatermark id={favoritesCategoryFilter} />
              </div>

              <div className="relative z-10 max-w-[85%]">
                <h2 className="truncate text-[18.5px] leading-tight font-extrabold tracking-tight text-white">
                  {activeCategoryObj
                    ? getCategoryShortLabel(
                        activeCategoryObj.id,
                        activeCategoryObj.label,
                        isAr
                      )
                    : isAr
                      ? 'كل المفضلة'
                      : 'All Favorites'}
                </h2>
                <p className="mt-0.5 text-[10px] font-medium text-white/90 tabular-nums">
                  {favoritesCategoryFilter === 'All'
                    ? isAr
                      ? `${visibleEntries.length} مفضلة في ${groupedCategories.length} فئات`
                      : `${visibleEntries.length} saved across ${groupedCategories.length} categories`
                    : isAr
                      ? `${visibleEntries.length} ${visibleEntries.length === 1 ? 'عرض مفضل' : 'عروض مفضلة'}`
                      : `${visibleEntries.length} ${visibleEntries.length === 1 ? 'favorite offer' : 'favorite offers'}`}
                </p>
              </div>
            </div>

            {favoriteEntries.length === 0 ? (
              <div
                className={`rounded-[22px] border p-6 text-center ${
                  isDark
                    ? glassCardClass
                    : 'border-white bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
                }`}
              >
                <div
                  className={`mx-auto flex h-11 w-11 items-center justify-center rounded-2xl ${
                    isDark
                      ? 'bg-[#9E1F63]/25 text-[#F472B6]'
                      : 'bg-[#FDF2F8] text-[#9E1F63]'
                  }`}
                >
                  <Heart className="h-5 w-5" />
                </div>
                <p
                  className={`mt-2.5 text-xs font-extrabold ${
                    isDark ? 'text-white' : 'text-[#082B6B]'
                  }`}
                >
                  {isAr ? 'لا توجد عروض مفضلة بعد' : 'No favorite offers yet'}
                </p>
                <p
                  className={`mt-1 text-[10.5px] leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {isAr
                    ? 'اضغط على أيقونة القلب في أي متجر لإضافته هنا.'
                    : 'Tap the heart on any vendor card to keep your favorites organized here.'}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('offers')}
                  className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-[#154894] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-95"
                >
                  <span>{isAr ? 'استكشاف الفئات' : 'Explore Categories'}</span>
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            ) : favoritesCategoryFilter === 'All' ? (
              <div className="space-y-4">
                {groupedCategories.map((group) => (
                  <section key={`fav-group-${group.category.id}`}>
                    {/* Main Category Group Header */}
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setFavoritesCategoryFilter(group.category.id)}
                        className="group flex min-w-0 items-center gap-1.5 text-left rtl:text-right"
                      >
                        <span
                          className={`truncate text-[12px] font-extrabold tracking-tight transition group-hover:text-[#154894] ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {group.shortLabel}
                        </span>
                        <span
                          className={`font-mono-num shrink-0 text-[10px] font-semibold tabular-nums ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          · {group.items.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFavoritesCategoryFilter(group.category.id)}
                        className={`inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold transition hover:underline ${
                          isDark ? 'text-sky-300' : 'text-[#154894]'
                        }`}
                      >
                        <span>{isAr ? 'تصفية' : 'View'}</span>
                        <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                      </button>
                    </div>

                    {/* 2-Column Downward Scrolling Grid matching Home Vendor Card */}
                    <div className="grid grid-cols-2 gap-2">
                      {group.items.map((entry) =>
                        renderLogoShowcaseVendorCard(entry.vendor, {
                          subLabel: group.shortLabel,
                          fromScreen: 'favorites',
                          layoutMode: 'grid',
                          favKey: entry.favKey,
                        })
                      )}
                    </div>
                  </section>
                ))}
              </div>
            ) : visibleEntries.length === 0 ? (
              <div
                className={`rounded-[22px] border p-5 text-center ${
                  isDark
                    ? glassCardClass
                    : 'border-white bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
                }`}
              >
                <p
                  className={`text-xs font-extrabold ${
                    isDark ? 'text-white' : 'text-[#082B6B]'
                  }`}
                >
                  {isAr
                    ? 'لا توجد مفضلات في هذه الفئة'
                    : `No favorites in ${activeCategoryObj ? getCategoryShortLabel(activeCategoryObj.id, activeCategoryObj.label, isAr) : favoritesCategoryFilter}`}
                </p>
                <p
                  className={`mt-1 text-[10.5px] leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {isAr
                    ? 'تصفح متاجر هذه الفئة وأضفها إلى مفضلتك.'
                    : 'Browse vendors in this category and tap the heart to add them here.'}
                </p>
                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter(favoritesCategoryFilter);
                      setSubCategoryFilter('All');
                      setSubSubCategoryFilter('All');
                      setSelectedVendor(null);
                      onNavigate('offers');
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#154894] px-3.5 py-1.5 text-[10.5px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
                  >
                    <span>
                      {isAr
                        ? 'تصفح الفئة'
                        : `Browse ${activeCategoryObj ? getCategoryShortLabel(activeCategoryObj.id, activeCategoryObj.label, isAr) : 'Category'}`}
                    </span>
                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFavoritesCategoryFilter('All')}
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[10.5px] font-bold transition ${
                      isDark
                        ? 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15'
                        : 'border-[#DCE6F5] bg-[#F8FAFC] text-[#154894] hover:bg-[#EEF3FB]'
                    }`}
                  >
                    {isAr ? 'عرض الكل' : 'All Favorites'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {visibleEntries.map((entry) =>
                  renderLogoShowcaseVendorCard(entry.vendor, {
                    subLabel: activeCategoryObj
                      ? getCategoryShortLabel(
                          activeCategoryObj.id,
                          activeCategoryObj.label,
                          isAr
                        )
                      : isAr
                        ? 'المفضلة'
                        : 'Favorites',
                    fromScreen: 'favorites',
                    layoutMode: 'grid',
                    favKey: entry.favKey,
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderAlerts = () => {
    const visibleAlerts =
      alertsFilter === 'unread' ? alerts.filter((a) => a.unread) : alerts;

    const handleAlertClick = (alert: AlertItem) => {
      setAlerts((prev) =>
        prev.map((a) => (a.id === alert.id ? { ...a, unread: false } : a))
      );
      if (alert.offerId) {
        handleOpenOffer(alert.offerId);
      } else if (alert.category === 'family') {
        if (isPrimeMember) {
          setConfirmRemoveFamilyId(null);
          setExpandedFamilyId(null);
          setFamilyGroupFilter('all');
          onNavigate('family');
        } else {
          onNavigate('profile');
        }
      } else {
        onNavigate('digital-card');
      }
    };

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-35'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`ad-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Clean Top Bar matching Profile & Offers */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>
          <h1
            className={`text-sm font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#082B6B]'
            }`}
          >
            {isAr ? 'التنبيهات' : 'Alerts'}
          </h1>
          <button
            type="button"
            disabled={unreadAlertsCount === 0}
            onClick={() => {
              setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
              showToast(isAr ? 'تم تحديد الكل كمقروء' : 'All alerts marked read');
            }}
            className={`min-h-[36px] px-1 text-[11px] font-bold transition ${
              unreadAlertsCount === 0
                ? isDark
                  ? 'cursor-default text-slate-500'
                  : 'cursor-default text-slate-400'
                : isDark
                  ? 'text-[#93C5FD] hover:text-white'
                  : 'text-[#0B4EA2] hover:text-[#082B6B]'
            }`}
          >
            {isAr ? 'تحديد الكل' : 'Mark all read'}
          </button>
        </div>

        {/* Simple Filter & Live Pop-up Preview Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 pb-2">
          <div
            className={`flex items-center gap-1 rounded-xl border p-1 ${glassSubtleClass}`}
          >
            <button
              type="button"
              onClick={() => setAlertsFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                alertsFilter === 'all'
                  ? 'bg-[#154894] text-white shadow-xs'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr ? 'الكل' : 'All'}
            </button>
            <button
              type="button"
              onClick={() => setAlertsFilter('unread')}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold tabular-nums transition ${
                alertsFilter === 'unread'
                  ? 'bg-[#154894] text-white shadow-xs'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr
                ? `غير مقروء (${unreadAlertsCount})`
                : `Unread (${unreadAlertsCount})`}
            </button>
          </div>

          <button
            type="button"
            onClick={triggerLivePopupAlert}
            className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'border-[#38BDF8]/35 text-[#93C5FD] hover:bg-white/15'
                : 'text-[#0B4EA2] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
          >
            <Bell className="h-3.5 w-3.5" />
            <span>{isAr ? 'تجربة إشعار' : 'Preview pop-up'}</span>
          </button>
        </div>

        {/* Clean Alert List */}
        <div className="no-scrollbar relative z-10 flex-1 space-y-2.5 overflow-y-auto px-4 pt-1 pb-4">
          {visibleAlerts.length === 0 ? (
            <div
              className={`flex flex-col items-center justify-center rounded-2xl border px-5 py-10 text-center ${glassCardClass}`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                  isDark ? 'bg-[#0B4EA2]/30 text-[#93C5FD]' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                }`}
              >
                <Check className="h-5 w-5" />
              </div>
              <p className={`mt-3 text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {isAr ? 'اطّلعت على كل التنبيهات' : "You're all caught up"}
              </p>
              <p className={`mt-1 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? 'لا توجد تنبيهات غير مقروءة حالياً.'
                  : 'No unread alerts right now.'}
              </p>
              <button
                type="button"
                onClick={triggerLivePopupAlert}
                className="mt-4 rounded-xl bg-[#154894] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#0F3A7A] active:scale-95"
              >
                {isAr ? 'عرض إشعار تجريبي' : 'Preview live alert'}
              </button>
            </div>
          ) : (
            visibleAlerts.map((rawAlert) => {
              const alert = getLocalizedAlert(rawAlert, appLanguage);
              const linkedOfferRaw = alert.offerId
                ? OFFERS_DATA.find((o) => o.id === alert.offerId)
                : undefined;
              const linkedOffer = linkedOfferRaw
                ? getLocalizedOffer(linkedOfferRaw, appLanguage)
                : undefined;

              const categoryMeta = linkedOffer
                ? linkedOffer.categoryLabel
                : alert.category === 'family'
                  ? isAr
                    ? 'العائلة'
                    : 'Family'
                  : alert.category === 'card'
                    ? isAr
                      ? 'البطاقة'
                      : 'Membership'
                    : isAr
                      ? 'مزايا جود'
                      : 'Privilege';

              const actionLabel = alert.offerId
                ? isAr
                  ? 'عرض العرض'
                  : 'Open offer'
                : alert.category === 'family'
                  ? isAr
                    ? 'عرض بطاقة العائلة'
                    : 'View Family Pass'
                  : isAr
                    ? 'عرض البطاقة الرقمية'
                    : 'Open Digital Card';

              return (
                <button
                  key={alert.id}
                  type="button"
                  onClick={() => handleAlertClick(alert)}
                  className={`group flex w-full items-start gap-3 rounded-[22px] border p-3.5 backdrop-blur-xl transition active:scale-[0.99] ${
                    isAr ? 'text-right' : 'text-left'
                  } ${
                    alert.unread
                      ? isDark
                        ? 'border-[#38BDF8]/40 bg-[#0B4EA2]/24 shadow-[0_14px_30px_-8px_rgba(2,6,23,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-[#38BDF8]/65'
                        : 'border-white/95 bg-white/78 shadow-[0_12px_28px_-6px_rgba(11,78,162,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[#0B4EA2]/35'
                      : isDark
                        ? 'border-white/14 bg-white/[0.06] hover:border-white/25'
                        : 'border-white/75 bg-white/52 hover:border-white/95'
                  }`}
                >
                  {/* Visual Media Thumbnail or Layered Gradient Crest */}
                  <div className="relative shrink-0">
                    {linkedOffer ? (
                      <div className="relative h-14 w-14 overflow-hidden rounded-[18px] bg-slate-100 shadow-sm ring-1 ring-white/50 dark:ring-white/15">
                        {renderOfferMedia(
                          linkedOffer,
                          'h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                        <span
                          className="absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/90 text-white shadow-xs"
                          style={{ backgroundColor: linkedOffer.badgeColor }}
                        >
                          {renderBrandEmblem(linkedOffer.id, linkedOffer.initials, 'h-3 w-3')}
                        </span>
                      </div>
                    ) : alert.category === 'family' ? (
                      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-[#9E1F63] via-[#C2256E] to-[#F57E25] text-white shadow-sm ring-1 ring-white/40">
                        <div className="pointer-events-none absolute -top-3 -left-3 h-8 w-8 rounded-full bg-white/20 blur-xs" />
                        <div className="pointer-events-none absolute -right-2 -bottom-2 h-8 w-8 rounded-full border-2 border-white/20" />
                        <Users className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                        <span className="absolute right-1 bottom-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white/80 bg-[#0B4EA2] text-white shadow-xs">
                          <Sparkles className="h-2.5 w-2.5" />
                        </span>
                      </div>
                    ) : (
                      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-[#0B4EA2] via-[#2563EB] to-[#9E1F63] text-white shadow-sm ring-1 ring-white/40">
                        <div className="pointer-events-none absolute -top-3 -right-3 h-9 w-9 rounded-full bg-[#F57E25]/35 blur-xs" />
                        <div className="pointer-events-none absolute bottom-1 left-1.5 flex items-center -space-x-1 opacity-35">
                          <span className="h-2.5 w-2.5 rounded-full border border-white" />
                          <span className="h-2.5 w-2.5 rounded-full border border-white" />
                        </div>
                        <CreditCard className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                        <span className="absolute right-1 bottom-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white/80 bg-emerald-500 text-white shadow-xs">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                      </div>
                    )}

                    {alert.unread ? (
                      <span
                        className={`absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#F57E25] ring-2 ${
                          isDark ? 'ring-[#0D214A]' : 'ring-white'
                        }`}
                        aria-label={isAr ? 'غير مقروء' : 'Unread'}
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span
                        className={`font-bold ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {categoryMeta} · <span className="tabular-nums">{alert.time}</span>
                      </span>
                      {linkedOffer ? (
                        <span className="shrink-0 font-extrabold text-[#F57E25]">
                          {linkedOffer.headline}
                        </span>
                      ) : null}
                    </div>

                    <p
                      className={`mt-0.5 truncate text-[12.5px] ${
                        alert.unread ? 'font-extrabold' : 'font-bold'
                      } ${
                        isDark
                          ? alert.unread
                            ? 'text-white'
                            : 'text-slate-200'
                          : alert.unread
                            ? 'text-[#082B6B]'
                            : 'text-slate-700'
                      }`}
                    >
                      {alert.title}
                    </p>

                    <p
                      className={`mt-0.5 line-clamp-2 text-[11px] leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {alert.body}
                    </p>

                    <div
                      className={`mt-1.5 flex items-center gap-1 text-[11px] font-bold ${
                        isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                      }`}
                    >
                      <span>{actionLabel}</span>
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderProfile = () => {
    const privilegeItems = [
      ...(isPrimeMember
        ? [
            {
              id: 'family',
              label: isAr ? 'عائلة جود' : 'Family',
              subtitle: isAr
                ? 'إدارة أفراد العائلة والدعوات'
                : 'Manage family members & invites',
              icon: <Users className={`h-4 w-4 ${isDark ? 'text-pink-300' : 'text-[#9E1F63]'}`} />,
              iconBg: isDark
                ? 'bg-pink-500/20 border-pink-400/35'
                : 'bg-[#FDF2F8] border-[#9E1F63]/15',
              onClick: () => {
                setConfirmRemoveFamilyId(null);
                setExpandedFamilyId(null);
                setFamilyGroupFilter('all');
                onNavigate('family');
              },
            },
          ]
        : []),
      {
        id: 'games',
        label: isAr ? 'ألعاب ومكافآت جود' : 'JOOD Games',
        subtitle: bonusWon
          ? isAr
            ? 'تم فتح مكافأة القهوة الإضافية'
            : 'Bonus coffee perk unlocked'
          : isAr
            ? 'سحب جود الأسبوعي للمزايا'
            : 'Weekly JOOD Privilege Spin',
        icon: <Gamepad2 className={`h-4 w-4 ${isDark ? 'text-orange-300' : 'text-[#F57E25]'}`} />,
        iconBg: isDark
          ? 'bg-orange-500/20 border-orange-400/35'
          : 'bg-[#FFF5EE] border-[#F57E25]/20',
        badge: bonusWon ? (isAr ? 'تمت المطالبة' : 'Claimed') : isAr ? 'العب' : 'Play',
        badgeStyle: bonusWon
          ? isDark
            ? 'bg-emerald-950/70 text-emerald-300'
            : 'bg-[#ECFDF5] text-[#0E4D3A]'
          : isDark
            ? 'bg-[#F57E25]/25 text-[#FDBA74]'
            : 'bg-[#FFF3E8] text-[#F57E25]',
        onClick: () => setShowGamesSheet(true),
      },
    ];

    const supportAndLegalItems: Array<{
      id: string;
      label: string;
      subtitle: string;
      icon: React.ReactNode;
      iconBg: string;
      badge?: string;
      badgeStyle?: string;
      onClick: () => void;
    }> = [
      ...(isPrimeMember
        ? [
            {
              id: 'support',
              label: isAr ? 'طلب الدعم الفني' : 'Support Request',
              subtitle: isAr
                ? `بريد ${SUPPORT_EMAIL} · اتصال ${SUPPORT_PHONE_DISPLAY}`
                : `Email ${SUPPORT_EMAIL} · Call ${SUPPORT_PHONE_DISPLAY}`,
              icon: <Headphones className={`h-4 w-4 ${isDark ? 'text-sky-300' : 'text-[#0B4EA2]'}`} />,
              iconBg: isDark
                ? 'bg-sky-500/20 border-sky-400/35'
                : 'bg-[#EFF5FF] border-[#0B4EA2]/15',
              onClick: () => {
                setSupportOfferId('');
                setSupportBranchId('');
                setSupportKeywords('');
                setSupportComposingAi(false);
                setSupportError(null);
                setSupportSentResult(null);
                setShowSupportSheet(true);
              },
            },
          ]
        : []),
      {
        id: 'request-vendor',
        label: isAr ? 'اقتراح متجر جديد' : 'Request Vendor',
        subtitle: isAr
          ? 'اقترح علامة تجارية أو متجراً لإضافته لبرنامج جود'
          : 'Suggest a brand or merchant to join JOOD',
        icon: <Store className={`h-4 w-4 ${isDark ? 'text-pink-300' : 'text-[#9E1F63]'}`} />,
        iconBg: isDark
          ? 'bg-pink-500/20 border-pink-400/35'
          : 'bg-[#FDF2F8] border-[#9E1F63]/15',
        onClick: () => {
          setVendorReqSubmitted(null);
          setShowRequestVendorSheet(true);
        },
      },
      {
        id: 'offer-polls',
        label: isAr ? 'تصويت العروض' : 'Offer Polls',
        subtitle: isAr
          ? 'صوّت للعروض والفئات القادمة في جود'
          : 'Vote on upcoming QF member privileges',
        icon: <BarChart3 className={`h-4 w-4 ${isDark ? 'text-sky-300' : 'text-[#0B4EA2]'}`} />,
        iconBg: isDark
          ? 'bg-sky-500/20 border-sky-400/35'
          : 'bg-[#EFF5FF] border-[#0B4EA2]/15',
        badge: isAr ? '3 استطلاعات' : '3 Live',
        badgeStyle: isDark
          ? 'bg-sky-500/25 text-sky-200'
          : 'bg-[#EFF5FF] text-[#0B4EA2]',
        onClick: () => setShowOfferPollsSheet(true),
      },

      {
        id: 'about',
        label: isAr ? 'عن برنامج جود' : 'About JOOD',
        subtitle: isAr
          ? 'نظرة عامة ومشتريات مؤسسة قطر'
          : 'Program overview & Qatar Foundation Procurement',
        icon: <Info className={`h-4 w-4 ${isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'}`} />,
        iconBg: isDark
          ? 'bg-emerald-500/20 border-emerald-400/35'
          : 'bg-[#ECFDF5] border-[#0E4D3A]/15',
        onClick: () => setProfileDocSheet('about'),
      },
      {
        id: 'privacy',
        label: isAr ? 'سياسة الخصوصية' : 'Privacy Policy',
        subtitle: isAr
          ? 'كيف نحمي بيانات عضويتك في مؤسسة قطر'
          : 'How your QF member data is protected',
        icon: <ShieldCheck className={`h-4 w-4 ${isDark ? 'text-pink-300' : 'text-[#9E1F63]'}`} />,
        iconBg: isDark
          ? 'bg-pink-500/20 border-pink-400/35'
          : 'bg-[#FDF2F8] border-[#9E1F63]/15',
        onClick: () => setProfileDocSheet('privacy'),
      },
      {
        id: 'terms',
        label: isAr ? 'الشروط والأحكام' : 'Terms of Service',
        subtitle: isAr
          ? 'إرشادات العضوية واسترداد العروض'
          : 'Membership guidelines & merchant redemption',
        icon: <FileText className={`h-4 w-4 ${isDark ? 'text-orange-300' : 'text-[#F57E25]'}`} />,
        iconBg: isDark
          ? 'bg-orange-500/20 border-orange-400/35'
          : 'bg-[#FFF5EE] border-[#F57E25]/20',
        onClick: () => setProfileDocSheet('terms'),
      },
    ];

    const sectionLabelClass = `px-1 text-[10.5px] font-extrabold tracking-wider uppercase ${
      isDark ? 'text-slate-400' : 'text-slate-400'
    }`;

    const groupCardClass = `mt-1.5 overflow-hidden rounded-[22px] border divide-y ${glassCardClass} ${
      isDark ? 'divide-white/12' : 'divide-white/75'
    }`;

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}

        {/* Subtle Top-Right Coral Dot Matrix */}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-35'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`pd-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Clean Top Bar */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>
          <h1
            className={`text-sm font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#082B6B]'
            }`}
          >
            {isAr ? 'الملف الشخصي' : 'Profile'}
          </h1>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold ${glassPillClass} ${
              isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {activeProfile.status}
          </span>
        </div>

        <div className="no-scrollbar relative z-10 flex-1 space-y-4 overflow-x-clip overflow-y-auto px-4 pt-2 pb-5">
          {/* 1. Top Executive Digital ID Card Carousel (Profile Only: Design 1 / Design 2 / Design 3) */}
          <div className="space-y-2.5">
            <div className="space-y-2">
              <div
                ref={profileCardScrollRef}
                dir="ltr"
                onScroll={(e) => {
                  const el = e.currentTarget;
                  const step = el.clientWidth + 12;
                  if (step > 12) {
                    const nextIdx = Math.max(
                      0,
                      Math.min(2, Math.round(el.scrollLeft / step))
                    ) as 0 | 1 | 2;
                    if (nextIdx !== profileCardDesignIdx) {
                      setProfileCardDesignIdx(nextIdx);
                    }
                  }
                }}
                className="no-scrollbar flex w-full snap-x snap-mandatory items-center gap-3 overflow-x-auto scroll-smooth pb-3 -mb-1"
              >
                <div className="w-full shrink-0 snap-center">
                  {renderDigitalIdCard({ interactive: true })}
                </div>
                <div className="w-full shrink-0 snap-center">
                  {renderProfileCardVariant(2)}
                </div>
                <div className="w-full shrink-0 snap-center">
                  {renderProfileCardVariant(3)}
                </div>
              </div>

              {/* Minimal Design Switcher Dots (Swipe or Tap to Compare) */}
              <div className="flex items-center justify-center gap-2">
                {([0, 1, 2] as const).map((idx) => {
                  const isActive = profileCardDesignIdx === idx;
                  return (
                    <button
                      key={`card-design-dot-${idx}`}
                      type="button"
                      onClick={() => {
                        setProfileCardDesignIdx(idx);
                        const el = profileCardScrollRef.current;
                        if (el) {
                          el.scrollTo({
                            left: idx * (el.clientWidth + 12),
                            behavior: 'smooth',
                          });
                        }
                      }}
                      aria-label={
                        isAr ? `تصميم البطاقة ${idx + 1}` : `Card design ${idx + 1}`
                      }
                      className={`inline-flex items-center gap-1 rounded-full transition-all ${
                        isActive
                          ? 'bg-[#154894] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-xs'
                          : isDark
                            ? 'h-2 w-2 bg-white/30 hover:bg-white/55'
                            : 'h-2 w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    >
                      {isActive ? (
                        <span>
                          {isAr ? `تصميم ${idx + 1}` : `Design ${idx + 1}`}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowWalletSheet(detectedWalletPlatform)}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
            >
              <Wallet className="h-4 w-4" />
              <span>{walletButtonLabel}</span>
            </button>
          </div>

          {/* 2. Membership & Perks */}
          <div>
            <p className={sectionLabelClass}>{isAr ? 'مزايا العضوية' : 'Membership & Perks'}</p>
            <div className={groupCardClass}>
              {privilegeItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 transition ${
                    isAr ? 'text-right' : 'text-left'
                  } ${isDark ? 'hover:bg-white/5' : 'hover:bg-[#F8FAFE]'}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${item.iconBg}`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[12px] font-bold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="truncate text-[10px] font-medium text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {item.badge ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                    <ChevronRight className="h-4 w-4 text-slate-400 rtl:rotate-180" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Preferences & Subscriptions */}
          <div>
            <p className={sectionLabelClass}>{isAr ? 'التفضيلات والاشتراك' : 'Preferences'}</p>
            <div className={groupCardClass}>
              {/* Language Selector: English / Arabic */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-sky-400/35 bg-sky-500/20'
                        : 'border-[#0B4EA2]/15 bg-[#EFF5FF]'
                    }`}
                  >
                    <Globe className={`h-4 w-4 ${isDark ? 'text-sky-300' : 'text-[#0B4EA2]'}`} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[12px] font-bold ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'اللغة' : 'Language'}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400">English / العربية</p>
                  </div>
                </div>
                <div
                  className={`flex shrink-0 items-center rounded-xl border p-0.5 ${glassSubtleClass}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setAppLanguage('en');
                      if (aiSearchResult) {
                        void runAiJoodSearch(aiSearchResult.query, { languageOverride: 'en' });
                      }
                      showToast('Language set to English');
                    }}
                    className={`rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                      appLanguage === 'en'
                        ? 'bg-[#154894] text-white shadow-xs'
                        : isDark
                          ? 'text-slate-300 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAppLanguage('ar');
                      if (aiSearchResult) {
                        void runAiJoodSearch(aiSearchResult.query, { languageOverride: 'ar' });
                      }
                      showToast('تم اختيار اللغة العربية');
                    }}
                    className={`font-arabic rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                      appLanguage === 'ar'
                        ? 'bg-[#154894] text-white shadow-xs'
                        : isDark
                          ? 'text-slate-300 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    عربي
                  </button>
                </div>
              </div>

              {/* Theme Selection: Light / Dark */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-orange-400/35 bg-orange-500/20'
                        : 'border-[#F57E25]/20 bg-[#FFF5EE]'
                    }`}
                  >
                    <Palette className={`h-4 w-4 ${isDark ? 'text-orange-300' : 'text-[#F57E25]'}`} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[12px] font-bold ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'المظهر' : 'Theme'}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400">
                      {appTheme === 'light'
                        ? isAr
                          ? 'المظهر الفاتح نشط'
                          : 'Light theme active'
                        : isAr
                          ? 'المظهر الداكن نشط'
                          : 'Dark theme active'}
                    </p>
                  </div>
                </div>
                <div
                  className={`flex shrink-0 items-center rounded-xl border p-0.5 ${glassSubtleClass}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setAppTheme('light');
                      showToast(isAr ? 'تم تفعيل المظهر الفاتح' : 'Light theme enabled');
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                      appTheme === 'light'
                        ? 'bg-white text-[#082B6B] shadow-xs'
                        : isDark
                          ? 'text-slate-300 hover:text-white'
                          : 'text-slate-600'
                    }`}
                  >
                    <Sun className={`h-3 w-3 ${isDark ? 'text-amber-300' : 'text-[#F57E25]'}`} />
                    <span>{isAr ? 'فاتح' : 'Light'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAppTheme('dark');
                      showToast(isAr ? 'تم تفعيل المظهر الداكن' : 'Dark theme enabled');
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                      appTheme === 'dark'
                        ? 'bg-[#082B6B] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Moon className="h-3 w-3" />
                    <span>{isAr ? 'داكن' : 'Dark'}</span>
                  </button>
                </div>
              </div>

              {/* Subscribe Newsletters */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-pink-400/35 bg-pink-500/20'
                        : 'border-[#9E1F63]/15 bg-[#FDF2F8]'
                    }`}
                  >
                    <Mail className={`h-4 w-4 ${isDark ? 'text-pink-300' : 'text-[#9E1F63]'}`} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[12px] font-bold ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'النشرة البريدية' : 'Subscribe Newsletter'}
                    </p>
                    <p className="truncate text-[10px] font-medium text-slate-400">
                      {newsletterSubscribed
                        ? isAr
                          ? 'مشترك في العروض والفعاليات الجديدة'
                          : 'Subscribed to new offers & events'
                        : isAr
                          ? 'استلم تنبيهات جود الحصرية'
                          : 'Receive exclusive JOOD alerts'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={newsletterSubscribed}
                  aria-label={isAr ? 'الاشتراك في نشرة جود' : 'Subscribe to JOOD newsletter'}
                  onClick={() => {
                    setNewsletterSubscribed((prev) => {
                      const next = !prev;
                      showToast(
                        next
                          ? isAr
                            ? 'تم الاشتراك في نشرات جود'
                            : 'Subscribed to JOOD newsletters'
                          : isAr
                            ? 'تم إلغاء الاشتراك من نشرات جود'
                            : 'Unsubscribed from JOOD newsletters'
                      );
                      return next;
                    });
                  }}
                  className={`relative inline-flex h-5.5 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    newsletterSubscribed
                      ? 'bg-gradient-to-r from-[#0B4EA2] to-[#9E1F63]'
                      : isDark
                        ? 'bg-white/20'
                        : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                      newsletterSubscribed
                        ? isAr
                          ? '-translate-x-4.5'
                          : 'translate-x-4.5'
                        : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <PWAInstallButton
                variant="row"
                isDark={isDark}
                isAr={isAr}
                onToast={showToast}
              />

              {/* Biometric Sign-In Toggle */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-emerald-400/30 bg-emerald-500/20'
                        : 'border-emerald-500/20 bg-emerald-50'
                    }`}
                  >
                    <Fingerprint
                      className={`h-4 w-4 ${isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[12px] font-bold ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'تسجيل الدخول بالبصمة' : 'Biometric Sign-In'}
                    </p>
                    <p className="truncate text-[10px] font-medium text-slate-400">
                      {biometricEnabled
                        ? isAr
                          ? 'مفعّل · التحقق بالبصمة في شاشة الدخول'
                          : 'Enabled · Verify via biometric on Login'
                        : isAr
                          ? 'معطّل · من البداية للرئيسية مباشرة'
                          : 'Disabled · Splash goes straight to Home'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={biometricEnabled}
                  aria-label={isAr ? 'تفعيل الدخول بالبصمة' : 'Enable Biometric Sign-In'}
                  onClick={() => {
                    setBiometricEnabled((prev) => {
                      const next = !prev;
                      try {
                        window.localStorage.setItem('jood_biometric_enabled_v1', String(next));
                      } catch {
                        // Ignore storage quota restrictions
                      }
                      showToast(
                        next
                          ? isAr
                            ? 'تم تفعيل الدخول بالبصمة'
                            : 'Biometric Sign-In enabled'
                          : isAr
                            ? 'تم تعطيل البصمة · دخول مباشر من شاشة البداية'
                            : 'Biometric disabled · Splash goes straight to Home'
                      );
                      return next;
                    });
                  }}
                  className={`relative inline-flex h-5.5 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    biometricEnabled
                      ? 'bg-gradient-to-r from-[#0B4EA2] to-[#0E4D3A]'
                      : isDark
                        ? 'bg-white/20'
                        : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                      biometricEnabled
                        ? isAr
                          ? '-translate-x-4.5'
                          : 'translate-x-4.5'
                        : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Demo-only Button: Preview Auto Sign-In Flow from Splash */}
              <button
                type="button"
                onClick={() => {
                  const existing = getValidJoodSession();
                  const session =
                    existing ??
                    issueOneYearJoodSession({
                      email: MEMBER_PROFILE.email,
                      role: 'employee',
                      fullName: MEMBER_PROFILE.fullName,
                      memberId: MEMBER_PROFILE.memberId,
                      verifiedVia: 'microsoft_authenticator',
                    });
                  setAuthSession(session);
                  setLoginRole(session.role);
                  setEmployeeAuthStep('choice');
                  setLoginError(null);
                  setBiometricDemoStatus('scanning');
                  setBiometricDemoActive(biometricEnabled);
                  setInternalSplashReplay((k) => k + 1);
                  onNavigate('splash');
                }}
                className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 transition ${
                  isAr ? 'text-right' : 'text-left'
                } ${isDark ? 'hover:bg-white/5' : 'hover:bg-[#F8FAFE]'}`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-sky-400/30 bg-sky-500/20'
                        : 'border-[#0B4EA2]/20 bg-[#EEF4FF]'
                    }`}
                  >
                    <ShieldCheck
                      className={`h-4 w-4 ${isDark ? 'text-sky-300' : 'text-[#0B4EA2]'}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p
                        className={`text-[12px] font-bold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'عرض الدخول التلقائي' : 'Demo: Auto Sign-In Flow'}
                      </p>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase ${
                          isDark
                            ? 'bg-[#F57E25]/25 text-[#FDBA74]'
                            : 'bg-[#FFF5EE] text-[#C8530E]'
                        }`}
                      >
                        {isAr ? 'عرض' : 'Demo'}
                      </span>
                    </div>
                    <p className="truncate text-[10px] font-medium text-slate-400">
                      {biometricEnabled
                        ? isAr
                          ? 'شاشة البداية ← البصمة على الدخول ← الرئيسية'
                          : 'Splash → Login (Biometric) → Home'
                        : isAr
                          ? 'شاشة البداية ← الرئيسية مباشرة (بدون بصمة)'
                          : 'Splash → Home (Without biometric)'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* 4. Support & Legal */}
          <div>
            <p className={sectionLabelClass}>
              {isAr ? 'الدعم والمعلومات' : 'Support & Information'}
            </p>
            <div className={groupCardClass}>
              {supportAndLegalItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 transition ${
                    isAr ? 'text-right' : 'text-left'
                  } ${isDark ? 'hover:bg-white/5' : 'hover:bg-[#F8FAFE]'}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${item.iconBg}`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[12px] font-bold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="truncate text-[10px] font-medium text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {item.badge ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Footer & Sign Out */}
          <div className="space-y-2.5 pt-0.5">
            <button
              type="button"
              onClick={() => {
                clearJoodSession();
                setAuthSession(null);
                setBiometricDemoActive(false);
                setBiometricDemoStatus('scanning');
                setEmployeeAuthStep('choice');
                setAuthenticatorStatus('waiting');
                setLoginError(null);
                showToast(isAr ? 'تم تسجيل الخروج' : 'Signed out');
                onNavigate('login');
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-bold shadow-xs backdrop-blur-lg transition active:scale-[0.99] ${
                isDark
                  ? 'border-rose-400/30 bg-rose-500/18 text-rose-200 hover:bg-rose-500/28'
                  : 'border-rose-200/80 bg-white/62 text-[#9E1F63] hover:border-rose-300 hover:bg-rose-50/75'
              }`}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>

            <div className="flex flex-col items-center justify-center pt-1 text-center">
              <div className={isDark ? 'rounded-xl bg-white/95 px-2.5 py-0.5 shadow-xs' : ''}>
                <TransparentQfLogo className="h-6 w-auto object-contain opacity-90" />
              </div>
              <p
                className={`mt-1.5 text-[9px] font-semibold ${
                  isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
                }`}
              >
                {isAr
                  ? 'بدعم من مشتريات مؤسسة قطر'
                  : 'Powered by Qatar Foundation Procurement'}
              </p>
              <p
                className={`font-mono-num mt-1 text-[9.5px] font-semibold tracking-tight tabular-nums ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {isAr ? `الإصدار ${APP_VERSION}` : `Version ${APP_VERSION}`}
              </p>
            </div>
          </div>
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderFamily = () => {
    const relationLabelAr: Record<FamilyRelationship, string> = {
      Wife: 'زوجة',
      Husband: 'زوج',
      Daughter: 'ابنة',
      Son: 'ابن',
      Father: 'الأب',
      Mother: 'الأم',
      Sibling: 'أخ / أخت',
    };

    const getGroupForRelation = (rel: FamilyRelationship): Exclude<FamilyGroupFilter, 'all'> => {
      if (rel === 'Wife' || rel === 'Husband') return 'spouse';
      if (rel === 'Daughter' || rel === 'Son') return 'kids';
      return 'parents';
    };

    const getRelationStyle = (rel: FamilyRelationship) => {
      switch (rel) {
        case 'Wife':
        case 'Husband':
          return isDark
            ? {
                avatar: 'bg-pink-500/25 text-pink-200 ring-pink-400/35',
                pill: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
              }
            : {
                avatar: 'bg-[#FDF2F8] text-[#9E1F63] ring-[#9E1F63]/20',
                pill: 'bg-[#FDF2F8] text-[#9E1F63] border-[#9E1F63]/15',
              };
        case 'Daughter':
          return isDark
            ? {
                avatar: 'bg-violet-500/25 text-violet-200 ring-violet-400/35',
                pill: 'bg-violet-500/20 text-violet-200 border-violet-400/30',
              }
            : {
                avatar: 'bg-violet-50 text-violet-700 ring-violet-200',
                pill: 'bg-violet-50 text-violet-700 border-violet-200',
              };
        case 'Son':
          return isDark
            ? {
                avatar: 'bg-sky-500/25 text-sky-200 ring-sky-400/35',
                pill: 'bg-sky-500/20 text-sky-200 border-sky-400/30',
              }
            : {
                avatar: 'bg-[#EEF5FF] text-[#154894] ring-[#154894]/18',
                pill: 'bg-[#EEF5FF] text-[#154894] border-[#154894]/15',
              };
        case 'Father':
          return isDark
            ? {
                avatar: 'bg-emerald-500/25 text-emerald-200 ring-emerald-400/35',
                pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
              }
            : {
                avatar: 'bg-[#ECFDF5] text-[#0E4D3A] ring-[#0E4D3A]/20',
                pill: 'bg-[#ECFDF5] text-[#0E4D3A] border-[#0E4D3A]/15',
              };
        case 'Mother':
          return isDark
            ? {
                avatar: 'bg-amber-500/25 text-amber-200 ring-amber-400/35',
                pill: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
              }
            : {
                avatar: 'bg-[#FFF5EE] text-[#C25A0E] ring-[#F57E25]/25',
                pill: 'bg-[#FFF5EE] text-[#C25A0E] border-[#F57E25]/20',
              };
        default:
          return isDark
            ? {
                avatar: 'bg-slate-600/40 text-slate-100 ring-white/20',
                pill: 'bg-white/10 text-slate-200 border-white/15',
              }
            : {
                avatar: 'bg-slate-100 text-slate-700 ring-slate-200',
                pill: 'bg-slate-100 text-slate-700 border-slate-200',
              };
      }
    };

    const getInitials = (fullName: string) => {
      const parts = fullName.trim().split(/\s+/).filter(Boolean);
      if (parts.length === 0) return 'FM';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const familyNavItems: {
      id: FamilyGroupFilter;
      iconId: string;
      label: string;
      subtitle: string;
    }[] = [
      {
        id: 'all',
        iconId: 'family-all',
        label: isAr ? 'الكل' : 'All',
        subtitle: isAr
          ? 'مزايا مشتركة لجميع أفراد عائلتك'
          : 'Shared privileges for your family',
      },
      {
        id: 'spouse',
        iconId: 'family-spouse',
        label: isAr ? 'الزوج/ة' : 'Spouse',
        subtitle: isAr
          ? 'مزايا جود للزوج أو الزوجة'
          : 'JOOD access for your spouse',
      },
      {
        id: 'kids',
        iconId: 'family-kids',
        label: isAr ? 'الأبناء' : 'Kids',
        subtitle: isAr
          ? 'مزايا جود للأبناء والبنات'
          : 'JOOD access for daughters & sons',
      },
      {
        id: 'parents',
        iconId: 'family-parents',
        label: isAr ? 'الوالدان' : 'Parents',
        subtitle: isAr
          ? 'مزايا جود للوالدين والأقارب'
          : 'JOOD access for parents & kin',
      },
    ];

    const groupCounts: Record<FamilyGroupFilter, number> = {
      all: familyMembers.length,
      spouse: familyMembers.filter((m) => getGroupForRelation(m.relationship) === 'spouse').length,
      kids: familyMembers.filter((m) => getGroupForRelation(m.relationship) === 'kids').length,
      parents: familyMembers.filter((m) => getGroupForRelation(m.relationship) === 'parents').length,
    };

    const visibleMembers =
      familyGroupFilter === 'all'
        ? familyMembers
        : familyMembers.filter((m) => getGroupForRelation(m.relationship) === familyGroupFilter);

    const activeNav = familyNavItems.find((item) => item.id === familyGroupFilter) ?? familyNavItems[0];

    const handleInviteFamily = () => {
      const inviteUrl = `https://jood.qf.org.qa/family-invite/${activeProfile.memberId}`;
      navigator.clipboard?.writeText(inviteUrl).catch(() => {});
      showToast(isAr ? 'تم نسخ رابط دعوة العائلة' : 'Family invite link copied');
    };

    const handleRemoveMember = (member: FamilyMemberItem) => {
      setFamilyMembers((prev) => prev.filter((item) => item.id !== member.id));
      setConfirmRemoveFamilyId(null);
      if (expandedFamilyId === member.id) setExpandedFamilyId(null);
      showToast(
        isAr ? `تمت إزالة ${member.fullName}` : `${member.fullName} removed`
      );
    };

    const handleToggleMemberStatus = (member: FamilyMemberItem) => {
      const nextStatus = member.status === 'Active' ? 'Paused' : 'Active';
      setFamilyMembers((prev) =>
        prev.map((item) =>
          item.id === member.id ? { ...item, status: nextStatus } : item
        )
      );
      showToast(
        isAr
          ? nextStatus === 'Active'
            ? `تم تفعيل بطاقة ${member.fullName}`
            : `تم إيقاف بطاقة ${member.fullName} مؤقتاً`
          : nextStatus === 'Active'
            ? `${member.fullName} pass activated`
            : `${member.fullName} pass paused`
      );
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: isAr ? -22 : 22 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${screenMeshClass}`}
      >
        {renderGlassOrbs()}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-35'
          }`}
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`fam-d-${r}-${c}`}
                x={12 + c * 15}
                y={8 + r * 14}
                width={3}
                height={3}
                rx={0.8}
                fill="#F57E25"
                fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
              />
            ))
          )}
        </svg>

        {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}

        {/* Top Bar matching Favorites / Categories / Profile */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-1.5">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'العودة للملف الشخصي' : 'Back to Profile'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>

          <h1
            className={`text-[16.5px] font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#082B6B]'
            }`}
          >
            {isAr ? 'العائلة' : 'Family'}
          </h1>

          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
              isDark
                ? 'text-white hover:bg-white/20'
                : 'text-[#082B6B] hover:border-[#0B4EA2]/35 hover:bg-white/80'
            }`}
            aria-label={isAr ? 'الإشعارات' : 'Notifications'}
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadAlertsCount > 0 ? (
              <span
                className={`font-mono-num absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F57E25] px-1 text-[9.5px] leading-none font-extrabold text-white shadow-sm ring-2 rtl:-left-1 rtl:right-auto ${
                  isDark ? 'ring-[#08173A]' : 'ring-white/90'
                }`}
              >
                {unreadAlertsCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Split Layout: Slim Vertical Family Side Navigation Rail (left) + Content Pane (right) */}
        <div className="relative z-10 flex min-h-0 flex-1 overflow-hidden pt-1">
          {/* Left Vertical Side Navigation Rail */}
          <div
            className={`no-scrollbar flex w-[78px] shrink-0 flex-col gap-1.5 overflow-y-auto px-1.5 pt-2 pb-6 ${
              isAr ? 'rounded-tl-[24px] border-l' : 'rounded-tr-[24px] border-r'
            } ${
              isDark
                ? 'border-white/10 bg-[#08173A]/55 backdrop-blur-md'
                : 'border-white/85 bg-white/68 backdrop-blur-md'
            }`}
          >
            {familyNavItems.map((item) => {
              const active = familyGroupFilter === item.id;
              const count = groupCounts[item.id];
              const isEmptyGroup = item.id !== 'all' && count === 0;

              return (
                <button
                  key={`fam-rail-${item.id}`}
                  type="button"
                  onClick={() => {
                    setConfirmRemoveFamilyId(null);
                    setExpandedFamilyId(null);
                    setFamilyGroupFilter(item.id);
                  }}
                  className={`relative flex w-full flex-col items-center justify-center gap-1.5 rounded-[16px] px-1 py-2.5 text-center transition active:scale-95 ${
                    active
                      ? ''
                      : isEmptyGroup
                        ? 'opacity-55 hover:opacity-90'
                        : isDark
                          ? 'hover:bg-white/10'
                          : 'hover:bg-white/55'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="familyRailActiveCard"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-[16px] bg-[#154894] shadow-[0_8px_20px_rgba(21,72,148,0.34)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">
                    <CategoryLineIconBox id={item.iconId} active={active} isDark={isDark} size="rail" />
                    {count > 0 ? (
                      <span
                        className={`font-mono-num absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[8.5px] leading-none font-extrabold ring-1.5 ${
                          active
                            ? 'bg-[#F57E25] text-white ring-[#154894]'
                            : isDark
                              ? 'bg-[#154894] text-white ring-[#08173A]'
                              : 'bg-[#154894] text-white ring-white'
                        }`}
                      >
                        {count}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`relative z-10 line-clamp-2 w-full text-center text-[9px] leading-[1.15] tracking-[-0.01em] ${
                      active
                        ? 'font-extrabold text-white'
                        : isDark
                          ? 'font-semibold text-slate-200'
                          : 'font-semibold text-[#1E293B]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Pane: Hero Banner + Single Invite Button + Animated Member Cards */}
          <div className="no-scrollbar min-w-0 flex-1 space-y-3 overflow-y-auto px-3 pt-1.5 pb-6">
            {/* Solid Blue #154894 Hero Banner */}
            <motion.div
              key={`fam-banner-${familyGroupFilter}`}
              initial={{ opacity: 0.7, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-[22px] bg-[#154894] px-4 py-3.5 text-white shadow-[0_10px_24px_rgba(21,72,148,0.28)]"
            >
              <div className="pointer-events-none absolute -top-2 -right-3 opacity-90 rtl:right-auto rtl:-left-3">
                <CategoryBannerWatermark id={activeNav.iconId} />
              </div>

              <div className="relative z-10 max-w-[85%]">
                <h2 className="truncate text-[18.5px] leading-tight font-extrabold tracking-tight text-white">
                  {familyGroupFilter === 'all'
                    ? isAr
                      ? 'أفراد العائلة'
                      : 'Family Members'
                    : activeNav.label}
                </h2>
                <p className="mt-0.5 text-[10.5px] font-medium text-white/90">
                  {activeNav.subtitle}
                </p>
              </div>
            </motion.div>

            {/* Single Invite Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleInviteFamily}
              className="flex h-[44px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#154894] px-4 text-[13px] font-extrabold text-white shadow-[0_8px_20px_rgba(21,72,148,0.28)] transition hover:bg-[#103A7A]"
            >
              <UserPlus className="h-4 w-4" />
              <span>{isAr ? 'دعوة فرد من العائلة' : 'Invite'}</span>
            </motion.button>

            {/* Member Cards List */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`fam-list-${familyGroupFilter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-2.5"
              >
                {visibleMembers.length === 0 ? (
                  <div
                    className={`flex flex-col items-center justify-center rounded-[20px] border px-4 py-8 text-center ${
                      isDark
                        ? 'border-white/12 bg-[#0F2046]/60'
                        : 'border-white/90 bg-white/80 shadow-xs'
                    }`}
                  >
                    <div
                      className={`mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isDark ? 'bg-white/10 text-sky-300' : 'bg-[#EEF5FF] text-[#154894]'
                      }`}
                    >
                      <Users className="h-5 w-5" />
                    </div>
                    <p
                      className={`text-[13px] font-extrabold ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'لا يوجد أفراد في هذه الفئة' : 'No members in this group'}
                    </p>
                    <p
                      className={`mt-1 text-[11px] leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {isAr
                        ? 'استخدم زر الدعوة أعلاه لمشاركة رابط الانضمام مع عائلتك.'
                        : 'Use the Invite button above to share a join link with your family.'}
                    </p>
                    {familyMembers.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setFamilyMembers(DEFAULT_FAMILY_MEMBERS);
                          setFamilyGroupFilter('all');
                          showToast(isAr ? 'تمت استعادة القائمة التجريبية' : 'Sample members restored');
                        }}
                        className={`mt-3 rounded-xl border px-3.5 py-1.5 text-[11px] font-bold transition active:scale-95 ${
                          isDark
                            ? 'border-white/20 bg-white/10 text-white hover:bg-white/15'
                            : 'border-[#154894]/20 bg-[#EEF5FF] text-[#154894] hover:bg-[#DCEBFF]'
                        }`}
                      >
                        {isAr ? 'استعادة البيانات التجريبية' : 'Restore sample members'}
                      </button>
                    ) : null}
                  </div>
                ) : (
                  visibleMembers.map((member, idx) => {
                    const isExpanded = expandedFamilyId === member.id;
                    const isConfirmingRemove = confirmRemoveFamilyId === member.id;
                    const style = getRelationStyle(member.relationship);
                    const isPaused = member.status === 'Paused';

                    return (
                      <motion.div
                        key={member.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -6 }}
                        transition={{
                          duration: 0.24,
                          delay: Math.min(idx * 0.045, 0.22),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`overflow-hidden rounded-[20px] border backdrop-blur-xl transition-colors ${
                          isDark
                            ? isExpanded
                              ? 'border-sky-400/35 bg-[#10244E]/80 shadow-[0_10px_26px_rgba(0,0,0,0.28)]'
                              : 'border-white/12 bg-[#0D1E42]/68 hover:border-white/22'
                            : isExpanded
                              ? 'border-[#154894]/28 bg-white/95 shadow-[0_10px_24px_rgba(12,35,80,0.1)]'
                              : 'border-white/90 bg-white/84 shadow-[0_4px_14px_rgba(12,35,80,0.05)] hover:border-white'
                        } ${isPaused ? 'opacity-75' : ''}`}
                      >
                        {/* Clickable Card Summary Header */}
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmRemoveFamilyId(null);
                            setExpandedFamilyId(isExpanded ? null : member.id);
                          }}
                          className="flex w-full items-center gap-2.5 p-3 text-left rtl:text-right"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[12px] font-extrabold ring-1 ${style.avatar}`}
                          >
                            {getInitials(member.fullName)}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <p
                                className={`truncate text-[13px] font-extrabold tracking-tight ${
                                  isDark ? 'text-white' : 'text-[#082B6B]'
                                }`}
                              >
                                {member.fullName}
                              </p>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[9.5px] leading-none font-bold ${style.pill}`}
                              >
                                {isAr ? relationLabelAr[member.relationship] : member.relationship}
                              </span>
                              {isPaused ? (
                                <span
                                  className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[9.5px] leading-none font-bold ${
                                    isDark
                                      ? 'bg-amber-500/20 text-amber-200'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {isAr ? 'موقوف' : 'Paused'}
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            } ${isDark ? 'text-slate-300' : 'text-slate-400'}`}
                          />
                        </button>

                        {/* Compact Pass ID Strip */}
                        <div
                          className={`flex items-center justify-between border-t px-3 py-1.5 ${
                            isDark
                              ? 'border-white/8 bg-white/[0.03]'
                              : 'border-slate-100 bg-slate-50/70'
                          }`}
                        >
                          <span
                            className={`font-mono-num text-[10px] font-bold tracking-tight ${
                              isDark ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            ID · {member.memberId}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard?.writeText(member.memberId).catch(() => {});
                              showToast(
                                isAr ? 'تم نسخ رقم العضوية' : `Copied ${member.memberId}`
                              );
                            }}
                            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[9.5px] font-bold transition active:scale-95 ${
                              isDark
                                ? 'text-sky-300 hover:bg-white/10'
                                : 'text-[#154894] hover:bg-[#EEF5FF]'
                            }`}
                          >
                            <Copy className="h-3 w-3" />
                            <span>{isAr ? 'نسخ' : 'Copy'}</span>
                          </button>
                        </div>

                        {/* Smooth Expandable Details & Actions */}
                        <AnimatePresence initial={false}>
                          {isExpanded ? (
                            <motion.div
                              key={`fam-exp-${member.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div
                                className={`space-y-2 border-t px-3 py-2.5 ${
                                  isDark ? 'border-white/10' : 'border-slate-100'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <span
                                    className={`inline-flex items-center gap-1.5 ${
                                      isDark ? 'text-slate-300' : 'text-slate-500'
                                    }`}
                                  >
                                    <Phone className="h-3.5 w-3.5 shrink-0" />
                                    <span className="font-mono-num" dir="ltr">
                                      {member.phone}
                                    </span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard?.writeText(member.phone).catch(() => {});
                                      showToast(isAr ? 'تم نسخ رقم الهاتف' : 'Phone number copied');
                                    }}
                                    className={`text-[10px] font-bold ${
                                      isDark ? 'text-sky-300' : 'text-[#154894]'
                                    }`}
                                  >
                                    {isAr ? 'نسخ' : 'Copy'}
                                  </button>
                                </div>

                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <span
                                    className={`inline-flex min-w-0 items-center gap-1.5 ${
                                      isDark ? 'text-slate-300' : 'text-slate-500'
                                    }`}
                                  >
                                    <Mail className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{member.email}</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard?.writeText(member.email).catch(() => {});
                                      showToast(isAr ? 'تم نسخ البريد الإلكتروني' : 'Email copied');
                                    }}
                                    className={`shrink-0 text-[10px] font-bold ${
                                      isDark ? 'text-sky-300' : 'text-[#154894]'
                                    }`}
                                  >
                                    {isAr ? 'نسخ' : 'Copy'}
                                  </button>
                                </div>

                                <div
                                  className={`flex items-center gap-1.5 text-[10.5px] ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                  }`}
                                >
                                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                                  <span>
                                    {isAr ? `انضم في ${member.joinedDate}` : `Joined ${member.joinedDate}`}
                                  </span>
                                </div>

                                {isConfirmingRemove ? (
                                  <div
                                    className={`mt-1 flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 ${
                                      isDark
                                        ? 'border-rose-400/30 bg-rose-500/15'
                                        : 'border-rose-200 bg-rose-50'
                                    }`}
                                  >
                                    <span
                                      className={`text-[10.5px] font-bold ${
                                        isDark ? 'text-rose-200' : 'text-rose-700'
                                      }`}
                                    >
                                      {isAr ? 'إزالة هذا الفرد؟' : 'Remove member?'}
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => setConfirmRemoveFamilyId(null)}
                                        className={`rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                                          isDark
                                            ? 'bg-white/10 text-slate-200 hover:bg-white/15'
                                            : 'bg-white text-slate-600 hover:bg-slate-100'
                                        }`}
                                      >
                                        {isAr ? 'إلغاء' : 'Cancel'}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveMember(member)}
                                        className="rounded-lg bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-rose-700 active:scale-95"
                                      >
                                        {isAr ? 'إزالة' : 'Remove'}
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="mt-1 flex items-center gap-2 pt-0.5">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleMemberStatus(member)}
                                      className={`flex-1 rounded-xl border px-2.5 py-1.5 text-[10.5px] font-bold transition active:scale-95 ${
                                        isDark
                                          ? 'border-white/15 bg-white/8 text-slate-100 hover:bg-white/14'
                                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                                      }`}
                                    >
                                      {isPaused
                                        ? isAr
                                          ? 'تفعيل'
                                          : 'Activate'
                                        : isAr
                                          ? 'إيقاف مؤقت'
                                          : 'Pause'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmRemoveFamilyId(member.id)}
                                      className={`inline-flex items-center justify-center gap-1 rounded-xl border px-2.5 py-1.5 text-[10.5px] font-bold transition active:scale-95 ${
                                        isDark
                                          ? 'border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                                          : 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'
                                      }`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      <span>{isAr ? 'إزالة' : 'Remove'}</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {renderBottomNav()}
      </motion.div>
    );
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`fixed inset-0 h-full w-full overflow-clip select-none sm:relative sm:mx-auto sm:h-[min(812px,94dvh)] sm:w-[390px] sm:rounded-[36px] sm:border sm:border-white/75 sm:shadow-[0_28px_70px_-15px_rgba(8,25,60,0.32)] ${
        isDark ? 'bg-[#051029]' : 'bg-[#EBF3FF]'
      } ${isAr ? 'font-arabic' : ''} ${pinMode ? 'cursor-crosshair' : ''}`}
      onClick={handlePhoneClickForPin}
    >
      {/* Screen Content */}
      <div className="relative h-full w-full overflow-clip sm:rounded-[35px]">
        {currentScreen === 'splash' && renderSplash()}
        {currentScreen === 'login' && renderLogin()}
        {currentScreen === 'home' && renderHome()}
        {currentScreen === 'offer-details' && renderOfferDetails()}
        {currentScreen === 'digital-card' && renderDigitalCard()}
        {currentScreen === 'offers' && renderOffersCatalog()}
        {currentScreen === 'favorites' && renderFavorites()}
        {currentScreen === 'alerts' && renderAlerts()}
        {currentScreen === 'profile' && renderProfile()}
        {currentScreen === 'family' && isPrimeMember && renderFamily()}

        <OfflineIndicator isAr={isAr} />

        {/* Live Popping Push Notification Banner */}
        <AnimatePresence>
          {livePopupAlert ? (
            (() => {
              const localizedPopup = getLocalizedAlert(livePopupAlert, appLanguage);
              const linkedOffer = localizedPopup.offerId
                ? OFFERS_DATA.find((o) => o.id === localizedPopup.offerId)
                : undefined;

              return (
                <motion.div
                  key={localizedPopup.id}
                  initial={{ y: -96, opacity: 0, scale: 0.94 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -96, opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-x-3 top-3 z-50"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (livePopupTimerRef.current) {
                        window.clearTimeout(livePopupTimerRef.current);
                        livePopupTimerRef.current = null;
                      }
                      setAlerts((prev) =>
                        prev.map((a) =>
                          a.id === localizedPopup.id ? { ...a, unread: false } : a
                        )
                      );
                      setLivePopupAlert(null);
                      if (localizedPopup.offerId) {
                        handleOpenOffer(localizedPopup.offerId);
                      } else if (localizedPopup.category === 'family') {
                        if (isPrimeMember) {
                          setConfirmRemoveFamilyId(null);
                          setExpandedFamilyId(null);
                          setFamilyGroupFilter('all');
                          onNavigate('family');
                        } else {
                          onNavigate('profile');
                        }
                      } else {
                        onNavigate('alerts');
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.currentTarget.click();
                      }
                    }}
                    className={`w-full cursor-pointer rounded-[22px] border p-3 backdrop-blur-2xl transition active:scale-[0.98] ${
                      isDark
                        ? 'border-white/25 bg-[#0F234D]/78 text-white shadow-[0_18px_40px_-10px_rgba(2,6,23,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]'
                        : 'border-white/90 bg-white/78 text-slate-900 shadow-[0_18px_40px_-10px_rgba(11,78,162,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {linkedOffer ? (
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl bg-slate-100 shadow-xs ring-1 ring-white/50">
                          {renderOfferMedia(linkedOffer, 'h-full w-full object-cover')}
                          <span
                            className="absolute bottom-0.5 left-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white text-white shadow-xs"
                            style={{ backgroundColor: linkedOffer.badgeColor }}
                          >
                            {renderBrandEmblem(linkedOffer.id, linkedOffer.initials, 'h-2.5 w-2.5')}
                          </span>
                        </div>
                      ) : localizedPopup.category === 'family' ? (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9E1F63] to-[#F57E25] text-white shadow-xs">
                          <Users className="h-5 w-5" />
                        </div>
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B4EA2] to-[#9E1F63] text-white shadow-xs">
                          <Bell className="h-5 w-5" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-[10px]">
                            <span
                              className={`font-extrabold tracking-wide ${
                                isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'
                              }`}
                            >
                              JOOD
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="font-medium text-slate-400">
                              {isAr ? 'الآن' : 'now'}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (livePopupTimerRef.current) {
                                window.clearTimeout(livePopupTimerRef.current);
                                livePopupTimerRef.current = null;
                              }
                              setLivePopupAlert(null);
                            }}
                            className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
                              isDark
                                ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                            }`}
                            aria-label={isAr ? 'إغلاق الإشعار' : 'Dismiss notification'}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-0.5 truncate text-[12px] font-bold">
                          {localizedPopup.title}
                        </p>
                        <p
                          className={`mt-0.5 line-clamp-2 text-[11px] leading-snug ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {localizedPopup.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()
          ) : null}
        </AnimatePresence>

        {/* Toast Notification inside Phone */}
        {toastMessage ? (
          <div className="pointer-events-none absolute top-5 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-slate-950/78 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-xl">
            {toastMessage}
          </div>
        ) : null}

        {/* Redeem Offer Modal Sheet — Shows Digital ID Card */}
        {showRedeemSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setShowRedeemSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300/80'
                }`}
              />
              <div className="flex items-center justify-between">
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                  {isAr ? 'أبرز البطاقة الرقمية للاستخدام' : 'Present Digital ID'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowRedeemSheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-white/70 hover:text-slate-800'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isAr
                  ? 'أبرز بطاقة الهوية الرقمية لجود للكاشير في '
                  : 'Show your JOOD Digital ID Card to the cashier at '}
                <strong className={isDark ? 'text-white' : 'text-slate-800'}>
                  {activeOffer.brand}
                </strong>
                .
              </p>
              <div className="mt-4">
                {renderDigitalIdCard({ contextOffer: activeOffer })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowRedeemSheet(false);
                  showToast(
                    isAr
                      ? 'تم التحقق من العرض عبر بطاقتك الرقمية'
                      : 'Offer redeemed with your Digital ID'
                  );
                }}
                className="mt-4 min-h-[44px] w-full rounded-2xl bg-[#F37021] text-xs font-bold text-white shadow-sm transition hover:bg-[#e56418] active:scale-[0.98]"
              >
                {isAr ? 'تم' : 'Done'}
              </button>
            </div>
          </div>
        ) : null}

        {/* Gift Offer Sheet */}
        {showGiftSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setShowGiftSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300/80'
                }`}
              />
              <div className="flex items-center justify-between">
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                  {isAr ? 'إهداء هذا الامتياز' : 'Gift This Privilege'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGiftSheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-white/70'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isAr
                  ? `شارك قسيمة لمرة واحدة (${activeOffer.headline}) لدى ${activeOffer.brand} مع أحد أفراد العائلة.`
                  : `Share a one-time ${activeOffer.headline} pass for ${activeOffer.brand} with a Family member.`}
              </p>
              <input
                type="text"
                value={giftRecipient}
                onChange={(e) => setGiftRecipient(e.target.value)}
                placeholder={
                  isAr
                    ? 'البريد الإلكتروني أو رقم عضوية جود للمستلم'
                    : 'Recipient email or JOOD Member ID'
                }
                className={`mt-3 w-full rounded-xl border px-3 py-2.5 text-xs focus:outline-none ${glassSubtleClass} ${
                  isDark
                    ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                    : 'text-slate-900 placeholder:text-slate-400 focus:border-[#0B3B8C]'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setShowGiftSheet(false);
                  showToast(
                    giftRecipient.trim()
                      ? isAr
                        ? `تم إرسال الهدية إلى ${giftRecipient.trim()}`
                        : `Gift pass sent to ${giftRecipient.trim()}`
                      : isAr
                        ? 'تم نسخ رابط الهدية'
                        : 'Gift pass link copied'
                  );
                  setGiftRecipient('');
                }}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#0B3B8C] text-xs font-bold text-white"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{isAr ? 'إرسال قسيمة الهدية' : 'Send Gift Pass'}</span>
              </button>
            </div>
          </div>
        ) : null}

        {/* Wallet Preview Sheet */}
        {showWalletSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setShowWalletSheet(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300/80'
                }`}
              />
              <div className="flex items-center justify-between">
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {showWalletSheet === 'apple'
                    ? isAr
                      ? 'بطاقة Apple Wallet'
                      : 'Apple Wallet Pass'
                    : isAr
                      ? 'بطاقة Google Wallet'
                      : 'Google Wallet Pass'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowWalletSheet(null)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-white/70'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3">
                {renderDigitalIdCard()}
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = showWalletSheet === 'apple' ? 'Apple Wallet' : 'Google Wallet';
                  setShowWalletSheet(null);
                  showToast(
                    isAr ? `تمت إضافة بطاقة جود إلى ${target}` : `Added JOOD card to ${target}`
                  );
                }}
                className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
              >
                <Wallet className="h-4 w-4" />
                <span>
                  {showWalletSheet === 'apple'
                    ? isAr
                      ? 'تأكيد الإضافة إلى Apple Wallet'
                      : 'Confirm Add to Apple Wallet'
                    : isAr
                      ? 'تأكيد الإضافة إلى Google Wallet'
                      : 'Confirm Add to Google Wallet'}
                </span>
              </button>
            </div>
          </div>
        ) : null}

        {/* AI JOOD Modern Conversational Concierge Window */}
        {showAiFinder ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/45 backdrop-blur-xs"
            onClick={handleRequestCloseAiFinder}
          >
            <div
              className={`relative flex h-[88%] w-full flex-col overflow-hidden rounded-t-[30px] border-t transition-colors ${screenMeshClass} ${
                isDark
                  ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.72)]'
                  : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Same Ambient Glass Orbs & Subtle Coral Dot Accent as Home Page */}
              {renderGlassOrbs()}
              <svg
                viewBox="0 0 90 70"
                className={`pointer-events-none absolute top-4 right-2 h-18 w-22 ${
                  isDark ? 'opacity-20' : 'opacity-30'
                }`}
                aria-hidden="true"
              >
                {[0, 1, 2, 3].map((r) =>
                  [0, 1, 2, 3, 4].map((c) => (
                    <rect
                      key={`aid-${r}-${c}`}
                      x={12 + c * 15}
                      y={8 + r * 14}
                      width={3}
                      height={3}
                      rx={0.8}
                      fill="#F57E25"
                      fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
                    />
                  ))
                )}
              </svg>

              {/* Top Handle & Translucent Frosted Header */}
              <div
                className={`relative z-10 border-b px-4 pt-2 pb-3 backdrop-blur-xl ${
                  isDark
                    ? 'border-white/15 bg-[#08173A]/45'
                    : 'border-white/80 bg-white/45'
                }`}
              >
                <div
                  className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                    isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                  }`}
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border shadow-xs ${
                        isDark
                          ? 'border-white/20 bg-white/10'
                          : 'border-white/90 bg-white/75'
                      }`}
                    >
                      <JoodRoboMascot
                        size="xs"
                        state={
                          aiSearchLoading
                            ? 'thinking'
                            : aiChatMessages.length > 0
                              ? 'happy'
                              : 'idle'
                        }
                        className="h-7 w-7"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`bg-gradient-to-r bg-clip-text text-[14.5px] leading-tight font-extrabold tracking-tight text-transparent ${
                          isDark
                            ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                            : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
                        }`}
                      >
                        AI JOOD
                      </h3>
                      <p
                        className={`truncate text-[10px] font-medium ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {isAr
                          ? 'دردشة · اسأل عن العروض والأوقات'
                          : 'Chat · Your smart offer guide'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">

                    {aiChatMessages.length > 0 && !aiFeedbackMode ? (
                      <>
                        <button
                          type="button"
                          onClick={clearAiSearch}
                          className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border shadow-xs backdrop-blur-md transition active:scale-95 ${
                            isDark
                              ? 'border-[#60A5FA]/35 bg-[#0B4EA2]/35 text-[#93C5FD] hover:bg-[#0B4EA2]/50'
                              : 'border-[#0B4EA2]/20 bg-white/80 text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-white'
                          }`}
                          aria-label={isAr ? 'محادثة جديدة' : 'New Chat'}
                          title={isAr ? 'محادثة جديدة' : 'New Chat'}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAiFeedbackMode(true);
                          }}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[#154894] px-2.5 py-1 text-[10px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
                        >
                          <span>{isAr ? 'إنهاء وتقييم' : 'End Chat'}</span>
                        </button>
                      </>
                    ) : null}

                    <button
                      type="button"
                      onClick={handleRequestCloseAiFinder}
                      className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                        isDark
                          ? 'text-slate-200 hover:bg-white/20 hover:text-white'
                          : 'text-[#082B6B] hover:bg-white/90'
                      }`}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {aiFeedbackMode ? (
                /* Post-Chat Mood Check-in & AI Feedback View */
                <form
                  onSubmit={handleSubmitAiFeedback}
                  className="no-scrollbar relative z-10 flex-1 space-y-4 overflow-y-auto px-4 py-4"
                >
                  <div className="flex flex-col items-center text-center">
                    <JoodRoboMascot size="md" state="happy" />
                    <h4
                      className={`mt-2 text-[15px] font-extrabold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr
                        ? 'قبل المغادرة — هل وجدت جود مزاجك؟'
                        : 'Before you go — did JOOD find your MOOD?'}
                    </h4>
                    <p
                      className={`mt-0.5 text-[10.5px] font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {isAr
                        ? 'شاركنا شعورك وتقييمك لتحسين تجربة جود الذكية'
                        : 'Tell us how you feel now and rate your AI JOOD experience'}
                    </p>
                  </div>

                  {/* Mood Outcome Picker */}
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        {
                          id: 'much_better',
                          emoji: '😊',
                          label: isAr ? 'تحسّن كثيراً' : 'Much Better',
                        },
                        {
                          id: 'little_better',
                          emoji: '🙂',
                          label: isAr ? 'تحسّن قليلاً' : 'A Bit Better',
                        },
                        {
                          id: 'same',
                          emoji: '😐',
                          label: isAr ? 'نفس المزاج' : 'Same Mood',
                        },
                      ] as const
                    ).map((opt) => {
                      const active = aiMoodOutcome === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAiMoodOutcome(opt.id)}
                          className={`flex flex-col items-center gap-1 rounded-2xl border p-2.5 text-center transition active:scale-95 ${
                            active
                              ? isDark
                                ? 'border-[#60A5FA] bg-[#0B4EA2]/35 text-white shadow-sm'
                                : 'border-[#0B4EA2] bg-[#EFF5FF] text-[#082B6B] shadow-sm'
                              : `${glassCardClass} ${isDark ? 'text-slate-200' : 'text-slate-700'}`
                          }`}
                        >
                          <span className="text-xl leading-none">{opt.emoji}</span>
                          <span className="text-[10.5px] font-extrabold leading-tight">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* AI Rating & Quick Tags */}
                  <div className={`rounded-[22px] border p-3.5 ${glassCardClass}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11.5px] font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'تقييم مساعدة جود الذكية' : 'Feedback on AI JOOD'}
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setAiFeedbackRating(star)}
                            className="p-0.5 transition active:scale-90"
                            aria-label={`${star} stars`}
                          >
                            <Star
                              className={`h-4.5 w-4.5 ${
                                star <= aiFeedbackRating
                                  ? 'fill-amber-400 text-amber-400'
                                  : isDark
                                    ? 'text-slate-600'
                                    : 'text-slate-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(isAr
                        ? ['دردشة ودودة', 'اقتراحات دقيقة', 'سريعة ومفيدة', 'نحتاج عروضاً أكثر']
                        : ['Warm & Natural', 'Helpful Picks', 'Fast Replies', 'Need More Offers']
                      ).map((tag) => {
                        const selected = aiFeedbackTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setAiFeedbackTags((prev) =>
                                prev.includes(tag)
                                  ? prev.filter((t) => t !== tag)
                                  : [...prev, tag]
                              )
                            }
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-bold transition ${
                              selected
                                ? 'border-transparent bg-[#154894] text-white'
                                : `${glassSubtleClass} ${isDark ? 'text-slate-300' : 'text-[#082B6B]'}`
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      rows={2}
                      value={aiFeedbackComment}
                      onChange={(e) => setAiFeedbackComment(e.target.value)}
                      placeholder={
                        isAr
                          ? 'ملاحظات إضافية عن جود الذكية (اختياري)...'
                          : 'Any extra feedback for AI JOOD (optional)...'
                      }
                      className={`mt-2.5 w-full resize-none rounded-xl border px-3 py-2 text-[11px] focus:outline-none ${glassSubtleClass} ${
                        isDark
                          ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                          : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAiFeedbackMode(false);
                        setShowAiFinder(false);
                      }}
                      className={`min-h-[42px] flex-1 rounded-2xl border text-xs font-bold transition ${glassPillClass} ${
                        isDark ? 'text-slate-200 hover:bg-white/15' : 'text-[#082B6B] hover:bg-white'
                      }`}
                    >
                      {isAr ? 'تخطي وإغلاق' : 'Skip & Close'}
                    </button>
                    <button
                      type="submit"
                      className="min-h-[42px] flex-[1.5] rounded-2xl bg-[#154894] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      {isAr ? 'إرسال التقييم وإغلاق' : 'Submit & Close'}
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  {/* Scrollable Chat Thread */}
                  <div
                    ref={aiChatScrollRef}
                    className="no-scrollbar relative z-10 flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
                  >
                    {aiChatMessages.length === 0 ? (
                      <div className="flex flex-col items-center pt-2 text-center">
                        <div className="relative flex items-center justify-center">
                          <div
                            className={`pointer-events-none absolute h-20 w-20 rounded-full blur-xl ${
                              isDark
                                ? 'bg-gradient-to-tr from-[#60A5FA]/35 via-[#F472B6]/30 to-[#FB923C]/35'
                                : 'bg-gradient-to-tr from-[#0B4EA2]/22 via-[#9E1F63]/20 to-[#F57E25]/25'
                            }`}
                          />
                          <JoodRoboMascot size="lg" state={aiSearchLoading ? 'thinking' : 'idle'} />
                        </div>
                        <h4
                          className={`mt-2.5 text-[16px] font-extrabold tracking-tight ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {isAr
                            ? 'أخبر جود بمزاجك اليوم'
                            : 'Tell JOOD your MOOD'}
                        </h4>
                        <p
                          className={`mt-1 max-w-[265px] text-[11px] leading-snug font-medium ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {isAr
                            ? 'دردش بالكتابة أو الميكروفون لاكتشاف العروض والمسافات والأوقات'
                            : 'Chat or tap the mic to talk with JOOD about offers, distances & timings'}
                        </p>

                        <div className="mt-4 grid w-full grid-cols-2 gap-2.5">
                          {[
                            {
                              icon: <Coffee className="h-4 w-4" />,
                              iconBg: isDark ? 'bg-[#F57E25]/25 text-[#FB923C]' : 'bg-[#FFF5EE] text-[#F57E25]',
                              label: isAr ? 'متوتر · قهوة' : 'Coffee & Unwind',
                              sub: isAr ? 'أقرب المقاهي' : 'Warm cafes nearby',
                              prompt: isAr ? 'أشعر بالتوتر' : "I'm stressed",
                            },
                            {
                              icon: <Sparkles className="h-4 w-4" />,
                              iconBg: isDark ? 'bg-[#F472B6]/25 text-[#F472B6]' : 'bg-[#FDF2F8] text-[#9E1F63]',
                              label: isAr ? 'آيس كريم قريب' : 'Sweet Cravings',
                              sub: isAr ? 'خصم حتى 25%' : 'Ice cream & treats',
                              prompt: isAr ? 'آيس كريم قريب مني' : 'Ice cream nearby',
                            },
                            {
                              icon: <ShoppingBag className="h-4 w-4" />,
                              iconBg: isDark ? 'bg-[#60A5FA]/25 text-[#93C5FD]' : 'bg-[#EFF5FF] text-[#0B4EA2]',
                              label: isAr ? 'تسوق · فيلاجيو' : 'Mall Shopping',
                              sub: isAr ? 'على بُعد 2.5 كم' : 'Villaggio · 2.5 km',
                              prompt: isAr ? 'تسوق' : 'Shopping',
                            },
                            {
                              icon: <HeartPulse className="h-4 w-4" />,
                              iconBg: isDark ? 'bg-emerald-500/25 text-emerald-300' : 'bg-emerald-50 text-[#0E4D3A]',
                              label: isAr ? 'سبا وعافية' : 'Spa & Wellness',
                              sub: isAr ? 'خصومات استجمام' : 'Retreat privileges',
                              prompt: isAr
                                ? 'خصومات السبا والعافية والاسترخاء'
                                : 'Luxury spa and wellness discounts',
                            },
                          ].map((opt) => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => void runAiJoodSearch(opt.prompt)}
                              className={`group flex flex-col items-start gap-2 rounded-[20px] border p-3 text-start transition active:scale-[0.98] ${glassCardClass} ${
                                isDark
                                  ? 'hover:border-white/30'
                                  : 'hover:border-[#0B4EA2]/35'
                              }`}
                            >
                              <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${opt.iconBg}`}>
                                {opt.icon}
                              </span>
                              <div className="min-w-0 w-full">
                                <p
                                  className={`truncate text-[11.5px] font-extrabold ${
                                    isDark ? 'text-white' : 'text-[#082B6B]'
                                  }`}
                                >
                                  {opt.label}
                                </p>
                                <p
                                  className={`mt-0.5 truncate text-[9.5px] font-medium ${
                                    isDark ? 'text-slate-300' : 'text-slate-500'
                                  }`}
                                >
                                  {opt.sub}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      aiChatMessages.map((msg, idx) => {
                        const isLatestAssistant =
                          msg.role === 'assistant' && idx === aiChatMessages.length - 1;

                        if (msg.role === 'user') {
                          return (
                            <div key={msg.id} className="flex justify-end">
                              <div className="max-w-[82%] rounded-[20px] rounded-br-[6px] bg-gradient-to-r from-[#0B4EA2] to-[#1D4ED8] px-3.5 py-2.5 text-[11.5px] font-semibold text-white shadow-sm shadow-[#0B4EA2]/20">
                                {msg.text}
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div key={msg.id} className="space-y-2.5">
                            <div className="flex items-start gap-2">
                              <div
                                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border shadow-2xs ${
                                  isDark ? 'border-white/20 bg-white/10' : 'border-white/90 bg-white/80'
                                }`}
                              >
                                <JoodRoboMascot size="xs" state="happy" className="h-5.5 w-5.5" />
                              </div>
                              <div className="max-w-[85%] space-y-1.5">
                                <div
                                  className={`rounded-[20px] rounded-tl-[6px] border px-3.5 py-2.5 text-[11.5px] leading-relaxed font-medium whitespace-pre-line ${glassCardClass} ${
                                    isDark ? 'text-slate-100' : 'text-[#082B6B]'
                                  }`}
                                >
                                  {msg.text}
                                </div>

                                {msg.missedOfferTopic ? (
                                  <div className="flex flex-wrap items-center gap-1.5 ps-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setVendorReqName(msg.missedOfferTopic ?? '');
                                        setVendorReqSubmitted(null);
                                        setShowAiFinder(false);
                                        setShowRequestVendorSheet(true);
                                      }}
                                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[9.5px] font-bold transition active:scale-95 ${
                                        isDark
                                          ? 'border-[#F57E25]/45 bg-[#F57E25]/20 text-[#FDBA74]'
                                          : 'border-[#F57E25]/35 bg-[#FFF5EE] text-[#C2410C] hover:bg-[#FFEDD5]'
                                      }`}
                                    >
                                      <Store className="h-2.5 w-2.5" />
                                      <span>
                                        {isAr
                                          ? `ترشيح متجر «${msg.missedOfferTopic}»`
                                          : `Request "${msg.missedOfferTopic}"`}
                                      </span>
                                    </button>
                                  </div>
                                ) : null}
                              </div>
                            </div>

                            {msg.matches && msg.matches.length > 0 ? (
                              <div className="space-y-2 ps-9">
                                {msg.matches.slice(0, 3).map((match) => {
                                  const rawRec = OFFERS_DATA.find((o) => o.id === match.offerId);
                                  if (!rawRec) return null;
                                  const rec = getLocalizedOffer(rawRec, appLanguage);
                                  const recRating = getOfferRatingStats(rec);
                                  return (
                                    <button
                                      key={`${msg.id}-${rec.id}`}
                                      type="button"
                                      onClick={() => {
                                        handleOpenOffer(rec.id, { fromAiJood: true });
                                      }}
                                      className={`group flex w-full items-center justify-between gap-2.5 rounded-[20px] border p-2.5 transition active:scale-[0.99] ${glassCardClass} ${
                                        isAr ? 'text-right' : 'text-left'
                                      } ${
                                        isDark
                                          ? 'text-white hover:border-white/35'
                                          : 'text-slate-900 hover:border-[#0B4EA2]/35'
                                      }`}
                                    >
                                      <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[14px] bg-slate-100">
                                          {renderOfferMedia(
                                            rec,
                                            'h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                                          )}
                                          <span
                                            className="absolute bottom-1 left-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white text-[8px] font-extrabold text-white shadow-xs"
                                            style={{ backgroundColor: rec.badgeColor }}
                                          >
                                            {renderBrandEmblem(rec.id, rec.initials, 'h-2.5 w-2.5')}
                                          </span>
                                        </div>
                                        <div className="min-w-0">
                                          <div className="flex items-center justify-between gap-2">
                                            <p
                                              className={`truncate text-[12px] font-extrabold ${
                                                isDark ? 'text-white' : 'text-[#082B6B]'
                                              }`}
                                            >
                                              {rec.brand}
                                            </p>
                                          </div>
                                          <p className="mt-0.5 text-[10.5px] font-extrabold text-[#F57E25]">
                                            {rec.headline}
                                          </p>
                                          <p
                                            className={`mt-0.5 line-clamp-1 text-[10px] font-medium ${
                                              isDark ? 'text-slate-300' : 'text-slate-500'
                                            }`}
                                          >
                                            <span className={isDark ? 'text-amber-300' : 'text-amber-600'}>
                                              ★ {recRating.avg.toFixed(1)}
                                            </span>{' '}
                                            · {match.reason}
                                          </p>
                                        </div>
                                      </div>
                                      <span
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${
                                          isDark
                                            ? 'bg-white/10 text-[#FB923C]'
                                            : 'bg-[#FFF5EE] text-[#F57E25]'
                                        }`}
                                      >
                                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            ) : null}

                            {isLatestAssistant && msg.followUps && msg.followUps.length > 0 && !aiSearchLoading ? (
                              <div className="flex flex-wrap gap-1.5 ps-9 pt-0.5">
                                {msg.followUps.map((q) => (
                                  <button
                                    key={q}
                                    type="button"
                                    onClick={() => void runAiJoodSearch(q)}
                                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[10px] font-bold transition active:scale-95 ${glassPillClass} ${
                                      isDark
                                        ? 'border-[#60A5FA]/35 text-[#93C5FD] hover:bg-[#0B4EA2]/35'
                                        : 'text-[#082B6B] hover:border-[#0B4EA2]/45 hover:bg-white/90'
                                    }`}
                                  >
                                    <Sparkles className="h-2.5 w-2.5 text-[#F57E25]" />
                                    <span>{q}</span>
                                  </button>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        );
                      })
                    )}

                    {aiSearchLoading ? (
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                            isDark ? 'border-white/20 bg-white/10' : 'border-white/90 bg-white/80'
                          }`}
                        >
                          <JoodRoboMascot size="xs" state="thinking" className="h-5.5 w-5.5" />
                        </div>
                        <div
                          className={`rounded-[20px] rounded-tl-[6px] border px-3.5 py-2 text-[11px] font-semibold ${glassCardClass} ${
                            isDark ? 'text-slate-200' : 'text-[#082B6B]'
                          }`}
                        >
                          {isAr ? 'جود الذكية تكتب...' : 'AI JOOD is checking...'}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Sticky Bottom Frosted Chat Input */}
                  <div
                    className={`relative z-10 border-t px-4 pt-2.5 pb-[max(0.9rem,env(safe-area-inset-bottom))] backdrop-blur-2xl ${
                      isDark ? 'border-white/15 bg-[#08173A]/55' : 'border-white/85 bg-white/55'
                    }`}
                  >
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!aiChatInput.trim()) return;
                        void runAiJoodSearch(aiChatInput);
                      }}
                      className="rounded-2xl bg-gradient-to-r from-[#0B4EA2]/70 via-[#9E1F63]/70 to-[#F57E25]/75 p-[1.5px] shadow-[0_8px_22px_rgba(11,78,162,0.1)]"
                    >
                      <div
                        className={`flex items-center gap-1.5 rounded-[14.5px] px-2.5 py-1.5 backdrop-blur-xl ${
                          isDark ? 'bg-[#0B1E47]/78' : 'bg-white/82'
                        }`}
                      >
                        <input
                          type="text"
                          value={aiChatInput}
                          onChange={(e) => setAiChatInput(e.target.value)}
                          placeholder={
                            aiChatContextOfferIds.length > 0
                              ? isAr
                                ? 'أخبر جود بمزاجك أو اسأل عن المسافة والأوقات...'
                                : 'Tell JOOD your MOOD or ask distance & timing...'
                              : isAr
                                ? 'أخبر جود بمزاجك اليوم...'
                                : 'Tell JOOD your MOOD...'
                          }
                          className={`w-full bg-transparent px-1 text-xs font-medium focus:outline-none ${
                            isDark
                              ? 'text-white placeholder:text-slate-400'
                              : 'text-slate-800 placeholder:text-slate-400'
                          }`}
                        />
                        <button
                          type="submit"
                          disabled={aiSearchLoading || !aiChatInput.trim()}
                          className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-xl bg-[#154894] text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95 disabled:opacity-45"
                          aria-label={isAr ? 'إرسال' : 'Send'}
                        >
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </button>
                      </div>
                    </form>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : null}

        {/* JOOD Games / Bonus Privilege Sheet */}
        {showGamesSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setShowGamesSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="h-4.5 w-4.5 text-[#F57E25]" />
                  <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? 'عجلة مكافآت جود' : 'JOOD Privilege Spin'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGamesSheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-white/70'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1.5 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isAr
                  ? 'جرب السحب الأسبوعي للأعضاء للحصول على مكافأة فورية للضيافة أو القهوة.'
                  : 'Try your weekly member spin for an instant bonus dining or coffee perk.'}
              </p>
              <div
                className={`mt-3 rounded-2xl border p-4 text-center ${glassSubtleClass}`}
              >
                <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                  {bonusWon
                    ? isAr
                      ? 'تم فتح المكافأة: معجنات مجانية في كاريبو كوفي!'
                      : 'Bonus Unlocked: Free Pastry at Caribou Coffee!'
                    : isAr
                      ? 'اضغط أدناه للكشف عن امتياز اليوم الإضافي'
                      : 'Tap below to reveal today’s bonus privilege'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBonusWon('Bonus Unlocked: Free Pastry at Caribou Coffee!');
                    showToast(
                      isAr ? 'تمت إضافة المكافأة إلى حساب جود' : 'Bonus reward added to My JOOD'
                    );
                  }}
                  className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#154894] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {bonusWon ? (isAr ? 'تمت المطالبة' : 'Claimed') : isAr ? 'أدر واربح' : 'Spin & Unlock'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* Support Request Sheet — Prime Member Only · Direct Email, Call & AI JOOD Compose */}
        {showSupportSheet && isPrimeMember ? (() => {
          const localizedSupportOffers = OFFERS_DATA.map((o) =>
            getLocalizedOffer(o, appLanguage)
          );
          const selectedSupportOfferRaw =
            supportTopic === 'Offer Issue' && supportOfferId
              ? OFFERS_DATA.find((o) => o.id === supportOfferId) ?? null
              : null;
          const selectedSupportOffer = selectedSupportOfferRaw
            ? localizedSupportOffers.find((o) => o.id === selectedSupportOfferRaw.id) ?? null
            : null;
          const supportOfferBranches = selectedSupportOfferRaw
            ? getLocalizedBranches(selectedSupportOfferRaw, appLanguage)
            : [];
          const selectedSupportBranch =
            supportOfferBranches.find((b) => b.id === supportBranchId) ?? null;

          const effectiveSubject =
            supportSubject.trim() ||
            (selectedSupportOffer
              ? `JOOD Offer Issue: ${selectedSupportOffer.brand}${selectedSupportBranch ? ` (${selectedSupportBranch.name})` : ''} (${activeProfile.memberId})`
              : `JOOD Support · ${supportTopic} (${activeProfile.memberId})`);
          const mailtoBody = [
            supportMessage.trim() ||
              (isAr ? 'مرحباً فريق دعم جود،' : 'Hello JOOD Support Team,'),
            '',
            `Member: ${activeProfile.fullName} (${activeProfile.memberId})`,
            `Email: ${activeProfile.email}`,
          ].join('\n');
          const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
            effectiveSubject
          )}&body=${encodeURIComponent(mailtoBody)}`;

          const closeSupportSheet = () => {
            setShowSupportSheet(false);
            setSupportOfferId('');
            setSupportBranchId('');
            setSupportKeywords('');
            setSupportComposingAi(false);
            setSupportError(null);
            setSupportSentResult(null);
            setSupportSending(false);
          };

          const handleComposeSupportEmailWithAi = async () => {
            const trimmedKeywords = supportKeywords.trim();
            if (trimmedKeywords.length < 2) {
              setSupportError(
                isAr
                  ? 'يرجى إدخال كلمات مفتاحية للمشكلة لتتمكن جود الذكية من صياغة البريد.'
                  : 'Enter a few issue keywords so AI JOOD can compose your email.'
              );
              return;
            }

            setSupportError(null);
            setSupportComposingAi(true);
            try {
              const response = await fetch('/api/ai-jood/compose-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  keywords: trimmedKeywords,
                  topic: supportTopic,
                  offerBrand: selectedSupportOffer?.brand ?? '',
                  offerHeadline: selectedSupportOffer?.headline ?? '',
                  offerLocation: selectedSupportBranch
                    ? `${selectedSupportBranch.name}, ${selectedSupportBranch.area}`
                    : selectedSupportOffer?.location ?? '',
                  memberName: activeProfile.fullName,
                  memberId: activeProfile.memberId,
                  memberEmail: activeProfile.email,
                  language: appLanguage,
                }),
              });

              const data = await response.json().catch(() => ({}));
              if (!response.ok) {
                setSupportError(
                  typeof data?.error === 'string' && data.error
                    ? data.error
                    : isAr
                      ? 'تعذر صياغة البريد عبر جود الذكية.'
                      : 'AI JOOD could not compose the email right now.'
                );
                return;
              }

              if (typeof data?.subject === 'string' && data.subject.trim()) {
                setSupportSubject(data.subject.trim());
              }
              if (typeof data?.body === 'string' && data.body.trim()) {
                setSupportMessage(data.body.trim());
              }
              showToast(
                isAr
                  ? 'صاغت جود الذكية رسالة الدعم لك'
                  : 'AI JOOD drafted your support email'
              );
            } catch {
              setSupportError(
                isAr
                  ? 'تعذر الاتصال بمساعد جود الذكي حالياً.'
                  : 'Could not reach AI JOOD right now.'
              );
            } finally {
              setSupportComposingAi(false);
            }
          };

          const handleSendDirectEmail = (e: React.FormEvent) => {
            e.preventDefault();
            const trimmed = supportMessage.trim();
            if (trimmed.length < 3) {
              setSupportError(
                isAr
                  ? 'يرجى كتابة تفاصيل استفسارك قبل الإرسال.'
                  : 'Please enter your message before sending.'
              );
              return;
            }
            setSupportError(null);
            setSupportSending(true);
            const ticketId = `JOOD-${Math.floor(1000 + Math.random() * 9000)}`;
            window.setTimeout(() => {
              setSupportSending(false);
              setSupportSentResult({
                ticketId,
                to: SUPPORT_EMAIL,
                delivery: 'demo',
              });
              setSupportOfferId('');
              setSupportBranchId('');
              setSupportKeywords('');
              setSupportMessage('');
              setSupportSubject('');
              showToast(
                isAr
                  ? `تم إرسال البريد إلى ${SUPPORT_EMAIL}`
                  : `Email sent to ${SUPPORT_EMAIL}`
              );
            }, 350);
          };

          const quickKeywordChips =
            supportTopic === 'Offer Issue'
              ? isAr
                ? ['رفض الخصم عند الكاشير', 'العرض منتهي مبكراً', 'نسبة خصم غير صحيحة']
                : ['Discount rejected at counter', 'Wrong discount applied', 'Offer expired early']
              : supportTopic === 'Digital Card'
                ? isAr
                  ? ['البطاقة لا تفتح', 'مشكلة الإضافة للمحفظة']
                  : ['Digital card not loading', 'Add to Wallet issue']
                : supportTopic === 'Family Pass'
                  ? isAr
                    ? ['دعوة العائلة لم تصل', 'استبدال فرد عائلة']
                    : ['Family invite not received', 'Replace family member']
                  : isAr
                    ? ['تحديث بيانات الحساب', 'استفسار عام']
                    : ['Account update needed', 'General inquiry'];

          return (
            <div
              className="absolute inset-0 z-40 flex items-end bg-slate-950/45 backdrop-blur-xs"
              onClick={closeSupportSheet}
            >
              <div
                className={`relative flex h-[88%] w-full flex-col overflow-hidden rounded-t-[30px] border-t transition-colors ${screenMeshClass} ${
                  isDark
                    ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.72)]'
                    : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Same Ambient Glass Orbs & Subtle Coral Dot Accent as AI JOOD & Home Page */}
                {renderGlassOrbs()}
                <svg
                  viewBox="0 0 90 70"
                  className={`pointer-events-none absolute top-4 right-2 h-18 w-22 ${
                    isDark ? 'opacity-20' : 'opacity-30'
                  }`}
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3].map((r) =>
                    [0, 1, 2, 3, 4].map((c) => (
                      <rect
                        key={`supd-${r}-${c}`}
                        x={12 + c * 15}
                        y={8 + r * 14}
                        width={3}
                        height={3}
                        rx={0.8}
                        fill="#F57E25"
                        fillOpacity={Math.max(0.15, (c + (4 - r)) * 0.08)}
                      />
                    ))
                  )}
                </svg>

                {/* Top Handle & Translucent Frosted Header (matching AI JOOD) */}
                <div
                  className={`relative z-10 border-b px-4 pt-2 pb-3 backdrop-blur-xl ${
                    isDark
                      ? 'border-white/15 bg-[#08173A]/45'
                      : 'border-white/80 bg-white/45'
                  }`}
                >
                  <div
                    className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                      isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border shadow-xs ${
                          isDark
                            ? 'border-white/20 bg-white/10'
                            : 'border-white/90 bg-white/75'
                        }`}
                      >
                        <Headphones
                          className={`h-4.5 w-4.5 ${
                            isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`bg-gradient-to-r bg-clip-text text-[14.5px] leading-tight font-extrabold tracking-tight text-transparent ${
                            isDark
                              ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                              : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
                          }`}
                        >
                          {isAr ? 'طلب الدعم الفني' : 'Support Request'}
                        </h3>
                        <p
                          className={`truncate text-[10px] font-medium ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {isAr
                            ? `عضوية أساسية · ${activeProfile.memberId}`
                            : `Prime Support · ID ${activeProfile.memberId}`}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closeSupportSheet}
                      className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                        isDark
                          ? 'text-slate-200 hover:bg-white/20 hover:text-white'
                          : 'text-[#082B6B] hover:bg-white/90'
                      }`}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Scrollable Body */}
                <div className="no-scrollbar relative z-10 flex-1 overflow-y-auto px-4 py-3.5">
                  {/* Direct Contact Bar: Direct Email & Direct Call */}
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={mailtoHref}
                      className={`flex min-h-[46px] items-center gap-2 rounded-2xl border px-3 py-2 backdrop-blur-xl transition active:scale-[0.98] ${glassCardClass} ${
                        isDark ? 'hover:bg-white/12' : 'hover:border-[#0B4EA2]/35 hover:bg-white/90'
                      }`}
                    >
                      <Mail className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#60A5FA]' : 'text-[#082B6B]'}`} />
                      <div className="min-w-0">
                        <p className={`text-[9px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {isAr ? 'بريد مباشر' : 'Email Support'}
                        </p>
                        <p
                          dir="ltr"
                          className={`truncate text-[10.5px] font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}
                        >
                          {SUPPORT_EMAIL}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`tel:${SUPPORT_PHONE_TEL}`}
                      className={`flex min-h-[46px] items-center gap-2 rounded-2xl border px-3 py-2 backdrop-blur-xl transition active:scale-[0.98] ${glassCardClass} ${
                        isDark ? 'hover:bg-white/12' : 'hover:border-[#0B4EA2]/35 hover:bg-white/90'
                      }`}
                    >
                      <Phone className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#60A5FA]' : 'text-[#082B6B]'}`} />
                      <div className="min-w-0">
                        <p className={`text-[9px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {isAr ? 'اتصال مباشر' : 'Call Direct'}
                        </p>
                        <p
                          dir="ltr"
                          className={`font-mono-num truncate text-[10.5px] font-bold tabular-nums ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {SUPPORT_PHONE_DISPLAY}
                        </p>
                      </div>
                    </a>
                  </div>

                  {supportSentResult ? (
                    <div className="mt-6 space-y-3">
                      <div
                        className={`rounded-3xl border p-6 text-center backdrop-blur-xl ${glassCardClass}`}
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p
                          className={`mt-3 text-sm font-extrabold ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {isAr
                            ? 'تم إرسال رسالتك بنجاح من تطبيق جود'
                            : 'Email Sent Directly from JOOD'}
                        </p>
                        <p
                          className={`mt-1.5 text-xs font-medium ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {isAr ? 'إلى' : 'To'}:{' '}
                          <span dir="ltr" className="font-bold">
                            {supportSentResult.to}
                          </span>{' '}
                          ·{' '}
                          <span className="font-mono-num font-bold">
                            #{supportSentResult.ticketId}
                          </span>
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setSupportSentResult(null)}
                          className={`min-h-[44px] rounded-full border text-xs font-bold transition ${glassPillClass} ${
                            isDark ? 'text-white hover:bg-white/15' : 'text-[#082B6B] hover:bg-white/90'
                          }`}
                        >
                          {isAr ? 'رسالة أخرى' : 'Send Another'}
                        </button>
                        <button
                          type="button"
                          onClick={closeSupportSheet}
                          className="min-h-[44px] rounded-full bg-[#154894] text-xs font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                        >
                          {isAr ? 'تم' : 'Done'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form id="jood-support-form" onSubmit={(e) => void handleSendDirectEmail(e)} className="mt-3 space-y-2.5">
                      <p
                        className={`text-[10.5px] font-medium ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        <span>{isAr ? 'إرسال إلى: ' : 'To: '}</span>
                        <span dir="ltr" className="font-bold">
                          {SUPPORT_EMAIL}
                        </span>
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            { id: 'Digital Card', label: isAr ? 'البطاقة الرقمية' : 'Digital Card' },
                            { id: 'Offer Issue', label: isAr ? 'مشكلة في العرض' : 'Offer Issue' },
                            { id: 'Family Pass', label: isAr ? 'بطاقة العائلة' : 'Family Pass' },
                            { id: 'General', label: isAr ? 'عام' : 'General' },
                          ] as const
                        ).map((topic) => (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => setSupportTopic(topic.id)}
                            className={`rounded-xl border px-2.5 py-1.5 text-[10.5px] font-bold transition ${
                              supportTopic === topic.id
                                ? 'border-[#154894] bg-[#154894] text-white shadow-xs'
                                : `${glassPillClass} ${
                                    isDark
                                      ? 'text-slate-200 hover:bg-white/15'
                                      : 'text-slate-700 hover:bg-white/90'
                                  }`
                            }`}
                          >
                            {topic.label}
                          </button>
                        ))}
                      </div>

                      {/* Specific Offer Picker when Offer Issue is selected */}
                      {supportTopic === 'Offer Issue' ? (
                        <div
                          className={`rounded-2xl border p-2.5 backdrop-blur-xl ${glassCardClass}`}
                        >
                          <label
                            htmlFor="jood-support-offer-select"
                            className={`block text-[10px] font-extrabold uppercase tracking-wide ${
                              isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                            }`}
                          >
                            {isAr ? 'اختر العرض المتعلق بالمشكلة' : 'Select Specific Offer'}
                          </label>
                          <select
                            id="jood-support-offer-select"
                            value={supportOfferId}
                            onChange={(e) => {
                              setSupportOfferId(e.target.value);
                              setSupportBranchId('');
                            }}
                            className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-[11px] font-bold focus:outline-none ${glassPillClass} ${
                              isDark
                                ? 'bg-[#0E2452]/80 text-white focus:border-[#60A5FA]'
                                : 'bg-white/90 text-[#082B6B] focus:border-[#0B4EA2]'
                            }`}
                          >
                            <option value="">
                              {isAr ? '— عرض عام / غير مدرج —' : '— General / Other Offer —'}
                            </option>
                            {localizedSupportOffers.map((offer) => (
                              <option key={offer.id} value={offer.id}>
                                {offer.brand} · {offer.headline}
                              </option>
                            ))}
                          </select>

                          {supportOfferBranches.length > 1 ? (
                            <div className="mt-2">
                              <label
                                htmlFor="jood-support-branch-select"
                                className={`block text-[9.5px] font-bold uppercase tracking-wide ${
                                  isDark ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                {isAr
                                  ? `الفرع المتأثر (${supportOfferBranches.length} فروع)`
                                  : `Specific Branch (${supportOfferBranches.length} outlets)`}
                              </label>
                              <select
                                id="jood-support-branch-select"
                                value={supportBranchId}
                                onChange={(e) => setSupportBranchId(e.target.value)}
                                className={`mt-1 w-full rounded-xl border px-3 py-2 text-[11px] font-semibold focus:outline-none ${glassPillClass} ${
                                  isDark
                                    ? 'bg-[#0E2452]/80 text-white focus:border-[#60A5FA]'
                                    : 'bg-white/90 text-[#082B6B] focus:border-[#0B4EA2]'
                                }`}
                              >
                                <option value="">
                                  {isAr ? '— جميع الفروع / فرع آخر —' : '— All / Any Branch —'}
                                </option>
                                {supportOfferBranches.map((branch) => (
                                  <option key={branch.id} value={branch.id}>
                                    {branch.name} · {branch.area}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      {/* AI JOOD Compose Email Assistant */}
                      <div
                        className={`rounded-2xl border p-3 backdrop-blur-xl ${glassCardClass} ${
                          isDark ? 'border-[#38BDF8]/25' : 'border-white/90'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <JoodRoboMascot
                              size="xs"
                              state={supportComposingAi ? 'thinking' : 'idle'}
                              className="h-5 w-5"
                            />
                            <span
                              className={`text-[11px] font-extrabold ${
                                isDark ? 'text-white' : 'text-[#082B6B]'
                              }`}
                            >
                              {isAr ? 'جود الذكية · صياغة البريد' : 'AI JOOD · Compose Email'}
                            </span>
                          </div>
                          <span
                            className={`text-[9.5px] font-semibold ${
                              isDark ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {isAr ? 'من كلمات مفتاحية' : 'From keywords'}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center gap-1.5">
                          <input
                            type="text"
                            value={supportKeywords}
                            onChange={(e) => {
                              setSupportKeywords(e.target.value);
                              if (supportError) setSupportError(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                void handleComposeSupportEmailWithAi();
                              }
                            }}
                            placeholder={
                              isAr
                                ? 'مثال: رفض خصم كاريبو كوفي في فيلاجيو...'
                                : 'Keywords (e.g. Caribou Coffee discount rejected)...'
                            }
                            className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-[11px] focus:outline-none ${glassPillClass} ${
                              isDark
                                ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                                : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => void handleComposeSupportEmailWithAi()}
                            disabled={supportComposingAi || !supportKeywords.trim()}
                            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 rounded-xl bg-[#154894] px-3 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-[0.98] disabled:opacity-50"
                          >
                            {supportComposingAi ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="h-3.5 w-3.5" />
                            )}
                            <span>
                              {supportComposingAi
                                ? isAr
                                  ? 'صياغة...'
                                  : 'Drafting...'
                                : isAr
                                  ? 'صياغة'
                                  : 'Compose'}
                            </span>
                          </button>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1">
                          {quickKeywordChips.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => {
                                setSupportKeywords(chip);
                                if (supportError) setSupportError(null);
                              }}
                              className={`rounded-lg border px-2 py-0.5 text-[9.5px] font-semibold transition ${glassPillClass} ${
                                isDark
                                  ? 'text-slate-300 hover:bg-white/15'
                                  : 'text-slate-600 hover:bg-white'
                              }`}
                            >
                              + {chip}
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        value={supportSubject}
                        onChange={(e) => setSupportSubject(e.target.value)}
                        placeholder={
                          isAr
                            ? `الموضوع: دعم جود · ${supportTopic}`
                            : `Subject: JOOD Support · ${supportTopic}`
                        }
                        className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs backdrop-blur-xl focus:outline-none ${glassCardClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />

                      <textarea
                        rows={6}
                        value={supportMessage}
                        onChange={(e) => {
                          setSupportMessage(e.target.value);
                          if (supportError) setSupportError(null);
                        }}
                        placeholder={
                          isAr
                            ? 'اكتب رسالتك ليتم إرسالها مباشرة عبر البريد إلى دعم جود...'
                            : 'Write your message to send an email directly to JOOD support...'
                        }
                        className={`w-full resize-none rounded-2xl border p-3.5 text-xs leading-relaxed backdrop-blur-xl focus:outline-none ${glassCardClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />

                      {supportError ? (
                        <p className="text-[11px] font-semibold text-rose-500">
                          {supportError}
                        </p>
                      ) : null}
                    </form>
                  )}
                </div>

                {/* Translucent Bottom Action Bar (matching AI JOOD footer) */}
                {!supportSentResult ? (
                  <div
                    className={`relative z-10 border-t px-4 pt-2.5 pb-4 backdrop-blur-xl ${
                      isDark
                        ? 'border-white/15 bg-[#08173A]/60'
                        : 'border-white/85 bg-white/55'
                    }`}
                  >
                    <button
                      type="submit"
                      form="jood-support-form"
                      disabled={supportSending}
                      className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#154894] text-xs font-bold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98] disabled:opacity-60"
                    >
                      {supportSending ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Send className="h-3.5 w-3.5 rtl:rotate-180" />
                      )}
                      <span>
                        {supportSending
                          ? isAr
                            ? 'جاري إرسال البريد...'
                            : 'Sending Email...'
                          : isAr
                            ? 'إرسال البريد مباشرة'
                            : 'Send Email Directly'}
                      </span>
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })() : null}

        {/* Request Vendor Sheet */}
        {showRequestVendorSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/45 backdrop-blur-xs"
            onClick={() => setShowRequestVendorSheet(false)}
          >
            <div
              className={`relative flex max-h-[86%] w-full flex-col overflow-hidden rounded-t-[30px] border-t transition-colors ${screenMeshClass} ${
                isDark
                  ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.72)]'
                  : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {renderGlassOrbs()}
              <div
                className={`relative z-10 border-b px-4 pt-2 pb-3 backdrop-blur-xl ${
                  isDark ? 'border-white/15 bg-[#08173A]/45' : 'border-white/80 bg-white/45'
                }`}
              >
                <div
                  className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                    isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                  }`}
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-white shadow-sm">
                      <Store className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                        {isAr ? 'اقتراح متجر جديد' : 'Request Vendor'}
                      </h3>
                      <p className={`text-[10.5px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                        {isAr
                          ? 'رشّح متجراً أو علامة تجارية لفريق جود'
                          : 'Nominate a brand for QF Procurement'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRequestVendorSheet(false)}
                    className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border ${glassPillClass}`}
                    aria-label={isAr ? 'إغلاق' : 'Close'}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="no-scrollbar relative z-10 flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {vendorReqSubmitted ? (
                  <div className={`rounded-[22px] border p-5 text-center ${glassCardClass}`}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h4 className={`mt-3 text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                      {isAr ? 'تم إرسال اقتراحك بنجاح' : 'Vendor Request Submitted'}
                    </h4>
                    <p className={`mt-1 text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isAr
                        ? `شكراً لاقتراحك «${vendorReqSubmitted.brand}» (${vendorReqSubmitted.category}). رقم المتابعة: ${vendorReqSubmitted.refId}`
                        : `Thank you for nominating "${vendorReqSubmitted.brand}" (${vendorReqSubmitted.category}). Reference: ${vendorReqSubmitted.refId}`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVendorReqSubmitted(null);
                        setVendorReqName('');
                        setVendorReqLocation('');
                        setVendorReqNotes('');
                      }}
                      className="mt-4 inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#154894] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      {isAr ? 'اقتراح متجر آخر' : 'Request Another Vendor'}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const cleanName = vendorReqName.trim();
                      if (cleanName.length < 2) {
                        showToast(
                          isAr ? 'يرجى كتابة اسم المتجر أولاً' : 'Please enter a vendor name'
                        );
                        return;
                      }
                      const refId = `VR-${Math.floor(1000 + Math.random() * 9000)}`;
                      setVendorReqSubmitted({
                        brand: cleanName,
                        category: vendorReqCategory,
                        refId,
                      });
                      showToast(
                        isAr
                          ? `تم إرسال ترشيح ${cleanName}`
                          : `Submitted request for ${cleanName}`
                      );
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label className={`mb-1 block text-[11px] font-bold ${isDark ? 'text-slate-200' : 'text-[#082B6B]'}`}>
                        {isAr ? 'اسم العلامة التجارية أو المتجر *' : 'Brand / Vendor Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={vendorReqName}
                        onChange={(e) => setVendorReqName(e.target.value)}
                        placeholder={isAr ? 'مثال: هارودز، أبل، فور سيزونز...' : 'e.g. Nobu Doha, Apple, Four Seasons...'}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${glassSubtleClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`mb-1.5 block text-[11px] font-bold ${isDark ? 'text-slate-200' : 'text-[#082B6B]'}`}>
                        {isAr ? 'الفئة' : 'Category'}
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {(['Dining', 'Shopping', 'Wellness', 'Travel'] as const).map((cat) => {
                          const active = vendorReqCategory === cat;
                          const label = isAr
                            ? cat === 'Dining'
                              ? 'مطاعم'
                              : cat === 'Shopping'
                                ? 'تسوق'
                                : cat === 'Wellness'
                                  ? 'عافية'
                                  : 'سفر'
                            : cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setVendorReqCategory(cat)}
                              className={`rounded-xl border py-2 text-[10.5px] font-bold transition ${
                                active
                                  ? 'border-transparent bg-[#154894] text-white shadow-xs'
                                  : `${glassSubtleClass} ${isDark ? 'text-slate-300' : 'text-[#082B6B]'}`
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className={`mb-1 block text-[11px] font-bold ${isDark ? 'text-slate-200' : 'text-[#082B6B]'}`}>
                        {isAr ? 'الموقع أو المجمع (اختياري)' : 'Mall / Location (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={vendorReqLocation}
                        onChange={(e) => setVendorReqLocation(e.target.value)}
                        placeholder={isAr ? 'مثال: بلاس فاندوم، مشيرب...' : 'e.g. Place Vendôme, Msheireb...'}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${glassSubtleClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`mb-1 block text-[11px] font-bold ${isDark ? 'text-slate-200' : 'text-[#082B6B]'}`}>
                        {isAr ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                      </label>
                      <textarea
                        rows={2}
                        value={vendorReqNotes}
                        onChange={(e) => setVendorReqNotes(e.target.value)}
                        placeholder={
                          isAr
                            ? 'ما نوع الخصم أو الامتياز الذي تتمناه؟'
                            : 'Preferred discount or perk details...'
                        }
                        className={`w-full resize-none rounded-xl border px-3.5 py-2 text-xs focus:outline-none ${glassSubtleClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-[#154894] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.22)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      <Send className="h-3.5 w-3.5 rtl:rotate-180" />
                      <span>{isAr ? 'إرسال ترشيح المتجر' : 'Submit Vendor Request'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* Offer Polls Sheet */}
        {showOfferPollsSheet ? (() => {
          const polls = [
            {
              id: 'poll-category',
              question: isAr
                ? 'ما الفئة التي تفضل توسيع عروضها الشهر القادم؟'
                : 'Which category should JOOD expand next month?',
              options: [
                { id: 'hotels', label: isAr ? 'الفنادق والمنتجعات الفاخرة' : 'Luxury Hotels & Staycations', base: 42 },
                { id: 'family-parks', label: isAr ? 'الترفيه والحدائق العائلية' : 'Family Parks & Entertainment', base: 28 },
                { id: 'coffee', label: isAr ? 'المقاهي والمخابز المختصة' : 'Specialty Coffee & Bakeries', base: 19 },
                { id: 'fitness', label: isAr ? 'الأندية الرياضية والعافية' : 'Health & Fitness Clubs', base: 11 },
              ],
            },
            {
              id: 'poll-national-day',
              question: isAr
                ? 'ما نوع العرض المفضل لعروض اليوم الوطني؟'
                : 'Preferred format for Qatar National Day offers?',
              options: [
                { id: 'flat-pct', label: isAr ? 'خصم مباشر بنسبة ثابتة' : 'Instant Flat % Discount', base: 51 },
                { id: 'two-for-one', label: isAr ? 'قسائم 2 مقابل 1 للأعضاء' : '2-for-1 Member Vouchers', base: 31 },
                { id: 'family-bundle', label: isAr ? 'باقات عائلية خاصة' : 'Exclusive Family Bundle Passes', base: 18 },
              ],
            },
            {
              id: 'poll-hub',
              question: isAr
                ? 'أي منطقة تجارية تحتاج لمزيد من شركاء المطاعم؟'
                : 'Which hub needs more dining partners?',
              options: [
                { id: 'vendome', label: isAr ? 'بلاس فاندوم · لوسيل' : 'Place Vendôme · Lusail', base: 36 },
                { id: 'msheireb', label: isAr ? 'مشيرب قلب الدوحة' : 'Msheireb Downtown Doha', base: 29 },
                { id: 'moq', label: isAr ? 'قطر مول · الريان' : 'Mall of Qatar · Al Rayyan', base: 22 },
                { id: 'pearl', label: isAr ? 'اللؤلؤة قطر' : 'The Pearl Qatar', base: 13 },
              ],
            },
          ];

          return (
            <div
              className="absolute inset-0 z-40 flex items-end bg-slate-950/45 backdrop-blur-xs"
              onClick={() => setShowOfferPollsSheet(false)}
            >
              <div
                className={`relative flex max-h-[88%] w-full flex-col overflow-hidden rounded-t-[30px] border-t transition-colors ${screenMeshClass} ${
                  isDark
                    ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.72)]'
                    : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {renderGlassOrbs()}
                <div
                  className={`relative z-10 border-b px-4 pt-2 pb-3 backdrop-blur-xl ${
                    isDark ? 'border-white/15 bg-[#08173A]/45' : 'border-white/80 bg-white/45'
                  }`}
                >
                  <div
                    className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                      isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-white shadow-sm">
                        <BarChart3 className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                          {isAr ? 'تصويت العروض' : 'Offer Polls'}
                        </h3>
                        <p className={`text-[10.5px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                          {isAr
                            ? 'شارك برأيك لتشكيل مزايا جود القادمة'
                            : 'Help shape upcoming QF member offers'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOfferPollsSheet(false)}
                      className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border ${glassPillClass}`}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="no-scrollbar relative z-10 flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {polls.map((poll) => {
                    const userChoice = pollVotes[poll.id];
                    const totalVotes =
                      poll.options.reduce((sum, o) => sum + o.base, 0) + (userChoice ? 1 : 0);
                    return (
                      <div key={poll.id} className={`rounded-[22px] border p-3.5 ${glassCardClass}`}>
                        <p className={`text-xs font-extrabold leading-snug ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                          {poll.question}
                        </p>
                        <div className="mt-2.5 space-y-1.5">
                          {poll.options.map((opt) => {
                            const selected = userChoice === opt.id;
                            const count = opt.base + (selected ? 1 : 0);
                            const pct = Math.round((count / totalVotes) * 100);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setPollVotes((prev) => ({ ...prev, [poll.id]: opt.id }));
                                  showToast(
                                    isAr ? 'تم تسجيل صوتك · شكراً لك!' : 'Vote recorded · Thank you!'
                                  );
                                }}
                                className={`relative w-full overflow-hidden rounded-xl border px-3 py-2 text-start transition active:scale-[0.99] ${
                                  selected
                                    ? isDark
                                      ? 'border-[#60A5FA]/70 bg-[#0B4EA2]/25'
                                      : 'border-[#0B4EA2]/50 bg-[#EFF5FF]/85'
                                    : `${glassSubtleClass} hover:border-[#0B4EA2]/30`
                                }`}
                              >
                                {userChoice ? (
                                  <div
                                    className={`pointer-events-none absolute inset-y-0 start-0 transition-all duration-500 ${
                                      selected
                                        ? isDark
                                          ? 'bg-[#0B4EA2]/35'
                                          : 'bg-[#0B4EA2]/12'
                                        : isDark
                                          ? 'bg-white/5'
                                          : 'bg-slate-200/45'
                                    }`}
                                    style={{ width: `${pct}%` }}
                                  />
                                ) : null}
                                <div className="relative z-10 flex items-center justify-between gap-2">
                                  <span className={`text-[11px] font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                                    {opt.label}
                                  </span>
                                  {userChoice ? (
                                    <span className="font-mono-num shrink-0 text-[10.5px] font-extrabold text-[#F57E25]">
                                      {pct}%
                                    </span>
                                  ) : null}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })() : null}



        {/* About JOOD / Privacy Policy / Terms of Service Sheet */}
        {profileDocSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setProfileDocSheet(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300/80'
                }`}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {profileDocSheet === 'about' ? (
                    <Info className="h-4.5 w-4.5 text-[#0E4D3A]" />
                  ) : profileDocSheet === 'privacy' ? (
                    <ShieldCheck className="h-4.5 w-4.5 text-[#9E1F63]" />
                  ) : (
                    <FileText className="h-4.5 w-4.5 text-[#F57E25]" />
                  )}
                  <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {profileDocSheet === 'about'
                      ? isAr
                        ? 'عن برنامج جود'
                        : 'About JOOD'
                      : profileDocSheet === 'privacy'
                        ? isAr
                          ? 'سياسة الخصوصية'
                          : 'Privacy Policy'
                        : isAr
                          ? 'الشروط والأحكام'
                          : 'Terms of Service'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileDocSheet(null)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`mt-3 space-y-2.5 text-[11.5px] leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {profileDocSheet === 'about' ? (
                  isAr ? (
                    <>
                      <p>
                        يعد <strong className={isDark ? 'text-white' : 'text-[#082B6B]'}>برنامج جود للامتيازات</strong> مبادرة مزايا مؤسسية ونمط حياة حصرية بدعم من مشتريات مؤسسة قطر للموظفين وأعضاء هيئة التدريس والخريجين وأعضاء العائلة المؤهلين.
                      </p>
                      <p>
                        أبرز بطاقة جود الرقمية النشطة لدى شركائنا في الضيافة والتسوق والعافية والسفر في أنحاء قطر للاستفادة الفورية من العروض.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        The <strong className={isDark ? 'text-white' : 'text-[#082B6B]'}>JOOD Privilege Program</strong> is an
                        exclusive lifestyle and corporate benefits initiative powered by Qatar
                        Foundation Procurement for eligible employees, faculty, alumni, and Family
                        members.
                      </p>
                      <p>
                        Present your active Digital JOOD Card across dining, shopping, wellness, and
                        travel partners across Qatar to unlock instant privileges.
                      </p>
                    </>
                  )
                ) : profileDocSheet === 'privacy' ? (
                  isAr ? (
                    <>
                      <p>
                        تحترم مؤسسة قطر خصوصيتك. يستخدم ملفك الشخصي في جود بيانات تحقق محدودة ({activeProfile.memberId}) موثقة بأمان عبر حسابك المؤسسي.
                      </p>
                      <p>
                        بطاقة جود الرقمية الخاصة بك موثقة بأمان عبر حسابك المؤسسي، ولا تتم مشاركة تفضيلاتك الشخصية مطلقاً مع معلنين خارجيين.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Qatar Foundation respects your privacy. Your JOOD profile uses minimal
                        verification details ({activeProfile.memberId}) authenticated securely via
                        your institutional account.
                      </p>
                      <p>
                        Your JOOD Digital ID card is verified securely via your institutional account, and
                        personal preferences are never shared with third-party advertisers.
                      </p>
                    </>
                  )
                ) : isAr ? (
                  <>
                    <p>
                      تسري امتيازات جود حصرياً للأعضاء النشطين وحاملي بطاقة العائلة المسجلين عند إبراز بطاقة جود الرقمية المباشرة قبل إتمام الدفع.
                    </p>
                    <p>
                      لا يمكن دمج خصومات المتاجر مع عروض ترويجية خارجية ما لم ينص على ذلك صراحةً في شروط العرض.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      JOOD privileges are valid strictly for active members and registered Family
                      pass holders upon presenting a live Digital JOOD Card prior to
                      checkout.
                    </p>
                    <p>
                      Merchant discounts cannot be combined with external promotions unless
                      explicitly stated in the offer terms.
                    </p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setProfileDocSheet(null)}
                className="mt-4 min-h-[40px] w-full rounded-full bg-[#154894] text-xs font-bold text-white transition hover:bg-[#0F3A7A] active:scale-[0.98]"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        ) : null}

        {/* Store Locations & Multi-Branch Navigation Modal (1 to 20 Outlets) */}
        {showNavigationModal ? (() => {
          const branchFilterNorm = branchSearchQuery.trim().toLowerCase();
          const filteredBranches = branchFilterNorm
            ? activeOfferBranches.filter(
                (b) =>
                  b.name.toLowerCase().includes(branchFilterNorm) ||
                  b.area.toLowerCase().includes(branchFilterNorm)
              )
            : activeOfferBranches;

          const mapDestinationQuery = encodeURIComponent(
            `${activeOffer.brand} ${activeBranch.name} ${activeBranch.area}`
          );
          const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapDestinationQuery}`;
          const appleMapsUrl = `https://maps.apple.com/?q=${mapDestinationQuery}`;

          return (
            <div
              className="absolute inset-0 z-40 flex items-end bg-slate-950/45 backdrop-blur-xs"
              onClick={() => setShowNavigationModal(false)}
            >
              <div
                className={`relative flex max-h-[88%] w-full flex-col overflow-hidden rounded-t-[30px] border-t transition-colors ${
                  activeOfferBranches.length > 4 ? 'h-[88%]' : ''
                } ${screenMeshClass} ${
                  isDark
                    ? 'border-white/20 shadow-[0_-20px_50px_rgba(2,6,23,0.72)]'
                    : 'border-white/90 shadow-[0_-20px_50px_rgba(11,78,162,0.18)]'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {renderGlassOrbs()}

                {/* Translucent Header */}
                <div
                  className={`relative z-10 border-b px-4 pt-2 pb-3 backdrop-blur-xl ${
                    isDark
                      ? 'border-white/15 bg-[#08173A]/45'
                      : 'border-white/80 bg-white/45'
                  }`}
                >
                  <div
                    className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${
                      isDark ? 'bg-white/25' : 'bg-[#082B6B]/18'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                        style={{ backgroundColor: activeOffer.badgeColor }}
                      >
                        {renderBrandEmblem(activeOffer.id, activeOffer.initials, 'h-4.5 w-4.5')}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`truncate text-sm font-extrabold tracking-tight ${
                            isDark ? 'text-white' : 'text-[#082B6B]'
                          }`}
                        >
                          {activeOffer.brand}
                        </h3>
                        <p
                          className={`text-[10.5px] font-semibold ${
                            isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                          }`}
                        >
                          {activeOfferBranches.length > 1
                            ? isAr
                              ? `${activeOfferBranches.length} فروع · الأقرب أولاً`
                              : `${activeOfferBranches.length} Branches · Nearest first`
                            : isAr
                              ? 'فرع واحد معتمد'
                              : '1 Store Location'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowNavigationModal(false)}
                      className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${glassPillClass} ${
                        isDark
                          ? 'text-slate-200 hover:bg-white/20 hover:text-white'
                          : 'text-[#082B6B] hover:bg-white/90'
                      }`}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Quick Branch Search for 5–20 Outlets */}
                  {activeOfferBranches.length > 4 ? (
                    <div className="relative mt-2.5">
                      <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={branchSearchQuery}
                        onChange={(e) => setBranchSearchQuery(e.target.value)}
                        placeholder={
                          isAr
                            ? `ابحث ضمن ${activeOfferBranches.length} فرعاً (مثل فيلاجيو، لوسيل)...`
                            : `Search ${activeOfferBranches.length} branches (e.g. Villaggio, Lusail)...`
                        }
                        className={`w-full rounded-xl border py-2 ps-8.5 pe-3 text-[11px] focus:outline-none ${glassPillClass} ${
                          isDark
                            ? 'text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                            : 'text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                        }`}
                      />
                    </div>
                  ) : null}
                </div>

                {/* Scrollable Outlets List (Sorted Nearest First, Vendor Contact on Main Screen) */}
                <div className="no-scrollbar relative z-10 flex-1 space-y-2 overflow-y-auto px-4 py-3">
                  {filteredBranches.length === 0 ? (
                    <div className={`rounded-2xl border p-6 text-center ${glassCardClass}`}>
                      <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                        {isAr ? 'لم يتم العثور على فرع مطابق' : 'No matching branch found'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setBranchSearchQuery('')}
                        className="mt-2 text-[11px] font-bold text-[#F57E25]"
                      >
                        {isAr ? 'عرض جميع الفروع' : 'Show all branches'}
                      </button>
                    </div>
                  ) : (
                    filteredBranches.map((branch, idx) => {
                      const isSelected = branch.id === activeBranch.id;
                      const isNearest = branch.id === nearestBranch.id;
                      return (
                        <div
                          key={branch.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedBranchId(branch.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedBranchId(branch.id);
                            }
                          }}
                          className={`flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-2xl border p-3 backdrop-blur-xl transition active:scale-[0.99] ${
                            isSelected
                              ? isDark
                                ? 'border-[#60A5FA]/70 bg-[#0B4EA2]/35 shadow-sm'
                                : 'border-[#0B4EA2]/55 bg-white/90 shadow-sm'
                              : `${glassCardClass} ${
                                  isDark ? 'hover:border-white/30' : 'hover:border-[#0B4EA2]/30'
                                }`
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span
                              className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                                isSelected
                                  ? 'bg-[#0B4EA2] text-white'
                                  : isDark
                                    ? 'bg-white/10 text-slate-300'
                                    : 'bg-[#EFF5FF] text-[#0B4EA2]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <p
                                  className={`truncate text-xs font-extrabold ${
                                    isDark ? 'text-white' : 'text-[#082B6B]'
                                  }`}
                                >
                                  {branch.name}
                                </p>
                                {isNearest && activeOfferBranches.length > 1 ? (
                                  <span className="shrink-0 text-[9.5px] font-bold text-[#F57E25] whitespace-nowrap">
                                    · {isAr ? 'الأقرب' : 'Nearest'}
                                  </span>
                                ) : null}
                              </div>
                              <p
                                className={`mt-0.5 truncate text-[10.5px] font-medium ${
                                  isDark ? 'text-slate-300' : 'text-slate-600'
                                }`}
                              >
                                {branch.area}
                                {branch.distance ? ` · ${branch.distance}` : ''}
                              </p>
                              {branch.hours ? (
                                <p
                                  className={`mt-0.5 flex items-center gap-1 truncate text-[10px] ${
                                    isDark ? 'text-slate-400' : 'text-slate-500'
                                  }`}
                                >
                                  <Clock className="h-2.5 w-2.5 shrink-0" />
                                  <span className="truncate">{branch.hours}</span>
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-[#0B4EA2] bg-[#0B4EA2] text-white'
                                  : isDark
                                    ? 'border-white/20 text-transparent'
                                    : 'border-slate-300 text-transparent'
                              }`}
                            >
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Sticky Directions Launcher Footer */}
                <div
                  className={`relative z-10 border-t px-4 pt-2.5 pb-4 backdrop-blur-xl ${
                    isDark
                      ? 'border-white/15 bg-[#08173A]/65'
                      : 'border-white/85 bg-white/60'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p
                      className={`truncate text-[10.5px] font-bold ${
                        isDark ? 'text-slate-200' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? 'الوجهة المختارة: ' : 'Route to: '}
                      <span className="text-[#F57E25]">{activeBranch.name}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(`${activeOffer.brand} — ${activeBranch.name}, ${activeBranch.area}`);
                        showToast(isAr ? 'تم نسخ عنوان الفرع' : 'Branch address copied');
                      }}
                      className={`inline-flex shrink-0 items-center gap-1 text-[10px] font-bold ${
                        isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                      }`}
                    >
                      <Copy className="h-3 w-3" />
                      <span>{isAr ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>

                  <div>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        showToast(
                          isAr
                            ? `جاري فتح الملاحة إلى ${activeBranch.name}`
                            : `Opening navigation to ${activeBranch.name}`
                        )
                      }
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#154894] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(21,72,148,0.25)] transition hover:bg-[#0F3A7A] active:scale-[0.98]"
                    >
                      <Navigation className="h-4 w-4" />
                      <span>{isAr ? 'التوجيه إلى الفرع المختار' : 'Navigate to Branch'}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })() : null}

        {/* Internal Advertisement Detail Sheet */}
        {activeInternalAd ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-sm"
            onClick={() => setActiveInternalAd(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 ${glassSheetClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: activeInternalAd.accent }}
                >
                  <Megaphone className="h-3 w-3" />
                  {activeInternalAd.tag}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveInternalAd(null)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className={`mt-3 text-base font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                {activeInternalAd.title}
              </h3>
              <p
                className={`mt-1 flex items-center gap-1 text-[11px] font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                <MapPin className="h-3 w-3 text-[#0B4EA2]" />
                <span>{activeInternalAd.location}</span>
              </p>
              <p
                className={`mt-2.5 text-xs leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {activeInternalAd.details}
              </p>
              <button
                type="button"
                onClick={() => {
                  const targetOffer = activeInternalAd.offerId;
                  setActiveInternalAd(null);
                  if (targetOffer) {
                    handleOpenOffer(targetOffer);
                  } else {
                    onNavigate('offers');
                  }
                }}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#154894] text-xs font-bold text-white shadow-sm transition hover:bg-[#0F3A7A] active:scale-[0.98]"
              >
                <span>{isAr ? 'عرض الامتياز ذي الصلة' : 'View Related Privilege'}</span>
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        ) : null}

        {/* Client Review Pin Markers Overlay */}
        {showPins &&
          screenComments.map((comment, idx) => {
            if (comment.xPercent === undefined || comment.yPercent === undefined) return null;
            const isSelected = activeCommentId === comment.id;
            const isResolved = comment.status === 'resolved';
            return (
              <button
                key={comment.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectComment(comment.id);
                }}
                style={{ left: `${comment.xPercent}%`, top: `${comment.yPercent}%` }}
                className={`absolute z-50 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold shadow-md transition-transform ${
                  isResolved
                    ? 'bg-emerald-600 text-white'
                    : isSelected
                      ? 'scale-125 bg-[#0B3B8C] text-white'
                      : 'bg-[#F37021] text-white hover:scale-110'
                }`}
                title={`${comment.author}: ${comment.text}`}
              >
                {idx + 1}
              </button>
            );
          })}

        {/* Pin Mode Hint Banner */}
        {pinMode ? (
          <div className="pointer-events-none absolute top-11 right-4 left-4 z-50 rounded-xl bg-[#0B3B8C]/95 px-3 py-1.5 text-center text-[11px] font-semibold text-white shadow-lg">
            {isAr
              ? 'انقر في أي مكان على الشاشة لوضع ملاحظة العميل'
              : 'Click anywhere on this screen to drop a client comment pin'}
          </div>
        ) : null}
      </div>
    </div>
  );
};
