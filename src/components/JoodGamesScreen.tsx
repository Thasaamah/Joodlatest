import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  ChevronLeft,
  Coffee,
  Gift,
  HeartPulse,
  Plane,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trophy,
  Utensils,
  XCircle,
} from 'lucide-react';
import { CategoryBannerWatermark, CategoryLineIconBox } from './CategoryArtwork';

type GameTabId = 'spin' | 'memory' | 'scratch' | 'trivia';

interface JoodGamesScreenProps {
  isDark: boolean;
  isAr: boolean;
  screenMeshClass: string;
  glassPillClass: string;
  unreadAlertsCount: number;
  bonusWon: string | null;
  onUnlockBonus: (rewardText: string) => void;
  onBack: () => void;
  onOpenAlerts: () => void;
  showToast: (msg: string) => void;
  renderGlassOrbs: () => React.ReactNode;
  renderStatusBar: (className?: string) => React.ReactNode;
  renderBottomNav: () => React.ReactNode;
}

interface StoredGamesState {
  points: number;
  bestMemoryMoves: number | null;
  spinPrize: string | null;
}

const STORAGE_KEY = 'jood_games_state_v1';

const SPIN_PRIZES = [
  { id: 'coffee', label: 'Free Coffee', labelAr: 'قهوة مجانية', color: '#154894', pts: 40 },
  { id: 'dining', label: '15% Dining', labelAr: 'خصم 15%', color: '#9E1F63', pts: 50 },
  { id: 'points', label: '+80 Points', labelAr: '+80 نقطة', color: '#F57E25', pts: 80 },
  { id: 'pastry', label: 'Free Pastry', labelAr: 'معجنات مجانية', color: '#0E4D3A', pts: 45 },
  { id: 'spa', label: 'Spa Perk', labelAr: 'ميزة سبا', color: '#5B21B6', pts: 60 },
  { id: 'bonus', label: '+100 Points', labelAr: '+100 نقطة', color: '#0284C7', pts: 100 },
];

const SCRATCH_REWARDS = [
  { title: 'Free Iced Latte', titleAr: 'لاتيه مثلج مجاني', sub: 'Valid at partner cafés', subAr: 'صالح في المقاهي الشريكة', pts: 35 },
  { title: '20% Dining Off', titleAr: 'خصم 20% مطاعم', sub: 'Weekend special perk', subAr: 'ميزة خاصة لنهاية الأسبوع', pts: 50 },
  { title: '+75 Bonus Points', titleAr: '+75 نقطة إضافية', sub: 'Added to your score', subAr: 'تضاف مباشرة إلى رصيدك', pts: 75 },
  { title: 'Buy 1 Get 1 Dessert', titleAr: 'حلوى مجانية', sub: 'At select bakeries', subAr: 'في المخابز المختارة', pts: 40 },
];

const MEMORY_ICONS = [
  { key: 'coffee', label: 'Café', labelAr: 'مقهى', color: '#F57E25', Icon: Coffee },
  { key: 'dining', label: 'Dining', labelAr: 'مطاعم', color: '#9E1F63', Icon: Utensils },
  { key: 'travel', label: 'Travel', labelAr: 'سفر', color: '#154894', Icon: Plane },
  { key: 'shop', label: 'Shop', labelAr: 'تسوق', color: '#7C3AED', Icon: ShoppingBag },
  { key: 'wellness', label: 'Health', labelAr: 'صحة', color: '#059669', Icon: HeartPulse },
  { key: 'gift', label: 'Gift', labelAr: 'هدية', color: '#DB2777', Icon: Gift },
];

interface TriviaQuestion {
  q: string;
  qAr: string;
  options: string[];
  optionsAr: string[];
  answer: number;
}

