import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface JoodLogoProps {
  variant?: 'white' | 'badge' | 'compact' | 'color';
  className?: string;
  dark?: boolean;
  subtitle?: string;
}

/**
 * English-only 3-color interlocking JOOD brand wordmark (Royal Blue, Magenta Plum, Vibrant Orange).
 */
export const JoodWordmark: React.FC<JoodLogoProps> = ({
  variant = 'white',
  className = '',
  dark = false,
  subtitle,
}) => {
  if (variant === 'color') {
    return (
      <div className={`inline-flex flex-col items-start leading-none select-none ${className}`} dir="ltr">
        <span className="text-[20px] leading-none font-extrabold tracking-[-0.04em]">
          <span className={dark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}>J</span>
          <span
            className={`-ml-0.5 inline-block ${
              dark ? 'text-[#F472B6]' : 'text-[#9E1F63] mix-blend-multiply'
            }`}
          >
            O
          </span>
          <span
            className={`-ml-1 inline-block ${
              dark ? 'text-[#FB923C]' : 'text-[#F57E25] mix-blend-multiply'
            }`}
          >
            O
          </span>
          <span className={`-ml-0.5 ${dark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}>D</span>
        </span>
        <span
          className={`mt-0.5 text-[6.5px] font-bold tracking-[0.14em] uppercase ${
            dark ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {subtitle ?? 'JOOD PRIVILEGE PROGRAM'}
        </span>
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 shadow-sm ${className}`}
      >
        <span className="text-sm font-extrabold tracking-tight">
          <span className="text-[#0B4EA2]">J</span>
          <span className="text-[#9E1F63]">O</span>
          <span className="text-[#F57E25]">O</span>
          <span className="text-[#0B4EA2]">D</span>
        </span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex flex-col items-start leading-none ${className}`}>
        <span className="text-base font-extrabold tracking-tight">JOOD</span>
        <span className="mt-0.5 text-[7px] font-semibold tracking-[0.14em] opacity-80 uppercase">
          PRIVILEGE PROGRAM
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-white ${className}`}>
      <span className="text-4xl font-extrabold tracking-tight">JOOD</span>
      <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
        JOOD PRIVILEGE PROGRAM
      </p>
      <div className="mt-3 flex items-center gap-1.5">
        <span className="h-[3px] w-10 rounded-full bg-[#F37021]" />
        <span className="h-[3px] w-5 rounded-full bg-[#9B145C]" />
        <span className="h-[3px] w-3 rounded-full bg-[#B2A8E3]" />
      </div>
    </div>
  );
};

/**
 * Strips the white JPEG background from the official Qatar Foundation asset on an offscreen canvas
 * so the Sidra tree and typography sit cleanly with true alpha transparency over any soft backdrop.
 */
export const TransparentQfLogo: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/aistudio/download__5__0a6ea649.jpg';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const minChannel = Math.min(r, g, b);
          if (minChannel > 236) {
            data[i + 3] = 0;
          } else if (minChannel > 195) {
            const alphaFactor = (236 - minChannel) / (236 - 195);
            data[i + 3] = Math.round(data[i + 3] * alphaFactor);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        if (active) setTransparentSrc(dataUrl);
      } catch {
        // Fallback keeps original image with mix-blend-multiply
      }
    };
    return () => {
      active = false;
    };
  }, []);

  return (
    <img
      src={transparentSrc ?? '/assets/aistudio/download__5__0a6ea649.jpg'}
      alt="Qatar Foundation"
      className={`${className} ${transparentSrc ? '' : 'mix-blend-multiply'}`}
      referrerPolicy="no-referrer"
    />
  );
};

interface HangingGiftProps {
  x: number;
  branchY: number;
  cordLength: number;
  color: string;
  ribbonColor: string;
  delay: number;
  swayDeg: number;
  duration: number;
  variant: 'box' | 'tag';
  isBlasting: boolean;
  blastVector: { dx: number; dy: number; rot: number };
}

const HangingGiftOrnament: React.FC<HangingGiftProps> = ({
  x,
  branchY,
  cordLength,
  color,
  ribbonColor,
  delay,
  swayDeg,
  duration,
  variant,
  isBlasting,
  blastVector,
}) => {
  const giftY = branchY + cordLength;

  return (
    <motion.g
      style={{ transformOrigin: `${x}px ${branchY}px` }}
      initial={{ opacity: 0, y: -12, rotate: -swayDeg, scale: 1 }}
      animate={
        isBlasting
          ? {
              x: blastVector.dx,
              y: blastVector.dy,
              rotate: blastVector.rot,
              scale: [1, 1.45, 0],
              opacity: [1, 1, 0],
            }
          : {
              opacity: 1,
              y: 0,
              rotate: [-swayDeg, swayDeg, -swayDeg],
              scale: 1,
            }
      }
      transition={
        isBlasting
          ? { duration: 0.62, ease: [0.16, 1, 0.3, 1] }
          : {
              opacity: { duration: 0.5, delay },
              y: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
              rotate: {
                duration,
                delay: delay + 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }
      }
    >
      {/* Fine gold suspension thread */}
      {!isBlasting ? (
        <>
          <line
            x1={x}
            y1={branchY}
            x2={x}
            y2={giftY}
            stroke="#B89B5E"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />
          <circle cx={x} cy={branchY} r="1.5" fill="#0E4D3A" opacity="0.5" />
        </>
      ) : null}

      {variant === 'box' ? (
        <g transform={`translate(${x - 8}, ${giftY})`}>
          <rect x="0" y="3" width="16" height="13" rx="2.5" fill={color} />
          <rect x="-1" y="1" width="18" height="4" rx="1.5" fill={color} />
          <rect x="6.8" y="1" width="2.4" height="15" fill={ribbonColor} opacity="0.92" />
          <rect x="0" y="7.5" width="16" height="2" fill={ribbonColor} opacity="0.75" />
          <path
            d="M8 1C5.5-2 3 0.5 6 2M8 1C10.5-2 13 0.5 10 2"
            fill="none"
            stroke={ribbonColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g transform={`translate(${x - 6}, ${giftY})`}>
          <path
            d="M6 0L12 6V16C12 17.1 11.1 18 10 18H2C0.9 18 0 17.1 0 16V6L6 0Z"
            fill={color}
          />
          <circle cx="6" cy="5.5" r="1.4" fill="#FFFFFF" />
          <path d="M3.5 11.5L6 9L8.5 11.5L6 14L3.5 11.5Z" fill={ribbonColor} opacity="0.9" />
        </g>
      )}
    </motion.g>
  );
};

const BLAST_PARTICLES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 62 + (i % 4) * 26;
  const colors = ['#F57E25', '#9E1F63', '#0B4EA2', '#0E4D3A', '#FBBF24'];
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist * 0.72,
    rot: (i % 2 === 0 ? 1 : -1) * (120 + i * 18),
    color: colors[i % colors.length],
    size: i % 3 === 0 ? 6 : 4.5,
    isRect: i % 2 === 0,
  };
});

const SidraHangingGiftsCanopy: React.FC<{ isBlasting: boolean; isDark?: boolean }> = ({
  isBlasting,
  isDark = false,
}) => {
  const canopyStroke = isDark ? '#34D399' : '#0E4D3A';
  return (
    <div className="pointer-events-none relative mx-auto h-32 w-full max-w-[300px]">
      <svg viewBox="0 0 300 124" className="h-full w-full overflow-visible" aria-hidden="true">
        {/* Soft Sidra Canopy Arch Silhouette */}
        <motion.path
          d="M28 48C58 20 102 10 150 10C198 10 242 20 272 48"
          fill="none"
          stroke={canopyStroke}
          strokeWidth="1.6"
          strokeOpacity={isDark ? '0.35' : '0.22'}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: isBlasting ? 0.1 : 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M64 30C95 22 122 21 150 21C178 21 205 22 236 30"
          fill="none"
          stroke={canopyStroke}
          strokeWidth="1.1"
          strokeOpacity={isDark ? '0.24' : '0.16'}
          strokeDasharray="3 4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isBlasting ? 0.1 : 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />

        {/* Delicate stylized Sidra leaves */}
        {[
          { cx: 52, cy: 32, r: -28 },
          { cx: 92, cy: 17, r: -14 },
          { cx: 150, cy: 10, r: 0 },
          { cx: 208, cy: 17, r: 14 },
          { cx: 248, cy: 32, r: 28 },
        ].map((leaf, i) => (
          <motion.ellipse
            key={i}
            cx={leaf.cx}
            cy={leaf.cy}
            rx="5.5"
            ry="2.6"
            fill={canopyStroke}
            fillOpacity={isDark ? '0.35' : '0.2'}
            transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isBlasting ? 1.2 : 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.35 + i * 0.06 }}
          />
        ))}

      {/* 5 Hanging Gift Boxes & Privilege Charms */}
      <HangingGiftOrnament
        x={48}
        branchY={36}
        cordLength={28}
        color="#F57E25"
        ribbonColor="#FFF7ED"
        delay={0.45}
        swayDeg={3.5}
        duration={4.2}
        variant="box"
        isBlasting={isBlasting}
        blastVector={{ dx: -75, dy: -42, rot: -165 }}
      />
      <HangingGiftOrnament
        x={96}
        branchY={18}
        cordLength={42}
        color="#9E1F63"
        ribbonColor="#FCE7F3"
        delay={0.55}
        swayDeg={2.8}
        duration={4.8}
        variant="tag"
        isBlasting={isBlasting}
        blastVector={{ dx: -44, dy: -68, rot: 140 }}
      />
      <HangingGiftOrnament
        x={150}
        branchY={11}
        cordLength={32}
        color="#0E4D3A"
        ribbonColor="#FCD34D"
        delay={0.65}
        swayDeg={2.4}
        duration={5.1}
        variant="box"
        isBlasting={isBlasting}
        blastVector={{ dx: 0, dy: -82, rot: 190 }}
      />
      <HangingGiftOrnament
        x={204}
        branchY={18}
        cordLength={40}
        color="#0B4EA2"
        ribbonColor="#DBEAFE"
        delay={0.75}
        swayDeg={3.1}
        duration={4.5}
        variant="tag"
        isBlasting={isBlasting}
        blastVector={{ dx: 48, dy: -64, rot: -145 }}
      />
      <HangingGiftOrnament
        x={252}
        branchY={36}
        cordLength={26}
        color="#D97706"
        ribbonColor="#FEF3C7"
        delay={0.85}
        swayDeg={3.6}
        duration={4.0}
        variant="box"
        isBlasting={isBlasting}
        blastVector={{ dx: 78, dy: -40, rot: 170 }}
      />

      {/* Celebratory Gift Blast Confetti & Shockwave Rings when Continue is pressed */}
      {isBlasting ? (
        <g transform="translate(150, 62)">
          <motion.circle
            cx={0}
            cy={0}
            r={16}
            fill="none"
            stroke="#F57E25"
            strokeWidth="2.5"
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 4.2, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cx={0}
            cy={0}
            r={12}
            fill="none"
            stroke="#9E1F63"
            strokeWidth="2"
            initial={{ scale: 0.3, opacity: 0.85 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 0.58, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          />
          {BLAST_PARTICLES.map((p) =>
            p.isRect ? (
              <motion.rect
                key={p.id}
                x={-p.size / 2}
                y={-p.size / 2}
                width={p.size}
                height={p.size * 0.65}
                rx={1}
                fill={p.color}
                initial={{ x: 0, y: 0, scale: 0.5, opacity: 1, rotate: 0 }}
                animate={{ x: p.tx, y: p.ty, scale: [1, 1.15, 0], opacity: [1, 1, 0], rotate: p.rot }}
                transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
              />
            ) : (
              <motion.circle
                key={p.id}
                cx={0}
                cy={0}
                r={p.size / 2}
                fill={p.color}
                initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
                animate={{ x: p.tx, y: p.ty, scale: [1, 1.2, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 0.66, ease: [0.16, 1, 0.3, 1] }}
              />
            )
          )}
        </g>
      ) : (
        /* Subtle ambient floating particles before Continue */
        [
          { cx: 74, cy: 92, d: 0 },
          { cx: 126, cy: 80, d: 0.9 },
          { cx: 176, cy: 88, d: 0.4 },
          { cx: 226, cy: 78, d: 1.3 },
        ].map((dot, idx) => (
          <motion.circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r="1.6"
            fill="#F57E25"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: [0, 0.55, 0], y: [8, -14, -22] }}
            transition={{
              duration: 3.6,
              delay: dot.d,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))
      )}
    </svg>
  </div>
  );
};

interface LightSplashContentProps {
  onEnter: () => void;
  replayKey: number;
  theme?: 'light' | 'dark';
  language?: 'en' | 'ar';
}

const DOT_ROWS = 8;
const DOT_COLS = 7;

const MARKETING_SLIDES_EN = [
  {
    headline: 'Where Generosity Meets Everyday Privilege',
    sub: 'Curated lifestyle rewards across Qatar’s finest destinations',
  },
  {
    headline: 'Crafted for the Qatar Foundation Community',
    sub: 'Exclusive dining, retail, wellness & family privileges',
  },
  {
    headline: 'One Digital Pass · Endless Privileges',
    sub: 'Instant QR verification and seamless member savings',
  },
];

const MARKETING_SLIDES_AR = [
  {
    headline: 'حيث يلتقي الكرم بامتيازات الحياة اليومية',
    sub: 'مكافآت ومزايا مختارة عبر أرقى الوجهات في قطر',
  },
  {
    headline: 'مصمم لمجتمع مؤسسة قطر',
    sub: 'عروض حصرية في المطاعم والتسوق والعافية والعائلة',
  },
  {
    headline: 'بطاقة رقمية واحدة · امتيازات لا تنتهي',
    sub: 'تحقق فوري برمز QR وتوفير سلس للأعضاء',
  },
];

export const AnimatedLightSplashContent: React.FC<LightSplashContentProps> = ({
  onEnter,
  replayKey,
  theme = 'light',
  language = 'en',
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isBlasting, setIsBlasting] = useState(false);

  const isDark = theme === 'dark';
  const isAr = language === 'ar';
  const slides = isAr ? MARKETING_SLIDES_AR : MARKETING_SLIDES_EN;

  useEffect(() => {
    setSlideIdx(0);
    setIsBlasting(false);
    const interval = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [replayKey, slides.length]);

  const handleContinueClick = () => {
    if (isBlasting) return;
    setIsBlasting(true);
    window.setTimeout(() => {
      onEnter();
    }, 740);
  };

  const activeSlide = slides[slideIdx % slides.length];

  return (
    <div
      key={replayKey}
      className="relative flex flex-1 flex-col justify-between overflow-hidden px-5 pb-5"
    >
      {/* Top-right Coral/Orange Dot Matrix */}
      <svg
        viewBox="0 0 120 130"
        className="pointer-events-none absolute -top-2 right-1 h-32 w-28"
        aria-hidden="true"
      >
        {Array.from({ length: DOT_ROWS }).map((_, r) =>
          Array.from({ length: DOT_COLS }).map((__, c) => {
            const x = 10 + c * 15;
            const y = 10 + r * 15;
            const fade = Math.max(0.16, ((c + (DOT_ROWS - r)) / (DOT_COLS + DOT_ROWS)) * 0.8);
            return (
              <motion.rect
                key={`tr-${r}-${c}`}
                x={x}
                y={y}
                width={3.5}
                height={3.5}
                rx={1}
                fill="#F57E25"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: isDark ? fade * 0.65 : fade, scale: 1 }}
                transition={{
                  duration: 0.45,
                  delay: (DOT_COLS - c) * 0.035 + r * 0.025,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            );
          })
        )}
      </svg>

      {/* Bottom-left Slate-Blue Dot Matrix */}
      <svg
        viewBox="0 0 120 130"
        className="pointer-events-none absolute bottom-10 left-1 h-32 w-28"
        aria-hidden="true"
      >
        {Array.from({ length: DOT_ROWS }).map((_, r) =>
          Array.from({ length: DOT_COLS }).map((__, c) => {
            const x = 10 + c * 15;
            const y = 10 + r * 15;
            const fade = Math.max(0.14, (((DOT_COLS - c) + r) / (DOT_COLS + DOT_ROWS)) * 0.58);
            return (
              <motion.rect
                key={`bl-${r}-${c}`}
                x={x}
                y={y}
                width={3.5}
                height={3.5}
                rx={1}
                fill={isDark ? '#60A5FA' : '#94A3B8'}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: isDark ? fade * 0.45 : fade, scale: 1 }}
                transition={{
                  duration: 0.45,
                  delay: c * 0.035 + (DOT_ROWS - r) * 0.025,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            );
          })
        )}
      </svg>

      {/* Soft Breathing Ambient Halos & Chromatic Glass Orbs */}
      <div className="pointer-events-none absolute -top-6 -left-10 h-44 w-44 rounded-full bg-[#0B4EA2]/16 blur-3xl" />
      <div className="pointer-events-none absolute top-28 -right-10 h-44 w-44 rounded-full bg-[#F57E25]/18 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 left-8 h-40 w-40 rounded-full bg-[#9E1F63]/14 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-12 flex items-center justify-center">
        <motion.div
          className={`h-56 w-56 rounded-full border ${
            isDark ? 'border-[#F57E25]/25 bg-[#F57E25]/[0.05]' : 'border-[#F57E25]/15 bg-[#F57E25]/[0.025]'
          }`}
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`absolute h-40 w-40 rounded-full border ${
            isDark ? 'border-[#60A5FA]/20 bg-[#60A5FA]/[0.04]' : 'border-[#0B4EA2]/12 bg-[#0B4EA2]/[0.02]'
          }`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1.02, 0.95, 1.02], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
      </div>

      {/* Upper-Center: English 3-Color JOOD Emblem + High-Level Marketing Story */}
      <div className="relative z-10 flex flex-col items-center pt-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center select-none"
          aria-label="JOOD"
          dir="ltr"
        >
          <span className="text-[48px] leading-none font-extrabold tracking-[-0.04em]">
            <span className={isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}>J</span>
            <span
              className={`-ml-1 inline-block ${
                isDark ? 'text-[#F472B6]' : 'text-[#9E1F63] mix-blend-multiply'
              }`}
            >
              O
            </span>
            <span
              className={`-ml-2 inline-block ${
                isDark ? 'text-[#FB923C]' : 'text-[#F57E25] mix-blend-multiply'
              }`}
            >
              O
            </span>
            <span className={`-ml-1 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}>D</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className={`mt-1.5 text-[10px] font-bold uppercase ${
            isAr ? 'tracking-normal' : 'tracking-[0.24em]'
          } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
        >
          {isAr ? 'برنامج جود للامتيازات' : 'JOOD PRIVILEGE PROGRAM'}
        </motion.p>

        {/* Animated Segmented Accent Line */}
        <div
          className={`mt-3 h-[3px] w-24 overflow-hidden rounded-full ${
            isDark ? 'bg-white/15' : 'bg-slate-200'
          }`}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#F57E25] via-[#9E1F63] to-[#0B4EA2]"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Rotating High-Level Executive Marketing Storyline inside Frosted Glass Pill Card */}
        <div
          className={`mt-4 w-full max-w-[276px] rounded-2xl border px-3.5 py-2.5 backdrop-blur-xl transition-colors ${
            isDark
              ? 'border-white/18 bg-white/[0.08] shadow-[0_10px_28px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.18)]'
              : 'border-white/85 bg-white/55 shadow-[0_10px_26px_rgba(11,78,162,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${language}-${slideIdx}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <p
                className={`text-[13px] font-bold tracking-tight ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {activeSlide.headline}
              </p>
              <p
                className={`mt-1 text-[11px] leading-snug font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {activeSlide.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Middle-Lower: Sidra Tree Canopy with Hanging Privilege Gifts & Blast */}
      <div className="relative z-10 -mt-2 flex flex-col items-center">
        <SidraHangingGiftsCanopy isBlasting={isBlasting} isDark={isDark} />
      </div>

      {/* Continue Button + Transparent Qatar Foundation Logo & Procurement Attribution */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <button
          type="button"
          onClick={handleContinueClick}
          disabled={isBlasting}
          className="group relative mb-4 flex min-h-[46px] w-full max-w-[260px] items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] text-xs font-bold text-white shadow-lg shadow-[#9E1F63]/25 ring-1 ring-white/25 transition hover:brightness-105 active:scale-[0.97] disabled:opacity-90"
        >
          <span className="relative z-10">
            {isBlasting
              ? isAr
                ? 'جاري فتح الامتيازات...'
                : 'Unlocking Privileges...'
              : isAr
                ? 'متابعة'
                : 'Continue'}
          </span>
          <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
        </button>

        <div className={isDark ? 'rounded-2xl bg-white/95 px-3 py-1 shadow-xs' : ''}>
          <TransparentQfLogo className="h-10 w-auto object-contain" />
        </div>
        <p
          className={`mt-1.5 text-[10px] font-semibold tracking-tight ${
            isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
          }`}
        >
          {isAr
            ? 'بدعم من إدارة المشتريات في مؤسسة قطر'
            : 'Powered by Qatar Foundation Procurement'}
        </p>
        <p className="mt-0.5 text-[9px] text-slate-400">
          {isAr
            ? '© 2026 مؤسسة قطر. جميع الحقوق محفوظة.'
            : '© 2026 Qatar Foundation. All rights reserved.'}
        </p>
        <div
          className={`mx-auto mt-2.5 h-1 w-28 rounded-full ${
            isDark ? 'bg-white/25' : 'bg-slate-900/15'
          }`}
        />
      </motion.div>
    </div>
  );
};

export const MicrosoftLogo: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 21 21" className={className} aria-hidden="true">
    <rect x="1" y="1" width="9" height="9" fill="#F25022" rx="0.6" />
    <rect x="11" y="1" width="9" height="9" fill="#7FBA00" rx="0.6" />
    <rect x="1" y="11" width="9" height="9" fill="#00A4EF" rx="0.6" />
    <rect x="11" y="11" width="9" height="9" fill="#FFB900" rx="0.6" />
  </svg>
);

interface AnimatedLightLoginHeaderProps {
  topSlot?: React.ReactNode;
  onBack: () => void;
  theme?: 'light' | 'dark';
  language?: 'en' | 'ar';
}

/**
 * Simple top section with kinetic JOOD 3-color interlocking rings animation.
 */
export const AnimatedLightLoginHeader: React.FC<AnimatedLightLoginHeaderProps> = ({
  topSlot,
  onBack,
  theme = 'light',
  language = 'en',
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  return (
    <div
      className={`relative overflow-hidden pb-4 transition-colors duration-300 ${
        isDark ? 'text-white' : 'text-slate-900'
      }`}
    >
      {/* Subtle ambient glow */}
      <motion.div
        className={`pointer-events-none absolute -top-12 right-4 h-36 w-36 rounded-full blur-2xl ${
          isDark ? 'bg-[#F57E25]/22' : 'bg-[#F57E25]/16'
        }`}
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`pointer-events-none absolute -top-8 left-4 h-36 w-36 rounded-full blur-2xl ${
          isDark ? 'bg-[#60A5FA]/20' : 'bg-[#0B4EA2]/14'
        }`}
        animate={{ scale: [1.08, 0.95, 1.08], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {topSlot}

      {/* Minimal Glass Back Control Only */}
      <div className="relative z-10 flex items-center px-4 pt-2">
        <button
          type="button"
          onClick={onBack}
          className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md shadow-xs transition ${
            isDark
              ? 'border-white/20 bg-white/12 text-white hover:bg-white/20'
              : 'border-white/85 bg-white/65 text-[#082B6B] hover:bg-white/85'
          }`}
          aria-label={isAr ? 'العودة للبداية' : 'Back to Splash'}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4.5 w-4.5 rtl:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      {/* Simple JOOD Kinetic Interlocking Rings Animation */}
      <div className="relative z-10 mt-1 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-24 w-44 items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 180 96" className="h-full w-full overflow-visible">
            {/* Royal Blue JOOD Ring */}
            <motion.circle
              cx="60"
              cy="48"
              r="23"
              fill="none"
              stroke="#0B4EA2"
              strokeWidth="6.5"
              strokeOpacity="0.88"
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: [0, 3, 0],
                y: [0, -3, 0],
                opacity: 1,
              }}
              transition={{
                opacity: { duration: 0.45 },
                x: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              }}
            />

            {/* Magenta Plum JOOD Ring */}
            <motion.circle
              cx="90"
              cy="48"
              r="23"
              fill="none"
              stroke="#9E1F63"
              strokeWidth="6.5"
              strokeOpacity="0.86"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: [1, 1.05, 1],
                y: [0, 3, 0],
                opacity: 1,
              }}
              transition={{
                opacity: { duration: 0.45, delay: 0.1 },
                scale: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
              }}
            />

            {/* Vibrant Orange JOOD Ring */}
            <motion.circle
              cx="120"
              cy="48"
              r="23"
              fill="none"
              stroke="#F57E25"
              strokeWidth="6.5"
              strokeOpacity="0.9"
              initial={{ x: 10, opacity: 0 }}
              animate={{
                x: [0, -3, 0],
                y: [0, -3, 0],
                opacity: 1,
              }}
              transition={{
                opacity: { duration: 0.45, delay: 0.2 },
                x: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              }}
            />

            {/* Soft floating privilege dot under the right ring echoing JOOD's accent dot */}
            <motion.circle
              cx="120"
              cy="82"
              r="3.8"
              fill="#F57E25"
              animate={{ y: [0, -4, 0], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <h1
            className={`text-[22px] leading-tight font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#082B6B]'
            }`}
          >
            {isAr ? 'تسجيل الدخول إلى جود' : 'Sign in to JOOD'}
          </h1>
          <p
            className={`mt-1 text-[11px] font-medium ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {isAr ? 'برنامج جود للامتيازات · مؤسسة قطر' : 'Qatar Foundation Privilege Program'}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

interface ModernMallOfQatarBannerProps {
  onExplore: () => void;
  theme?: 'light' | 'dark';
  language?: 'en' | 'ar';
}

const MOQ_BARS = [
  { color: '#F57E25', h: 14, delay: 0 },
  { color: '#9E1F63', h: 19, delay: 0.12 },
  { color: '#0B4EA2', h: 12, delay: 0.24 },
  { color: '#7FBA00', h: 18, delay: 0.36 },
  { color: '#FBBF24', h: 15, delay: 0.48 },
  { color: '#E11D48', h: 20, delay: 0.6 },
];

/**
 * Fixed, ultra-modern animated Mall of Qatar x JOOD partnership banner styled in light or dark theme.
 */
export const ModernMallOfQatarBanner: React.FC<ModernMallOfQatarBannerProps> = ({
  onExplore,
  theme = 'light',
  language = 'en',
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  return (
    <div
      onClick={onExplore}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onExplore();
      }}
      className={`group relative mt-3.5 cursor-pointer overflow-hidden rounded-[24px] border p-4 backdrop-blur-xl transition active:scale-[0.99] ${
        isDark
          ? 'border-white/20 bg-gradient-to-br from-[#0E2452]/75 via-[#13295E]/70 to-[#231942]/75 shadow-[0_14px_32px_rgba(2,8,23,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-[#F57E25]/50'
          : 'border-white/85 bg-gradient-to-br from-white/70 via-[#F7FAFF]/60 to-[#FFF3E3]/70 shadow-[0_14px_32px_rgba(11,78,162,0.1),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[#F57E25]/45'
      }`}
    >
      {/* Subtle diagonal glass sheen sweep */}
      <motion.div
        className={`pointer-events-none absolute inset-y-0 -left-24 w-20 -skew-x-18 bg-gradient-to-r from-transparent to-transparent ${
          isDark ? 'via-white/15' : 'via-white/75'
        }`}
        animate={{ left: ['-25%', '130%'] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 3.4, ease: 'easeInOut' }}
      />

      {/* Light Splash-style dot matrix micro-accent */}
      <svg
        viewBox="0 0 70 50"
        className={`pointer-events-none absolute bottom-1 left-2 h-12 w-16 ${
          isDark ? 'opacity-20' : 'opacity-30'
        }`}
        aria-hidden="true"
      >
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle
              key={`mb-${r}-${c}`}
              cx={8 + c * 14}
              cy={8 + r * 14}
              r={1.5}
              fill={isDark ? '#60A5FA' : '#0B4EA2'}
            />
          ))
        )}
      </svg>

      {/* Top Row: Partner Tag + Animated Mall of Qatar Chromatic Bars */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold shadow-2xs ${
            isDark
              ? 'border-white/15 bg-white/10 text-white'
              : 'border-[#F57E25]/25 bg-white/90 text-[#082B6B]'
          }`}
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-[#F57E25]"
            animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {isAr ? 'لديك بطاقة جود!' : 'You have a JOOD card!'}
        </span>

        {/* Animated Mall of Qatar Colorful Architectural Ribbons */}
        <div className="flex flex-col items-end">
          <div className="flex h-5 items-end gap-[2.5px]">
            {MOQ_BARS.map((bar, idx) => (
              <motion.span
                key={idx}
                className="w-[3.5px] rounded-t-sm"
                style={{ backgroundColor: bar.color, height: bar.h }}
                animate={{ scaleY: [1, 0.65, 1] }}
                transition={{
                  duration: 2.2,
                  delay: bar.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
          <span
            className={`mt-0.5 text-[7px] font-extrabold uppercase ${
              isAr ? 'tracking-normal' : 'tracking-[0.16em]'
            } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
          >
            {isAr ? 'مول قطر' : 'MALL OF QATAR'}
          </span>
        </div>
      </div>

      {/* Main Content Split: Editorial Left + Kinetic Shopping & % Visuals Right */}
      <div className="relative z-10 mt-2.5 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`bg-gradient-to-r bg-clip-text text-[22px] leading-none font-extrabold tracking-tight text-transparent ${
                isDark
                  ? 'from-[#60A5FA] via-[#F472B6] to-[#FB923C]'
                  : 'from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]'
              }`}
            >
              100+
            </span>
            <span
              className={`text-[13px] font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#082B6B]'
              }`}
            >
              {isAr ? 'متجر' : 'Stores'}
            </span>
          </div>
          <p
            className={`mt-1 text-[10.5px] leading-snug font-medium ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {isAr
              ? 'استمتع بخصومات حصرية في جميع أنحاء مول قطر'
              : 'Enjoy exclusive discounts across Mall of Qatar'}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExplore();
            }}
            className="mt-2.5 inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#E66517] px-3.5 py-1 text-[10.5px] font-bold text-white shadow-sm shadow-[#9E1F63]/20 transition hover:brightness-105 active:scale-95"
          >
            <span>{isAr ? 'استكشف الخصومات' : 'Explore Discounts'}</span>
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
          </button>
        </div>

        {/* Right Stage: Floating Stylized Shopping Bags + Animated % Orbs */}
        <div className="relative flex h-[92px] w-[108px] shrink-0 items-center justify-center">
          {/* Soft pastel halo */}
          <div className="absolute h-20 w-20 rounded-full bg-gradient-to-tr from-[#F57E25]/20 via-[#9E1F63]/15 to-[#0B4EA2]/15 blur-md" />

          {/* Floating % Badge Top-Left */}
          <motion.div
            className="absolute top-0 left-1 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-white bg-[#F57E25] text-[10px] font-extrabold text-white shadow-sm"
            animate={{ y: [0, -5, 0], rotate: [-8, 6, -8] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            %
          </motion.div>

          {/* Floating % Badge Bottom-Right */}
          <motion.div
            className="absolute right-0 bottom-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#0B4EA2] text-[9px] font-extrabold text-white shadow-sm"
            animate={{ y: [0, 4, 0], rotate: [10, -8, 10] }}
            transition={{ duration: 3.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            %
          </motion.div>

          {/* Animated Stylized Tri-Color Shopping Bags Cluster */}
          <motion.svg
            viewBox="0 0 96 84"
            className="relative z-10 h-20 w-24 overflow-visible"
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            {/* Back Left Blue Bag */}
            <g transform="translate(8, 22) rotate(-8 16 24)">
              <path
                d="M10 10C10 3 22 3 22 10"
                fill="none"
                stroke="#0B4EA2"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect x="4" y="10" width="24" height="30" rx="5" fill="#0B4EA2" />
              <rect x="4" y="10" width="24" height="7" rx="3" fill="#1D64C2" opacity="0.55" />
            </g>

            {/* Back Right Orange Bag */}
            <g transform="translate(56, 20) rotate(9 16 24)">
              <path
                d="M10 10C10 3 22 3 22 10"
                fill="none"
                stroke="#F57E25"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect x="4" y="10" width="24" height="30" rx="5" fill="#F57E25" />
              <rect x="4" y="10" width="24" height="7" rx="3" fill="#FDBA74" opacity="0.45" />
            </g>

            {/* Center Front Magenta Premium JOOD Bag */}
            <g transform="translate(30, 14)">
              <path
                d="M11 12C11 3 25 3 25 12"
                fill="none"
                stroke="#082B6B"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <rect
                x="2"
                y="12"
                width="32"
                height="40"
                rx="6.5"
                fill="url(#joodBagGrad)"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x="18"
                y="36"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="-0.3"
              >
                JOOD
              </text>
            </g>

            <defs>
              <linearGradient id="joodBagGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9E1F63" />
                <stop offset="100%" stopColor="#F57E25" />
              </linearGradient>
            </defs>
          </motion.svg>
        </div>
      </div>
    </div>
  );
};

interface GeometricRingsProps {
  theme: 'splash' | 'home' | 'offer' | 'card';
}

export const GeometricRingsBackdrop: React.FC<GeometricRingsProps> = ({ theme }) => {
  if (theme === 'offer') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="pointer-events-none absolute top-0 left-0 h-56 w-full"
        aria-hidden="true"
      >
        <circle cx="312" cy="96" r="66" fill="none" stroke="#F37021" strokeWidth="22" />
        <circle cx="250" cy="40" r="46" fill="none" stroke="#B2A8E3" strokeWidth="18" />
        <circle cx="44" cy="176" r="48" fill="none" stroke="#9B145C" strokeWidth="18" opacity="0.85" />
      </svg>
    );
  }

  if (theme === 'card') {
    return (
      <svg
        viewBox="0 0 360 680"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="336" cy="340" r="56" fill="none" stroke="#F37021" strokeWidth="20" />
        <circle cx="24" cy="285" r="50" fill="none" stroke="#B2A8E3" strokeWidth="18" opacity="0.22" />
        <circle cx="312" cy="150" r="36" fill="none" stroke="#9B145C" strokeWidth="16" opacity="0.85" />
      </svg>
    );
  }

  if (theme === 'home') {
    return (
      <svg
        viewBox="0 0 360 200"
        className="pointer-events-none absolute top-0 left-0 h-48 w-full"
        aria-hidden="true"
      >
        <circle cx="292" cy="46" r="64" fill="none" stroke="#184DA8" strokeWidth="24" />
        <circle cx="40" cy="116" r="42" fill="none" stroke="#9B145C" strokeWidth="16" opacity="0.4" />
      </svg>
    );
  }

  // splash
  return (
    <svg
      viewBox="0 0 360 320"
      className="pointer-events-none absolute top-0 left-0 h-72 w-full"
      aria-hidden="true"
    >
      <circle cx="36" cy="128" r="68" fill="none" stroke="#9B145C" strokeWidth="24" />
      <circle cx="222" cy="70" r="78" fill="none" stroke="#B2A8E3" strokeWidth="28" />
      <circle cx="328" cy="132" r="58" fill="none" stroke="#F37021" strokeWidth="22" />
    </svg>
  );
};

interface QrCodeSvgProps {
  seed: number;
  className?: string;
}

/**
 * Deterministic 21x21 QR-style matrix SVG that updates subtly whenever the timer refreshes.
 */
export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ seed, className = 'w-36 h-36' }) => {
  const size = 21;
  const cells: boolean[][] = [];

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderValue = (r: number, c: number) => {
    const lr = r < 7 ? r : r - (size - 7);
    const lc = c < 7 ? c : c - (size - 7);
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) {
        row.push(finderValue(r, c));
      } else if (
        (r === 7 && (c < 8 || c >= size - 8)) ||
        (c === 7 && (r < 8 || r >= size - 8))
      ) {
        row.push(false);
      } else if (r === 6 || c === 6) {
        row.push((r + c) % 2 === 0);
      } else {
        const hash = ((r * 31 + c * 17 + seed * 13) ^ (r * c + seed * 7)) % 11;
        row.push(hash < 5);
      }
    }
    cells.push(row);
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label="Digital JOOD QR code">
      <rect width={size} height={size} fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#082B6B" />
          ) : null
        )
      )}
    </svg>
  );
};

