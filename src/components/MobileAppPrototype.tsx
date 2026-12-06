import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AR_MEMBER_COPY,
  AlertItem,
  ClientComment,
  INITIAL_ALERTS,
  LIVE_DEMO_ALERTS,
  MEMBER_PROFILE,
  OFFERS_DATA,
  OfferItem,
  ScreenId,
  getLocalizedAlert,
  getLocalizedOffer,
  matchClientDemoMood,
} from '../data/joodData';
import {
  AnimatedLightLoginHeader,
  AnimatedLightSplashContent,
  GeometricRingsBackdrop,
  JoodRoboMascot,
  JoodWordmark,
  MicrosoftLogo,
  ModernMallOfQatarBanner,
  QrCodeSvg,
  TransparentQfLogo,
} from './JoodBrand';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Gamepad2,
  Gift,
  Globe,
  Headphones,
  Heart,
  HeartPulse,
  Home,
  Hourglass,
  Info,
  LayoutGrid,
  List,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Moon,
  MoreVertical,
  Palette,
  Plane,
  QrCode,
  Rocket,
  Send,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Tag,
  User,
  Users,
  Utensils,
  Wallet,
  WifiOff,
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
  const [categoryFilter, setCategoryFilter] = useState<
    'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([
    'caribou-coffee',
    'nike-store',
    'cheesecake-factory',
  ]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['nike-store']);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [alertsFilter, setAlertsFilter] = useState<'all' | 'unread'>('all');
  const [livePopupAlert, setLivePopupAlert] = useState<AlertItem | null>(null);
  const livePopupIndexRef = useRef(0);
  const autoPoppedOnAlertsRef = useRef(false);
  const livePopupTimerRef = useRef<number | null>(null);
  const [countdown, setCountdown] = useState(42);
  const [qrSeed, setQrSeed] = useState(1);
  const [homeOfferTab, setHomeOfferTab] = useState<
    'near-me' | 'featured' | 'limited' | 'recent' | 'popular' | 'offline'
  >('near-me');
  const [catalogCollection, setCatalogCollection] = useState<
    'all' | 'near-me' | 'featured' | 'limited' | 'recent' | 'popular' | 'offline'
  >('all');
  const [catalogSort, setCatalogSort] = useState<'curated' | 'discount' | 'nearby'>('curated');
  const [catalogView, setCatalogView] = useState<'cards' | 'list'>('cards');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [isOffersPaused, setIsOffersPaused] = useState(false);
  const [tabsScrollState, setTabsScrollState] = useState({ left: false, right: true });
  const [catalogTabsScrollState, setCatalogTabsScrollState] = useState({ left: false, right: true });
  const [categoryTabsScrollState, setCategoryTabsScrollState] = useState({ left: false, right: true });
  const [intentScrollState, setIntentScrollState] = useState({ left: false, right: true });
  const featuredScrollRef = useRef<HTMLDivElement | null>(null);
  const offerTabsRef = useRef<HTMLDivElement | null>(null);
  const catalogTabsRef = useRef<HTMLDivElement | null>(null);
  const categoryTabsRef = useRef<HTMLDivElement | null>(null);
  const intentPromptsRef = useRef<HTMLDivElement | null>(null);
  const tabDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const catalogTabDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const categoryTabDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const intentDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const carouselDragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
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
  const [showFamilySheet, setShowFamilySheet] = useState(false);
  const [showGamesSheet, setShowGamesSheet] = useState(false);
  const [bonusWon, setBonusWon] = useState<string | null>(null);
  const [appLanguage, setAppLanguage] = useState<'en' | 'ar'>('en');
  const [appTheme, setAppTheme] = useState<'light' | 'dark'>('light');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(true);
  const [showSupportSheet, setShowSupportSheet] = useState(false);
  const [supportTopic, setSupportTopic] = useState<
    'Card & QR' | 'Offer Issue' | 'Family Pass' | 'General'
  >('Card & QR');
  const [supportMessage, setSupportMessage] = useState('');
  const [profileDocSheet, setProfileDocSheet] = useState<'about' | 'privacy' | 'terms' | null>(
    null
  );
  const [showCardMenu, setShowCardMenu] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState('');
  const [showVendorFlierModal, setShowVendorFlierModal] = useState(false);
  const [showNavigationModal, setShowNavigationModal] = useState(false);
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
    }[]
  >([]);
  const aiChatScrollRef = useRef<HTMLDivElement | null>(null);
  const aiRequestSeqRef = useRef(0);
  const [loginIdentifier, setLoginIdentifier] = useState(MEMBER_PROFILE.email);
  const [loginPassword, setLoginPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotResetSent, setForgotResetSent] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const isDark = appTheme === 'dark';
  const isAr = appLanguage === 'ar';
  const activeProfile = isAr ? { ...MEMBER_PROFILE, ...AR_MEMBER_COPY } : MEMBER_PROFILE;

  const activeOfferRaw: OfferItem =
    OFFERS_DATA.find((o) => o.id === selectedOfferId) || OFFERS_DATA[0];
  const activeOffer = getLocalizedOffer(activeOfferRaw, appLanguage);

  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

  const homeVisibleOffers =
    homeOfferTab === 'featured'
      ? OFFERS_DATA.filter((o) => o.featuredOnHome)
      : homeOfferTab === 'near-me'
        ? OFFERS_DATA.filter((o) => o.collectionTags?.includes('nearby'))
        : homeOfferTab === 'offline'
          ? OFFERS_DATA.filter((o) => savedIds.includes(o.id))
          : OFFERS_DATA.filter((o) => o.collectionTags?.includes(homeOfferTab));

  // Live QR countdown timer on Digital Card
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setQrSeed((s) => s + 1);
          return 59;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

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

  // Auto-advance Our Offers carousel on Home every 3.5 seconds
  useEffect(() => {
    if (
      currentScreen !== 'home' ||
      isOffersPaused ||
      activeInternalAd !== null ||
      showAiFinder ||
      homeVisibleOffers.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setFeaturedIdx((prev) => {
        const nextIdx = (prev + 1) % homeVisibleOffers.length;
        const el = featuredScrollRef.current;
        if (el) {
          const offset = nextIdx === 0 ? 0 : nextIdx * 266;
          el.scrollTo({
            left: isAr ? -offset : offset,
            behavior: 'smooth',
          });
        }
        return nextIdx;
      });
    }, 3500);

    return () => window.clearInterval(timer);
  }, [
    currentScreen,
    homeOfferTab,
    isOffersPaused,
    activeInternalAd,
    showAiFinder,
    homeVisibleOffers.length,
    isAr,
  ]);

  const updateTabsScrollState = () => {
    const el = offerTabsRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = Math.abs(el.scrollLeft);
    const left = isAr ? offset < maxScroll - 4 : offset > 4;
    const right = isAr ? offset > 4 : offset < maxScroll - 4;
    setTabsScrollState((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  };

  useEffect(() => {
    if (currentScreen !== 'home') return;
    const id = window.requestAnimationFrame(updateTabsScrollState);
    return () => window.cancelAnimationFrame(id);
  }, [currentScreen, homeOfferTab, appLanguage]);

  const updateCatalogTabsScrollState = () => {
    const el = catalogTabsRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = Math.abs(el.scrollLeft);
    const left = isAr ? offset < maxScroll - 4 : offset > 4;
    const right = isAr ? offset > 4 : offset < maxScroll - 4;
    setCatalogTabsScrollState((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  };

  const updateCategoryTabsScrollState = () => {
    const el = categoryTabsRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = Math.abs(el.scrollLeft);
    const left = isAr ? offset < maxScroll - 4 : offset > 4;
    const right = isAr ? offset > 4 : offset < maxScroll - 4;
    setCategoryTabsScrollState((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  };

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
      updateCatalogTabsScrollState();
      updateCategoryTabsScrollState();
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

  const toggleSaveOffline = (offerId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(offerId);
      const next = exists ? prev.filter((id) => id !== offerId) : [...prev, offerId];
      showToast(
        exists
          ? isAr
            ? 'تمت الإزالة من المحفوظات'
            : 'Removed from offline passes'
          : isAr
            ? 'تم الحفظ للوصول دون إنترنت'
            : 'Saved for offline access'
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

  const handleOpenOffer = (offerId: string) => {
    onSelectOffer(offerId);
    onNavigate('offer-details');
  };

  useEffect(() => {
    if (!showAiFinder) return;
    const el = aiChatScrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [aiChatMessages, aiSearchLoading, showAiFinder]);

  const clearAiSearch = () => {
    aiRequestSeqRef.current += 1;
    setSearchQuery('');
    setAiChatInput('');
    setAiSearchResult(null);
    setAiSearchError(null);
    setAiSearchLoading(false);
    setAiChatMessages([]);
    setAiChatContextOfferIds([]);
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

    const userMsgId = `u-${Date.now()}-${requestSeq}`;
    setAiChatMessages((prev) => [...prev, { id: userMsgId, role: 'user', text: trimmed }]);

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
      setCatalogSort('curated');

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

      setAiChatMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}-${requestSeq}`,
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
          savedIds,
          contextOfferIds: activeContextIds,
          chatHistory: aiChatMessages.slice(-4).map((m) => ({ role: m.role, text: m.text })),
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

      setCatalogCollection('all');
      setCategoryFilter('All');
      setFavoritesOnly(false);
      setCatalogSort('curated');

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

      setAiChatMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}-${requestSeq}`,
          role: 'assistant',
          text: nextSummary,
          matches: nextMatches,
          followUps: nextFollowUps,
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

  const renderOfferMedia = (offer: { brand: string; imageUrl: string }, className: string) => {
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
    return (
      <img
        src={offer.imageUrl}
        alt={offer.brand}
        referrerPolicy="no-referrer"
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

  const formatCountdown = (sec: number) => `0:${sec.toString().padStart(2, '0')}`;

  const isDarkStatus =
    isDark ||
    currentScreen === 'offer-details' ||
    currentScreen === 'digital-card';

  const statusTextColor = isDarkStatus ? 'text-white' : 'text-slate-900';

  const renderStatusBar = (customTextClass?: string) => (
    <div
      dir="ltr"
      className={`relative z-20 flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold select-none ${
        customTextClass ?? statusTextColor
      }`}
    >
      <span className="font-mono-num tracking-tight">9:41</span>
      {/* Dynamic Island notch */}
      <div className="h-[22px] w-[86px] rounded-full bg-black/95 shadow-inner" />
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[1.5px]">
          <span className="h-1.5 w-[2px] rounded-full bg-current" />
          <span className="h-2 w-[2px] rounded-full bg-current" />
          <span className="h-2.5 w-[2px] rounded-full bg-current" />
          <span className="h-3 w-[2px] rounded-full bg-current opacity-60" />
        </div>
        <div className="flex h-2.5 w-4.5 items-center rounded-[3px] border border-current p-[1.5px]">
          <div className="h-full w-3 rounded-[1px] bg-current" />
        </div>
      </div>
    </div>
  );

  const renderBottomNav = () => {
    const navItems: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
      { id: 'home', label: isAr ? 'الرئيسية' : 'Home', icon: <Home className="h-4 w-4" /> },
      { id: 'offers', label: isAr ? 'العروض' : 'Offers', icon: <Tag className="h-4 w-4" /> },
    ];
    const rightItems: { id: ScreenId; label: string; icon: React.ReactNode; badge?: number }[] = [
      {
        id: 'alerts',
        label: isAr ? 'التنبيهات' : 'Alerts',
        icon: <Bell className="h-4 w-4" />,
        badge: unreadAlertsCount,
      },
      { id: 'profile', label: isAr ? 'حسابي' : 'Profile', icon: <User className="h-4 w-4" /> },
    ];

    return (
      <div
        className={`relative z-20 border-t px-2.5 pt-2 pb-3 backdrop-blur-md transition-colors ${
          isDark
            ? 'border-white/10 bg-[#09183B]/95 text-slate-200'
            : 'border-slate-200/75 bg-white/95 text-slate-900'
        }`}
      >
        <div className="grid grid-cols-5 items-center gap-1">
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-all ${
                  active
                    ? 'bg-[#0B4EA2] text-white shadow-sm shadow-[#0B4EA2]/25'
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

          {/* Center AI JOOD Robo Button */}
          <button
            type="button"
            onClick={() => setShowAiFinder(true)}
            className={`group relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl transition active:scale-95 ${
              isDark
                ? 'text-slate-200 hover:bg-white/10 hover:text-[#FB923C]'
                : 'text-slate-600 hover:bg-[#FFF5EE] hover:text-[#F57E25]'
            }`}
            aria-label={isAr ? 'فتح باحث عروض جود الذكي' : 'Open AI JOOD quick offer finder'}
          >
            <div className="relative flex h-6.5 w-6.5 items-center justify-center">
              <JoodRoboMascot
                size="xs"
                state={aiSearchLoading ? 'thinking' : 'idle'}
                className="h-6.5 w-6.5 drop-shadow-xs"
              />
            </div>
            <span
              className={`bg-gradient-to-r bg-clip-text text-[10px] font-extrabold tracking-tight text-transparent ${
                isDark
                  ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                  : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
              }`}
            >
              {isAr ? 'جود الذكي' : 'AI JOOD'}
            </span>
          </button>

          {rightItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-all ${
                  active
                    ? 'bg-[#0B4EA2] text-white shadow-sm shadow-[#0B4EA2]/25'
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
        {/* iOS Home indicator */}
        <div
          className={`mx-auto mt-2 h-1 w-28 rounded-full ${
            isDark ? 'bg-white/25' : 'bg-slate-900/15'
          }`}
        />
      </div>
    );
  };

  const renderSplash = () => (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
          : 'bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFC] to-[#EEF3F9] text-slate-900'
      }`}
    >
      {renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}
      <AnimatedLightSplashContent
        onEnter={() => onNavigate('login')}
        replayKey={splashReplayKey}
        theme={appTheme}
        language={appLanguage}
      />
    </div>
  );

  const renderLogin = () => {
    const handleLoginContinue = (e: React.FormEvent) => {
      e.preventDefault();
      if (!loginIdentifier.trim() || !loginPassword.trim()) {
        setLoginError(
          isAr ? 'يرجى إدخال البريد الإلكتروني وكلمة المرور.' : 'Please enter your email and password.'
        );
        return;
      }
      setForgotResetSent(false);
      setLoginError(null);
      showToast(isAr ? `مرحباً بعودتك، ${activeProfile.firstName}` : 'Welcome back, Irfan');
      onNavigate('home');
    };

    const handleMicrosoftSso = () => {
      setForgotResetSent(false);
      setLoginError(null);
      showToast(
        isAr
          ? `تم تسجيل الدخول عبر مايكروسوفت · أهلاً ${activeProfile.firstName}`
          : 'Signed in with Microsoft · Welcome Irfan'
      );
      onNavigate('home');
    };

    return (
      <div
        className={`relative flex h-full flex-col transition-colors duration-300 ${
          isDark ? 'bg-[#081633] text-white' : 'bg-[#F1F5FA] text-slate-900'
        }`}
      >
        {/* JOOD Animated Header */}
        <AnimatedLightLoginHeader
          topSlot={renderStatusBar(isDark ? 'text-white' : 'text-slate-900')}
          onBack={() => {
            setLoginError(null);
            onNavigate('splash');
          }}
          theme={appTheme}
          language={appLanguage}
        />

        {/* Form Area */}
        <div className="no-scrollbar relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-3 pb-4">
          <div className="space-y-3">
            {loginError ? (
              <div
                className={`flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 ${
                  isDark
                    ? 'border-rose-400/30 bg-rose-500/15 text-rose-200'
                    : 'border-rose-200 bg-rose-50 text-rose-800'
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

            <form
              onSubmit={handleLoginContinue}
              className={`space-y-3.5 rounded-[24px] border p-4 ${
                isDark
                  ? 'border-white/15 bg-[#0D214A] shadow-[0_10px_28px_rgba(2,8,23,0.4)]'
                  : 'border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(11,78,162,0.05)]'
              }`}
            >
              <div>
                <label
                  className={`block text-[11px] font-bold ${
                    isDark ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {isAr ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <div
                  className={`mt-1.5 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition focus-within:ring-2 ${
                    isDark
                      ? 'border-white/15 bg-[#09193A] focus-within:border-[#60A5FA] focus-within:ring-[#60A5FA]/20'
                      : 'border-slate-200 bg-[#F8FAFD] focus-within:border-[#0B4EA2] focus-within:bg-white focus-within:ring-[#0B4EA2]/15'
                  }`}
                >
                  <Mail
                    className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={loginIdentifier}
                    onChange={(e) => {
                      setLoginIdentifier(e.target.value);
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

              <div>
                <div className="flex items-center justify-between">
                  <label
                    className={`block text-[11px] font-bold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotResetSent(true);
                      showToast(
                        isAr ? 'تم إرسال رابط إعادة التعيين' : 'Password reset link sent'
                      );
                    }}
                    className={`text-[11px] font-semibold hover:underline ${
                      isDark ? 'text-[#F472B6]' : 'text-[#9E1F63]'
                    }`}
                  >
                    {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                  </button>
                </div>
                <div
                  className={`mt-1.5 flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition focus-within:ring-2 ${
                    isDark
                      ? 'border-white/15 bg-[#09193A] focus-within:border-[#60A5FA] focus-within:ring-[#60A5FA]/20'
                      : 'border-slate-200 bg-[#F8FAFD] focus-within:border-[#0B4EA2] focus-within:bg-white focus-within:ring-[#0B4EA2]/15'
                  }`}
                >
                  <Lock
                    className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      setLoginError(null);
                    }}
                    placeholder={isAr ? 'أدخل كلمة المرور' : 'Enter password'}
                    className={`w-full bg-transparent text-xs font-semibold focus:outline-none ${
                      isDark
                        ? 'text-white placeholder:text-slate-400'
                        : 'text-slate-900 placeholder:text-slate-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-slate-400 hover:text-slate-200"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {forgotResetSent ? (
                <div
                  className={`rounded-xl px-3 py-2 text-[11px] font-medium ${
                    isDark
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'bg-emerald-50 text-emerald-800'
                  }`}
                >
                  {isAr
                    ? `تم إرسال تعليمات إعادة التعيين إلى ${loginIdentifier || MEMBER_PROFILE.email}.`
                    : `Reset instructions sent to ${loginIdentifier || MEMBER_PROFILE.email}.`}
                </div>
              ) : null}

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white shadow-md shadow-[#9E1F63]/20 transition hover:brightness-105 active:scale-[0.98]"
              >
                <span>{isAr ? 'متابعة' : 'Continue'}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </form>

            {/* Clean Microsoft Account Sign-In */}
            <button
              type="button"
              onClick={handleMicrosoftSso}
              className={`flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-2xl border px-4 text-xs font-bold shadow-2xs transition active:scale-[0.98] ${
                isDark
                  ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <MicrosoftLogo className="h-4.5 w-4.5" />
              <span>{isAr ? 'تسجيل الدخول عبر مايكروسوفت' : 'Sign in with Microsoft'}</span>
            </button>
          </div>

          {/* Transparent Qatar Foundation Footer */}
          <div className="mt-4 flex flex-col items-center text-center">
            <div className={isDark ? 'rounded-xl bg-white/95 px-2.5 py-0.5' : ''}>
              <TransparentQfLogo className="h-8 w-auto object-contain" />
            </div>
            <p
              className={`mt-1.5 text-[9px] font-semibold ${
                isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
              }`}
            >
              {isAr
                ? 'بدعم من إدارة المشتريات في مؤسسة قطر'
                : 'Powered by Qatar Foundation Procurement'}
            </p>
            <div
              className={`mx-auto mt-2.5 h-1 w-28 rounded-full ${
                isDark ? 'bg-white/25' : 'bg-slate-900/15'
              }`}
            />
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => {
    const categories: {
      id: 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
      label: string;
      imageUrl: string;
      badgeColor: string;
      icon: React.ReactNode;
    }[] = [
      {
        id: 'Dining',
        label: isAr ? 'المطاعم' : 'Dining',
        imageUrl: '/src/assets/images/category_dining_1796288427872.jpg',
        badgeColor: '#F57E25',
        icon: <Utensils className="h-2.5 w-2.5 text-white" />,
      },
      {
        id: 'Shopping',
        label: isAr ? 'التسوق' : 'Shopping',
        imageUrl: '/src/assets/images/category_shopping_1796288428298.jpg',
        badgeColor: '#9E1F63',
        icon: <ShoppingBag className="h-2.5 w-2.5 text-white" />,
      },
      {
        id: 'Wellness',
        label: isAr ? 'العافية' : 'Wellness',
        imageUrl: '/src/assets/images/category_wellness_1796288428384.jpg',
        badgeColor: '#0E4D3A',
        icon: <HeartPulse className="h-2.5 w-2.5 text-white" />,
      },
      {
        id: 'Travel',
        label: isAr ? 'السفر' : 'Travel',
        imageUrl: '/src/assets/images/category_travel_1796288428843.jpg',
        badgeColor: '#0B4EA2',
        icon: <Plane className="h-2.5 w-2.5 text-white" />,
      },
    ];

    const handleFeaturedScroll = () => {
      const el = featuredScrollRef.current;
      if (!el) return;
      const cardWidth = 266;
      const idx = Math.min(
        Math.max(0, homeVisibleOffers.length - 1),
        Math.max(0, Math.round(Math.abs(el.scrollLeft) / cardWidth))
      );
      setFeaturedIdx(idx);
    };

    const scrollToFeatured = (idx: number) => {
      setFeaturedIdx(idx);
      const el = featuredScrollRef.current;
      if (el) {
        const offset = idx * 266;
        el.scrollTo({ left: isAr ? -offset : offset, behavior: 'smooth' });
      }
    };

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900'
        }`}
      >
        {/* Soft Ambient Accents matching Splash & Login */}
        <motion.div
          className={`pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full blur-2xl ${
            isDark ? 'bg-[#F57E25]/15' : 'bg-[#F57E25]/10'
          }`}
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`pointer-events-none absolute top-16 -left-10 h-36 w-36 rounded-full blur-2xl ${
            isDark ? 'bg-[#60A5FA]/15' : 'bg-[#0B4EA2]/8'
          }`}
          animate={{ scale: [1.06, 0.96, 1.06], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle Top-Right Coral Dot Matrix echoing Splash */}
        <svg
          viewBox="0 0 90 70"
          className={`pointer-events-none absolute top-9 right-1 h-20 w-24 ${
            isDark ? 'opacity-25' : 'opacity-40'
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

        {/* Scrollable Content */}
        <div className="no-scrollbar relative z-10 flex-1 overflow-x-clip overflow-y-auto px-4 pt-3 pb-4">
          {/* Dynamic Time-Based Greeting with Inline JOOD Logo */}
          <div className="relative flex items-center">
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
            className="mt-3 rounded-2xl bg-gradient-to-r from-[#0B4EA2]/45 via-[#9E1F63]/45 to-[#F57E25]/55 p-[1.5px] shadow-[0_8px_20px_rgba(11,78,162,0.08)]"
          >
            <div
              className={`flex items-center gap-2 rounded-[14.5px] px-2.5 py-1.5 transition ${
                isDark ? 'bg-[#0D214A]' : 'bg-white'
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
                  isAr ? 'أخبر جود بمزاجك اليوم...' : 'Tell JOOD your mood...'
                }
                className={`w-full bg-transparent text-xs font-medium focus:outline-none ${
                  isDark
                    ? 'text-white placeholder:text-slate-400'
                    : 'text-slate-800 placeholder:text-slate-400'
                }`}
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-2.5 py-1.5 text-[10px] font-bold text-white shadow-xs transition active:scale-95"
              >
                <span>{isAr ? 'اسأل' : 'Ask AI'}</span>
              </button>
            </div>
          </form>

          {/* Fixed Modern Animated Mall of Qatar x JOOD Partnership Banner */}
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

          {/* Categories Section (4 Cards: Dining, Shopping, Wellness, Travel) */}
          <div className="mt-5 flex items-center justify-between px-0.5">
            <h2
              className={`text-[14px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {isAr ? 'الفئات' : 'Categories'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setCatalogCollection('all');
                setFavoritesOnly(false);
                setSearchQuery('');
                onNavigate('offers');
              }}
              className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#F57E25] hover:underline"
            >
              <span>{isAr ? 'عرض الكل' : 'See all'}</span>
              <ChevronRight className="h-3 w-3 rtl:rotate-180" />
            </button>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.id);
                  setCatalogCollection('all');
                  setFavoritesOnly(false);
                  setSearchQuery('');
                  onNavigate('offers');
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border p-1 text-center transition active:scale-95 ${
                  isDark
                    ? 'border-white/15 bg-[#0D214A] shadow-[0_8px_20px_rgba(2,8,23,0.35)] hover:border-white/30'
                    : 'border-slate-200/85 bg-white shadow-[0_6px_16px_rgba(11,78,162,0.05)] hover:border-[#0B4EA2]/35'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={cat.imageUrl}
                    alt={`${cat.label} privileges`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent" />
                  <div
                    className="absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/90 shadow-xs"
                    style={{ backgroundColor: cat.badgeColor }}
                  >
                    {cat.icon}
                  </div>
                </div>
                <span
                  className={`mt-1.5 pb-1 text-[10.5px] font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#082B6B]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Our Offers (Single Uncrowded Tabbed Section) */}
          {(() => {
            const offerTabs: {
              id: 'near-me' | 'featured' | 'limited' | 'recent' | 'popular' | 'offline';
              label: string;
              icon: React.ReactNode;
              accent: string;
            }[] = [
              {
                id: 'near-me',
                label: isAr ? 'قريب مني' : 'Near Me',
                icon: <MapPin className="h-3 w-3" />,
                accent: isDark ? '#60A5FA' : '#0B4EA2',
              },
              {
                id: 'featured',
                label: isAr ? 'مميز' : 'Featured',
                icon: <Sparkles className="h-3 w-3" />,
                accent: isDark ? '#60A5FA' : '#0B4EA2',
              },
              {
                id: 'limited',
                label: isAr ? 'عروض محدودة' : 'Limited Offers',
                icon: <Hourglass className="h-3 w-3" />,
                accent: '#F57E25',
              },
              {
                id: 'recent',
                label: isAr ? 'أضيف حديثاً' : 'Recently Added',
                icon: <Rocket className="h-3 w-3" />,
                accent: isDark ? '#F472B6' : '#9E1F63',
              },
              {
                id: 'popular',
                label: isAr ? 'الأكثر زيارة' : 'Most Visited',
                icon: <Heart className="h-3 w-3" />,
                accent: isDark ? '#34D399' : '#0E4D3A',
              },
              {
                id: 'offline',
                label: isAr ? 'دون إنترنت' : 'Offline',
                icon: <WifiOff className="h-3 w-3" />,
                accent: isDark ? '#60A5FA' : '#0B4EA2',
              },
            ];

            const visibleOffers = homeVisibleOffers;

            return (
              <>
                <div className="mt-5 flex items-center justify-between px-0.5">
                  <h2
                    className={`text-[14px] font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#082B6B]'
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
                      setSearchQuery('');
                      onNavigate('offers');
                    }}
                    className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#F57E25] hover:underline"
                  >
                    <span>{isAr ? 'عرض الكل' : 'See all'}</span>
                    <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                  </button>
                </div>

                {/* Scrollable Offer Category Tab Strip with Desktop Drag/Wheel + Arrow Controls */}
                <div className="relative -mx-4 mt-2">
                  <div
                    ref={offerTabsRef}
                    onScroll={updateTabsScrollState}
                    onWheel={(e) => {
                      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                        e.currentTarget.scrollLeft += e.deltaY;
                      }
                    }}
                    onMouseDown={(e) => {
                      const el = offerTabsRef.current;
                      if (!el) return;
                      tabDragRef.current = {
                        active: true,
                        startX: e.clientX,
                        scrollLeft: el.scrollLeft,
                        moved: false,
                      };
                    }}
                    onMouseMove={(e) => {
                      const el = offerTabsRef.current;
                      if (!el || !tabDragRef.current.active) return;
                      const dx = e.clientX - tabDragRef.current.startX;
                      if (Math.abs(dx) > 4) {
                        tabDragRef.current.moved = true;
                        el.scrollLeft = tabDragRef.current.scrollLeft - dx;
                      }
                    }}
                    onMouseUp={() => {
                      tabDragRef.current.active = false;
                    }}
                    onMouseLeave={() => {
                      tabDragRef.current.active = false;
                    }}
                    className="no-scrollbar flex cursor-grab items-center gap-1.5 overflow-x-auto px-4 pr-8 pb-0.5 select-none active:cursor-grabbing"
                  >
                    {offerTabs.map((tab) => {
                      const active = homeOfferTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={(e) => {
                            if (tabDragRef.current.moved) {
                              tabDragRef.current.moved = false;
                              e.preventDefault();
                              return;
                            }
                            setHomeOfferTab(tab.id);
                            setFeaturedIdx(0);
                            featuredScrollRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                            const container = offerTabsRef.current;
                            const btn = e.currentTarget;
                            if (container) {
                              if (isAr) {
                                btn.scrollIntoView({
                                  behavior: 'smooth',
                                  inline: 'center',
                                  block: 'nearest',
                                });
                              } else {
                                const targetLeft =
                                  btn.offsetLeft - container.clientWidth / 2 + btn.offsetWidth / 2;
                                container.scrollTo({
                                  left: Math.max(0, targetLeft),
                                  behavior: 'smooth',
                                });
                              }
                            }
                          }}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold transition ${
                            active
                              ? 'bg-[#0B4EA2] text-white shadow-xs shadow-[#0B4EA2]/20'
                              : isDark
                                ? 'border border-white/15 bg-[#0D214A] text-slate-200 hover:border-white/30'
                                : 'border border-slate-200/85 bg-white text-slate-600 hover:border-[#0B4EA2]/30'
                          }`}
                        >
                          <span style={{ color: active ? '#FFFFFF' : tab.accent }}>{tab.icon}</span>
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {tabsScrollState.left ? (
                    <div
                      className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r to-transparent pr-3 pb-0.5 pl-1.5 ${
                        isDark
                          ? 'from-[#091B41] via-[#091B41]/90'
                          : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          offerTabsRef.current?.scrollBy({ left: -140, behavior: 'smooth' })
                        }
                        className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                          isDark
                            ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                            : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                        }`}
                        aria-label="Scroll offer categories left"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}

                  {tabsScrollState.right ? (
                    <div
                      className={`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l to-transparent pr-1.5 pb-0.5 pl-4 ${
                        isDark
                          ? 'from-[#091B41] via-[#091B41]/90'
                          : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          offerTabsRef.current?.scrollBy({ left: 140, behavior: 'smooth' })
                        }
                        className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                          isDark
                            ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                            : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                        }`}
                        aria-label="Scroll offer categories right"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Single Shared Horizontal Carousel (auto-advances every 3.5s, pauses on hover/touch) */}
                <div
                  ref={featuredScrollRef}
                  onScroll={handleFeaturedScroll}
                  onWheel={(e) => {
                    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                      e.currentTarget.scrollLeft += e.deltaY;
                    }
                  }}
                  onMouseDown={(e) => {
                    const el = featuredScrollRef.current;
                    if (!el) return;
                    carouselDragRef.current = {
                      active: true,
                      startX: e.clientX,
                      scrollLeft: el.scrollLeft,
                      moved: false,
                    };
                  }}
                  onMouseMove={(e) => {
                    const el = featuredScrollRef.current;
                    if (!el || !carouselDragRef.current.active) return;
                    const dx = e.clientX - carouselDragRef.current.startX;
                    if (Math.abs(dx) > 5) {
                      carouselDragRef.current.moved = true;
                      el.scrollLeft = carouselDragRef.current.scrollLeft - dx;
                    }
                  }}
                  onMouseUp={() => {
                    carouselDragRef.current.active = false;
                  }}
                  onMouseEnter={() => setIsOffersPaused(true)}
                  onMouseLeave={() => {
                    carouselDragRef.current.active = false;
                    setIsOffersPaused(false);
                  }}
                  onTouchStart={() => setIsOffersPaused(true)}
                  onTouchEnd={() => setIsOffersPaused(false)}
                  className="no-scrollbar mt-2 flex cursor-grab snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 active:cursor-grabbing"
                >
                  {visibleOffers.length === 0 ? (
                    <div
                      className={`w-full rounded-[22px] border p-4 text-center ${
                        isDark
                          ? 'border-white/15 bg-[#0D214A] text-white'
                          : 'border-slate-200/85 bg-white shadow-[0_8px_22px_rgba(11,78,162,0.05)]'
                      }`}
                    >
                      <WifiOff
                        className={`mx-auto h-5 w-5 ${
                          isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'
                        }`}
                      />
                      <p
                        className={`mt-1.5 text-xs font-bold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'لا توجد عروض محفوظة دون إنترنت بعد' : 'No offers saved offline yet'}
                      </p>
                      <p
                        className={`mt-0.5 text-[10.5px] ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {isAr
                          ? 'افتح أي عرض واضغط على حفظ دون إنترنت للوصول الفوري.'
                          : 'Open any offer and tap Save offline for instant access.'}
                      </p>
                    </div>
                  ) : (
                    visibleOffers.map((rawOffer) => {
                      const offer = getLocalizedOffer(rawOffer, appLanguage);
                      return (
                        <div
                          key={`${homeOfferTab}-${offer.id}`}
                          onClick={() => {
                            if (carouselDragRef.current.moved) {
                              carouselDragRef.current.moved = false;
                              return;
                            }
                            handleOpenOffer(offer.id);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(offer.id);
                          }}
                          className={`group relative w-[256px] shrink-0 snap-start overflow-hidden rounded-[22px] border transition active:scale-[0.99] ${
                            isAr ? 'text-right' : 'text-left'
                          } ${
                            isDark
                              ? 'border-white/15 bg-[#0D214A] shadow-[0_10px_24px_rgba(2,8,23,0.4)] hover:border-white/30'
                              : 'border-slate-200/85 bg-white shadow-[0_8px_22px_rgba(11,78,162,0.07)] hover:border-[#0B4EA2]/35'
                          }`}
                        >
                          {/* Store Visual Header */}
                          <div className="relative h-[86px] w-full overflow-hidden bg-slate-100">
                            {renderOfferMedia(
                              offer,
                              'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                            )}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-slate-950/15" />

                            {/* Top Row: Brand Pill & Context Badge */}
                            <div className="absolute inset-x-2.5 top-2 flex items-center justify-between gap-1.5">
                              <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-white/95 py-0.5 pr-2 pl-0.5 shadow-xs backdrop-blur-xs">
                                <span
                                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold text-white"
                                  style={{ backgroundColor: offer.badgeColor }}
                                >
                                  {renderBrandEmblem(offer.id, offer.initials, 'h-3.5 w-3.5')}
                                </span>
                                <span className="truncate text-[10px] font-extrabold text-slate-900">
                                  {offer.brand}
                                </span>
                              </div>

                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[8.5px] font-bold shadow-xs backdrop-blur-xs ${
                                  homeOfferTab === 'limited'
                                    ? 'bg-[#FFF3E8]/95 text-[#C2410C]'
                                    : homeOfferTab === 'recent'
                                      ? 'bg-[#FDF2F8]/95 text-[#9E1F63]'
                                      : homeOfferTab === 'popular'
                                        ? 'bg-[#ECFDF5]/95 text-[#0E4D3A]'
                                        : 'bg-white/95 text-[#0B4EA2]'
                                }`}
                              >
                                {homeOfferTab === 'featured'
                                  ? offer.categoryLabel
                                  : homeOfferTab === 'near-me'
                                    ? offer.nearbyLabel || (isAr ? 'قريب بالدوحة' : 'Nearby Doha')
                                    : homeOfferTab === 'offline'
                                      ? isAr
                                        ? 'محفوظ دون إنترنت'
                                        : 'Saved Offline'
                                      : offer.highlightMeta || offer.categoryLabel}
                              </span>
                            </div>

                            {/* Bottom-Left Headline Overlay */}
                            <div className="absolute right-2.5 bottom-2 left-2.5 flex items-baseline justify-between gap-2">
                              <p className="text-[18px] leading-none font-extrabold tracking-tight text-white drop-shadow-xs">
                                {offer.headline}
                              </p>
                              <p className="truncate text-[9.5px] font-semibold text-white/90 drop-shadow-xs">
                                {offer.location}
                              </p>
                            </div>
                          </div>

                          {/* Card Footer */}
                          <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                            <p
                              className={`min-w-0 truncate text-[10.5px] font-medium ${
                                isDark ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {offer.subline}
                            </p>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenOffer(offer.id);
                              }}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-xs transition hover:brightness-105"
                            >
                              <span>{isAr ? 'استخدم الآن' : 'Redeem Now'}</span>
                              <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Carousel Pagination Dots */}
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  {visibleOffers.map((o, idx) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => scrollToFeatured(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        featuredIdx === idx
                          ? isDark
                            ? 'w-4 bg-[#F57E25]'
                            : 'w-4 bg-[#0B4EA2]'
                          : isDark
                            ? 'w-1.5 bg-white/25'
                            : 'w-1.5 bg-slate-300'
                      }`}
                      aria-label={`View offer ${idx + 1}`}
                    />
                  ))}
                </div>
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

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900'
        }`}
      >
        {/* Ambient Lighting & Coral Dot Matrix matching Home & Offers */}
        <motion.div
          className={`pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-2xl ${
            isDark ? 'bg-[#F57E25]/15' : 'bg-[#F57E25]/10'
          }`}
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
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
            onClick={() => onNavigate('home')}
            className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border shadow-xs transition ${
              isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#0B4EA2]/35'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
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
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border shadow-xs transition ${
                isFav
                  ? 'border-[#9E1F63] bg-[#9E1F63] text-white'
                  : isDark
                    ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'border-slate-200/90 bg-white text-slate-600 hover:border-[#9E1F63]/40 hover:text-[#9E1F63]'
              }`}
              aria-label={isAr ? 'تبديل المفضلة' : 'Toggle favorite'}
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-white' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => toggleSaveOffline(activeOffer.id)}
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border shadow-xs transition ${
                isSaved
                  ? 'border-[#0B4EA2] bg-[#0B4EA2] text-white'
                  : isDark
                    ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'border-slate-200/90 bg-white text-slate-600 hover:border-[#0B4EA2]/40 hover:text-[#0B4EA2]'
              }`}
              aria-label={isAr ? 'حفظ دون إنترنت' : 'Toggle offline save'}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`} />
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

            {/* Bottom Headline & Location */}
            <div className="absolute right-3 bottom-3 left-3 flex items-baseline justify-between gap-2">
              <p className="font-mono-num text-[24px] leading-none font-extrabold tracking-tight text-white drop-shadow-xs">
                {activeOffer.headline}
              </p>
              <p className="truncate text-[10.5px] font-semibold text-white/90 drop-shadow-xs">
                {activeOffer.location}
              </p>
            </div>
          </div>

          {/* Merchant Identity & Live Location Card */}
          <div
            className={`rounded-[20px] border p-3.5 ${
              isDark
                ? 'border-white/10 bg-[#0D214A]'
                : 'border-slate-200/85 bg-white shadow-[0_6px_18px_rgba(11,78,162,0.05)]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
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
                    <span className="truncate">{activeOffer.location}</span>
                  </p>
                </div>
              </div>

              <div
                className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-[10px] font-extrabold ${
                  isDark ? 'bg-white/10 text-[#93C5FD]' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                }`}
              >
                <Globe className="h-3 w-3" />
                <span>{activeOffer.nearbyLabel || (isAr ? 'الدوحة، قطر' : 'Doha, Qatar')}</span>
              </div>
            </div>

            {/* Description & Subline */}
            <p
              className={`mt-3 text-[11.5px] leading-relaxed font-medium ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {activeOffer.description}
            </p>

            {/* Store Location Navigation Card */}
            <div
              className={`mt-3.5 flex items-center justify-between rounded-2xl border p-3 ${
                isDark ? 'border-white/10 bg-white/5' : 'border-slate-200/90 bg-[#F8FAFD]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F57E25]/15 text-[#F57E25]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className={`text-[10px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isAr ? 'موقع المتجر' : 'Store Location'}
                  </p>
                  <p className={`truncate text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {activeOffer.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNavigationModal(true)}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-3 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs transition hover:brightness-105 active:scale-95"
              >
                <span>{isAr ? 'التوجيه' : 'Navigate'}</span>
                <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </div>

            {/* Official PDF Brochure Card (Qatar Foundation x Caribou Coffee) */}
            <div
              className={`mt-3 flex items-center justify-between rounded-2xl border p-3 ${
                isDark ? 'border-white/10 bg-white/5' : 'border-slate-200/90 bg-[#F8FAFD]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E66517]/15 text-[#E66517]">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className={`text-[10px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {isAr ? 'كتيب العرض (PDF)' : 'Official PDF Brochure'}
                  </p>
                  <p className={`truncate text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? `كتيب شراكة قطر فاونديشن و ${activeOffer.brand}` : `QF & ${activeOffer.brand} Offer Details.pdf`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowVendorFlierModal(true)}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#E66517] px-3 py-1.5 text-[10.5px] font-extrabold text-white shadow-xs transition hover:bg-[#d05912] active:scale-95"
              >
                <span>{isAr ? 'عرض PDF' : 'View PDF'}</span>
                <FileText className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 3-Column Validity & Privilege Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div
              className={`rounded-2xl border p-2.5 text-center ${
                isDark ? 'border-white/10 bg-[#0D214A]' : 'border-slate-200/80 bg-white'
              }`}
            >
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
            <div
              className={`rounded-2xl border p-2.5 text-center ${
                isDark ? 'border-white/10 bg-[#0D214A]' : 'border-slate-200/80 bg-white'
              }`}
            >
              <p className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAr ? 'الوقت المتبقي' : 'Days Left'}
              </p>
              <p
                className={`font-mono-num mt-0.5 text-[11px] font-extrabold ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {activeOffer.daysLeft}
              </p>
            </div>
            <div
              className={`rounded-2xl border p-2.5 text-center ${
                isDark ? 'border-white/10 bg-[#0D214A]' : 'border-slate-200/80 bg-white'
              }`}
            >
              <p className={`text-[10px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isAr ? 'نوع الامتياز' : 'Privilege'}
              </p>
              <p
                className={`mt-0.5 text-[11px] font-extrabold ${
                  isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                }`}
              >
                {activeOffer.offerType}
              </p>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div
            className={`rounded-2xl border p-3 ${
              isDark ? 'border-white/10 bg-[#0D214A]' : 'border-slate-200/80 bg-white'
            }`}
          >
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
        </div>

        {/* Sticky Action Footer */}
        <div
          className={`relative z-10 border-t p-4 ${
            isDark ? 'border-white/10 bg-[#0D214A]' : 'border-slate-200/80 bg-white shadow-lg'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowRedeemSheet(true)}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-extrabold text-white shadow-md shadow-[#0B4EA2]/25 transition hover:brightness-105 active:scale-[0.98]"
          >
            <QrCode className="h-4 w-4" />
            <span>{isAr ? 'استخدم العرض الآن' : 'Redeem Offer Now'}</span>
          </button>
        </div>

        {/* Official PDF Brochure Viewer Modal */}
        {showVendorFlierModal ? (
          <div
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
            onClick={() => setShowVendorFlierModal(false)}
          >
            <div
              className={`w-full max-w-sm rounded-[28px] p-5 shadow-2xl ${
                isDark ? 'border border-white/20 bg-[#0D214A] text-white' : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E66517] text-white">
                    <FileText className="h-3.5 w-3.5" />
                  </div>
                  <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? `كتيب قطر فاونديشن و ${activeOffer.brand}` : `QF & ${activeOffer.brand} PDF Brochure`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowVendorFlierModal(false)}
                  className={`rounded-full p-1 ${
                    isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* PDF Document Viewer Container */}
              <div className="mt-3.5 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-inner">
                <div className="flex items-center justify-between bg-slate-800 px-3 py-1.5 text-[10px] text-slate-300 font-mono">
                  <span>Page 1 of 3 (PDF)</span>
                  <span className="text-[#E66517] font-bold">Qatar Foundation Partnership Doc</span>
                </div>
                <div className="relative h-40 w-full">
                  {renderOfferMedia(activeOffer, 'h-full w-full object-cover')}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-2.5 right-3 left-3 text-white">
                    <span className="rounded-full bg-[#E66517] px-2 py-0.5 text-[9px] font-bold">
                      {isAr ? 'مستند معتمد لقطر فاونديشن' : 'QF Verified Partner Document'}
                    </span>
                    <p className="mt-1 font-mono-num text-[18px] font-extrabold leading-none">
                      {activeOffer.headline}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium text-white/90">
                      {activeOffer.subline}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`mt-3 rounded-xl p-3 text-[11px] leading-relaxed ${
                  isDark ? 'bg-white/5 text-slate-200' : 'bg-slate-50 text-slate-700'
                }`}
              >
                <p className="font-bold">{isAr ? 'بنود الشراكة الرسمية لقطر فاونديشن:' : 'Official QF Partnership Terms:'}</p>
                <p className="mt-1">{activeOffer.terms}</p>
                <p className="mt-2 text-[10px] text-[#E66517] font-semibold">
                  {isAr ? `الفرع المعتمد: ${activeOffer.location}` : `Approved Branch: ${activeOffer.location}`}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  const renderDigitalCard = () => (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden text-white transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-b from-[#06132E] to-[#081A40]'
          : 'bg-gradient-to-b from-[#0A317A] to-[#062052]'
      }`}
    >
      <GeometricRingsBackdrop theme="card" />
      {renderStatusBar('text-white')}

      {/* Top Navigation */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-1.5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <h1 className="text-sm font-bold tracking-tight text-white">
          {isAr ? 'بطاقة جود' : 'My JOOD'}
        </h1>
        <button
          type="button"
          onClick={() => setShowCardMenu((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          aria-label={isAr ? 'خيارات البطاقة' : 'Card options'}
        >
          <MoreVertical className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Optional Card Menu Dropdown */}
      {showCardMenu ? (
        <div
          className={`absolute top-24 z-30 w-48 rounded-2xl border p-1.5 shadow-xl ${
            isAr ? 'left-4' : 'right-4'
          } ${
            isDark
              ? 'border-white/15 bg-[#0D214A] text-white'
              : 'border-slate-200 bg-white text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setQrSeed((s) => s + 1);
              setCountdown(59);
              setShowCardMenu(false);
              showToast(isAr ? 'تم تحديث رمز الدفع' : 'Cashier QR code refreshed');
            }}
            className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
              isAr ? 'text-right' : 'text-left'
            } ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
          >
            <QrCode className={`h-3.5 w-3.5 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B3B8C]'}`} />
            {isAr ? 'تحديث رمز QR الآن' : 'Refresh QR now'}
          </button>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(MEMBER_PROFILE.memberId);
              setShowCardMenu(false);
              showToast(
                isAr ? `تم نسخ المعرّف: ${MEMBER_PROFILE.memberId}` : `Copied ID: ${MEMBER_PROFILE.memberId}`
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

      {/* Membership Pass Card */}
      <div
        className={`relative z-10 mx-4 my-auto rounded-[28px] p-5 shadow-2xl transition-colors duration-300 ${
          isDark
            ? 'border border-white/15 bg-[#0D214A] text-white'
            : 'bg-white text-slate-900'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2
              className={`truncate text-lg font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {activeProfile.fullName}
            </h2>
            <p
              dir="ltr"
              className={`font-mono-num inline-block text-[11px] font-bold ${
                isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
              }`}
            >
              {MEMBER_PROFILE.memberId}
            </p>
            <p
              className={`mt-0.5 truncate text-[11px] font-semibold ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {activeProfile.designation}
            </p>
            <p
              className={`truncate text-[10.5px] font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {activeProfile.department}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <div
              className={`flex items-center gap-1.5 rounded-xl px-1.5 py-0.5 ${
                isDark ? 'bg-white/95' : ''
              }`}
            >
              <TransparentQfLogo className="h-6 w-auto object-contain" />
              <JoodWordmark variant="color" className="origin-right scale-75" />
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Check className="h-2.5 w-2.5" />
              {activeProfile.status}
            </span>
          </div>
        </div>

        {/* QR Frame */}
        <div
          className={`mt-4 flex flex-col items-center rounded-2xl border px-4 py-4 ${
            isDark ? 'border-white/10 bg-[#081633]' : 'border-slate-100 bg-[#F8FAFC]'
          }`}
        >
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <QrCodeSvg seed={qrSeed} className="h-32 w-32" />
          </div>
          <p className={`mt-2.5 text-[11px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
            {isAr ? 'أظهر هذا الرمز لأمين الصندوق' : 'Show this code to the cashier'}
          </p>
        </div>

        <div
          className={`my-3.5 border-t border-dashed ${
            isDark ? 'border-white/15' : 'border-slate-200'
          }`}
        />

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
              {isAr ? 'يتجدد الرمز خلال' : 'Code refreshes in'}
            </span>
            <span
              dir="ltr"
              className={`font-mono-num font-bold ${
                isDark ? 'text-[#F472B6]' : 'text-[#9B145C]'
              }`}
            >
              {formatCountdown(countdown)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
              {isAr ? 'القسم' : 'Department'}
            </span>
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {activeProfile.department}
            </span>
          </div>
        </div>
      </div>

      {/* Wallet Buttons */}
      <div className="relative z-10 space-y-2.5 px-5 pb-6">
        <button
          type="button"
          onClick={() => setShowWalletSheet('apple')}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#F37021] text-xs font-bold text-white shadow-md transition hover:bg-[#e56418] active:scale-[0.98]"
        >
          <Wallet className="h-4 w-4" />
          <span>{isAr ? 'إضافة إلى Apple Wallet' : 'Add to Apple Wallet'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowWalletSheet('google')}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#334F8C] text-xs font-bold text-white transition hover:bg-[#3e5da1] active:scale-[0.98]"
        >
          <Wallet className="h-4 w-4" />
          <span>{isAr ? 'إضافة إلى Google Wallet' : 'Add to Google Wallet'}</span>
        </button>
        <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-white/30" />
      </div>
    </div>
  );

  const renderOffersCatalog = () => {
    const matchesCollectionFilter = (
      offer: OfferItem,
      collection: 'all' | 'near-me' | 'featured' | 'limited' | 'recent' | 'popular' | 'offline'
    ) => {
      if (collection === 'all') return true;
      if (collection === 'featured') return Boolean(offer.featuredOnHome);
      if (collection === 'near-me') return Boolean(offer.collectionTags?.includes('nearby'));
      if (collection === 'offline') return savedIds.includes(offer.id);
      return Boolean(offer.collectionTags?.includes(collection));
    };

    const getDiscountValue = (headline: string) => {
      const match = headline.match(/\d+/);
      return match ? parseInt(match[0], 10) : 0;
    };

    const getDistanceValue = (nearbyLabel?: string) => {
      if (!nearbyLabel) return 99;
      const match = nearbyLabel.match(/[\d.]+/);
      return match ? parseFloat(match[0]) : 99;
    };

    const aiReasonMap = new Map<string, string>(
      aiSearchResult ? aiSearchResult.matches.map((m) => [m.offerId, m.reason]) : []
    );

    const sourceList: OfferItem[] = aiSearchResult
      ? aiSearchResult.matches
          .map((m) => OFFERS_DATA.find((o) => o.id === m.offerId))
          .filter((o): o is OfferItem => Boolean(o))
      : OFFERS_DATA;

    const filteredBase = sourceList.filter((offer) => {
      const matchesCat = categoryFilter === 'All' || offer.category === categoryFilter;
      const matchesCollection = matchesCollectionFilter(offer, catalogCollection);
      const matchesFav = !favoritesOnly || favoriteIds.includes(offer.id);
      return matchesCat && matchesCollection && matchesFav;
    });

    const filtered = [...filteredBase].sort((a, b) => {
      if (catalogSort === 'discount') {
        return getDiscountValue(b.headline) - getDiscountValue(a.headline);
      }
      if (catalogSort === 'nearby') {
        return getDistanceValue(a.nearbyLabel) - getDistanceValue(b.nearbyLabel);
      }
      return 0;
    });

    const smartIntentPrompts =
      aiSearchResult && aiSearchResult.followUpSuggestions.length > 0
        ? aiSearchResult.followUpSuggestions
        : isAr
          ? [
              'أشعر بالتوتر',
              'آيس كريم قريب مني',
              'تسوق',
              'قهوة قرب فيلاجيو',
              'خصم 20% فأكثر',
            ]
          : [
              "I'm stressed",
              'Ice cream nearby',
              'Shopping',
              'Coffee near Villaggio',
              '20%+ savings',
            ];

    const collectionTabs: {
      id: 'all' | 'near-me' | 'featured' | 'limited' | 'recent' | 'popular' | 'offline';
      label: string;
      icon: React.ReactNode;
      accent: string;
      count: number;
    }[] = [
      {
        id: 'all',
        label: isAr ? 'الكل' : 'All Offers',
        icon: <Tag className="h-3 w-3" />,
        accent: isDark ? '#60A5FA' : '#0B4EA2',
        count: OFFERS_DATA.length,
      },
      {
        id: 'near-me',
        label: isAr ? 'قريب مني' : 'Near Me',
        icon: <MapPin className="h-3 w-3" />,
        accent: isDark ? '#60A5FA' : '#0B4EA2',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'near-me')).length,
      },
      {
        id: 'featured',
        label: isAr ? 'مميز' : 'Featured',
        icon: <Sparkles className="h-3 w-3" />,
        accent: isDark ? '#60A5FA' : '#0B4EA2',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'featured')).length,
      },
      {
        id: 'limited',
        label: isAr ? 'عروض محدودة' : 'Limited Offers',
        icon: <Hourglass className="h-3 w-3" />,
        accent: '#F57E25',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'limited')).length,
      },
      {
        id: 'recent',
        label: isAr ? 'أضيف حديثاً' : 'Recently Added',
        icon: <Rocket className="h-3 w-3" />,
        accent: isDark ? '#F472B6' : '#9E1F63',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'recent')).length,
      },
      {
        id: 'popular',
        label: isAr ? 'الأكثر زيارة' : 'Most Visited',
        icon: <Heart className="h-3 w-3" />,
        accent: isDark ? '#34D399' : '#0E4D3A',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'popular')).length,
      },
      {
        id: 'offline',
        label: isAr ? 'دون إنترنت' : 'Offline',
        icon: <WifiOff className="h-3 w-3" />,
        accent: isDark ? '#60A5FA' : '#0B4EA2',
        count: OFFERS_DATA.filter((o) => matchesCollectionFilter(o, 'offline')).length,
      },
    ];

    const categoryItems: {
      id: 'All' | 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
      label: string;
      icon: React.ReactNode;
    }[] = [
      { id: 'All', label: isAr ? 'الكل' : 'All', icon: null },
      {
        id: 'Dining',
        label: isAr ? 'المطاعم' : 'Dining',
        icon: <Utensils className="h-3 w-3" />,
      },
      {
        id: 'Shopping',
        label: isAr ? 'التسوق' : 'Shopping',
        icon: <ShoppingBag className="h-3 w-3" />,
      },
      {
        id: 'Wellness',
        label: isAr ? 'العافية' : 'Wellness',
        icon: <HeartPulse className="h-3 w-3" />,
      },
      {
        id: 'Travel',
        label: isAr ? 'السفر' : 'Travel',
        icon: <Plane className="h-3 w-3" />,
      },
    ];

    const activeCollectionMeta =
      collectionTabs.find((t) => t.id === catalogCollection) || collectionTabs[0];

    const hasActiveFilters =
      catalogCollection !== 'all' ||
      categoryFilter !== 'All' ||
      favoritesOnly ||
      aiSearchResult !== null ||
      aiSearchError !== null ||
      searchQuery.trim() !== '' ||
      catalogSort !== 'curated';

    const resetCatalogFilters = () => {
      setCatalogCollection('all');
      setCategoryFilter('All');
      setFavoritesOnly(false);
      setCatalogSort('curated');
      clearAiSearch();
    };

    const cycleCatalogSort = () => {
      setCatalogSort((prev) =>
        prev === 'curated' ? 'discount' : prev === 'discount' ? 'nearby' : 'curated'
      );
    };

    const sortLabel =
      catalogSort === 'curated'
        ? isAr
          ? 'الموصى به'
          : 'Curated'
        : catalogSort === 'discount'
          ? isAr
            ? 'الأعلى خصماً'
            : 'Top Discount'
          : isAr
            ? 'الأقرب'
            : 'Nearest';

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900'
        }`}
      >
        {/* Ambient Lighting & Coral Dot Matrix matching Home & Profile */}
        <motion.div
          className={`pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-2xl ${
            isDark ? 'bg-[#F57E25]/15' : 'bg-[#F57E25]/10'
          }`}
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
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
                key={`od-${r}-${c}`}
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

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-2 pb-1">
          <button
            type="button"
            onClick={() => {
              setCatalogCollection('all');
              onNavigate('home');
            }}
            className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border shadow-xs transition ${
              isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#0B4EA2]/35'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to Home'}
          >
            <ChevronLeft className="h-4.5 w-4.5 rtl:rotate-180" />
          </button>

          <div className="min-w-0 text-center">
            <h1
              className={`truncate text-[14.5px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {catalogCollection === 'all'
                ? isAr
                  ? 'استكشف العروض'
                  : 'Explore Offers'
                : activeCollectionMeta.label}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border shadow-xs transition ${
                favoritesOnly
                  ? 'border-[#9E1F63] bg-[#9E1F63] text-white'
                  : isDark
                    ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'border-slate-200/90 bg-white text-slate-600 hover:border-[#9E1F63]/40 hover:text-[#9E1F63]'
              }`}
              aria-label={isAr ? 'تصفية المفضلة فقط' : 'Filter favorites only'}
              aria-pressed={favoritesOnly}
            >
              <Heart className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-white' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setCatalogView((v) => (v === 'cards' ? 'list' : 'cards'))}
              className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border shadow-xs transition ${
                isDark
                  ? 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                  : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#0B4EA2]/35'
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
                <List className="h-3.5 w-3.5" />
              ) : (
                <LayoutGrid className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Sticky Filter Controls Header */}
        <div className="relative z-10 space-y-2.5 px-4 pt-2 pb-2">
          {/* AI JOOD Smart Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAiJoodSearch(searchQuery);
            }}
            className="rounded-2xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#F57E25] p-[1.5px] shadow-[0_8px_22px_rgba(11,78,162,0.12)]"
          >
            <div
              className={`flex items-center gap-2 rounded-[14.5px] px-2.5 py-1.5 transition ${
                isDark ? 'bg-[#0D214A]' : 'bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowAiFinder(true)}
                className="flex shrink-0 items-center justify-center transition active:scale-95"
                aria-label={isAr ? 'مساعد جود الذكي' : 'AI JOOD Robo'}
              >
                <JoodRoboMascot size="xs" state={aiSearchLoading ? 'thinking' : 'idle'} className="h-7 w-7" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr ? 'أخبر جود بمزاجك أو ما تشتهيه...' : 'Tell JOOD your mood or craving...'
                }
                className={`w-full bg-transparent text-xs font-medium focus:outline-none ${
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
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-2.5 py-1.5 text-[10px] font-bold text-white shadow-xs transition active:scale-95 disabled:opacity-60"
              >
                <span>{aiSearchLoading ? (isAr ? 'جاري...' : 'Wait') : isAr ? 'اسأل' : 'Ask'}</span>
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </button>
            </div>
          </form>

          {/* 1-Tap Smart Intent Prompts */}
          <div className="relative -mx-4">
            <div
              ref={intentPromptsRef}
              onScroll={updateIntentScrollState}
              onWheel={(e) => {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                  e.currentTarget.scrollLeft += e.deltaY;
                }
              }}
              onMouseDown={(e) => {
                const el = intentPromptsRef.current;
                if (!el) return;
                intentDragRef.current = {
                  active: true,
                  startX: e.clientX,
                  scrollLeft: el.scrollLeft,
                  moved: false,
                };
              }}
              onMouseMove={(e) => {
                const el = intentPromptsRef.current;
                if (!el || !intentDragRef.current.active) return;
                const dx = e.clientX - intentDragRef.current.startX;
                if (Math.abs(dx) > 4) {
                  intentDragRef.current.moved = true;
                  el.scrollLeft = intentDragRef.current.scrollLeft - dx;
                }
              }}
              onMouseUp={() => {
                intentDragRef.current.active = false;
              }}
              onMouseLeave={() => {
                intentDragRef.current.active = false;
              }}
              className="no-scrollbar flex cursor-grab items-center gap-1.5 overflow-x-auto ps-4 pe-8 pb-0.5 select-none active:cursor-grabbing"
            >
              {smartIntentPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={(e) => {
                    if (intentDragRef.current.moved) {
                      intentDragRef.current.moved = false;
                      e.preventDefault();
                      return;
                    }
                    void runAiJoodSearch(prompt);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold whitespace-nowrap transition active:scale-95 ${
                    aiSearchResult?.query === prompt
                      ? 'border-[#9E1F63] bg-[#9E1F63]/10 text-[#9E1F63]'
                      : isDark
                        ? 'border-white/15 bg-[#0D214A] text-slate-200 hover:border-[#60A5FA]/50'
                        : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#9E1F63]/40'
                  }`}
                >
                  <Sparkles className="h-2.5 w-2.5 text-[#F57E25]" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            {intentScrollState.left ? (
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r to-transparent pr-3 pb-0.5 pl-1.5 ${
                  isDark
                    ? 'from-[#091B41] via-[#091B41]/90'
                    : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    intentPromptsRef.current?.scrollBy({ left: -140, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                    isDark
                      ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                      : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                  }`}
                  aria-label="Scroll mood prompts left"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}

            {intentScrollState.right ? (
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l to-transparent pr-1.5 pb-0.5 pl-4 ${
                  isDark
                    ? 'from-[#091B41] via-[#091B41]/90'
                    : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    intentPromptsRef.current?.scrollBy({ left: 140, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                    isDark
                      ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                      : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                  }`}
                  aria-label="Scroll mood prompts right"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}
          </div>

          {/* Layer 1: Home Offer Collections Strip (Near Me, Featured, Limited, Recently Added, Most Visited, Offline) */}
          <div className="relative -mx-4">
            <div
              ref={catalogTabsRef}
              onScroll={updateCatalogTabsScrollState}
              onWheel={(e) => {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                  e.currentTarget.scrollLeft += e.deltaY;
                }
              }}
              onMouseDown={(e) => {
                const el = catalogTabsRef.current;
                if (!el) return;
                catalogTabDragRef.current = {
                  active: true,
                  startX: e.clientX,
                  scrollLeft: el.scrollLeft,
                  moved: false,
                };
              }}
              onMouseMove={(e) => {
                const el = catalogTabsRef.current;
                if (!el || !catalogTabDragRef.current.active) return;
                const dx = e.clientX - catalogTabDragRef.current.startX;
                if (Math.abs(dx) > 4) {
                  catalogTabDragRef.current.moved = true;
                  el.scrollLeft = catalogTabDragRef.current.scrollLeft - dx;
                }
              }}
              onMouseUp={() => {
                catalogTabDragRef.current.active = false;
              }}
              onMouseLeave={() => {
                catalogTabDragRef.current.active = false;
              }}
              className="no-scrollbar flex cursor-grab items-center gap-1.5 overflow-x-auto ps-4 pe-8 pb-0.5 select-none active:cursor-grabbing"
            >
              {collectionTabs.map((tab) => {
                const active = catalogCollection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={(e) => {
                      if (catalogTabDragRef.current.moved) {
                        catalogTabDragRef.current.moved = false;
                        e.preventDefault();
                        return;
                      }
                      setCatalogCollection(tab.id);
                      const container = catalogTabsRef.current;
                      const btn = e.currentTarget;
                      if (container) {
                        if (isAr) {
                          btn.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest',
                          });
                        } else {
                          const targetLeft =
                            btn.offsetLeft - container.clientWidth / 2 + btn.offsetWidth / 2;
                          container.scrollTo({
                            left: Math.max(0, targetLeft),
                            behavior: 'smooth',
                          });
                        }
                      }
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold whitespace-nowrap transition ${
                      active
                        ? 'bg-[#0B4EA2] text-white shadow-xs shadow-[#0B4EA2]/20'
                        : isDark
                          ? 'border border-white/15 bg-[#0D214A] text-slate-200 hover:border-white/30'
                          : 'border border-slate-200/85 bg-white text-slate-600 hover:border-[#0B4EA2]/30'
                    }`}
                  >
                    <span style={{ color: active ? '#FFFFFF' : tab.accent }}>{tab.icon}</span>
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono-num text-[9.5px] ${
                        active
                          ? 'text-white/80'
                          : isDark
                            ? 'text-slate-400'
                            : 'text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {catalogTabsScrollState.left ? (
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r to-transparent pr-3 pb-0.5 pl-1.5 ${
                  isDark
                    ? 'from-[#091B41] via-[#091B41]/90'
                    : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    catalogTabsRef.current?.scrollBy({ left: -140, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                    isDark
                      ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                      : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                  }`}
                  aria-label="Scroll offer collections left"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}

            {catalogTabsScrollState.right ? (
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l to-transparent pr-1.5 pb-0.5 pl-4 ${
                  isDark
                    ? 'from-[#091B41] via-[#091B41]/90'
                    : 'from-[#F6F9FE] via-[#F6F9FE]/90'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    catalogTabsRef.current?.scrollBy({ left: 140, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition active:scale-95 ${
                    isDark
                      ? 'border-white/15 bg-[#0D214A] text-white hover:bg-[#132B5E]'
                      : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-[#EFF5FF]'
                  }`}
                  aria-label="Scroll offer collections right"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}
          </div>

          {/* Layer 2: Category Filtration Strip (All, Dining, Shopping, Wellness, Travel) */}
          <div
            className={`relative overflow-hidden rounded-xl ${
              isDark ? 'border border-white/10 bg-[#0D214A]' : 'bg-slate-200/70'
            }`}
          >
            <div
              ref={categoryTabsRef}
              onScroll={updateCategoryTabsScrollState}
              onWheel={(e) => {
                if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                  e.currentTarget.scrollLeft += e.deltaY;
                }
              }}
              onMouseDown={(e) => {
                const el = categoryTabsRef.current;
                if (!el) return;
                categoryTabDragRef.current = {
                  active: true,
                  startX: e.clientX,
                  scrollLeft: el.scrollLeft,
                  moved: false,
                };
              }}
              onMouseMove={(e) => {
                const el = categoryTabsRef.current;
                if (!el || !categoryTabDragRef.current.active) return;
                const dx = e.clientX - categoryTabDragRef.current.startX;
                if (Math.abs(dx) > 4) {
                  categoryTabDragRef.current.moved = true;
                  el.scrollLeft = categoryTabDragRef.current.scrollLeft - dx;
                }
              }}
              onMouseUp={() => {
                categoryTabDragRef.current.active = false;
              }}
              onMouseLeave={() => {
                categoryTabDragRef.current.active = false;
              }}
              className="no-scrollbar flex cursor-grab items-center gap-1 overflow-x-auto p-1 pe-7 select-none active:cursor-grabbing"
            >
              {categoryItems.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={(e) => {
                      if (categoryTabDragRef.current.moved) {
                        categoryTabDragRef.current.moved = false;
                        e.preventDefault();
                        return;
                      }
                      setCategoryFilter(cat.id);
                      const container = categoryTabsRef.current;
                      const btn = e.currentTarget;
                      if (container) {
                        if (isAr) {
                          btn.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest',
                          });
                        } else {
                          const targetLeft =
                            btn.offsetLeft - container.clientWidth / 2 + btn.offsetWidth / 2;
                          container.scrollTo({
                            left: Math.max(0, targetLeft),
                            behavior: 'smooth',
                          });
                        }
                      }
                    }}
                    className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-[10.5px] font-bold whitespace-nowrap transition ${
                      active
                        ? isDark
                          ? 'bg-[#0B4EA2] text-white shadow-sm'
                          : 'bg-white text-[#082B6B] shadow-sm'
                        : isDark
                          ? 'text-slate-300 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {categoryTabsScrollState.left ? (
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center bg-gradient-to-r to-transparent pr-2.5 pl-1 ${
                  isDark
                    ? 'from-[#0D214A] via-[#0D214A]/95'
                    : 'from-[#E2E8F0] via-[#E2E8F0]/95'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    categoryTabsRef.current?.scrollBy({ left: -120, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-5.5 w-5.5 items-center justify-center rounded-full border shadow-xs transition active:scale-95 ${
                    isDark
                      ? 'border-white/20 bg-[#071636] text-white hover:bg-[#132B5E]'
                      : 'border-slate-300/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40'
                  }`}
                  aria-label="Scroll categories left"
                >
                  <ChevronLeft className="h-3 w-3" />
                </button>
              </div>
            ) : null}

            {categoryTabsScrollState.right ? (
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center bg-gradient-to-l to-transparent pr-1 pl-2.5 ${
                  isDark
                    ? 'from-[#0D214A] via-[#0D214A]/95'
                    : 'from-[#E2E8F0] via-[#E2E8F0]/95'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    categoryTabsRef.current?.scrollBy({ left: 120, behavior: 'smooth' })
                  }
                  className={`pointer-events-auto flex h-5.5 w-5.5 items-center justify-center rounded-full border shadow-xs transition active:scale-95 ${
                    isDark
                      ? 'border-white/20 bg-[#071636] text-white hover:bg-[#132B5E]'
                      : 'border-slate-300/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40'
                  }`}
                  aria-label="Scroll categories right"
                >
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            ) : null}
          </div>

          {/* Clean Unboxed Status & Sort Row */}
          <div className="flex items-center justify-between gap-2 px-0.5 text-[10.5px]">
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                className={`font-mono-num font-bold ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {isAr ? `${filtered.length} امتيازات` : `${filtered.length} privileges`}
              </span>
              {hasActiveFilters ? (
                <>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={resetCatalogFilters}
                    className="font-bold text-[#F57E25] hover:underline"
                  >
                    {isAr ? 'إعادة ضبط' : 'Reset'}
                  </button>
                </>
              ) : null}
            </div>

            <button
              type="button"
              onClick={cycleCatalogSort}
              className={`inline-flex shrink-0 items-center gap-1 font-bold transition ${
                isDark ? 'text-[#93C5FD] hover:text-white' : 'text-[#0B4EA2] hover:text-[#082B6B]'
              }`}
            >
              <ArrowUpDown className="h-3 w-3" />
              <span>{sortLabel}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Offers Results */}
        <div className="no-scrollbar relative z-10 flex-1 space-y-2.5 overflow-y-auto px-4 pt-0.5 pb-4">
          {/* AI JOOD Live Loading State */}
          {aiSearchLoading ? (
            <div
              className={`rounded-[20px] border p-3.5 ${
                isDark
                  ? 'border-[#60A5FA]/30 bg-gradient-to-r from-[#0B4EA2]/25 via-[#9E1F63]/20 to-[#F57E25]/20'
                  : 'border-[#0B4EA2]/20 bg-gradient-to-r from-[#EFF5FF] via-[#FDF2F8] to-[#FFF7ED]'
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
                      ? `جود الذكي يبحث لك عن "${searchQuery}"...`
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
              className={`rounded-[20px] border p-3.5 ${
                isDark
                  ? 'border-rose-400/30 bg-rose-950/35 text-rose-100'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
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
              className={`rounded-[20px] border p-3 ${
                isDark
                  ? 'border-[#60A5FA]/30 bg-gradient-to-r from-[#0B4EA2]/25 via-[#9E1F63]/20 to-[#F57E25]/20'
                  : 'border-[#0B4EA2]/20 bg-gradient-to-r from-[#EFF5FF] via-[#FDF2F8] to-[#FFF7ED]'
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
                          ? 'جود الذكي · توصية المزاج'
                          : 'AI JOOD · Mood Match'
                        : isAr
                          ? 'تحليل جود الذكي'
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

          {!aiSearchLoading && filtered.length === 0 ? (
            <div
              className={`mt-2 rounded-[22px] border p-6 text-center ${
                isDark
                  ? 'border-white/10 bg-[#0D214A] text-slate-200'
                  : 'border-slate-200/85 bg-white text-slate-600 shadow-[0_8px_22px_rgba(11,78,162,0.05)]'
              }`}
            >
              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                  isDark ? 'bg-white/10 text-[#60A5FA]' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                }`}
              >
                {catalogCollection === 'offline' ? (
                  <WifiOff className="h-5 w-5" />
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
                  ? 'جرب صياغة سؤال جديد لجود الذكي أو إعادة ضبط التصفية لعرض جميع المزايا.'
                  : 'Try another AI JOOD prompt or reset your filters to explore all privileges.'}
              </p>
              <button
                type="button"
                onClick={resetCatalogFilters}
                className="mt-3.5 inline-flex min-h-[38px] items-center justify-center rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-4 text-[11px] font-bold text-white shadow-xs"
              >
                {isAr ? 'عرض جميع العروض' : 'Reset All Filters'}
              </button>
            </div>
          ) : !aiSearchLoading && catalogView === 'cards' ? (
            filtered.map((rawOffer) => {
              const offer = getLocalizedOffer(rawOffer, appLanguage);
              const isSaved = savedIds.includes(offer.id);
              const isFav = favoriteIds.includes(offer.id);
              const aiReason = aiReasonMap.get(offer.id);
              const contextNote =
                offer.nearbyLabel || offer.highlightMeta || offer.daysLeft;

              return (
                <div
                  key={offer.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenOffer(offer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(offer.id);
                  }}
                  className={`group relative cursor-pointer overflow-hidden rounded-[22px] border transition active:scale-[0.99] ${
                    isAr ? 'text-right' : 'text-left'
                  } ${
                    isDark
                      ? 'border-white/15 bg-[#0D214A] shadow-[0_10px_24px_rgba(2,8,23,0.4)] hover:border-white/30'
                      : 'border-slate-200/85 bg-white shadow-[0_8px_22px_rgba(11,78,162,0.06)] hover:border-[#0B4EA2]/35'
                  }`}
                >
                  {/* Visual Store Hero with Measured Contrast Scrim */}
                  <div className="relative h-[106px] w-full overflow-hidden bg-slate-100">
                    {renderOfferMedia(
                      offer,
                      'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-slate-950/15" />

                    {/* Top Overlay: Store Identity + Quick Favorite & Offline Controls */}
                    <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1.5 rounded-full bg-white/95 py-0.5 pr-2.5 pl-0.5 shadow-xs backdrop-blur-xs">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold text-white"
                          style={{ backgroundColor: offer.badgeColor }}
                        >
                          {renderBrandEmblem(offer.id, offer.initials, "h-3 w-3")}
                        </span>
                        <span className="truncate text-[10.5px] font-extrabold text-slate-900">
                          {offer.brand}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(offer.id);
                          }}
                          className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-xs transition active:scale-90 ${
                            isFav
                              ? 'bg-[#9E1F63] text-white shadow-xs'
                              : 'bg-white/90 text-slate-700 hover:bg-white'
                          }`}
                          aria-label={isAr ? 'تبديل المفضلة' : 'Toggle favorite'}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-white' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveOffline(offer.id);
                          }}
                          className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-xs transition active:scale-90 ${
                            isSaved
                              ? 'bg-[#0B4EA2] text-white shadow-xs'
                              : 'bg-white/90 text-slate-700 hover:bg-white'
                          }`}
                          aria-label={isAr ? 'حفظ دون إنترنت' : 'Toggle offline save'}
                        >
                          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Bottom Image Overlay: Headline + Location */}
                    <div className="absolute right-3 bottom-2 left-3 flex items-baseline justify-between gap-2">
                      <p className="font-mono-num text-[20px] leading-none font-extrabold tracking-tight text-white drop-shadow-xs">
                        {offer.headline}
                      </p>
                      <p className="truncate text-[10px] font-semibold text-white/90 drop-shadow-xs">
                        {offer.location}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: AI Match Reason + Subline + Clean Unboxed Metadata & Action */}
                  <div className="space-y-1.5 px-3 py-2.5">
                    {aiReason ? (
                      <p
                        className={`flex items-center gap-1 truncate text-[10.5px] font-bold ${
                          isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                        }`}
                      >
                        <Sparkles className="h-3 w-3 shrink-0 text-[#F57E25]" />
                        <span className="truncate">{aiReason}</span>
                      </p>
                    ) : null}
                    <p
                      className={`truncate text-[11px] font-medium ${
                        isDark ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {offer.subline}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex min-w-0 items-center gap-1.5 text-[10px] font-semibold ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <span>{offer.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{contextNote}</span>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-0.5 text-[10.5px] font-extrabold text-[#F57E25]">
                        <span>{isAr ? 'استخدم الآن' : 'Redeem'}</span>
                        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : !aiSearchLoading ? (
            filtered.map((rawOffer) => {
              const offer = getLocalizedOffer(rawOffer, appLanguage);
              const isFav = favoriteIds.includes(offer.id);
              const aiReason = aiReasonMap.get(offer.id);
              return (
                <div
                  key={offer.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenOffer(offer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(offer.id);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl border p-2.5 shadow-xs transition active:scale-[0.99] ${
                    isAr ? 'text-right' : 'text-left'
                  } ${
                    isDark
                      ? 'border-white/10 bg-[#0D214A] text-white hover:border-white/25'
                      : 'border-slate-200/80 bg-white text-slate-900 hover:border-[#0B4EA2]/35'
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
                      <p
                        className={`truncate text-[13px] font-bold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {offer.brand}
                      </p>
                      <p
                        className={`truncate text-[11px] font-medium ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {offer.headline} · {offer.location}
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
        onNavigate('profile');
        setShowFamilySheet(true);
      } else {
        onNavigate('digital-card');
      }
    };

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900'
        }`}
      >
        {/* Soft Ambient Accents matching Home, Offers & Profile */}
        <motion.div
          className={`pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full blur-2xl ${
            isDark ? 'bg-[#F57E25]/15' : 'bg-[#F57E25]/10'
          }`}
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`pointer-events-none absolute top-24 -left-10 h-36 w-36 rounded-full blur-2xl ${
            isDark ? 'bg-[#60A5FA]/15' : 'bg-[#0B4EA2]/8'
          }`}
          animate={{ scale: [1.04, 0.96, 1.04], opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />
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
            className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-xs transition active:scale-95 ${
              isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#0B4EA2]/35'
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
            className={`flex items-center gap-1 rounded-xl border p-1 ${
              isDark
                ? 'border-white/10 bg-[#0D214A]/80'
                : 'border-slate-200/80 bg-white/80'
            }`}
          >
            <button
              type="button"
              onClick={() => setAlertsFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                alertsFilter === 'all'
                  ? 'bg-[#0B4EA2] text-white shadow-xs'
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
                  ? 'bg-[#0B4EA2] text-white shadow-xs'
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
            className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold shadow-xs transition active:scale-95 ${
              isDark
                ? 'border-[#38BDF8]/30 bg-[#0B4EA2]/25 text-[#93C5FD] hover:bg-[#0B4EA2]/40'
                : 'border-slate-200/90 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/35'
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
              className={`flex flex-col items-center justify-center rounded-2xl border px-5 py-10 text-center ${
                isDark
                  ? 'border-white/10 bg-[#0D214A]/70'
                  : 'border-slate-200/80 bg-white shadow-xs'
              }`}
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
                className="mt-4 rounded-xl bg-[#0B4EA2] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#093E82] active:scale-95"
              >
                {isAr ? 'عرض إشعار تجريبي' : 'Preview live alert'}
              </button>
            </div>
          ) : (
            visibleAlerts.map((rawAlert) => {
              const alert = getLocalizedAlert(rawAlert, appLanguage);
              const linkedOffer = alert.offerId
                ? OFFERS_DATA.find((o) => o.id === alert.offerId)
                : undefined;

              const iconBg = linkedOffer
                ? linkedOffer.badgeColor
                : alert.category === 'family'
                  ? '#9E1F63'
                  : '#0B4EA2';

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
                  className={`group flex w-full items-start gap-3 rounded-2xl border p-3.5 transition active:scale-[0.99] ${
                    isAr ? 'text-right' : 'text-left'
                  } ${
                    alert.unread
                      ? isDark
                        ? 'border-[#38BDF8]/30 bg-[#0D214A]/95 shadow-sm hover:border-[#38BDF8]/50'
                        : 'border-[#0B4EA2]/20 bg-white shadow-[0_8px_22px_rgba(11,78,162,0.06)] hover:border-[#0B4EA2]/35'
                      : isDark
                        ? 'border-white/10 bg-[#0B1C40]/70 hover:border-white/20'
                        : 'border-slate-200/80 bg-white/80 hover:border-slate-300'
                  }`}
                >
                  <div className="relative shrink-0">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-xs"
                      style={{ backgroundColor: iconBg }}
                    >
                      {linkedOffer ? (
                        renderBrandEmblem(linkedOffer.id, linkedOffer.initials, 'h-5 w-5')
                      ) : alert.category === 'family' ? (
                        <Users className="h-5 w-5" />
                      ) : (
                        <ShieldCheck className="h-5 w-5" />
                      )}
                    </div>
                    {alert.unread ? (
                      <span
                        className={`absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#F57E25] ring-2 ${
                          isDark ? 'ring-[#0D214A]' : 'ring-white'
                        }`}
                        aria-label={isAr ? 'غير مقروء' : 'Unread'}
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p
                        className={`truncate text-[12.5px] ${
                          alert.unread ? 'font-bold' : 'font-semibold'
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
                      <span className="shrink-0 text-[10px] font-medium tabular-nums text-slate-400">
                        {alert.time}
                      </span>
                    </div>

                    <p
                      className={`mt-1 line-clamp-2 text-[11.5px] leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {alert.body}
                    </p>

                    <div
                      className={`mt-1.5 flex items-center gap-1 text-[11px] font-semibold ${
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
      {
        id: 'digital-pass',
        label: isAr ? 'بطاقة جود الرقمية' : 'My JOOD Digital Card',
        subtitle: isAr ? 'رمز QR المباشر للدفع' : 'Live cashier verification QR pass',
        icon: <QrCode className="h-4 w-4 text-[#0B4EA2]" />,
        iconBg: isDark
          ? 'bg-[#0B4EA2]/25 border-[#38BDF8]/25'
          : 'bg-[#EFF5FF] border-[#0B4EA2]/15',
        badge: 'QR',
        badgeStyle: isDark ? 'bg-[#0B4EA2]/35 text-[#93C5FD]' : 'bg-[#EEF4FF] text-[#0B4EA2]',
        onClick: () => onNavigate('digital-card'),
      },
      {
        id: 'family',
        label: isAr ? 'عائلة وأصدقاء جود' : 'Family & Friends',
        subtitle: isAr ? 'مشاركة المزايا حتى 3 أفراد' : 'Share privileges · Up to 3 members',
        icon: <Users className="h-4 w-4 text-[#9E1F63]" />,
        iconBg: isDark
          ? 'bg-[#9E1F63]/25 border-[#F472B6]/25'
          : 'bg-[#FDF2F8] border-[#9E1F63]/15',
        onClick: () => setShowFamilySheet(true),
      },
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
        icon: <Gamepad2 className="h-4 w-4 text-[#F57E25]" />,
        iconBg: isDark
          ? 'bg-[#F57E25]/20 border-[#F57E25]/30'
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

    const supportAndLegalItems = [
      {
        id: 'support',
        label: isAr ? 'طلب الدعم الفني' : 'Support Request',
        subtitle: isAr
          ? 'تواصل مع رعاية أعضاء جود ودعم المتاجر'
          : 'Contact JOOD member care & merchant help',
        icon: <Headphones className="h-4 w-4 text-[#0B4EA2]" />,
        iconBg: isDark
          ? 'bg-[#0B4EA2]/25 border-[#38BDF8]/25'
          : 'bg-[#EFF5FF] border-[#0B4EA2]/15',
        onClick: () => setShowSupportSheet(true),
      },
      {
        id: 'about',
        label: isAr ? 'عن برنامج جود' : 'About JOOD',
        subtitle: isAr
          ? 'نظرة عامة ومشتريات مؤسسة قطر'
          : 'Program overview & Qatar Foundation Procurement',
        icon: <Info className="h-4 w-4 text-[#0E4D3A]" />,
        iconBg: isDark
          ? 'bg-emerald-900/40 border-emerald-500/25'
          : 'bg-[#ECFDF5] border-[#0E4D3A]/15',
        onClick: () => setProfileDocSheet('about'),
      },
      {
        id: 'privacy',
        label: isAr ? 'سياسة الخصوصية' : 'Privacy Policy',
        subtitle: isAr
          ? 'كيف نحمي بيانات عضويتك في مؤسسة قطر'
          : 'How your QF member data is protected',
        icon: <ShieldCheck className="h-4 w-4 text-[#9E1F63]" />,
        iconBg: isDark
          ? 'bg-[#9E1F63]/25 border-[#F472B6]/25'
          : 'bg-[#FDF2F8] border-[#9E1F63]/15',
        onClick: () => setProfileDocSheet('privacy'),
      },
      {
        id: 'terms',
        label: isAr ? 'الشروط والأحكام' : 'Terms of Service',
        subtitle: isAr
          ? 'إرشادات العضوية واسترداد العروض'
          : 'Membership guidelines & merchant redemption',
        icon: <FileText className="h-4 w-4 text-[#F57E25]" />,
        iconBg: isDark
          ? 'bg-[#F57E25]/20 border-[#F57E25]/30'
          : 'bg-[#FFF5EE] border-[#F57E25]/20',
        onClick: () => setProfileDocSheet('terms'),
      },
    ];

    const sectionLabelClass = `px-1 text-[10.5px] font-extrabold tracking-wider uppercase ${
      isDark ? 'text-slate-400' : 'text-slate-400'
    }`;

    const groupCardClass = `mt-1.5 overflow-hidden rounded-[22px] border divide-y ${
      isDark
        ? 'border-white/10 bg-[#0D214A]/90 divide-white/10 shadow-[0_10px_28px_rgba(2,8,23,0.35)]'
        : 'border-slate-200/85 bg-white divide-slate-100 shadow-[0_8px_22px_rgba(11,78,162,0.05)]'
    }`;

    return (
      <div
        className={`relative flex h-full flex-col overflow-clip transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-b from-[#071636] via-[#0A1E47] to-[#081633] text-white'
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900'
        }`}
      >
        {/* Soft Ambient Light Accents */}
        <motion.div
          className={`pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full blur-2xl ${
            isDark ? 'bg-[#F57E25]/15' : 'bg-[#F57E25]/10'
          }`}
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.78, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`pointer-events-none absolute top-28 -left-10 h-36 w-36 rounded-full blur-2xl ${
            isDark ? 'bg-[#9E1F63]/20' : 'bg-[#9E1F63]/8'
          }`}
          animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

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
            className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-xs transition ${
              isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200/90 bg-white text-[#082B6B] hover:border-[#0B4EA2]/35'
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
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
              isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#0E4D3A]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {activeProfile.status}
          </span>
        </div>

        <div className="no-scrollbar relative z-10 flex-1 space-y-4 overflow-x-clip overflow-y-auto px-4 pt-2 pb-5">
          {/* 1. Digital JOOD Card View (No employee photo) + Add to Wallet */}
          <div
            className={`overflow-hidden rounded-[24px] border p-2.5 transition-colors ${
              isDark
                ? 'border-white/15 bg-[#0D214A]/95 shadow-[0_14px_30px_rgba(2,8,23,0.45)]'
                : 'border-slate-200/90 bg-white shadow-[0_12px_28px_rgba(11,78,162,0.08)]'
            }`}
          >
            {/* Interactive Digital Pass Surface matching Corporate QF + JOOD Card Layout */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('digital-card')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onNavigate('digital-card');
              }}
              className={`group relative cursor-pointer overflow-hidden rounded-[18px] border p-3.5 transition active:scale-[0.99] ${
                isDark
                  ? 'border-white/15 bg-gradient-to-br from-[#0F2758] via-[#13214B] to-[#1D1545] text-white shadow-md'
                  : 'border-slate-200/90 bg-gradient-to-br from-[#FFFFFF] via-[#F4F6FA] to-[#E8EDF5] text-slate-900 shadow-sm'
              }`}
            >
              {/* Subtle Chromatic Top Hairline & Soft Geometric Accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]" />
              <div
                className={`pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full border ${
                  isDark ? 'border-white/10' : 'border-[#0B4EA2]/10'
                }`}
              />

              {/* Top Row: Digital Card Tag (start) + QF Logo & 3-Color JOOD Logo (end) */}
              <div className="relative z-10 flex items-center justify-between gap-2 pt-0.5">
                <span
                  className={`rounded-full px-2 py-0.5 text-[8.5px] font-bold tracking-wider uppercase ${
                    isDark ? 'bg-white/15 text-white/90' : 'bg-[#EFF5FF] text-[#0B4EA2]'
                  }`}
                >
                  {isAr ? 'البطاقة الرقمية' : 'Digital Card'}
                </span>
                <div
                  dir="ltr"
                  className={`flex items-center gap-2 rounded-xl px-2 py-1 ${
                    isDark ? 'bg-white/95 shadow-xs' : ''
                  }`}
                >
                  <TransparentQfLogo className="h-6 w-auto object-contain" />
                  <span className="h-5 w-[1px] bg-slate-300/80" />
                  <JoodWordmark variant="color" className="scale-90" />
                </div>
              </div>

              {/* Bottom Row: Employee / Member Identity + Live Mini QR */}
              <div className="relative z-10 mt-3.5 flex items-end justify-between gap-2.5">
                <div className="min-w-0 space-y-0.5">
                  <p
                    className={`truncate text-[15px] leading-tight font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#082B6B]'
                    }`}
                  >
                    {activeProfile.fullName}
                  </p>
                  <p
                    className={`font-mono-num text-[10.5px] font-bold ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                    }`}
                  >
                    {activeProfile.memberId}
                  </p>
                  <p
                    className={`truncate text-[10px] font-semibold ${
                      isDark ? 'text-white/85' : 'text-slate-700'
                    }`}
                  >
                    {activeProfile.designation}
                  </p>
                  <p
                    className={`truncate text-[9.5px] font-medium ${
                      isDark ? 'text-white/65' : 'text-slate-500'
                    }`}
                  >
                    {activeProfile.department}
                  </p>
                </div>

                {/* Tactile Mini Cashier QR */}
                <div className="flex shrink-0 flex-col items-center rounded-xl border border-slate-200/80 bg-white p-1.5 text-slate-900 shadow-sm transition-transform group-hover:scale-105">
                  <QrCodeSvg seed={qrSeed} className="h-11 w-11" />
                  <span className="mt-0.5 text-[7.5px] font-extrabold tracking-tight text-[#082B6B]">
                    {isAr ? 'اضغط للرمز' : 'Tap for QR'}
                  </span>
                </div>
              </div>
            </div>

            {/* Add to Wallet Action Bar */}
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowWalletSheet('apple')}
                className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-2.5 text-[10.5px] font-bold text-white shadow-xs transition hover:bg-slate-800 active:scale-[0.98]"
              >
                <Wallet className="h-3.5 w-3.5 text-[#F57E25]" />
                <span>{isAr ? 'إضافة إلى Apple Wallet' : 'Add to Apple Wallet'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowWalletSheet('google')}
                className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-[10.5px] font-bold transition active:scale-[0.98] ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                    : 'border-slate-200 bg-[#F8FAFE] text-[#0B4EA2] hover:border-[#0B4EA2]/35 hover:bg-[#EFF5FF]'
                }`}
              >
                <Wallet className="h-3.5 w-3.5 text-[#0B4EA2]" />
                <span>{isAr ? 'إضافة إلى Google Wallet' : 'Add to Google Wallet'}</span>
              </button>
            </div>

            {/* Compact Activity Metrics */}
            <div
              className={`mt-2.5 grid grid-cols-3 gap-2 border-t pt-2.5 text-center ${
                isDark ? 'border-white/10' : 'border-slate-100'
              }`}
            >
              <div className={`rounded-xl py-1.5 ${isDark ? 'bg-white/5' : 'bg-[#F8FAFE]'}`}>
                <p
                  className={`font-mono-num text-sm font-extrabold ${
                    isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                  }`}
                >
                  {savedIds.length}
                </p>
                <p className="text-[9.5px] font-semibold text-slate-400">
                  {isAr ? 'محفوظة' : 'Offline'}
                </p>
              </div>
              <div className={`rounded-xl py-1.5 ${isDark ? 'bg-white/5' : 'bg-[#FDF7FA]'}`}>
                <p
                  className={`font-mono-num text-sm font-extrabold ${
                    isDark ? 'text-[#F472B6]' : 'text-[#9E1F63]'
                  }`}
                >
                  {favoriteIds.length}
                </p>
                <p className="text-[9.5px] font-semibold text-slate-400">
                  {isAr ? 'المفضلة' : 'Favorites'}
                </p>
              </div>
              <div className={`rounded-xl py-1.5 ${isDark ? 'bg-white/5' : 'bg-[#FFF8F3]'}`}>
                <p className="font-mono-num text-sm font-extrabold text-[#F57E25]">
                  {activeProfile.redemptionsCount}
                </p>
                <p className="text-[9.5px] font-semibold text-slate-400">
                  {isAr ? 'المستخدمة' : 'Redeemed'}
                </p>
              </div>
            </div>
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
                        ? 'border-[#38BDF8]/25 bg-[#0B4EA2]/25'
                        : 'border-[#0B4EA2]/15 bg-[#EFF5FF]'
                    }`}
                  >
                    <Globe className="h-4 w-4 text-[#0B4EA2]" />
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
                  className={`flex shrink-0 items-center rounded-xl p-0.5 ${
                    isDark ? 'bg-white/10' : 'bg-slate-100'
                  }`}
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
                        ? 'bg-[#0B4EA2] text-white shadow-xs'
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
                        ? 'bg-[#0B4EA2] text-white shadow-xs'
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
                        ? 'border-[#F57E25]/30 bg-[#F57E25]/20'
                        : 'border-[#F57E25]/20 bg-[#FFF5EE]'
                    }`}
                  >
                    <Palette className="h-4 w-4 text-[#F57E25]" />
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
                  className={`flex shrink-0 items-center rounded-xl p-0.5 ${
                    isDark ? 'bg-white/10' : 'bg-slate-100'
                  }`}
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
                    <Sun className="h-3 w-3 text-[#F57E25]" />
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
                        ? 'border-[#F472B6]/25 bg-[#9E1F63]/25'
                        : 'border-[#9E1F63]/15 bg-[#FDF2F8]'
                    }`}
                  >
                    <Mail className="h-4 w-4 text-[#9E1F63]" />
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
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                </button>
              ))}
            </div>
          </div>

          {/* 5. Footer & Sign Out */}
          <div className="space-y-2.5 pt-0.5">
            <button
              type="button"
              onClick={() => {
                showToast(isAr ? 'تم تسجيل الخروج' : 'Signed out');
                onNavigate('splash');
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-bold shadow-xs transition active:scale-[0.99] ${
                isDark
                  ? 'border-rose-400/25 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                  : 'border-rose-200/80 bg-white text-[#9E1F63] hover:border-rose-300 hover:bg-rose-50/70'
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
            </div>
          </div>
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative mx-auto h-[740px] w-[356px] overflow-clip rounded-[48px] border-[10px] border-[#111318] bg-[#082B6B] shadow-[0_28px_70px_-15px_rgba(8,25,60,0.45)] select-none ${
        isAr ? 'font-arabic' : ''
      } ${pinMode ? 'cursor-crosshair' : ''}`}
      onClick={handlePhoneClickForPin}
    >
      {/* Screen Content */}
      <div className="relative h-full w-full overflow-clip rounded-[38px]">
        {currentScreen === 'splash' && renderSplash()}
        {currentScreen === 'login' && renderLogin()}
        {currentScreen === 'home' && renderHome()}
        {currentScreen === 'offer-details' && renderOfferDetails()}
        {currentScreen === 'digital-card' && renderDigitalCard()}
        {currentScreen === 'offers' && renderOffersCatalog()}
        {currentScreen === 'alerts' && renderAlerts()}
        {currentScreen === 'profile' && renderProfile()}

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
                  className="absolute inset-x-3 top-10 z-50"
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
                        onNavigate('profile');
                        setShowFamilySheet(true);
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
                    className={`w-full cursor-pointer rounded-[22px] border p-3 shadow-[0_18px_40px_-10px_rgba(8,25,60,0.45)] backdrop-blur-xl transition active:scale-[0.98] ${
                      isDark
                        ? 'border-white/20 bg-[#0F234D]/95 text-white'
                        : 'border-slate-200/90 bg-white/95 text-slate-900'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                        style={{
                          backgroundColor: linkedOffer
                            ? linkedOffer.badgeColor
                            : localizedPopup.category === 'family'
                              ? '#9E1F63'
                              : '#0B4EA2',
                        }}
                      >
                        {linkedOffer ? (
                          renderBrandEmblem(linkedOffer.id, linkedOffer.initials, 'h-5 w-5')
                        ) : localizedPopup.category === 'family' ? (
                          <Users className="h-5 w-5" />
                        ) : (
                          <Bell className="h-5 w-5" />
                        )}
                      </div>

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
          <div className="pointer-events-none absolute top-14 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/95 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
            {toastMessage}
          </div>
        ) : null}

        {/* Redeem Offer Modal Sheet */}
        {showRedeemSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-[2px]"
            onClick={() => setShowRedeemSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
                }`}
              />
              <div className="flex items-center justify-between">
                <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                  {isAr ? 'جاهز للاستخدام' : 'Ready to Redeem'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowRedeemSheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr ? 'أبرز رمز التحقق هذا للكاشير في ' : 'Present this cashier verification code at '}
                <strong className={isDark ? 'text-white' : 'text-slate-800'}>
                  {activeOffer.brand}
                </strong>
                .
              </p>
              <div
                className={`mt-4 flex flex-col items-center rounded-2xl p-4 ${
                  isDark ? 'border border-white/10 bg-[#081633]' : 'bg-[#F5F7FA]'
                }`}
              >
                <div className="rounded-xl bg-white p-2">
                  <QrCodeSvg seed={qrSeed + 3} className="h-32 w-32" />
                </div>
                <p
                  className={`font-mono-num mt-2 text-xs font-bold ${
                    isDark ? 'text-[#93C5FD]' : 'text-[#082B6B]'
                  }`}
                >
                  {activeProfile.memberId} · {activeOffer.headline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowRedeemSheet(false);
                  showToast(isAr ? 'تم تسجيل الاستخدام في بطاقتك' : 'Redemption logged to your pass');
                }}
                className="mt-4 min-h-[44px] w-full rounded-full bg-[#F37021] text-xs font-bold text-white"
              >
                {isAr ? 'تم' : 'Done'}
              </button>
            </div>
          </div>
        ) : null}

        {/* Gift Offer Sheet */}
        {showGiftSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-[2px]"
            onClick={() => setShowGiftSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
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
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? `شارك قسيمة لمرة واحدة (${activeOffer.headline}) لدى ${activeOffer.brand} مع أحد أفراد العائلة والأصدقاء.`
                  : `Share a one-time ${activeOffer.headline} pass for ${activeOffer.brand} with a Family & Friends member.`}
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
                className={`mt-3 w-full rounded-xl border px-3 py-2.5 text-xs focus:outline-none ${
                  isDark
                    ? 'border-white/15 bg-[#081633] text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                    : 'border-slate-200 bg-white text-slate-900 focus:border-[#0B3B8C]'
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
            className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-[2px]"
            onClick={() => setShowWalletSheet(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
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
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`mt-3 rounded-2xl border p-4 ${
                  isDark
                    ? 'border-white/15 bg-gradient-to-br from-[#0F2758] via-[#13214B] to-[#1D1545] text-white'
                    : 'border-slate-200/90 bg-gradient-to-br from-[#FFFFFF] via-[#F4F6FA] to-[#E8EDF5] text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    dir="ltr"
                    className={`flex items-center gap-2 rounded-xl px-2 py-1 ${
                      isDark ? 'bg-white/95 shadow-xs' : ''
                    }`}
                  >
                    <TransparentQfLogo className="h-6 w-auto object-contain" />
                    <JoodWordmark variant="color" className="scale-75" />
                  </div>
                  <span
                    className={`font-mono-num text-xs font-bold ${
                      isDark ? 'text-[#93C5FD]' : 'text-[#0B4EA2]'
                    }`}
                  >
                    {activeProfile.memberId}
                  </span>
                </div>
                <p
                  className={`mt-3 text-base font-extrabold ${
                    isDark ? 'text-white' : 'text-[#082B6B]'
                  }`}
                >
                  {activeProfile.fullName}
                </p>
                <p
                  className={`text-[11px] font-semibold ${
                    isDark ? 'text-white/85' : 'text-slate-700'
                  }`}
                >
                  {activeProfile.designation}
                </p>
                <p className={`text-[10.5px] ${isDark ? 'text-white/65' : 'text-slate-500'}`}>
                  {activeProfile.department}
                </p>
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
                className="mt-4 min-h-[44px] w-full rounded-full bg-[#0B3B8C] text-xs font-bold text-white"
              >
                {showWalletSheet === 'apple'
                  ? isAr
                    ? 'تأكيد الإضافة إلى Apple Wallet'
                    : 'Confirm Add to Apple Wallet'
                  : isAr
                    ? 'تأكيد الإضافة إلى Google Wallet'
                    : 'Confirm Add to Google Wallet'}
              </button>
            </div>
          </div>
        ) : null}

        {/* AI JOOD Simple Conversational Concierge Sheet */}
        {showAiFinder ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-[3px]"
            onClick={() => setShowAiFinder(false)}
          >
            <div
              className={`flex h-[82%] w-full flex-col overflow-hidden rounded-t-[30px] shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-gradient-to-b from-[#0D214A] to-[#081633] text-white'
                  : 'bg-gradient-to-b from-[#FFFFFF] to-[#F6F9FE] text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Compact Sticky Sheet Header */}
              <div
                className={`flex items-center justify-between border-b px-4 pt-3 pb-2.5 ${
                  isDark ? 'border-white/10' : 'border-slate-200/70'
                }`}
              >
                <div className="flex items-center gap-2">
                  <JoodRoboMascot
                    size="xs"
                    state={aiSearchLoading ? 'thinking' : aiChatMessages.length > 0 ? 'happy' : 'idle'}
                    className="h-7 w-7"
                  />
                  <div>
                    <h3
                      className={`bg-gradient-to-r bg-clip-text text-[13.5px] font-extrabold tracking-tight text-transparent ${
                        isDark
                          ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                          : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
                      }`}
                    >
                      AI JOOD
                    </h3>
                    <p className={`text-[9.5px] font-medium ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                      {isAr ? 'اسأل عن العروض، المسافات والأوقات' : 'Ask about offers, distance & timings'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {aiChatMessages.length > 0 ? (
                    <button
                      type="button"
                      onClick={clearAiSearch}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        isDark
                          ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                          : 'bg-slate-100 text-[#0B4EA2] hover:bg-slate-200'
                      }`}
                    >
                      {isAr ? 'جديد' : 'New'}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setShowAiFinder(false)}
                    className={`rounded-full p-1.5 transition ${
                      isDark
                        ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                    aria-label={isAr ? 'إغلاق' : 'Close'}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Chat Thread */}
              <div
                ref={aiChatScrollRef}
                className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-3.5"
              >
                {aiChatMessages.length === 0 ? (
                  <div className="flex flex-col items-center pt-2 text-center">
                    <JoodRoboMascot size="lg" state={aiSearchLoading ? 'thinking' : 'idle'} />
                    <h4
                      className={`mt-2 text-[15px] font-extrabold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr
                        ? `أهلاً ${activeProfile.firstName}، كيف مزاجك اليوم؟`
                        : `Hi ${activeProfile.firstName}, tell JOOD your mood`}
                    </h4>
                    <p className={`mt-1 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                      {isAr
                        ? 'اختر مزاجك وسأقترح عليك العروض مع أوقات العمل والمسافة'
                        : 'Pick one below, then ask me about distance or branch timings'}
                    </p>

                    <div className="mt-4 grid w-full grid-cols-2 gap-2">
                      {[
                        {
                          emoji: '☕',
                          label: isAr ? 'متوتر · قهوة' : 'Stressed · Coffee',
                          prompt: isAr ? 'أشعر بالتوتر' : "I'm stressed",
                        },
                        {
                          emoji: '🍦',
                          label: isAr ? 'آيس كريم قريب' : 'Ice Cream Nearby',
                          prompt: isAr ? 'آيس كريم قريب مني' : 'Ice cream nearby',
                        },
                        {
                          emoji: '🛍️',
                          label: isAr ? 'تسوق · فيلاجيو' : 'Shopping · 2.5 km',
                          prompt: isAr ? 'تسوق' : 'Shopping',
                        },
                        {
                          emoji: '🧖',
                          label: isAr ? 'سبا وعافية' : 'Spa & Wellness',
                          prompt: isAr
                            ? 'خصومات السبا والعافية والاسترخاء'
                            : 'Luxury spa and wellness discounts',
                        },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => void runAiJoodSearch(opt.prompt)}
                          className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-[11px] font-bold transition active:scale-95 ${
                            isDark
                              ? 'border-white/10 bg-white/5 text-slate-100 hover:border-white/25 hover:bg-white/10'
                              : 'border-slate-200/90 bg-white text-[#082B6B] shadow-2xs hover:border-[#9E1F63]/40'
                          }`}
                        >
                          <span className="text-sm leading-none">{opt.emoji}</span>
                          <span className="truncate">{opt.label}</span>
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
                          <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#0B4EA2] px-3.5 py-2 text-[11.5px] font-semibold text-white shadow-xs">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={msg.id} className="space-y-2">
                        <div className="flex items-start gap-2">
                          <JoodRoboMascot size="xs" state="happy" className="mt-0.5 h-6 w-6" />
                          <div
                            className={`max-w-[86%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-[11.5px] leading-relaxed font-medium whitespace-pre-line ${
                              isDark
                                ? 'border border-white/10 bg-white/10 text-slate-100'
                                : 'border border-slate-200/80 bg-white text-[#082B6B] shadow-2xs'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>

                        {msg.matches && msg.matches.length > 0 ? (
                          <div className="space-y-1.5 ps-8">
                            {msg.matches.slice(0, 3).map((match) => {
                              const rawRec = OFFERS_DATA.find((o) => o.id === match.offerId);
                              if (!rawRec) return null;
                              const rec = getLocalizedOffer(rawRec, appLanguage);
                              return (
                                <button
                                  key={`${msg.id}-${rec.id}`}
                                  type="button"
                                  onClick={() => {
                                    setShowAiFinder(false);
                                    handleOpenOffer(rec.id);
                                  }}
                                  className={`flex w-full items-center justify-between gap-2 rounded-2xl border p-2.5 transition hover:border-[#F57E25] active:scale-[0.99] ${
                                    isAr ? 'text-right' : 'text-left'
                                  } ${
                                    isDark
                                      ? 'border-white/10 bg-[#0D214A] text-white'
                                      : 'border-slate-200/90 bg-white text-slate-900 shadow-2xs'
                                  }`}
                                >
                                  <div className="flex min-w-0 items-center gap-2.5">
                                    <span
                                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                                      style={{ backgroundColor: rec.badgeColor }}
                                    >
                                      {renderBrandEmblem(rec.id, rec.initials, 'h-4 w-4')}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1.5">
                                        <p
                                          className={`truncate text-[11.5px] font-extrabold ${
                                            isDark ? 'text-white' : 'text-[#082B6B]'
                                          }`}
                                        >
                                          {rec.brand}
                                        </p>
                                        <span className="shrink-0 rounded-full bg-[#F57E25]/15 px-1.5 py-0.5 text-[8.5px] font-extrabold text-[#F57E25]">
                                          {rec.headline}
                                        </span>
                                      </div>
                                      <p
                                        className={`mt-0.5 truncate text-[10px] font-medium ${
                                          isDark ? 'text-slate-300' : 'text-slate-500'
                                        }`}
                                      >
                                        {match.reason}
                                      </p>
                                    </div>
                                  </div>
                                  <ChevronRight className="h-4 w-4 shrink-0 text-[#F57E25] rtl:rotate-180" />
                                </button>
                              );
                            })}
                          </div>
                        ) : null}

                        {isLatestAssistant && msg.followUps && msg.followUps.length > 0 && !aiSearchLoading ? (
                          <div className="flex flex-wrap gap-1.5 ps-8 pt-0.5">
                            {msg.followUps.map((q) => (
                              <button
                                key={q}
                                type="button"
                                onClick={() => void runAiJoodSearch(q)}
                                className={`rounded-full border px-2.5 py-1 text-[10px] font-bold transition active:scale-95 ${
                                  isDark
                                    ? 'border-[#60A5FA]/30 bg-[#0B4EA2]/25 text-[#93C5FD] hover:bg-[#0B4EA2]/40'
                                    : 'border-[#0B4EA2]/20 bg-[#EFF5FF] text-[#0B4EA2] hover:border-[#0B4EA2]/50'
                                }`}
                              >
                                {q}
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
                    <JoodRoboMascot size="xs" state="thinking" className="h-6 w-6" />
                    <div
                      className={`rounded-2xl rounded-tl-sm px-3.5 py-2 text-[11px] font-semibold ${
                        isDark ? 'bg-white/10 text-slate-200' : 'bg-white text-[#082B6B] shadow-2xs'
                      }`}
                    >
                      {isAr ? 'جود الذكي يكتب...' : 'AI JOOD is checking...'}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Sticky Bottom Chat Input */}
              <div
                className={`border-t p-3 ${
                  isDark ? 'border-white/10 bg-[#081633]' : 'border-slate-200/80 bg-white'
                }`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!aiChatInput.trim()) return;
                    void runAiJoodSearch(aiChatInput);
                  }}
                  className="rounded-2xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#F57E25] p-[1.5px]"
                >
                  <div
                    className={`flex items-center gap-2 rounded-[14.5px] px-3 py-1.5 ${
                      isDark ? 'bg-[#0D214A]' : 'bg-white'
                    }`}
                  >
                    <input
                      type="text"
                      value={aiChatInput}
                      onChange={(e) => setAiChatInput(e.target.value)}
                      placeholder={
                        aiChatContextOfferIds.length > 0
                          ? isAr
                            ? 'اسأل: كم يبعد؟ أو ما هي ساعات العمل؟'
                            : 'Ask follow-up (e.g. how far, branch timing)...'
                          : isAr
                            ? 'اكتب مزاجك أو سؤالك لجود...'
                            : 'Ask JOOD anything (e.g. stressed, coffee)...'
                      }
                      className={`w-full bg-transparent text-xs font-medium focus:outline-none ${
                        isDark
                          ? 'text-white placeholder:text-slate-400'
                          : 'text-slate-800 placeholder:text-slate-400'
                      }`}
                    />
                    <button
                      type="submit"
                      disabled={aiSearchLoading || !aiChatInput.trim()}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-white shadow-xs transition active:scale-95 disabled:opacity-45"
                      aria-label={isAr ? 'إرسال' : 'Send'}
                    >
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : null}

        {/* Family & Friends Sheet */}
        {showFamilySheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setShowFamilySheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-[#9E1F63]" />
                  <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? 'بطاقة العائلة والأصدقاء' : 'Family & Friends Pass'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFamilySheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1.5 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? 'شارك مزايا جود مع ما يصل إلى 3 من أفراد عائلتك المؤهلين ضمن حسابك في مؤسسة قطر.'
                  : 'Share JOOD privileges with up to 3 eligible family members under your QF account.'}
              </p>
              <div className="mt-3 space-y-2">
                <div
                  className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 ${
                    isDark
                      ? 'border-white/10 bg-[#081633]'
                      : 'border-slate-200/80 bg-[#F8FAFD]'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {activeProfile.fullName}
                    </p>
                    <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {isAr ? 'حامل البطاقة الرئيسي' : 'Primary Holder'} · {activeProfile.memberId}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isDark
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-emerald-50 text-[#0E4D3A]'
                    }`}
                  >
                    {activeProfile.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowFamilySheet(false);
                    showToast(isAr ? 'تم نسخ رابط دعوة العائلة' : 'Family invite link copied');
                  }}
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{isAr ? 'دعوة فرد من العائلة' : 'Invite Family Member'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* JOOD Games / Bonus Privilege Sheet */}
        {showGamesSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setShowGamesSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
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
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1.5 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? 'جرب السحب الأسبوعي للأعضاء للحصول على مكافأة فورية للضيافة أو القهوة.'
                  : 'Try your weekly member spin for an instant bonus dining or coffee perk.'}
              </p>
              <div
                className={`mt-3 rounded-2xl border p-4 text-center ${
                  isDark
                    ? 'border-white/10 bg-gradient-to-br from-[#081633] via-[#0B1E45] to-[#171238]'
                    : 'border-slate-200/80 bg-gradient-to-br from-[#FFFFFF] via-[#F7FAFE] to-[#EEF4FB]'
                }`}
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
                  className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-5 text-xs font-bold text-white shadow-sm"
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

        {/* Support Request Sheet */}
        {showSupportSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setShowSupportSheet(false)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
                }`}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Headphones className="h-4.5 w-4.5 text-[#0B4EA2]" />
                  <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                    {isAr ? 'طلب الدعم الفني' : 'Support Request'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSupportSheet(false)}
                  className={`rounded-full p-1 ${
                    isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className={`mt-1 text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                {isAr
                  ? `هل تحتاج إلى مساعدة بشأن عرض أو بطاقة جود (${activeProfile.memberId})؟`
                  : `Need assistance with a merchant offer or your JOOD card (${activeProfile.memberId})?`}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'Card & QR', label: isAr ? 'البطاقة وQR' : 'Card & QR' },
                    { id: 'Offer Issue', label: isAr ? 'مشكلة في العرض' : 'Offer Issue' },
                    { id: 'Family Pass', label: isAr ? 'بطاقة العائلة' : 'Family Pass' },
                    { id: 'General', label: isAr ? 'عام' : 'General' },
                  ] as const
                ).map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSupportTopic(topic.id)}
                    className={`rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold transition ${
                      supportTopic === topic.id
                        ? 'bg-[#0B4EA2] text-white'
                        : isDark
                          ? 'bg-white/10 text-slate-200 hover:bg-white/15'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={supportMessage}
                onChange={(e) => setSupportMessage(e.target.value)}
                placeholder={
                  isAr
                    ? 'اشرح كيف يمكن لفريق دعم جود مساعدتك...'
                    : 'Describe how our JOOD support team can assist you...'
                }
                className={`mt-3 w-full resize-none rounded-2xl border p-3 text-xs focus:outline-none ${
                  isDark
                    ? 'border-white/15 bg-[#081633] text-white placeholder:text-slate-400 focus:border-[#60A5FA]'
                    : 'border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#0B4EA2]'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setShowSupportSheet(false);
                  setSupportMessage('');
                  showToast(
                    isAr
                      ? 'تم إرسال طلب الدعم #JOOD-4821'
                      : 'Support ticket #JOOD-4821 submitted'
                  );
                }}
                className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white shadow-sm"
              >
                <Send className="h-3.5 w-3.5 rtl:rotate-180" />
                <span>{isAr ? 'إرسال طلب الدعم' : 'Submit Support Request'}</span>
              </button>
            </div>
          </div>
        ) : null}

        {/* About JOOD / Privacy Policy / Terms of Service Sheet */}
        {profileDocSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setProfileDocSheet(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`mx-auto mb-3 h-1 w-10 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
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
                        يعد <strong className={isDark ? 'text-white' : 'text-[#082B6B]'}>برنامج جود للامتيازات</strong> مبادرة مزايا مؤسسية ونمط حياة حصرية بدعم من مشتريات مؤسسة قطر للموظفين وأعضاء هيئة التدريس والخريجين وأعضاء العائلة والأصدقاء المؤهلين.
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
                        &amp; Friends members.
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
                        تتجدد رموز التحقق من الاسترداد تلقائياً كل 60 ثانية، ولا تتم مشاركة تفضيلاتك الشخصية مطلقاً مع معلنين خارجيين.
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
                        Redemption verification tokens refresh automatically every 60 seconds, and
                        personal preferences are never shared with third-party advertisers.
                      </p>
                    </>
                  )
                ) : isAr ? (
                  <>
                    <p>
                      تسري امتيازات جود حصرياً للأعضاء النشطين وحاملي بطاقة العائلة والأصدقاء المسجلين عند إبراز بطاقة جود الرقمية المباشرة قبل إتمام الدفع.
                    </p>
                    <p>
                      لا يمكن دمج خصومات المتاجر مع عروض ترويجية خارجية ما لم ينص على ذلك صراحةً في شروط العرض.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      JOOD privileges are valid strictly for active members and registered Family
                      &amp; Friends pass holders upon presenting a live Digital JOOD Card prior to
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
                className="mt-4 min-h-[40px] w-full rounded-full bg-[#0B4EA2] text-xs font-bold text-white"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        ) : null}

        {/* Internal Advertisement Detail Sheet */}
        {activeInternalAd ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setActiveInternalAd(null)}
          >
            <div
              className={`w-full rounded-t-[28px] p-5 shadow-2xl ${
                isDark
                  ? 'border-t border-white/15 bg-[#0D214A] text-white'
                  : 'bg-white text-slate-900'
              }`}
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
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white shadow-sm"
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