const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    q: 'Which Doha district is home to Education City?',
    qAr: 'في أي منطقة في الدوحة تقع المدينة التعليمية؟',
    options: ['Al Rayyan', 'Lusail', 'The Pearl', 'Al Wakrah'],
    optionsAr: ['الريان', 'لوسيل', 'اللؤلؤة', 'الوكرة'],
    answer: 0,
  },
  {
    q: 'How many minutes make a classic power nap?',
    qAr: 'كم دقيقة تُنصح لقيلولة النشاط السريعة؟',
    options: ['5 mins', '20 mins', '60 mins', '90 mins'],
    optionsAr: ['5 دقائق', '20 دقيقة', '60 دقيقة', '90 دقيقة'],
    answer: 1,
  },
  {
    q: 'Which drink is traditionally served with dates in Qatar?',
    qAr: 'ما المشروب التقليدي الذي يُقدَّم مع التمر في قطر؟',
    options: ['Matcha', 'Gahwa', 'Espresso', 'Chai'],
    optionsAr: ['ماتشا', 'القهوة العربية', 'إسبريسو', 'شاي كرك'],
    answer: 1,
  },
  {
    q: 'Which Qatar museum resembles a desert rose?',
    qAr: 'أي متحف في قطر يشبه تصميمه وردة الصحراء؟',
    options: ['MIA', 'Mathaf', 'National Museum', '3-2-1'],
    optionsAr: ['متحف الفن الإسلامي', 'متحف', 'المتحف الوطني', 'متحف 3-2-1'],
    answer: 2,
  },
  {
    q: 'What is the best time of day to visit Souq Waqif?',
    qAr: 'ما أفضل وقت لزيارة سوق واقف؟',
    options: ['Dawn', 'Noon', 'Evening', '2 PM'],
    optionsAr: ['الفجر', 'الظهر', 'المساء', '2 ظهراً'],
    answer: 2,
  },
];

const shuffleDeck = () => {
  const doubled = MEMORY_ICONS.flatMap((item) => [
    { uid: `${item.key}-a`, key: item.key },
    { uid: `${item.key}-b`, key: item.key },
  ]);
  for (let i = doubled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
};

const loadStoredState = (): StoredGamesState => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredGamesState>;
      return {
        points: typeof parsed.points === 'number' ? parsed.points : 0,
        bestMemoryMoves:
          typeof parsed.bestMemoryMoves === 'number' ? parsed.bestMemoryMoves : null,
        spinPrize: typeof parsed.spinPrize === 'string' ? parsed.spinPrize : null,
      };
    }
  } catch {
    // Ignore storage restrictions
  }
  return { points: 0, bestMemoryMoves: null, spinPrize: null };
};