interface JoodRoboMascotProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  state?: 'idle' | 'thinking' | 'happy';
  className?: string;
}

/**
 * Animated AI JOOD Robo mascot combining the interlocking 3-color JOOD rings
 * (Royal Blue #0B4EA2, Magenta Plum #9E1F63, Vibrant Orange #F57E25) into a friendly AI concierge bot.
 */
export const JoodRoboMascot: React.FC<JoodRoboMascotProps> = ({
  size = 'md',
  state = 'idle',
  className = '',
}) => {
  const isMini = size === 'xs' || size === 'sm';
  const dimClass =
    size === 'xs'
      ? 'h-6 w-6'
      : size === 'sm'
        ? 'h-9 w-9'
        : size === 'md'
          ? 'h-14 w-14'
          : 'h-20 w-20';

  const isThinking = state === 'thinking';
  const isHappy = state === 'happy';

  if (isMini) {
    return (
      <motion.svg
        viewBox="0 0 64 64"
        className={`${dimClass} shrink-0 overflow-visible select-none ${className}`}
        animate={isThinking ? { y: [0, -2, 0], rotate: [0, -4, 4, 0] } : { y: [0, -1.5, 0] }}
        transition={{
          duration: isThinking ? 1.1 : 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="joodRoboVisorMini" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#081C47" />
            <stop offset="100%" stopColor="#050F2B" />
          </linearGradient>
          <linearGradient id="joodRoboTrimMini" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="50%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
        </defs>

        {/* Antenna stem & pulsing JOOD orb */}
        <line x1="32" y1="14" x2="32" y2="6" stroke="url(#joodRoboTrimMini)" strokeWidth="3.2" strokeLinecap="round" />
        <motion.circle
          cx="32"
          cy="5.5"
          r="4.2"
          fill="#F57E25"
          animate={{ scale: isThinking ? [1, 1.35, 1] : [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: isThinking ? 0.8 : 2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Side ear pods */}
        <rect x="4" y="27" width="6" height="16" rx="3" fill="#0B4EA2" />
        <rect x="54" y="27" width="6" height="16" rx="3" fill="#F57E25" />

        {/* Rounded Robo Head Frame */}
        <rect
          x="9"
          y="14"
          width="46"
          height="40"
          rx="16"
          fill="#FFFFFF"
          stroke="url(#joodRoboTrimMini)"
          strokeWidth="3.2"
        />

        {/* Dark Visor Screen */}
        <rect x="14" y="20" width="36" height="27" rx="11" fill="url(#joodRoboVisorMini)" />

        {/* Iconic Interlocking JOOD "OO" Eyes */}
        <motion.g
          animate={
            isThinking
              ? { x: [-2.5, 2.5, -2.5], scaleY: [1, 0.85, 1] }
              : { scaleY: [1, 1, 0.12, 1, 1] }
          }
          transition={
            isThinking
              ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 3.8, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '32px 33px' }}
        >
          {/* Left Blue O */}
          <circle cx="25.5" cy="33" r="6.2" fill="none" stroke="#38BDF8" strokeWidth="3" />
          {/* Right Orange O */}
          <circle cx="38.5" cy="33" r="6.2" fill="none" stroke="#FB923C" strokeWidth="3" />
          {/* Center Magenta Interlock Spark */}
          <circle cx="32" cy="33" r="2.6" fill="#EC4899" />
        </motion.g>
      </motion.svg>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${dimClass} ${className}`}>
      {/* Soft glowing aura behind the JOOD Robo */}
      <motion.div
        className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-tr from-[#0B4EA2]/25 via-[#9E1F63]/20 to-[#F57E25]/30 blur-md"
        animate={{
          scale: isThinking ? [1, 1.24, 1] : [0.95, 1.1, 0.95],
          opacity: isThinking ? [0.65, 0.95, 0.65] : [0.45, 0.75, 0.45],
        }}
        transition={{ duration: isThinking ? 1.2 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg viewBox="0 0 120 124" className="relative z-10 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="joodRoboVisor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#082052" />
            <stop offset="100%" stopColor="#040D24" />
          </linearGradient>
          <linearGradient id="joodRoboShell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="joodRoboAccent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="50%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
        </defs>

        {/* Orbiting Tri-Color JOOD Rings */}
        <motion.g
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: isThinking ? 360 : [0, 12, 0, -12, 0] }}
          transition={
            isThinking
              ? { duration: 2.8, repeat: Infinity, ease: 'linear' }
              : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path
            d="M18 48 A44 44 0 0 1 60 16"
            fill="none"
            stroke="#0B4EA2"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          <path
            d="M78 20 A44 44 0 0 1 104 64"
            fill="none"
            stroke="#F57E25"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          <path
            d="M92 92 A44 44 0 0 1 32 96"
            fill="none"
            stroke="#9E1F63"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </motion.g>

        {/* Ground levitation shadow */}
        <motion.ellipse
          cx="60"
          cy="115"
          rx="22"
          ry="4.2"
          fill="#082B6B"
          animate={{
            rx: isThinking ? [20, 16, 20] : [22, 18, 22],
            opacity: [0.18, 0.1, 0.18],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Levitating JOOD Robo Character */}
        <motion.g
          animate={
            isThinking
              ? { y: [0, -5, 0], rotate: [-2, 2, -2] }
              : isHappy
                ? { y: [0, -6, 0], scale: [1, 1.03, 1] }
                : { y: [0, -4, 0] }
          }
          transition={{ duration: isThinking ? 1.3 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '60px 62px' }}
        >
          {/* Antenna signal ripples when thinking or happy */}
          {isThinking || isHappy ? (
            <motion.circle
              cx="60"
              cy="12"
              r="7"
              fill="none"
              stroke="#F57E25"
              strokeWidth="1.8"
              animate={{ scale: [0.8, 2.1], opacity: [0.85, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '60px 12px' }}
            />
          ) : null}

          {/* Antenna Stem + Glowing Orange Orb */}
          <line x1="60" y1="26" x2="60" y2="14" stroke="url(#joodRoboAccent)" strokeWidth="3.5" strokeLinecap="round" />
          <motion.circle
            cx="60"
            cy="12"
            r="5"
            fill="#F57E25"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 12px' }}
          />

          {/* Left & Right Waving Mini Robo Arms */}
          <motion.path
            d="M28 80 C18 76, 15 68, 20 63"
            fill="none"
            stroke="#0B4EA2"
            strokeWidth="5"
            strokeLinecap="round"
            animate={isHappy || isThinking ? { rotate: [0, -18, 0] } : { rotate: [0, -6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '28px 80px' }}
          />
          <motion.path
            d="M92 80 C102 76, 105 68, 100 63"
            fill="none"
            stroke="#F57E25"
            strokeWidth="5"
            strokeLinecap="round"
            animate={isHappy || isThinking ? { rotate: [0, 22, 0] } : { rotate: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '92px 80px' }}
          />

          {/* Compact Hovering Torso */}
          <rect
            x="40"
            y="74"
            width="40"
            height="27"
            rx="12"
            fill="url(#joodRoboShell)"
            stroke="url(#joodRoboAccent)"
            strokeWidth="2.4"
          />
          {/* Chest JOOD Tri-Color Core */}
          <circle cx="53" cy="88" r="3" fill="#0B4EA2" />
          <circle cx="60" cy="88" r="3" fill="#9E1F63" />
          <circle cx="67" cy="88" r="3" fill="#F57E25" />

          {/* Hover Thruster Flame */}
          <motion.path
            d="M52 101 L60 110 L68 101 Z"
            fill="#F57E25"
            fillOpacity="0.85"
            animate={{ scaleY: [0.8, 1.25, 0.8], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 101px' }}
          />

          {/* Ear Pods (Blue Left, Orange Right) */}
          <rect x="19" y="40" width="8" height="20" rx="4" fill="#0B4EA2" />
          <rect x="93" y="40" width="8" height="20" rx="4" fill="#F57E25" />

          {/* Capsule Head Frame */}
          <rect
            x="25"
            y="25"
            width="70"
            height="52"
            rx="22"
            fill="url(#joodRoboShell)"
            stroke="url(#joodRoboAccent)"
            strokeWidth="2.8"
          />

          {/* Deep Navy Glass Visor */}
          <rect x="32" y="32" width="56" height="37" rx="15" fill="url(#joodRoboVisor)" />

          {/* Visor subtle top glass sheen */}
          <path
            d="M40 36 H80"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Signature JOOD "OO" Interlocking Eyes */}
          <motion.g
            animate={
              isThinking
                ? { x: [-4, 4, -4], scaleY: [1, 0.9, 1] }
                : { scaleY: [1, 1, 0.1, 1, 1] }
            }
            transition={
              isThinking
                ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '60px 49px' }}
          >
            {/* Left Royal Blue Ring Eye */}
            <circle cx="50.5" cy="49" r="8.2" fill="none" stroke="#38BDF8" strokeWidth="3.8" />
            {/* Right Vibrant Orange Ring Eye */}
            <circle cx="69.5" cy="49" r="8.2" fill="none" stroke="#FB923C" strokeWidth="3.8" />
            {/* Center Magenta Interlock Node */}
            <circle cx="60" cy="49" r="3.4" fill="#EC4899" />
          </motion.g>

          {/* Subtle Expressive Smile Arc */}
          <motion.path
            d={isHappy ? 'M52 60 Q60 66 68 60' : 'M55 61 Q60 64 65 61'}
            fill="none"
            stroke="#93C5FD"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ opacity: isThinking ? [0.35, 0.85, 0.35] : 0.9 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    </div>
  );
};

