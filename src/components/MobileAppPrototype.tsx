import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertItem,
  ClientComment,
  INITIAL_ALERTS,
  MEMBER_PROFILE,
  OFFERS_DATA,
  OfferItem,
  ScreenId,
} from '../data/joodData';
import {
  AnimatedLightLoginHeader,
  AnimatedLightSplashContent,
  GeometricRingsBackdrop,
  JoodWordmark,
  MicrosoftLogo,
  ModernMallOfQatarBanner,
  QrCodeSvg,
  TransparentQfLogo,
} from './JoodBrand';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Gamepad2,
  Gift,
  Heart,
  HeartPulse,
  Home,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MoreVertical,
  Plane,
  QrCode,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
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
  const [savedIds, setSavedIds] = useState<string[]>(['caribou-coffee']);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['nike-store']);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [countdown, setCountdown] = useState(42);
  const [qrSeed, setQrSeed] = useState(1);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const featuredScrollRef = useRef<HTMLDivElement | null>(null);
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
  const [showOfflineSheet, setShowOfflineSheet] = useState(false);
  const [bonusWon, setBonusWon] = useState<string | null>(null);
  const [showCardMenu, setShowCardMenu] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState('');
  const [aiMood, setAiMood] = useState<'coffee' | 'dining' | 'shopping'>('coffee');
  const [loginIdentifier, setLoginIdentifier] = useState(MEMBER_PROFILE.email);
  const [loginPassword, setLoginPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotResetSent, setForgotResetSent] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const activeOffer: OfferItem =
    OFFERS_DATA.find((o) => o.id === selectedOfferId) || OFFERS_DATA[0];

  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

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

  const getJoodTimePeriod = () => {
    const hour = new Date().getHours();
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
      showToast(exists ? 'Removed from offline passes' : 'Saved for offline access');
      return next;
    });
  };

  const toggleFavorite = (offerId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(offerId);
      const next = exists ? prev.filter((id) => id !== offerId) : [...prev, offerId];
      showToast(exists ? 'Removed from favorites' : 'Added to favorites');
      return next;
    });
  };

  const handleOpenOffer = (offerId: string) => {
    onSelectOffer(offerId);
    onNavigate('offer-details');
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
    currentScreen === 'offer-details' ||
    currentScreen === 'digital-card' ||
    currentScreen === 'offers' ||
    currentScreen === 'alerts' ||
    currentScreen === 'profile';

  const statusTextColor = isDarkStatus ? 'text-white' : 'text-slate-900';

  const renderStatusBar = (customTextClass?: string) => (
    <div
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
      { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
      { id: 'offers', label: 'Offers', icon: <Tag className="h-4 w-4" /> },
    ];
    const rightItems: { id: ScreenId; label: string; icon: React.ReactNode; badge?: number }[] = [
      {
        id: 'alerts',
        label: 'Alerts',
        icon: <Bell className="h-4 w-4" />,
        badge: unreadAlertsCount,
      },
      { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
    ];

    return (
      <div className="relative z-20 border-t border-slate-200/75 bg-white/95 px-2.5 pt-2 pb-3 backdrop-blur-md">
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
                    : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-800'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
              </button>
            );
          })}

          {/* Center AI JOOD Spark Button */}
          <button
            type="button"
            onClick={() => setShowAiFinder(true)}
            className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl text-slate-600 transition hover:bg-[#FFF5EE] hover:text-[#F57E25] active:scale-95"
            aria-label="Open AI JOOD quick offer finder"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-[#0B4EA2] via-[#9E1F63] to-[#F57E25] text-white shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="text-[10px] font-extrabold tracking-tight text-[#082B6B]">
              AI JOOD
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
                    : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && item.badge > 0 ? (
                    <span
                      className={`absolute -top-1 -right-1.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 text-[8.5px] font-bold ${
                        active ? 'bg-[#F57E25] text-white' : 'bg-[#F57E25] text-white'
                      }`}
                    >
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
        <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-slate-900/15" />
      </div>
    );
  };

  const renderSplash = () => (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFC] to-[#EEF3F9] text-slate-900">
      {renderStatusBar('text-slate-900')}
      <AnimatedLightSplashContent
        onEnter={() => onNavigate('login')}
        replayKey={splashReplayKey}
      />
    </div>
  );

  const renderLogin = () => {
    const handleLoginContinue = (e: React.FormEvent) => {
      e.preventDefault();
      if (!loginIdentifier.trim() || !loginPassword.trim()) {
        setLoginError('Please enter your email and password.');
        return;
      }
      setForgotResetSent(false);
      setLoginError(null);
      showToast('Welcome back, Irfan');
      onNavigate('home');
    };

    const handleMicrosoftSso = () => {
      setForgotResetSent(false);
      setLoginError(null);
      showToast('Signed in with Microsoft · Welcome Irfan');
      onNavigate('home');
    };

    return (
      <div className="relative flex h-full flex-col bg-[#F1F5FA] text-slate-900">
        {/* Clean Light JOOD Animated Header */}
        <AnimatedLightLoginHeader
          topSlot={renderStatusBar('text-slate-900')}
          onBack={() => {
            setLoginError(null);
            onNavigate('splash');
          }}
        />

        {/* Simple Light Form Area */}
        <div className="no-scrollbar relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-3 pb-4">
          <div className="space-y-3">
            {loginError ? (
              <div className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <p className="text-[11px] leading-snug font-semibold">{loginError}</p>
              </div>
            ) : null}

            <form
              onSubmit={handleLoginContinue}
              className="space-y-3.5 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_rgba(11,78,162,0.05)]"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-700">Email</label>
                <div className="mt-1.5 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFD] px-3.5 py-2.5 transition focus-within:border-[#0B4EA2] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0B4EA2]/15">
                  <Mail className="h-4 w-4 shrink-0 text-[#0B4EA2]" />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => {
                      setLoginIdentifier(e.target.value);
                      setLoginError(null);
                    }}
                    placeholder="name@qf.org.qa"
                    className="w-full bg-transparent text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-bold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotResetSent(true);
                      showToast('Password reset link sent');
                    }}
                    className="text-[11px] font-semibold text-[#9E1F63] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="mt-1.5 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFD] px-3.5 py-2.5 transition focus-within:border-[#0B4EA2] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0B4EA2]/15">
                  <Lock className="h-4 w-4 shrink-0 text-[#0B4EA2]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      setLoginError(null);
                    }}
                    placeholder="Enter password"
                    className="w-full bg-transparent text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {forgotResetSent ? (
                <div className="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800">
                  Reset instructions sent to {loginIdentifier || MEMBER_PROFILE.email}.
                </div>
              ) : null}

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white shadow-md shadow-[#9E1F63]/20 transition hover:brightness-105 active:scale-[0.98]"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Clean Microsoft Account Sign-In */}
            <button
              type="button"
              onClick={handleMicrosoftSso}
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
            >
              <MicrosoftLogo className="h-4.5 w-4.5" />
              <span>Sign in with Microsoft</span>
            </button>
          </div>

          {/* Transparent Qatar Foundation Footer */}
          <div className="mt-4 flex flex-col items-center text-center">
            <TransparentQfLogo className="h-8 w-auto object-contain" />
            <p className="mt-1 text-[9px] font-semibold text-[#0E4D3A]">
              Powered by Qatar Foundation Procurement
            </p>
            <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-slate-900/15" />
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => {
    const featuredOffers = OFFERS_DATA.filter((o) => o.featuredOnHome);

    const categories: {
      id: 'Dining' | 'Shopping' | 'Wellness' | 'Travel';
      label: string;
      tintBg: string;
      badgeColor: string;
      dotColor: string;
      icon: React.ReactNode;
    }[] = [
      {
        id: 'Dining',
        label: 'Dining',
        tintBg: 'from-[#FFF7ED] to-[#FFEDD5]',
        badgeColor: '#F57E25',
        dotColor: '#F57E25',
        icon: <Utensils className="h-3.5 w-3.5 text-white" />,
      },
      {
        id: 'Shopping',
        label: 'Shopping',
        tintBg: 'from-[#FDF2F8] to-[#FCE7F3]',
        badgeColor: '#9E1F63',
        dotColor: '#9E1F63',
        icon: <ShoppingBag className="h-3.5 w-3.5 text-white" />,
      },
      {
        id: 'Wellness',
        label: 'Wellness',
        tintBg: 'from-[#ECFDF5] to-[#D1FAE5]',
        badgeColor: '#0E4D3A',
        dotColor: '#0E4D3A',
        icon: <HeartPulse className="h-3.5 w-3.5 text-white" />,
      },
      {
        id: 'Travel',
        label: 'Travel',
        tintBg: 'from-[#EFF6FF] to-[#DBEAFE]',
        badgeColor: '#0B4EA2',
        dotColor: '#0B4EA2',
        icon: <Plane className="h-3.5 w-3.5 text-white" />,
      },
    ];

    const quickActions = [
      {
        id: 'near-me',
        label: 'Near Me',
        icon: <MapPin className="h-4.5 w-4.5 text-[#0B4EA2]" />,
        onClick: () => {
          setCategoryFilter('All');
          setSearchQuery('Doha');
          showToast('Showing offers near Education City & Doha');
          onNavigate('offers');
        },
      },
      {
        id: 'my-jood',
        label: 'My JOOD',
        icon: <Gift className="h-4.5 w-4.5 text-[#0E4D3A]" />,
        hasDot: true,
        onClick: () => onNavigate('digital-card'),
      },
      {
        id: 'family',
        label: 'Family',
        icon: <Users className="h-4.5 w-4.5 text-[#9E1F63]" />,
        onClick: () => setShowFamilySheet(true),
      },
      {
        id: 'games',
        label: 'Games',
        icon: <Gamepad2 className="h-4.5 w-4.5 text-[#F57E25]" />,
        onClick: () => setShowGamesSheet(true),
      },
      {
        id: 'offline',
        label: 'Offline',
        icon: <WifiOff className="h-4.5 w-4.5 text-[#0B4EA2]" />,
        onClick: () => setShowOfflineSheet(true),
      },
    ];

    const handleFeaturedScroll = () => {
      const el = featuredScrollRef.current;
      if (!el) return;
      const cardWidth = 264;
      const idx = Math.min(
        featuredOffers.length - 1,
        Math.max(0, Math.round(el.scrollLeft / cardWidth))
      );
      setFeaturedIdx(idx);
    };

    const scrollToFeatured = (idx: number) => {
      setFeaturedIdx(idx);
      const el = featuredScrollRef.current;
      if (el) {
        el.scrollTo({ left: idx * 266, behavior: 'smooth' });
      }
    };

    return (
      <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#EFF4FB] text-slate-900">
        {/* Soft Ambient Light Accents matching Splash & Login */}
        <motion.div
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#F57E25]/10 blur-2xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="pointer-events-none absolute top-16 -left-10 h-36 w-36 rounded-full bg-[#0B4EA2]/8 blur-2xl"
          animate={{ scale: [1.06, 0.96, 1.06], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle Top-Right Coral Dot Matrix echoing Splash */}
        <svg
          viewBox="0 0 90 70"
          className="pointer-events-none absolute top-9 right-1 h-20 w-24 opacity-40"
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

        {renderStatusBar('text-slate-900')}

        {/* Scrollable Content */}
        <div className="no-scrollbar relative z-10 flex-1 overflow-y-auto px-4 pt-3 pb-4">
          {/* Dynamic Time-Based JOOD Greeting Heading */}
          <div className="relative flex items-center justify-between gap-2">
            <h1 className="text-[22px] leading-tight font-extrabold tracking-tight text-[#082B6B]">
              <span className="text-[#0B4EA2]">JOOD</span> {getJoodTimePeriod()}{' '}
              {MEMBER_PROFILE.firstName}
            </h1>

            {/* Subtle kinetic JOOD 3-ring miniature motif matching Login */}
            <svg viewBox="0 0 72 48" className="h-10 w-14 shrink-0 opacity-90" aria-hidden="true">
              <motion.circle
                cx="22"
                cy="24"
                r="11"
                fill="none"
                stroke="#0B4EA2"
                strokeWidth="3.2"
                animate={{ x: [0, 1.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="36"
                cy="24"
                r="11"
                fill="none"
                stroke="#9E1F63"
                strokeWidth="3.2"
                animate={{ y: [0, -1.5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="50"
                cy="24"
                r="11"
                fill="none"
                stroke="#F57E25"
                strokeWidth="3.2"
                animate={{ x: [0, -1.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          {/* Pure Search Bar (Digital card removed) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCategoryFilter('All');
              onNavigate('offers');
            }}
            className="mt-3 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-[0_6px_18px_rgba(11,78,162,0.05)] focus-within:border-[#0B4EA2]"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search offers, brands, places..."
              className="w-full bg-transparent text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </form>

          {/* Fixed Modern Animated Mall of Qatar x JOOD Partnership Banner */}
          <ModernMallOfQatarBanner
            onExplore={() =>
              setActiveInternalAd({
                id: 'mall-of-qatar',
                tag: 'Mall of Qatar × JOOD',
                title: '100+ Stores Exclusive Discounts',
                subtitle: 'You have a JOOD card! Unlock special member perks at Mall of Qatar.',
                details:
                  'Present your active JOOD Digital Card at over 100 participating fashion, dining, and lifestyle stores inside Mall of Qatar for instant member discounts.',
                location: 'Mall of Qatar, Al Rayyan',
                cta: 'Explore Discounts',
                accent: '#9E1F63',
                offerId: 'caribou-coffee',
              })
            }
          />

          {/* 5 Quick Action Shortcuts */}
          <div className="mt-3.5 grid grid-cols-5 gap-1.5">
            {quickActions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.onClick}
                className="flex flex-col items-center gap-1 text-center transition active:scale-95"
              >
                <div className="relative flex h-11 w-full items-center justify-center rounded-2xl border border-slate-200/85 bg-white shadow-[0_3px_10px_rgba(11,78,162,0.04)] transition hover:border-[#0B4EA2]/30 hover:bg-[#F8FAFE]">
                  {action.icon}
                  {action.hasDot ? (
                    <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-[#F57E25] ring-2 ring-white" />
                  ) : null}
                </div>
                <span className="text-[10px] font-semibold tracking-tight text-slate-700">
                  {action.label}
                </span>
              </button>
            ))}
          </div>

          {/* Categories Section (4 Cards: Dining, Shopping, Wellness, Travel) */}
          <div className="mt-4 flex items-center justify-between px-0.5">
            <h2 className="text-[14px] font-extrabold tracking-tight text-[#082B6B]">
              Categories
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setSearchQuery('');
                onNavigate('offers');
              }}
              className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#F57E25] hover:underline"
            >
              <span>See all</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.id);
                  setSearchQuery('');
                  onNavigate('offers');
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 text-center shadow-[0_4px_12px_rgba(11,78,162,0.04)] transition hover:border-[#0B4EA2]/30 active:scale-95"
              >
                <div
                  className={`relative flex h-12 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${cat.tintBg}`}
                >
                  {/* Subtle pastel ring & dot motif matching Splash */}
                  <div
                    className="pointer-events-none absolute -top-3 -right-3 h-9 w-9 rounded-full opacity-20"
                    style={{ backgroundColor: cat.dotColor }}
                  />
                  <div
                    className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full shadow-xs transition-transform group-hover:scale-105"
                    style={{ backgroundColor: cat.badgeColor }}
                  >
                    {cat.icon}
                  </div>
                </div>
                <span className="mt-1.5 pb-0.5 text-[10.5px] font-bold tracking-tight text-slate-800">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Featured Offers Carousel */}
          <div className="mt-4 flex items-center justify-between px-0.5">
            <h2 className="text-[14px] font-extrabold tracking-tight text-[#082B6B]">
              Featured Offers
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setSearchQuery('');
                onNavigate('offers');
              }}
              className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#F57E25] hover:underline"
            >
              <span>See all</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div
            ref={featuredScrollRef}
            onScroll={handleFeaturedScroll}
            className="no-scrollbar mt-2 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1"
          >
            {featuredOffers.map((offer) => (
              <div
                key={offer.id}
                onClick={() => handleOpenOffer(offer.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleOpenOffer(offer.id);
                }}
                className="relative w-[256px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-slate-200/85 bg-white p-3.5 text-left shadow-[0_8px_22px_rgba(11,78,162,0.06)] transition hover:border-[#0B4EA2]/30 active:scale-[0.99]"
              >
                {/* Light pastel halo & coral dots echoing Splash */}
                <div
                  className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full opacity-12"
                  style={{ backgroundColor: offer.badgeColor }}
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white shadow-xs"
                      style={{ backgroundColor: offer.badgeColor }}
                    >
                      {offer.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-slate-900">
                        {offer.brand}
                      </p>
                      <p className="truncate text-[9.5px] font-medium text-slate-500">
                        {offer.location}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F4F7FC] px-2 py-0.5 text-[9px] font-bold text-[#0B4EA2]">
                    {offer.category}
                  </span>
                </div>

                <div className="relative z-10 mt-2.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[20px] leading-none font-extrabold tracking-tight text-[#082B6B]">
                      {offer.headline}
                    </p>
                    <p className="mt-1 truncate text-[10.5px] font-medium text-slate-500">
                      {offer.subline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenOffer(offer.id);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-3 py-1.5 text-[10px] font-bold text-white shadow-xs transition hover:brightness-105"
                  >
                    <span>Redeem Now</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Pagination Dots */}
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {featuredOffers.map((o, idx) => (
              <button
                key={o.id}
                type="button"
                onClick={() => scrollToFeatured(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  featuredIdx === idx ? 'w-4 bg-[#0B4EA2]' : 'w-1.5 bg-slate-300'
                }`}
                aria-label={`View featured offer ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderOfferDetails = () => {
    const isSaved = savedIds.includes(activeOffer.id);
    const isFav = favoriteIds.includes(activeOffer.id);

    return (
      <div className="relative flex h-full flex-col bg-[#F5F7FA]">
        {/* Deep Blue Hero */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0B3B8C] to-[#07265E] pb-16 text-white">
          <GeometricRingsBackdrop theme="offer" />
          {renderStatusBar('text-white')}

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Back to Home"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(activeOffer.id)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              aria-label="Toggle favorite offer"
            >
              <Heart className={`h-4.5 w-4.5 ${isFav ? 'fill-[#F37021] text-[#F37021]' : ''}`} />
            </button>
          </div>

          {/* Discount Headline */}
          <div className="relative z-10 px-5 pt-5">
            <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
              {activeOffer.offerTag}
            </span>
            <h1 className="mt-2 text-[34px] leading-none font-extrabold tracking-tight">
              {activeOffer.headline}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-white/85">{activeOffer.subline}</p>
          </div>
        </div>

        {/* White Elevated Detail Card */}
        <div className="no-scrollbar relative z-10 -mt-8 flex flex-1 flex-col justify-between overflow-y-auto rounded-t-[28px] bg-white px-5 pt-5 pb-6 shadow-lg">
          <div>
            {/* Merchant Identity */}
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: activeOffer.badgeColor }}
              >
                {activeOffer.initials}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-base font-bold text-slate-900">
                  {activeOffer.brand}
                </h2>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <MapPin className="h-3 w-3 shrink-0 text-[#0B63CE]" />
                  <span className="truncate">{activeOffer.location}</span>
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
              {activeOffer.description}
            </p>

            {/* 3-Column Validity Strip */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-[#EFE9DF] px-2.5 py-2.5 text-center">
                <p className="text-[10px] font-medium text-slate-500">Valid till</p>
                <p className="font-mono-num mt-0.5 text-[11px] font-bold text-slate-900">
                  {activeOffer.validTill}
                </p>
              </div>
              <div className="rounded-xl bg-[#EFE9DF] px-2.5 py-2.5 text-center">
                <p className="text-[10px] font-medium text-slate-500">Days left</p>
                <p className="font-mono-num mt-0.5 text-[11px] font-bold text-slate-900">
                  {activeOffer.daysLeft}
                </p>
              </div>
              <div className="rounded-xl bg-[#EFE9DF] px-2.5 py-2.5 text-center">
                <p className="text-[10px] font-medium text-slate-500">Type</p>
                <p className="mt-0.5 text-[11px] font-bold text-slate-900">
                  {activeOffer.offerType}
                </p>
              </div>
            </div>

            {/* Terms */}
            <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
              <span className="font-bold text-slate-700">Terms: </span>
              {activeOffer.terms}
            </p>
          </div>

          {/* Bottom Actions */}
          <div className="mt-6 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => toggleSaveOffline(activeOffer.id)}
                className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition active:scale-95 ${
                  isSaved
                    ? 'bg-[#0B3B8C] text-white'
                    : 'bg-[#EEF2FB] text-[#0B3B8C] hover:bg-[#e1e8f7]'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`} />
                <span>{isSaved ? 'Saved offline' : 'Save offline'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowGiftSheet(true)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#EEF2FB] text-xs font-semibold text-[#0B3B8C] transition hover:bg-[#e1e8f7] active:scale-95"
              >
                <Gift className="h-3.5 w-3.5" />
                <span>Gift</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowRedeemSheet(true)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F37021] text-sm font-bold text-white shadow-md shadow-[#F37021]/25 transition hover:bg-[#e56418] active:scale-[0.98]"
            >
              <QrCode className="h-4 w-4" />
              <span>Redeem now</span>
            </button>
            <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-slate-900/15" />
          </div>
        </div>
      </div>
    );
  };

  const renderDigitalCard = () => (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0A317A] to-[#062052] text-white">
      <GeometricRingsBackdrop theme="card" />
      {renderStatusBar('text-white')}

      {/* Top Navigation */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-1.5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          aria-label="Back to Home"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="text-sm font-bold tracking-tight text-white">My JOOD</h1>
        <button
          type="button"
          onClick={() => setShowCardMenu((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          aria-label="Card options"
        >
          <MoreVertical className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Optional Card Menu Dropdown */}
      {showCardMenu ? (
        <div className="absolute top-24 right-4 z-30 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 text-slate-900 shadow-xl">
          <button
            type="button"
            onClick={() => {
              setQrSeed((s) => s + 1);
              setCountdown(59);
              setShowCardMenu(false);
              showToast('Cashier QR code refreshed');
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold hover:bg-slate-100"
          >
            <QrCode className="h-3.5 w-3.5 text-[#0B3B8C]" />
            Refresh QR now
          </button>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(MEMBER_PROFILE.memberId);
              setShowCardMenu(false);
              showToast(`Copied ID: ${MEMBER_PROFILE.memberId}`);
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold hover:bg-slate-100"
          >
            <Copy className="h-3.5 w-3.5 text-[#0B3B8C]" />
            Copy Member ID
          </button>
        </div>
      ) : null}

      {/* White Membership Pass Card */}
      <div className="relative z-10 mx-4 my-auto rounded-[28px] bg-white p-5 text-slate-900 shadow-2xl">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-slate-500">{MEMBER_PROFILE.tier}</p>
            <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-[#082B6B]">
              {MEMBER_PROFILE.fullName}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            <Check className="h-3 w-3" />
            {MEMBER_PROFILE.status}
          </span>
        </div>

        {/* QR Frame */}
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-5">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <QrCodeSvg seed={qrSeed} className="h-36 w-36" />
          </div>
          <p className="mt-3 text-[11px] font-medium text-slate-500">
            Show this code to the cashier
          </p>
        </div>

        <div className="my-4 border-t border-dashed border-slate-200" />

        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-500">Code refreshes in</span>
            <span className="font-mono-num font-bold text-[#9B145C]">
              {formatCountdown(countdown)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-500">Member ID</span>
            <span className="font-mono-num font-bold text-slate-900">
              {MEMBER_PROFILE.memberId}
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
          <span>Add to Apple Wallet</span>
        </button>

        <button
          type="button"
          onClick={() => setShowWalletSheet('google')}
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#334F8C] text-xs font-bold text-white transition hover:bg-[#3e5da1] active:scale-[0.98]"
        >
          <Wallet className="h-4 w-4" />
          <span>Add to Google Wallet</span>
        </button>
        <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-white/30" />
      </div>
    </div>
  );

  const renderOffersCatalog = () => {
    const filtered = OFFERS_DATA.filter((offer) => {
      const matchesCat = categoryFilter === 'All' || offer.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        offer.brand.toLowerCase().includes(q) ||
        offer.location.toLowerCase().includes(q) ||
        offer.homeSummary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    return (
      <div className="relative flex h-full flex-col bg-[#F5F7FA]">
        <div className="bg-gradient-to-r from-[#0B3B8C] to-[#082B6B] pb-4 text-white">
          {renderStatusBar('text-white')}
          <div className="flex items-center justify-between px-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15"
              aria-label="Back to Home"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-bold">JOOD Privileges</h1>
            <div className="w-9" />
          </div>

          <div className="px-4 pt-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 backdrop-blur-sm">
              <Search className="h-4 w-4 text-white/75" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands, malls, discounts..."
                className="w-full bg-transparent text-xs text-white placeholder:text-white/65 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="px-4 pt-3">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl bg-slate-200/70 p-1">
            {(['All', 'Dining', 'Shopping', 'Wellness', 'Travel'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`flex-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap transition ${
                  categoryFilter === cat
                    ? 'bg-white text-[#0B3B8C] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto px-4 py-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-xs text-slate-500">
              No matching privileges found. Try clearing your search filter.
            </div>
          ) : (
            filtered.map((offer) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => handleOpenOffer(offer.id)}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-white p-3.5 text-left shadow-xs transition hover:border-slate-300"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: offer.badgeColor }}
                  >
                    {offer.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-slate-900">
                      {offer.brand}
                    </p>
                    <p className="truncate text-[11px] font-medium text-slate-500">
                      {offer.headline} · {offer.location}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))
          )}
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  const renderAlerts = () => (
    <div className="relative flex h-full flex-col bg-[#F5F7FA]">
      <div className="bg-gradient-to-r from-[#0B3B8C] to-[#082B6B] pb-4 text-white">
        {renderStatusBar('text-white')}
        <div className="flex items-center justify-between px-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15"
            aria-label="Back to Home"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h1 className="text-sm font-bold">Alerts</h1>
          <button
            type="button"
            onClick={() => {
              setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
              showToast('All alerts marked read');
            }}
            className="text-[11px] font-semibold text-white/85 hover:text-white"
          >
            Mark read
          </button>
        </div>
      </div>

      <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto px-4 py-4">
        {alerts.map((alert) => (
          <button
            key={alert.id}
            type="button"
            onClick={() => {
              setAlerts((prev) =>
                prev.map((a) => (a.id === alert.id ? { ...a, unread: false } : a))
              );
              if (alert.offerId) {
                handleOpenOffer(alert.offerId);
              } else {
                onNavigate('digital-card');
              }
            }}
            className="w-full rounded-2xl border border-slate-200/80 bg-white p-4 text-left transition hover:border-slate-300"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-slate-900">{alert.title}</p>
              <span className="text-[10px] font-medium text-slate-400">{alert.time}</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{alert.body}</p>
            {alert.unread ? (
              <p className="mt-2 text-[10px] font-bold text-[#F37021]">Unread</p>
            ) : null}
          </button>
        ))}
      </div>

      {renderBottomNav()}
    </div>
  );

  const renderProfile = () => {
    const savedList = OFFERS_DATA.filter((o) => savedIds.includes(o.id));
    return (
      <div className="relative flex h-full flex-col bg-[#F5F7FA]">
        <div className="bg-gradient-to-r from-[#0B3B8C] to-[#082B6B] pb-5 text-white">
          {renderStatusBar('text-white')}
          <div className="flex items-center justify-between px-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15"
              aria-label="Back to Home"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-bold">Profile</h1>
            <div className="w-9" />
          </div>

          <div className="mt-4 flex items-center gap-3 px-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9B145C] text-sm font-extrabold text-white">
              II
            </div>
            <div>
              <p className="text-base font-bold">{MEMBER_PROFILE.fullName}</p>
              <p className="text-[11px] text-white/80">
                {MEMBER_PROFILE.tier} · {MEMBER_PROFILE.memberId}
              </p>
            </div>
          </div>
        </div>

        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
              <p className="text-[11px] font-medium text-slate-500">Saved offline</p>
              <p className="font-mono-num mt-1 text-xl font-extrabold text-[#0B3B8C]">
                {savedIds.length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
              <p className="text-[11px] font-medium text-slate-500">Favorites</p>
              <p className="font-mono-num mt-1 text-xl font-extrabold text-[#9B145C]">
                {favoriteIds.length}
              </p>
            </div>
          </div>

          <div>
            <h2 className="px-1 text-xs font-bold text-slate-700">Saved Offline Passes</h2>
            <div className="mt-2 space-y-2">
              {savedList.length === 0 ? (
                <div className="rounded-2xl bg-white p-4 text-xs text-slate-500">
                  No offline passes saved yet. Open any offer and tap &ldquo;Save offline&rdquo;.
                </div>
              ) : (
                savedList.map((offer) => (
                  <button
                    key={offer.id}
                    type="button"
                    onClick={() => handleOpenOffer(offer.id)}
                    className="flex w-full items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-3.5 py-3 text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <WifiOff className="h-4 w-4 text-[#0B3B8C]" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{offer.brand}</p>
                        <p className="text-[10px] text-slate-500">{offer.headline}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </button>
                ))
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('splash')}
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 text-xs font-bold text-[#0B3B8C] hover:bg-slate-50"
          >
            Replay Launch Flow
          </button>
        </div>

        {renderBottomNav()}
      </div>
    );
  };

  return (
    <div
      dir="ltr"
      className={`relative mx-auto h-[740px] w-[356px] overflow-hidden rounded-[48px] border-[10px] border-[#111318] bg-[#082B6B] shadow-[0_28px_70px_-15px_rgba(8,25,60,0.45)] select-none ${
        pinMode ? 'cursor-crosshair' : ''
      }`}
      onClick={handlePhoneClickForPin}
    >
      {/* Screen Content */}
      <div className="relative h-full w-full overflow-hidden rounded-[38px]">
        {currentScreen === 'splash' && renderSplash()}
        {currentScreen === 'login' && renderLogin()}
        {currentScreen === 'home' && renderHome()}
        {currentScreen === 'offer-details' && renderOfferDetails()}
        {currentScreen === 'digital-card' && renderDigitalCard()}
        {currentScreen === 'offers' && renderOffersCatalog()}
        {currentScreen === 'alerts' && renderAlerts()}
        {currentScreen === 'profile' && renderProfile()}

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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#082B6B]">Ready to Redeem</h3>
                <button
                  type="button"
                  onClick={() => setShowRedeemSheet(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Present this cashier verification code at{' '}
                <strong className="text-slate-800">{activeOffer.brand}</strong>.
              </p>
              <div className="mt-4 flex flex-col items-center rounded-2xl bg-[#F5F7FA] p-4">
                <QrCodeSvg seed={qrSeed + 3} className="h-32 w-32" />
                <p className="font-mono-num mt-2 text-xs font-bold text-[#082B6B]">
                  {MEMBER_PROFILE.memberId} · {activeOffer.headline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowRedeemSheet(false);
                  showToast('Redemption logged to your pass');
                }}
                className="mt-4 min-h-[44px] w-full rounded-full bg-[#F37021] text-xs font-bold text-white"
              >
                Done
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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#082B6B]">Gift This Privilege</h3>
                <button
                  type="button"
                  onClick={() => setShowGiftSheet(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Share a one-time {activeOffer.headline} pass for {activeOffer.brand} with a
                Family &amp; Friends member.
              </p>
              <input
                type="text"
                value={giftRecipient}
                onChange={(e) => setGiftRecipient(e.target.value)}
                placeholder="Recipient email or JOOD Member ID"
                className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs focus:border-[#0B3B8C] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setShowGiftSheet(false);
                  showToast(
                    giftRecipient.trim()
                      ? `Gift pass sent to ${giftRecipient.trim()}`
                      : 'Gift pass link copied'
                  );
                  setGiftRecipient('');
                }}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#0B3B8C] text-xs font-bold text-white"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Send Gift Pass</span>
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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
              <h3 className="text-base font-extrabold text-slate-900">
                {showWalletSheet === 'apple' ? 'Apple Wallet Pass' : 'Google Wallet Pass'}
              </h3>
              <div className="mt-3 rounded-2xl bg-gradient-to-r from-[#9B145C] to-[#082B6B] p-4 text-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">JOOD PRIVILEGE</span>
                  <span className="font-mono-num">{MEMBER_PROFILE.memberId}</span>
                </div>
                <p className="mt-3 text-base font-bold">{MEMBER_PROFILE.fullName}</p>
                <p className="text-[11px] text-white/80">{MEMBER_PROFILE.tier}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = showWalletSheet === 'apple' ? 'Apple Wallet' : 'Google Wallet';
                  setShowWalletSheet(null);
                  showToast(`Added JOOD card to ${target}`);
                }}
                className="mt-4 min-h-[44px] w-full rounded-full bg-[#0B3B8C] text-xs font-bold text-white"
              >
                Confirm Add to {showWalletSheet === 'apple' ? 'Apple Wallet' : 'Google Wallet'}
              </button>
            </div>
          </div>
        ) : null}

        {/* AI JOOD Quick Privilege Finder Sheet */}
        {showAiFinder ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-[2px]"
            onClick={() => setShowAiFinder(false)}
          >
            <div
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F37021] text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#082B6B]">AI JOOD Privilege Finder</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAiFinder(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Choose what you are looking for right now in Doha:
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {[
                  { id: 'coffee', label: 'Coffee Break' },
                  { id: 'dining', label: 'Dinner Out' },
                  { id: 'shopping', label: 'Retail & Gifts' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAiMood(opt.id as 'coffee' | 'dining' | 'shopping')}
                    className={`rounded-xl py-2 text-[11px] font-bold transition ${
                      aiMood === opt.id
                        ? 'bg-[#0B3B8C] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                {OFFERS_DATA.filter((o) =>
                  aiMood === 'coffee'
                    ? o.id === 'caribou-coffee' || o.id === 'arabica-doha'
                    : aiMood === 'dining'
                      ? o.category === 'Dining'
                      : o.category === 'Shopping'
                )
                  .slice(0, 2)
                  .map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => {
                        setShowAiFinder(false);
                        handleOpenOffer(rec.id);
                      }}
                      className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-3 text-left hover:border-[#F37021]"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{rec.brand}</p>
                        <p className="text-[11px] text-slate-500">
                          {rec.headline} · {rec.location}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#F37021]" />
                    </button>
                  ))}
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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-[#9E1F63]" />
                  <h3 className="text-sm font-bold text-[#082B6B]">Family &amp; Friends Pass</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFamilySheet(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Share JOOD privileges with up to 3 eligible family members under your QF account.
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFD] px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{MEMBER_PROFILE.fullName}</p>
                    <p className="text-[10px] text-slate-500">Primary Holder · {MEMBER_PROFILE.memberId}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#0E4D3A]">
                    Active
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowFamilySheet(false);
                    showToast('Family invite link copied');
                  }}
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Invite Family Member</span>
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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="h-4.5 w-4.5 text-[#F57E25]" />
                  <h3 className="text-sm font-bold text-[#082B6B]">JOOD Privilege Spin</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGamesSheet(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Try your weekly member spin for an instant bonus dining or coffee perk.
              </p>
              <div className="mt-3 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-[#FFFFFF] via-[#F7FAFE] to-[#EEF4FB] p-4 text-center">
                <p className="text-xs font-bold text-[#082B6B]">
                  {bonusWon ? bonusWon : 'Tap below to reveal today’s bonus privilege'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBonusWon('Bonus Unlocked: Free Pastry at Caribou Coffee!');
                    showToast('Bonus reward added to My JOOD');
                  }}
                  className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-5 text-xs font-bold text-white shadow-sm"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{bonusWon ? 'Claimed' : 'Spin & Unlock'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* Offline Saved Passes Sheet */}
        {showOfflineSheet ? (
          <div
            className="absolute inset-0 z-40 flex items-end bg-slate-950/55"
            onClick={() => setShowOfflineSheet(false)}
          >
            <div
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <WifiOff className="h-4.5 w-4.5 text-[#0B4EA2]" />
                  <h3 className="text-sm font-bold text-[#082B6B]">Saved Offline Passes</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOfflineSheet(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {OFFERS_DATA.filter((o) => savedIds.includes(o.id)).length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No passes saved offline yet. Open any offer and tap Save offline.
                  </p>
                ) : (
                  OFFERS_DATA.filter((o) => savedIds.includes(o.id)).map((offer) => (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => {
                        setShowOfflineSheet(false);
                        handleOpenOffer(offer.id);
                      }}
                      className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-3 text-left hover:border-[#0B4EA2]"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">{offer.brand}</p>
                        <p className="text-[11px] text-slate-500">{offer.headline} · Ready offline</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#0B4EA2]" />
                    </button>
                  ))
                )}
              </div>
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
              className="w-full rounded-t-[28px] bg-white p-5 text-slate-900 shadow-2xl"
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
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#082B6B]">
                {activeInternalAd.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-slate-500">
                <MapPin className="h-3 w-3 text-[#0B4EA2]" />
                <span>{activeInternalAd.location}</span>
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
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
                <span>View Related Privilege</span>
                <ChevronRight className="h-4 w-4" />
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
            Click anywhere on this screen to drop a client comment pin
          </div>
        ) : null}
      </div>
    </div>
  );
};