export const JoodGamesScreen: React.FC<JoodGamesScreenProps> = ({
  isDark,
  isAr,
  screenMeshClass,
  glassPillClass,
  unreadAlertsCount,
  bonusWon,
  onUnlockBonus,
  onBack,
  onOpenAlerts,
  showToast,
  renderGlassOrbs,
  renderStatusBar,
  renderBottomNav,
}) => {
  const [activeGame, setActiveGame] = useState<GameTabId>('spin');
  const [gameState, setGameState] = useState<StoredGamesState>(loadStoredState);

  // Spin Wheel state
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastSpinLabel, setLastSpinLabel] = useState<string | null>(
    () => gameState.spinPrize || (bonusWon ? 'Free Pastry' : null)
  );

  // Memory Match state
  const [deck, setDeck] = useState(() => shuffleDeck());
  const [flippedIdx, setFlippedIdx] = useState<number[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryLocked, setMemoryLocked] = useState(false);
  const [memoryWon, setMemoryWon] = useState(false);

  // Scratch Card state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [scratchRewardIdx, setScratchRewardIdx] = useState(0);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [scratchSeed, setScratchSeed] = useState(0);

  // Trivia state
  const [triviaIdx, setTriviaIdx] = useState(0);
  const [triviaSelected, setTriviaSelected] = useState<number | null>(null);
  const [triviaScore, setTriviaScore] = useState(0);
  const [triviaDone, setTriviaDone] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota errors
    }
  }, [gameState]);

  const addPoints = (delta: number) => {
    setGameState((prev) => ({ ...prev, points: prev.points + delta }));
  };

  const navItems: {
    id: GameTabId;
    iconId: string;
    label: string;
    title: string;
    subtitle: string;
  }[] = useMemo(
    () => [
      {
        id: 'spin',
        iconId: 'games-spin',
        label: isAr ? 'العجلة' : 'Spin',
        title: isAr ? 'عجلة الحظ' : 'Privilege Spin',
        subtitle: isAr ? 'أدر العجلة واكسب مكافآت فورية' : 'Spin daily for instant perks & points',
      },
      {
        id: 'memory',
        iconId: 'games-memory',
        label: isAr ? 'الذاكرة' : 'Match',
        title: isAr ? 'تطابق المزايا' : 'Perk Match',
        subtitle: isAr ? 'اعثر على الأزواج بأقل عدد محاولات' : 'Match all pairs in the fewest moves',
      },
      {
        id: 'scratch',
        iconId: 'games-scratch',
        label: isAr ? 'امسح' : 'Scratch',
        title: isAr ? 'بطاقة المسح' : 'Lucky Scratch',
        subtitle: isAr ? 'امسح الطبقة الفضية لاكتشاف جائزتك' : 'Scratch the foil to reveal a surprise',
      },
      {
        id: 'trivia',
        iconId: 'games-trivia',
        label: isAr ? 'مسابقة' : 'Quiz',
        title: isAr ? 'مسابقة جود' : 'Quick Quiz',
        subtitle: isAr ? '5 أسئلة سريعة عن قطر وأسلوب الحياة' : '5 bite-sized Qatar & lifestyle questions',
      },
    ],
    [isAr]
  );

  const activeNav = navItems.find((item) => item.id === activeGame) ?? navItems[0];

  // Paint scratch card foil whenever Scratch tab opens or resets
  useEffect(() => {
    if (activeGame !== 'scratch' || scratchRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (isDark) {
      grad.addColorStop(0, '#334155');
      grad.addColorStop(0.45, '#475569');
      grad.addColorStop(0.75, '#64748B');
      grad.addColorStop(1, '#334155');
    } else {
      grad.addColorStop(0, '#CBD5E1');
      grad.addColorStop(0.45, '#E2E8F0');
      grad.addColorStop(0.75, '#94A3B8');
      grad.addColorStop(1, '#CBD5E1');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal shimmer lines
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 6;
    for (let x = -h; x < w + h; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.6, h);
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.85)' : '#082B6B';
    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isAr ? 'امسح هنا لاكتشاف جائزتك' : 'SCRATCH HERE TO REVEAL', w / 2, h / 2);
  }, [activeGame, scratchRevealed, scratchSeed, isDark, isAr]);

  const handleScratchPoint = (clientX: number, clientY: number) => {
    if (scratchRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    // Estimate cleared percentage on a coarse sample
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < img.length; i += 32) {
      total += 1;
      if (img[i] < 120) cleared += 1;
    }
    if (total > 0 && cleared / total > 0.42) {
      const reward = SCRATCH_REWARDS[scratchRewardIdx];
      setScratchRevealed(true);
      addPoints(reward.pts);
      showToast(
        isAr
          ? `ربحت ${reward.titleAr} (+${reward.pts} نقطة)`
          : `Won ${reward.title} (+${reward.pts} pts)`
      );
    }
  };

  const resetScratch = () => {
    setScratchRewardIdx((prev) => (prev + 1) % SCRATCH_REWARDS.length);
    setScratchRevealed(false);
    setScratchSeed((s) => s + 1);
  };

  // Spin Wheel handler
  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const sliceAngle = 360 / SPIN_PRIZES.length;
    const winIdx = Math.floor(Math.random() * SPIN_PRIZES.length);
    const targetSliceCenter = winIdx * sliceAngle + sliceAngle / 2;
    const currentMod = ((wheelRotation % 360) + 360) % 360;
    const desiredMod = (360 - targetSliceCenter) % 360;
    const delta = (desiredMod - currentMod + 360) % 360;
    const nextRotation = wheelRotation + 360 * 5 + delta;

    setWheelRotation(nextRotation);
    window.setTimeout(() => {
      const prize = SPIN_PRIZES[winIdx];
      const label = isAr ? prize.labelAr : prize.label;
      setIsSpinning(false);
      setLastSpinLabel(label);
      setGameState((prev) => ({
        ...prev,
        points: prev.points + prize.pts,
        spinPrize: prize.label,
      }));
      onUnlockBonus(`Bonus Unlocked: ${prize.label}!`);
      showToast(
        isAr
          ? `مبروك! فزت بـ ${prize.labelAr} (+${prize.pts} نقطة)`
          : `You won ${prize.label}! (+${prize.pts} pts)`
      );
    }, 3200);
  };

  // Memory Match handler
  const handleMemoryTap = (index: number) => {
    if (memoryLocked || memoryWon) return;
    if (flippedIdx.includes(index)) return;
    const card = deck[index];
    if (matchedKeys.includes(card.key)) return;

    const nextFlipped = [...flippedIdx, index];
    setFlippedIdx(nextFlipped);

    if (nextFlipped.length === 2) {
      const [aIdx, bIdx] = nextFlipped;
      const nextMoves = memoryMoves + 1;
      setMemoryMoves(nextMoves);
      if (deck[aIdx].key === deck[bIdx].key) {
        const nextMatched = [...matchedKeys, deck[aIdx].key];
        setMatchedKeys(nextMatched);
        setFlippedIdx([]);
        if (nextMatched.length === MEMORY_ICONS.length) {
          setMemoryWon(true);
          setGameState((prev) => ({
            ...prev,
            points: prev.points + 60,
            bestMemoryMoves:
              prev.bestMemoryMoves === null
                ? nextMoves
                : Math.min(prev.bestMemoryMoves, nextMoves),
          }));
          showToast(
            isAr
              ? `أحسنت! أكملت اللعبة بـ ${nextMoves} محاولة (+60 نقطة)`
              : `Matched all pairs in ${nextMoves} moves! (+60 pts)`
          );
        }
      } else {
        setMemoryLocked(true);
        window.setTimeout(() => {
          setFlippedIdx([]);
          setMemoryLocked(false);
        }, 620);
      }
    }
  };

  const resetMemory = () => {
    setDeck(shuffleDeck());
    setFlippedIdx([]);
    setMatchedKeys([]);
    setMemoryMoves(0);
    setMemoryLocked(false);
    setMemoryWon(false);
  };

  // Trivia handler
  const handleTriviaPick = (optIdx: number) => {
    if (triviaSelected !== null) return;
    const q = TRIVIA_QUESTIONS[triviaIdx];
    const correct = optIdx === q.answer;
    setTriviaSelected(optIdx);
    if (correct) {
      setTriviaScore((s) => s + 1);
      addPoints(25);
    }
  };

  const handleTriviaNext = () => {
    if (triviaIdx + 1 >= TRIVIA_QUESTIONS.length) {
      setTriviaDone(true);
      showToast(
        isAr
          ? `أنهيت المسابقة! نتيجتك ${triviaScore}/${TRIVIA_QUESTIONS.length}`
          : `Quiz complete! Score: ${triviaScore}/${TRIVIA_QUESTIONS.length}`
      );
    } else {
      setTriviaIdx((i) => i + 1);
      setTriviaSelected(null);
    }
  };

  const resetTrivia = () => {
    setTriviaIdx(0);
    setTriviaSelected(null);
    setTriviaScore(0);
    setTriviaDone(false);
  };

  const cardSurface = isDark
    ? 'border-white/12 bg-[#0D1E42]/70'
    : 'border-white/90 bg-white/85 shadow-[0_6px_18px_rgba(12,35,80,0.06)]';

  const currentReward = SCRATCH_REWARDS[scratchRewardIdx];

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
              key={`gm-d-${r}-${c}`}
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
      <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-1.5">
        <button
          type="button"
          onClick={onBack}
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
          {isAr ? 'ألعاب جود' : 'JOOD Games'}
        </h1>

        <button
          type="button"
          onClick={onOpenAlerts}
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

      {/* Split Layout: Categories-Style Side Rail + Active Game Pane */}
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
          {navItems.map((item) => {
            const active = activeGame === item.id;
            return (
              <button
                key={`gm-rail-${item.id}`}
                type="button"
                onClick={() => setActiveGame(item.id)}
                className={`relative flex w-full flex-col items-center justify-center gap-1.5 rounded-[16px] px-1 py-2.5 text-center transition active:scale-95 ${
                  active ? '' : isDark ? 'hover:bg-white/10' : 'hover:bg-white/55'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="gamesRailActiveCard"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-[16px] bg-[#154894] shadow-[0_8px_20px_rgba(21,72,148,0.34)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">
                  <CategoryLineIconBox id={item.iconId} active={active} isDark={isDark} size="rail" />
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

        {/* Right Pane: Hero Banner + Active Mini-Game */}
        <div className="no-scrollbar min-w-0 flex-1 space-y-3 overflow-y-auto px-3 pt-1.5 pb-6">
          {/* Solid Blue #154894 Hero Banner */}
          <motion.div
            key={`gm-banner-${activeGame}`}
            initial={{ opacity: 0.72, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[22px] bg-[#154894] px-4 py-3.5 text-white shadow-[0_10px_24px_rgba(21,72,148,0.28)]"
          >
            <div className="pointer-events-none absolute -top-2 -right-3 opacity-90 rtl:right-auto rtl:-left-3">
              <CategoryBannerWatermark id={activeNav.iconId} />
            </div>

            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="truncate text-[18.5px] leading-tight font-extrabold tracking-tight text-white">
                  {activeNav.title}
                </h2>
                <p className="mt-0.5 text-[10.5px] font-medium text-white/90">
                  {activeNav.subtitle}
                </p>
              </div>
              <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/18 px-2.5 py-1 text-[10.5px] font-extrabold text-white backdrop-blur-sm">
                <Trophy className="h-3 w-3 text-[#FDBA74]" />
                <span className="font-mono-num">{gameState.points}</span>
              </div>
            </div>
          </motion.div>

          {/* Animated Game Body */}
          <AnimatePresence mode="wait">
            {activeGame === 'spin' && (
              <motion.div
                key="game-spin"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className={`rounded-[22px] border p-4 text-center backdrop-blur-xl ${cardSurface}`}
              >
                {/* Pointer + SVG Wheel */}
                <div className="relative mx-auto flex h-[222px] w-[222px] items-center justify-center">
                  <div
                    className="absolute -top-1.5 z-20 h-0 w-0 border-x-[9px] border-t-[16px] border-x-transparent border-t-[#F57E25] drop-shadow-sm"
                    aria-hidden="true"
                  />
                  <div
                    className="h-[212px] w-[212px] rounded-full border-4 border-white shadow-[0_12px_30px_rgba(8,43,107,0.22)] transition-transform duration-[3200ms] ease-[cubic-bezier(0.16,0.92,0.22,1)]"
                    style={{ transform: `rotate(${wheelRotation}deg)` }}
                  >
                    <svg viewBox="0 0 200 200" className="h-full w-full">
                      {SPIN_PRIZES.map((prize, idx) => {
                        const count = SPIN_PRIZES.length;
                        const slice = 360 / count;
                        const startRad = ((idx * slice - 90) * Math.PI) / 180;
                        const endRad = (((idx + 1) * slice - 90) * Math.PI) / 180;
                        const x1 = 100 + 100 * Math.cos(startRad);
                        const y1 = 100 + 100 * Math.sin(startRad);
                        const x2 = 100 + 100 * Math.cos(endRad);
                        const y2 = 100 + 100 * Math.sin(endRad);
                        const d = `M100 100 L${x1} ${y1} A100 100 0 0 1 ${x2} ${y2} Z`;
                        const midDeg = idx * slice + slice / 2 - 90;
                        const midRad = (midDeg * Math.PI) / 180;
                        const tx = 100 + 62 * Math.cos(midRad);
                        const ty = 100 + 62 * Math.sin(midRad);
                        return (
                          <g key={prize.id}>
                            <path d={d} fill={prize.color} stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                            <text
                              x={tx}
                              y={ty}
                              fill="#FFFFFF"
                              fontSize="8.8"
                              fontWeight="800"
                              textAnchor="middle"
                              dominantBaseline="middle"
                              transform={`rotate(${midDeg + 90}, ${tx}, ${ty})`}
                            >
                              {isAr ? prize.labelAr : prize.label}
                            </text>
                          </g>
                        );
                      })}
                      <circle cx="100" cy="100" r="17" fill="#FFFFFF" />
                      <circle cx="100" cy="100" r="11" fill="#154894" />
                    </svg>
                  </div>
                </div>

                {lastSpinLabel ? (
                  <div
                    className={`mt-3 rounded-xl border px-3 py-2 text-[11.5px] font-bold ${
                      isDark
                        ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {isAr ? `آخر مكافأة: ${lastSpinLabel}` : `Last reward: ${lastSpinLabel}`}
                  </div>
                ) : null}

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={isSpinning}
                  onClick={handleSpin}
                  className="mt-3.5 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#154894] px-5 text-[13px] font-extrabold text-white shadow-[0_8px_20px_rgba(21,72,148,0.28)] transition hover:bg-[#103A7A] disabled:opacity-65"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {isSpinning
                      ? isAr
                        ? 'جارٍ السحب...'
                        : 'Spinning...'
                      : isAr
                        ? 'أدر العجلة'
                        : 'Spin Now'}
                  </span>
                </motion.button>
              </motion.div>
            )}

            {activeGame === 'memory' && (
              <motion.div
                key="game-memory"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-2.5"
              >
                <div
                  className={`flex items-center justify-between rounded-[16px] border px-3 py-2 text-[11px] font-bold backdrop-blur-xl ${cardSurface}`}
                >
                  <span className={isDark ? 'text-slate-200' : 'text-[#082B6B]'}>
                    {isAr ? `المحاولات: ${memoryMoves}` : `Moves: ${memoryMoves}`}
                  </span>
                  <span className={isDark ? 'text-sky-300' : 'text-[#154894]'}>
                    {gameState.bestMemoryMoves !== null
                      ? isAr
                        ? `الأفضل: ${gameState.bestMemoryMoves}`
                        : `Best: ${gameState.bestMemoryMoves}`
                      : `${matchedKeys.length}/${MEMORY_ICONS.length}`}
                  </span>
                  <button
                    type="button"
                    onClick={resetMemory}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition active:scale-95 ${
                      isDark
                        ? 'bg-white/10 text-white hover:bg-white/18'
                        : 'bg-[#EEF5FF] text-[#154894] hover:bg-[#DCEBFF]'
                    }`}
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{isAr ? 'إعادة' : 'Reset'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {deck.map((card, idx) => {
                    const isOpen = flippedIdx.includes(idx) || matchedKeys.includes(card.key);
                    const isMatched = matchedKeys.includes(card.key);
                    const meta = MEMORY_ICONS.find((m) => m.key === card.key)!;
                    const Icon = meta.Icon;

                    return (
                      <motion.button
                        key={card.uid}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleMemoryTap(idx)}
                        className={`flex h-[68px] flex-col items-center justify-center rounded-[16px] border transition-all duration-200 ${
                          isOpen
                            ? isMatched
                              ? isDark
                                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                : 'border-emerald-300 bg-emerald-50 text-emerald-700'
                              : isDark
                                ? 'border-sky-400/50 bg-[#152D63] text-white'
                                : 'border-[#154894]/35 bg-white text-[#082B6B] shadow-sm'
                            : isDark
                              ? 'border-white/12 bg-gradient-to-br from-[#154894] to-[#0D2B64] text-white/75'
                              : 'border-white bg-gradient-to-br from-[#154894] to-[#2660B4] text-white/85 shadow-sm'
                        }`}
                      >
                        {isOpen ? (
                          <>
                            <Icon
                              className="h-5 w-5"
                              style={{ color: isMatched ? undefined : isDark ? '#7DD3FC' : meta.color }}
                            />
                            <span className="mt-1 text-[9px] font-bold">
                              {isAr ? meta.labelAr : meta.label}
                            </span>
                          </>
                        ) : (
                          <Sparkles className="h-5 w-5 opacity-80" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {memoryWon ? (
                  <div
                    className={`flex items-center justify-between rounded-[16px] border px-3.5 py-2.5 text-[11.5px] font-bold ${
                      isDark
                        ? 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    <span>
                      {isAr ? 'ممتاز! +60 نقطة' : 'You won! +60 pts'}
                    </span>
                    <button
                      type="button"
                      onClick={resetMemory}
                      className="rounded-lg bg-[#154894] px-2.5 py-1 text-[10px] font-bold text-white"
                    >
                      {isAr ? 'العب مجدداً' : 'Play Again'}
                    </button>
                  </div>
                ) : null}
              </motion.div>
            )}

            {activeGame === 'scratch' && (
              <motion.div
                key="game-scratch"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className={`space-y-3 rounded-[22px] border p-3.5 backdrop-blur-xl ${cardSurface}`}
              >
                <div className="relative h-[148px] w-full overflow-hidden rounded-[18px] border border-dashed border-[#154894]/30">
                  {/* Hidden Prize Underneath */}
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center ${
                      isDark
                        ? 'bg-gradient-to-br from-[#0F2C63] via-[#3A1952] to-[#5B2E12]'
                        : 'bg-gradient-to-br from-[#EEF5FF] via-[#FDF2F8] to-[#FFF4E8]'
                    }`}
                  >
                    <Gift className={`h-7 w-7 ${isDark ? 'text-amber-300' : 'text-[#F57E25]'}`} />
                    <p
                      className={`mt-2 text-[17px] font-extrabold tracking-tight ${
                        isDark ? 'text-white' : 'text-[#082B6B]'
                      }`}
                    >
                      {isAr ? currentReward.titleAr : currentReward.title}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] font-medium ${
                        isDark ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {isAr ? currentReward.subAr : currentReward.sub} · +{currentReward.pts}{' '}
                      {isAr ? 'نقطة' : 'pts'}
                    </p>
                  </div>

                  {/* Interactive Foil Layer */}
                  {!scratchRevealed ? (
                    <canvas
                      ref={canvasRef}
                      width={300}
                      height={148}
                      onMouseDown={(e) => {
                        isDrawingRef.current = true;
                        handleScratchPoint(e.clientX, e.clientY);
                      }}
                      onMouseMove={(e) => {
                        if (isDrawingRef.current) handleScratchPoint(e.clientX, e.clientY);
                      }}
                      onMouseUp={() => {
                        isDrawingRef.current = false;
                      }}
                      onMouseLeave={() => {
                        isDrawingRef.current = false;
                      }}
                      onTouchStart={(e) => {
                        isDrawingRef.current = true;
                        const t = e.touches[0];
                        if (t) handleScratchPoint(t.clientX, t.clientY);
                      }}
                      onTouchMove={(e) => {
                        e.preventDefault();
                        const t = e.touches[0];
                        if (t) handleScratchPoint(t.clientX, t.clientY);
                      }}
                      onTouchEnd={() => {
                        isDrawingRef.current = false;
                      }}
                      className="absolute inset-0 h-full w-full cursor-pointer touch-none"
                    />
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetScratch}
                    className="flex h-[42px] flex-1 items-center justify-center gap-1.5 rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white shadow-sm transition hover:bg-[#103A7A] active:scale-95"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{isAr ? 'بطاقة جديدة' : 'New Card'}</span>
                  </button>
                  {!scratchRevealed ? (
                    <button
                      type="button"
                      onClick={() => {
                        setScratchRevealed(true);
                        addPoints(currentReward.pts);
                        showToast(
                          isAr
                            ? `تم الكشف: ${currentReward.titleAr}`
                            : `Revealed: ${currentReward.title}`
                        );
                      }}
                      className={`h-[42px] rounded-[14px] border px-3.5 text-[11.5px] font-bold transition active:scale-95 ${
                        isDark
                          ? 'border-white/15 bg-white/8 text-slate-100 hover:bg-white/14'
                          : 'border-slate-200 bg-white text-[#154894] hover:bg-slate-50'
                      }`}
                    >
                      {isAr ? 'اكشف' : 'Reveal'}
                    </button>
                  ) : null}
                </div>
              </motion.div>
            )}

            {activeGame === 'trivia' && (
              <motion.div
                key="game-trivia"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className={`rounded-[22px] border p-3.5 backdrop-blur-xl ${cardSurface}`}
              >
                {triviaDone ? (
                  <div className="space-y-3 py-3 text-center">
                    <div
                      className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-[#FFF5EE] text-[#F57E25]'
                      }`}
                    >
                      <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                      <p
                        className={`text-[16px] font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? 'أحسنت!' : 'Well Played!'}
                      </p>
                      <p
                        className={`mt-1 text-[12px] ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {isAr
                          ? `أجبت بشكل صحيح على ${triviaScore} من ${TRIVIA_QUESTIONS.length}`
                          : `You scored ${triviaScore} out of ${TRIVIA_QUESTIONS.length}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetTrivia}
                      className="inline-flex h-[42px] w-full items-center justify-center gap-1.5 rounded-[14px] bg-[#154894] text-[12.5px] font-extrabold text-white transition hover:bg-[#103A7A] active:scale-95"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{isAr ? 'العب مجدداً' : 'Play Again'}</span>
                    </button>
                  </div>
                ) : (() => {
                  const q = TRIVIA_QUESTIONS[triviaIdx];
                  const options = isAr ? q.optionsAr : q.options;
                  const pct = ((triviaIdx + (triviaSelected !== null ? 1 : 0)) / TRIVIA_QUESTIONS.length) * 100;
                  return (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[10.5px] font-bold">
                        <span className={isDark ? 'text-sky-300' : 'text-[#154894]'}>
                          {isAr
                            ? `سؤال ${triviaIdx + 1} من ${TRIVIA_QUESTIONS.length}`
                            : `Question ${triviaIdx + 1} of ${TRIVIA_QUESTIONS.length}`}
                        </span>
                        <span className={isDark ? 'text-amber-300' : 'text-[#F57E25]'}>
                          {isAr ? `النتيجة: ${triviaScore}` : `Score: ${triviaScore}`}
                        </span>
                      </div>

                      <div className={`h-1.5 w-full overflow-hidden rounded-full ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                        <motion.div
                          className="h-full rounded-full bg-[#154894]"
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>

                      <p
                        className={`text-[13.5px] leading-snug font-extrabold ${
                          isDark ? 'text-white' : 'text-[#082B6B]'
                        }`}
                      >
                        {isAr ? q.qAr : q.q}
                      </p>

                      <div className="space-y-2">
                        {options.map((opt, idx) => {
                          const picked = triviaSelected === idx;
                          const isCorrect = idx === q.answer;
                          const showState = triviaSelected !== null;
                          let cls = isDark
                            ? 'border-white/12 bg-white/6 text-slate-100 hover:bg-white/12'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-[#154894]/40';
                          if (showState && isCorrect) {
                            cls = isDark
                              ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                              : 'border-emerald-400 bg-emerald-50 text-emerald-800';
                          } else if (showState && picked && !isCorrect) {
                            cls = isDark
                              ? 'border-rose-400/50 bg-rose-500/20 text-rose-200'
                              : 'border-rose-300 bg-rose-50 text-rose-700';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleTriviaPick(idx)}
                              className={`flex w-full items-center justify-between rounded-[14px] border px-3 py-2.5 text-left text-[12px] font-bold transition active:scale-[0.98] rtl:text-right ${cls}`}
                            >
                              <span>{opt}</span>
                              {showState && isCorrect ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                              ) : showState && picked && !isCorrect ? (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>

                      {triviaSelected !== null ? (
                        <button
                          type="button"
                          onClick={handleTriviaNext}
                          className="flex h-[40px] w-full items-center justify-center rounded-[14px] bg-[#154894] text-[12px] font-extrabold text-white transition hover:bg-[#103A7A] active:scale-95"
                        >
                          {triviaIdx + 1 >= TRIVIA_QUESTIONS.length
                            ? isAr
                              ? 'عرض النتيجة'
                              : 'See Score'
                            : isAr
                              ? 'السؤال التالي'
                              : 'Next Question'}
                        </button>
                      ) : null}
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {renderBottomNav()}
    </motion.div>
  );
};
