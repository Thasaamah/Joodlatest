import React, { useEffect, useId, useState } from 'react';
import { motion } from 'motion/react';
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

interface JoodCenterpieceProps {
  isExiting: boolean;
  isDark?: boolean;
}

/**
 * Kinetic JOOD Logo Centerpiece:
 * Traces and interlocks the signature Royal Blue, Magenta Plum, and Vibrant Orange
 * JOOD rings around a luminous 3-color JOOD emblem before auto-advancing.
 */
export const JoodLogoKineticCenterpiece: React.FC<JoodCenterpieceProps> = ({
  isExiting,
  isDark = false,
}) => {
  const blue = isDark ? '#60A5FA' : '#0B4EA2';
  const magenta = isDark ? '#F472B6' : '#9E1F63';
  const orange = isDark ? '#FB923C' : '#F57E25';

  return (
    <motion.div
      className="pointer-events-none relative mx-auto flex h-56 w-56 items-center justify-center select-none"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={
        isExiting
          ? { opacity: 0, scale: 1.08 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: isExiting ? 0.35 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      {/* Rotating Gradient Orbital Sweep */}
      <motion.svg
        viewBox="0 0 220 220"
        className="absolute inset-0 h-full w-full overflow-visible"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <linearGradient id="jood-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={blue} stopOpacity="0.85" />
            <stop offset="50%" stopColor={magenta} stopOpacity="0.85" />
            <stop offset="100%" stopColor={orange} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="110"
          cy="110"
          r="94"
          fill="none"
          stroke="url(#jood-orbit-grad)"
          strokeWidth="1.75"
          strokeDasharray="110 38 22 38"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* 3 Brand Color Orbital Nodes */}
        <circle cx="110" cy="16" r="4" fill={blue} />
        <circle cx="191" cy="157" r="4" fill={magenta} />
        <circle cx="29" cy="157" r="4" fill={orange} />
      </motion.svg>

      {/* Interlocking JOOD Rings Emblem */}
      <svg
        viewBox="0 0 220 140"
        className="relative z-10 h-36 w-52 overflow-visible"
      >
        {/* Left Royal Blue Ring (J/O) */}
        <motion.circle
          cx="76"
          cy="70"
          r="34"
          fill="none"
          stroke={blue}
          strokeWidth="8"
          strokeOpacity="0.86"
          initial={{ x: -28, scale: 0.72, opacity: 0 }}
          animate={{
            x: [0, 3, 0],
            y: [0, -2.5, 0],
            scale: 1,
            opacity: 0.86,
          }}
          transition={{
            opacity: { duration: 0.55, delay: 0.1 },
            scale: { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
            y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
          }}
        />

        {/* Right Vibrant Orange Ring (O/D) */}
        <motion.circle
          cx="144"
          cy="70"
          r="34"
          fill="none"
          stroke={orange}
          strokeWidth="8"
          strokeOpacity="0.88"
          initial={{ x: 28, scale: 0.72, opacity: 0 }}
          animate={{
            x: [0, -3, 0],
            y: [0, 2.5, 0],
            scale: 1,
            opacity: 0.88,
          }}
          transition={{
            opacity: { duration: 0.55, delay: 0.2 },
            scale: { duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
            y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
          }}
        />

        {/* Center Interlocking Magenta Plum Ring */}
        <motion.circle
          cx="110"
          cy="70"
          r="38"
          fill="none"
          stroke={magenta}
          strokeWidth="8.5"
          strokeOpacity="0.9"
          initial={{ pathLength: 0, scale: 0.8, opacity: 0 }}
          animate={{
            pathLength: 1,
            scale: [1, 1.045, 1],
            opacity: 0.9,
          }}
          transition={{
            pathLength: { duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.45, delay: 0.28 },
            scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
          }}
        />

        {/* Subtle Luminous Center Glow */}
        <motion.circle
          cx="110"
          cy="70"
          r="20"
          fill={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.62)'}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.95, 1.06, 0.95], opacity: 1 }}
          transition={{
            opacity: { duration: 0.5, delay: 0.35 },
            scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      </svg>
    </motion.div>
  );
};

/**
 * Full-Canvas JOOD Infinity Ribbon & Prism Constellation:
 * Sweeps the 3 JOOD brand colors edge-to-edge across the open splash stage,
 * converging into a sculpted Double-O infinity loop and central JOOD medallion.
 */
export const JoodInfinityRibbonCanvas: React.FC<JoodCenterpieceProps> = ({
  isExiting,
  isDark = false,
}) => {
  const blue = isDark ? '#60A5FA' : '#0B4EA2';
  const magenta = isDark ? '#F472B6' : '#9E1F63';
  const orange = isDark ? '#FB923C' : '#F57E25';

  const prismStars = [
    { x: 64, y: 84, color: blue, size: 12, delay: 0.45 },
    { x: 326, y: 98, color: orange, size: 14, delay: 0.65 },
    { x: 74, y: 330, color: orange, size: 13, delay: 0.55 },
    { x: 318, y: 318, color: magenta, size: 12, delay: 0.75 },
    { x: 195, y: 54, color: magenta, size: 10, delay: 0.8 },
    { x: 195, y: 368, color: blue, size: 10, delay: 0.9 },
  ];

  return (
    <motion.div
      className="pointer-events-none relative -mx-5 flex flex-1 w-[calc(100%+2.5rem)] items-center justify-center overflow-visible select-none"
      initial={{ opacity: 0 }}
      animate={
        isExiting
          ? { opacity: 0, scale: 1.07 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: isExiting ? 0.35 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      {/* Full-Stage Sweeping SVG Ribbons & Infinity Sculpture */}
      <svg
        viewBox="0 0 390 420"
        preserveAspectRatio="xMidYMid meet"
        className="h-full max-h-[430px] w-full overflow-visible"
      >
        <defs>
          <linearGradient id="jood-ribbon-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={blue} stopOpacity="0.12" />
            <stop offset="50%" stopColor={blue} stopOpacity="0.65" />
            <stop offset="100%" stopColor={magenta} stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="jood-ribbon-orange" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={orange} stopOpacity="0.12" />
            <stop offset="50%" stopColor={orange} stopOpacity="0.68" />
            <stop offset="100%" stopColor={magenta} stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="jood-infinity-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={blue} />
            <stop offset="50%" stopColor={magenta} />
            <stop offset="100%" stopColor={orange} />
          </linearGradient>
        </defs>

        {/* Expanding Concentric Canvas Ripples */}
        {[
          { r: 176, color: blue, opacity: isDark ? 0.18 : 0.11, dash: '6 8', dur: 4.2, delay: 0.1 },
          { r: 138, color: magenta, opacity: isDark ? 0.22 : 0.13, dash: undefined, dur: 3.6, delay: 0.25 },
          { r: 102, color: orange, opacity: isDark ? 0.24 : 0.16, dash: undefined, dur: 3.1, delay: 0.35 },
        ].map((ring, idx) => (
          <motion.circle
            key={idx}
            cx="195"
            cy="210"
            r={ring.r}
            fill="none"
            stroke={ring.color}
            strokeWidth="1.4"
            strokeDasharray={ring.dash}
            initial={{ scale: 0.68, opacity: 0 }}
            animate={{
              scale: [0.95, 1.04, 0.95],
              opacity: [ring.opacity * 0.6, ring.opacity, ring.opacity * 0.6],
            }}
            transition={{
              duration: ring.dur,
              delay: ring.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Sweeping Edge-to-Edge Royal Blue Wave */}
        <motion.path
          d="M -18 58 C 72 34, 128 134, 195 210 C 262 286, 318 386, 408 362"
          fill="none"
          stroke="url(#jood-ribbon-blue)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M -12 88 C 82 68, 134 148, 195 210 C 256 272, 308 352, 402 332"
          fill="none"
          stroke={blue}
          strokeWidth="1.2"
          strokeOpacity={isDark ? 0.35 : 0.22}
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Sweeping Edge-to-Edge Vibrant Orange Wave */}
        <motion.path
          d="M -18 362 C 72 386, 128 286, 195 210 C 262 134, 318 34, 408 58"
          fill="none"
          stroke="url(#jood-ribbon-orange)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M -12 332 C 82 352, 134 272, 195 210 C 256 148, 308 68, 402 88"
          fill="none"
          stroke={orange}
          strokeWidth="1.2"
          strokeOpacity={isDark ? 0.35 : 0.22}
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Grand Central JOOD Double-O Infinity Sculpture (∞) */}
        <motion.path
          d="M 195 210 C 145 130, 56 138, 56 210 C 56 282, 145 290, 195 210 C 245 130, 334 138, 334 210 C 334 282, 245 290, 195 210 Z"
          fill="none"
          stroke="url(#jood-infinity-grad)"
          strokeWidth="10"
          strokeOpacity={isDark ? 0.85 : 0.78}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: isDark ? 0.85 : 0.78 }}
          transition={{ duration: 1.15, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Interlocking Accent Halo O-Rings Reinforcing the JOOD Double-O */}
        <motion.circle
          cx="128"
          cy="210"
          r="56"
          fill="none"
          stroke={blue}
          strokeWidth="4.5"
          strokeOpacity={isDark ? 0.48 : 0.38}
          initial={{ scale: 0.7, opacity: 0, x: -16 }}
          animate={{ scale: [1, 1.03, 1], opacity: isDark ? 0.48 : 0.38, x: 0 }}
          transition={{
            opacity: { duration: 0.6, delay: 0.35 },
            x: { duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
        <motion.circle
          cx="262"
          cy="210"
          r="56"
          fill="none"
          stroke={orange}
          strokeWidth="4.5"
          strokeOpacity={isDark ? 0.5 : 0.4}
          initial={{ scale: 0.7, opacity: 0, x: 16 }}
          animate={{ scale: [1, 1.03, 1], opacity: isDark ? 0.5 : 0.4, x: 0 }}
          transition={{
            opacity: { duration: 0.6, delay: 0.4 },
            x: { duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.35 },
          }}
        />

        {/* Luminous Floating 4-Point Prism Stars Across the Open Canvas */}
        {prismStars.map((star, i) => {
          const half = star.size / 2;
          return (
            <g key={i} transform={`translate(${star.x}, ${star.y})`}>
              <motion.g
                style={{ transformOrigin: '0px 0px' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0.75, 1.18, 0.75],
                  opacity: [0.35, 0.92, 0.35],
                  rotate: [0, 12, 0],
                }}
                transition={{
                  duration: 2.4,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d={`M 0 ${-half} Q 0 0 ${half} 0 Q 0 0 0 ${half} Q 0 0 ${-half} 0 Q 0 0 0 ${-half} Z`}
                  fill={star.color}
                />
              </motion.g>
            </g>
          );
        })}
        {/* Blooming 8-Point Qatari Sidra Rosette Core at the Infinity Intersection */}
        <g transform="translate(195, 210)">
          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            initial={{ scale: 0, rotate: -25, opacity: 0 }}
            animate={{ scale: [0.92, 1.06, 0.92], rotate: [0, 45, 90], opacity: 1 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.4 },
              scale: { duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
            }}
          >
            <circle
              cx="0"
              cy="0"
              r="22"
              fill={isDark ? 'rgba(15, 23, 42, 0.55)' : 'rgba(255, 255, 255, 0.72)'}
              stroke={magenta}
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              rx="2"
              fill="none"
              stroke="url(#jood-infinity-grad)"
              strokeWidth="1.8"
            />
            <rect
              x="-10"
              y="-10"
              width="20"
              height="20"
              rx="2"
              transform="rotate(45)"
              fill="none"
              stroke="url(#jood-infinity-grad)"
              strokeWidth="1.8"
            />
            <circle cx="0" cy="0" r="3.5" fill={orange} />
          </motion.g>
        </g>
      </svg>
    </motion.div>
  );
};

/**
 * JOOD-Branded Architectural Background Animation:
 * Combines a Qatari 8-point geometric tessellation with a diagonal 3-color JOOD light sweep,
 * subtle expanding Double-O brand echoes, and drifting tri-color silk aurora halos.
 */
const JoodBrandedSplashBackdrop: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const blue = isDark ? '#60A5FA' : '#0B4EA2';
  const magenta = isDark ? '#F472B6' : '#9E1F63';
  const orange = isDark ? '#FB923C' : '#F57E25';
  const sidraGreen = isDark ? '#34D399' : '#0E4D3A';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* 1. Drifting Tri-Color JOOD Silk Aurora Waves */}
      <motion.div
        className="absolute -top-16 -left-16 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: isDark ? 'rgba(11,78,162,0.24)' : 'rgba(11,78,162,0.16)' }}
        animate={{ x: [0, 26, 0], y: [0, 18, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-16 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: isDark ? 'rgba(245,126,37,0.2)' : 'rgba(245,126,37,0.16)' }}
        animate={{ x: [0, -24, 0], y: [0, -20, 0], scale: [1.05, 0.94, 1.05] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />
      <motion.div
        className="absolute -bottom-16 left-1/4 h-60 w-60 rounded-full blur-3xl"
        style={{ backgroundColor: isDark ? 'rgba(158,31,99,0.22)' : 'rgba(158,31,99,0.14)' }}
        animate={{ x: [0, 18, 0], y: [0, -22, 0], scale: [0.96, 1.1, 0.96] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      {/* 2. Subtle Qatari Geometric 8-Point Lattice Pattern */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id="jood-qf-lattice"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            {/* 8-point rosette star outline */}
            <rect
              x="18"
              y="18"
              width="20"
              height="20"
              fill="none"
              stroke={sidraGreen}
              strokeWidth="0.65"
              strokeOpacity={isDark ? '0.14' : '0.09'}
            />
            <rect
              x="18"
              y="18"
              width="20"
              height="20"
              transform="rotate(45 28 28)"
              fill="none"
              stroke={blue}
              strokeWidth="0.65"
              strokeOpacity={isDark ? '0.14' : '0.09'}
            />
            <circle
              cx="28"
              cy="28"
              r="3"
              fill="none"
              stroke={orange}
              strokeWidth="0.65"
              strokeOpacity={isDark ? '0.16' : '0.11'}
            />
          </pattern>

          <radialGradient id="jood-lattice-vignette" cx="50%" cy="50%" r="72%">
            <stop offset="25%" stopColor="white" stopOpacity="0.35" />
            <stop offset="75%" stopColor="white" stopOpacity="0.95" />
            <stop offset="100%" stopColor="white" stopOpacity="0.1" />
          </radialGradient>

          <mask id="jood-lattice-mask">
            <rect width="100%" height="100%" fill="url(#jood-lattice-vignette)" />
          </mask>
        </defs>

        <motion.rect
          width="100%"
          height="100%"
          fill="url(#jood-qf-lattice)"
          mask="url(#jood-lattice-mask)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* 3. Diagonal JOOD Tri-Color Silk Light Sweep */}
      <motion.div
        className="absolute -inset-y-24 -left-1/2 w-[160%] -rotate-24"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(11,78,162,0.08) 28%, rgba(158,31,99,0.10) 50%, rgba(245,126,37,0.09) 72%, transparent 100%)',
        }}
        initial={{ x: '-45%', opacity: 0 }}
        animate={{ x: ['-45%', '45%'], opacity: [0, 0.95, 0] }}
        transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* 4. Subtle Expanding Double-O Architectural Water Ripples */}
      <svg
        viewBox="0 0 390 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {[0, 1].map((idx) => (
          <motion.g
            key={idx}
            style={{ transformOrigin: '195px 400px' }}
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{
              scale: [0.78, 1.48],
              opacity: [0, isDark ? 0.16 : 0.11, 0],
            }}
            transition={{
              duration: 3.1,
              delay: idx * 1.15,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            <circle
              cx="148"
              cy="400"
              r="96"
              fill="none"
              stroke={blue}
              strokeWidth="1.2"
            />
            <circle
              cx="242"
              cy="400"
              r="96"
              fill="none"
              stroke={orange}
              strokeWidth="1.2"
            />
            <circle
              cx="195"
              cy="400"
              r="102"
              fill="none"
              stroke={magenta}
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
};

interface LightSplashContentProps {
  onEnter: () => void;
  replayKey: number;
  theme?: 'light' | 'dark';
  language?: 'en' | 'ar';
  autoLoginHint?: string | null;
}

export const AnimatedLightSplashContent: React.FC<LightSplashContentProps> = ({
  onEnter,
  replayKey,
  theme = 'light',
  language = 'en',
  autoLoginHint = null,
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const onEnterRef = React.useRef(onEnter);
  onEnterRef.current = onEnter;

  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  useEffect(() => {
    setIsExiting(false);
    const fadeTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 2650);
    const navTimer = window.setTimeout(() => {
      onEnterRef.current();
    }, 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(navTimer);
    };
  }, [replayKey]);

  return (
    <motion.div
      key={replayKey}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-1 flex-col justify-between overflow-hidden px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      {/* JOOD-Branded Geometric Lattice, Silk Light Sweep & Double-O Ripple Backdrop */}
      <JoodBrandedSplashBackdrop isDark={isDark} />

      {/* Top-Left Co-Branded Lockup: Larger Qatar Foundation Logo + JOOD Logo */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-start gap-3 pt-2"
        dir="ltr"
      >
        <div
          className={`shrink-0 ${
            isDark ? 'rounded-xl bg-white/95 px-2.5 py-1 shadow-xs' : ''
          }`}
        >
          <TransparentQfLogo className="h-14 w-auto object-contain" />
        </div>

        <span
          aria-hidden="true"
          className={`h-11 w-px shrink-0 ${isDark ? 'bg-white/20' : 'bg-slate-300/80'}`}
        />

        <div className="flex shrink-0 flex-col items-start select-none" aria-label="JOOD">
          <span className="text-[36px] leading-none font-extrabold tracking-[-0.04em]">
            <span className={isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}>J</span>
            <span
              className={`-ml-1 inline-block ${
                isDark ? 'text-[#F472B6]' : 'text-[#9E1F63] mix-blend-multiply'
              }`}
            >
              O
            </span>
            <span
              className={`-ml-1.5 inline-block ${
                isDark ? 'text-[#FB923C]' : 'text-[#F57E25] mix-blend-multiply'
              }`}
            >
              O
            </span>
            <span className={`-ml-1 ${isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}`}>D</span>
          </span>

          <p
            className={`mt-1 text-[8.5px] font-bold whitespace-nowrap uppercase ${
              isAr ? 'tracking-normal' : 'tracking-[0.2em]'
            } ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
          >
            {isAr ? 'برنامج جود للامتيازات' : 'JOOD PRIVILEGE PROGRAM'}
          </p>

          <div
            className={`mt-1.5 h-[3px] w-20 overflow-hidden rounded-full ${
              isDark ? 'bg-white/15' : 'bg-slate-200/80'
            }`}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#F57E25] via-[#9E1F63] to-[#0B4EA2]"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </motion.header>

      {/* Center Focal Visual: Full-Canvas JOOD Infinity Ribbons & Prism Constellation */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <JoodInfinityRibbonCanvas isExiting={isExiting} isDark={isDark} />
      </div>

      {/* Bottom Auto-Advance Progress & Quiet Procurement Attribution (No Continue Button) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {autoLoginHint ? (
          <p
            className={`mb-2 text-[10px] font-semibold tracking-tight ${
              isDark ? 'text-sky-200' : 'text-[#0B4EA2]'
            }`}
          >
            {autoLoginHint}
          </p>
        ) : null}

        <div
          className={`mb-4 h-[3px] w-36 overflow-hidden rounded-full ${
            isDark ? 'bg-white/15' : 'bg-slate-200/85'
          }`}
          role="progressbar"
          aria-label={isAr ? 'جاري التحميل' : 'Loading'}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#0B4EA2] via-[#9E1F63] to-[#F57E25]"
            initial={{ scaleX: 0, originX: isAr ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.85, ease: 'easeInOut' }}
          />
        </div>

        <p
          className={`text-[10px] font-semibold tracking-tight ${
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
      </motion.div>
    </motion.div>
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
  title?: string;
  subtitle?: string;
}

/**
 * Simple top section with kinetic JOOD 3-color interlocking rings animation.
 */
export const AnimatedLightLoginHeader: React.FC<AnimatedLightLoginHeaderProps> = ({
  topSlot,
  onBack,
  theme = 'light',
  language = 'en',
  title,
  subtitle,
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
            {title ?? (isAr ? 'تسجيل الدخول إلى جود' : 'Sign in to JOOD')}
          </h1>
          <p
            className={`mt-1 text-[11px] font-medium ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {subtitle ??
              (isAr ? 'برنامج جود للامتيازات · مؤسسة قطر' : 'Qatar Foundation Privilege Program')}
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

interface JoodRoboMascotProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  state?: 'idle' | 'thinking' | 'happy';
  className?: string;
}

/**
 * Animated Female AI JOOD Concierge Mascot combining a graceful Qatari-inspired flowing shayla,
 * luminous Sidra forehead gem, expressive lashed eyes with JOOD's interlocking 3-color rings
 * (Royal Blue #0B4EA2, Magenta Plum #9E1F63, Vibrant Orange #F57E25), and warm AI aura.
 */
export const JoodRoboMascot: React.FC<JoodRoboMascotProps> = ({
  size = 'md',
  state = 'idle',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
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
        animate={isThinking ? { y: [0, -2, 0], rotate: [0, -3, 3, 0] } : { y: [0, -1.5, 0] }}
        transition={{
          duration: isThinking ? 1.15 : 2.9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`joodFemaleShaylaMini-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="52%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
          <linearGradient id={`joodFemaleDrapeMini-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#E66517" />
          </linearGradient>
          <linearGradient id={`joodFemaleVisorMini-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#091E4E" />
            <stop offset="100%" stopColor="#040D26" />
          </linearGradient>
        </defs>

        {/* Subtle Floating Sidra Sparkle beside AI JOOD */}
        <motion.path
          d="M54 9 L55.4 12.6 L59 14 L55.4 15.4 L54 19 L52.6 15.4 L49 14 L52.6 12.6 Z"
          fill="#F57E25"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: isThinking ? 0.9 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '54px 14px' }}
        />

        {/* Graceful Sculpted Flowing Shayla Silhouette */}
        <path
          d="M32 6 C17 6 10 17.5 10 31.5 C10 43.5 15 54 22.5 58 Q32 61 41.5 58 C49 54 54 43.5 54 31.5 C54 17.5 47 6 32 6 Z"
          fill={`url(#joodFemaleShaylaMini-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />

        {/* Silk Shayla Drape Sweep & Satin Sheen */}
        <path
          d="M12.5 39 C16 50 23.5 56.5 32 58 C40.5 56.5 48 50 51.5 39 C47 46 40 50.5 32 50.5 C24 50.5 17 46 12.5 39 Z"
          fill={`url(#joodFemaleDrapeMini-${uid})`}
          fillOpacity="0.9"
        />
        <path
          d="M18.5 13.5 Q32 8.5 45.5 13.5"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Luminous Pearl Ear-Comms */}
        <circle cx="11.5" cy="32.5" r="3.4" fill="#FFFFFF" stroke="#0B4EA2" strokeWidth="1.6" />
        <circle cx="52.5" cy="32.5" r="3.4" fill="#FFFFFF" stroke="#F57E25" strokeWidth="1.6" />

        {/* Deep Glass Face Window */}
        <path
          d="M17 29.5 C17 20.5 23.5 16 32 16 C40.5 16 47 20.5 47 29.5 C47 40 40.5 47.5 32 47.5 C23.5 47.5 17 40 17 29.5 Z"
          fill={`url(#joodFemaleVisorMini-${uid})`}
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1.4"
        />

        {/* Luminous Crown Sidra Jewel */}
        <motion.path
          d="M32 9.5 L33.6 13.4 L37.5 15 L33.6 16.6 L32 20.5 L30.4 16.6 L26.5 15 L30.4 13.4 Z"
          fill="#FFFFFF"
          stroke="#F57E25"
          strokeWidth="1.1"
          animate={{ scale: isThinking ? [1, 1.28, 1] : [1, 1.12, 1] }}
          transition={{ duration: isThinking ? 0.85 : 2.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 15px' }}
        />

        {/* Feminine Lashed Eyes + JOOD Interlocking "OO" Irises */}
        <motion.g
          animate={
            isThinking
              ? { x: [-2, 2, -2], scaleY: [1, 0.88, 1] }
              : { scaleY: [1, 1, 0.12, 1, 1] }
          }
          transition={
            isThinking
              ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 3.8, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '32px 31.5px' }}
        >
          {/* Left Curved Eyelash & Wing */}
          <path
            d="M19.8 28 C21.8 24.8 26.8 24.5 29.2 27.2 M19.8 28 L17.8 25.4"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Right Curved Eyelash & Wing */}
          <path
            d="M44.2 28 C42.2 24.8 37.2 24.5 34.8 27.2 M44.2 28 L46.2 25.4"
            fill="none"
            stroke="#FFEDD5"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* Left Royal/Sky Ring Iris */}
          <circle cx="25.5" cy="31.8" r="5" fill="none" stroke="#38BDF8" strokeWidth="2.6" />
          <circle cx="24.2" cy="30.4" r="1.2" fill="#FFFFFF" />

          {/* Right Orange Ring Iris */}
          <circle cx="38.5" cy="31.8" r="5" fill="none" stroke="#FB923C" strokeWidth="2.6" />
          <circle cx="37.2" cy="30.4" r="1.2" fill="#FFFFFF" />

          {/* Center Magenta Interlock Gem */}
          <circle cx="32" cy="31.8" r="2.2" fill="#EC4899" />
        </motion.g>

        {/* Soft Rosy Blush & Warm Feminine Smile */}
        <circle cx="21.5" cy="37.8" r="2" fill="#EC4899" fillOpacity="0.45" />
        <circle cx="42.5" cy="37.8" r="2" fill="#EC4899" fillOpacity="0.45" />
        <path
          d={isHappy ? 'M27 39.5 Q32 43.8 37 39.5' : 'M28.2 39.8 Q32 42.6 35.8 39.8'}
          fill="none"
          stroke="#F9A8D4"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </motion.svg>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${dimClass} ${className}`}>
      {/* Soft glowing aura behind Female AI JOOD */}
      <motion.div
        className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-tr from-[#0B4EA2]/25 via-[#9E1F63]/24 to-[#F57E25]/30 blur-md"
        animate={{
          scale: isThinking ? [1, 1.22, 1] : [0.95, 1.1, 0.95],
          opacity: isThinking ? [0.65, 0.95, 0.65] : [0.45, 0.78, 0.45],
        }}
        transition={{ duration: isThinking ? 1.2 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg viewBox="0 0 120 124" className="relative z-10 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`joodFemaleVisor-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A2259" />
            <stop offset="100%" stopColor="#040D26" />
          </linearGradient>
          <linearGradient id={`joodFemaleShayla-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="50%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
          <linearGradient id={`joodFemaleDrape-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#FCE7F3" />
          </linearGradient>
          <linearGradient id={`joodFemaleCape-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E387E" />
            <stop offset="55%" stopColor="#7C1850" />
            <stop offset="100%" stopColor="#C8530E" />
          </linearGradient>
        </defs>

        {/* Orbiting Tri-Color JOOD Halo Rings & Sidra Sparkles */}
        <motion.g
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: isThinking ? 360 : [0, 10, 0, -10, 0] }}
          transition={
            isThinking
              ? { duration: 2.8, repeat: Infinity, ease: 'linear' }
              : { duration: 7.2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path
            d="M16 48 A46 46 0 0 1 60 14"
            fill="none"
            stroke="#0B4EA2"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M78 18 A46 46 0 0 1 106 64"
            fill="none"
            stroke="#F57E25"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
          <path
            d="M92 94 A46 46 0 0 1 30 98"
            fill="none"
            stroke="#9E1F63"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          {/* Tiny Orbiting 4-Point Sidra Sparkle */}
          <path
            d="M101 26 L102.6 29.8 L106.5 31.4 L102.6 33 L101 36.8 L99.4 33 L95.5 31.4 L99.4 29.8 Z"
            fill="#F57E25"
          />
          <path
            d="M19 82 L20.2 85 L23.2 86.2 L20.2 87.4 L19 90.4 L17.8 87.4 L14.8 86.2 L17.8 85 Z"
            fill="#EC4899"
          />
        </motion.g>

        {/* Soft Levitation Ground Shadow */}
        <motion.ellipse
          cx="60"
          cy="115"
          rx="23"
          ry="4"
          fill="#082B6B"
          animate={{
            rx: isThinking ? [20, 16, 20] : [23, 19, 23],
            opacity: [0.16, 0.08, 0.16],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Levitating Female AI JOOD Concierge */}
        <motion.g
          animate={
            isThinking
              ? { y: [0, -4.5, 0], rotate: [-1.5, 1.5, -1.5] }
              : isHappy
                ? { y: [0, -5.5, 0], scale: [1, 1.03, 1] }
                : { y: [0, -3.5, 0] }
          }
          transition={{ duration: isThinking ? 1.3 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '60px 62px' }}
        >
          {/* Crown Signal Ripple when Thinking or Happy */}
          {isThinking || isHappy ? (
            <motion.circle
              cx="60"
              cy="22"
              r="7.5"
              fill="none"
              stroke="#F57E25"
              strokeWidth="1.8"
              animate={{ scale: [0.85, 2.2], opacity: [0.85, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '60px 22px' }}
            />
          ) : null}

          {/* Graceful Tailored Draped Shoulders & Cape */}
          <path
            d="M35 76 C26 83 25 96 32 103 Q60 111 88 103 C95 96 94 83 85 76 Z"
            fill={`url(#joodFemaleCape-${uid})`}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M38 78 Q60 92 82 78"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Signature JOOD Brooch Emblem on Collar */}
          <circle cx="54.8" cy="92.5" r="4.1" fill="none" stroke="#38BDF8" strokeWidth="2.1" />
          <circle cx="65.2" cy="92.5" r="4.1" fill="none" stroke="#FB923C" strokeWidth="2.1" />
          <circle cx="60" cy="92.5" r="1.9" fill="#EC4899" />

          {/* Welcoming Left & Right Curved Hands */}
          <motion.path
            d="M30 84 C20 82, 16 74, 21 69"
            fill="none"
            stroke="#0B4EA2"
            strokeWidth="4.4"
            strokeLinecap="round"
            animate={isHappy || isThinking ? { rotate: [0, -14, 0] } : { rotate: [0, -5, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '30px 84px' }}
          />
          <motion.path
            d="M90 84 C100 82, 104 73, 98 67"
            fill="none"
            stroke="#F57E25"
            strokeWidth="4.4"
            strokeLinecap="round"
            animate={isHappy || isThinking ? { rotate: [0, 18, 0] } : { rotate: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '90px 84px' }}
          />
          {/* Floating Luminous Orb by Right Hand */}
          <motion.circle
            cx="98"
            cy="61"
            r="3.2"
            fill="#F57E25"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            animate={{ y: [0, -3, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Outer Sculpted Flowing Silk Shayla Hood */}
          <path
            d="M60 15 C36 15 24 29 24 49 C24 65.5 31.5 78 44 82.5 L76 82.5 C88.5 78 96 65.5 96 49 C96 29 84 15 60 15 Z"
            fill={`url(#joodFemaleDrape-${uid})`}
            stroke={`url(#joodFemaleShayla-${uid})`}
            strokeWidth="3"
          />

          {/* Flowing Tri-Color Silk Shayla Wrap */}
          <path
            d="M25.5 53 C31 70 43.5 81 60 82.5 C76.5 81 89 70 94.5 53 C89 63.5 76 70 60 70 C44 70 31 63.5 25.5 53 Z"
            fill={`url(#joodFemaleShayla-${uid})`}
            fillOpacity="0.92"
          />
          <path
            d="M39 23 Q60 16.5 81 23"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Pearl Ear-Comms */}
          <circle cx="24" cy="49" r="5" fill="#FFFFFF" stroke="#0B4EA2" strokeWidth="2.2" />
          <circle cx="96" cy="49" r="5" fill="#FFFFFF" stroke="#F57E25" strokeWidth="2.2" />

          {/* Deep Midnight Sapphire Face Window */}
          <path
            d="M34 45 C34 32 45 27 60 27 C75 27 86 32 86 45 C86 62.5 75 73.5 60 73.5 C45 73.5 34 62.5 34 45 Z"
            fill={`url(#joodFemaleVisor-${uid})`}
            stroke={`url(#joodFemaleShayla-${uid})`}
            strokeWidth="1.8"
          />

          {/* Subtle Glass Sheen */}
          <path
            d="M44 32.5 Q60 29 76 32.5"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Luminous Crown Sidra Forehead Jewel */}
          <motion.path
            d="M60 16 L62.2 21.4 L67.6 23.6 L62.2 25.8 L60 31.2 L57.8 25.8 L52.4 23.6 L57.8 21.4 Z"
            fill="#FFFFFF"
            stroke="#F57E25"
            strokeWidth="1.4"
            animate={{ scale: isThinking ? [1, 1.25, 1] : [1, 1.12, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 23.6px' }}
          />

          {/* Feminine Lashed Eyes + Signature JOOD Interlocking "OO" Irises */}
          <motion.g
            animate={
              isThinking
                ? { x: [-3.5, 3.5, -3.5], scaleY: [1, 0.9, 1] }
                : { scaleY: [1, 1, 0.1, 1, 1] }
            }
            transition={
              isThinking
                ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '60px 49px' }}
          >
            {/* Left Curved Eyelash & Wing */}
            <path
              d="M40.5 43.2 C43.8 38.2 51.8 37.8 55.6 42 M40.5 43.2 L37.2 39.2"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Right Curved Eyelash & Wing */}
            <path
              d="M79.5 43.2 C76.2 38.2 68.2 37.8 64.4 42 M79.5 43.2 L82.8 39.2"
              fill="none"
              stroke="#FFEDD5"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Left Royal Blue Ring Eye + Sparkle */}
            <circle cx="50.5" cy="49.5" r="7.4" fill="none" stroke="#38BDF8" strokeWidth="3.4" />
            <circle cx="48.5" cy="47.4" r="1.7" fill="#FFFFFF" />

            {/* Right Vibrant Orange Ring Eye + Sparkle */}
            <circle cx="69.5" cy="49.5" r="7.4" fill="none" stroke="#FB923C" strokeWidth="3.4" />
            <circle cx="67.5" cy="47.4" r="1.7" fill="#FFFFFF" />

            {/* Center Magenta Interlock Node */}
            <circle cx="60" cy="49.5" r="3" fill="#EC4899" />
          </motion.g>

          {/* Soft Rosy Cheeks */}
          <ellipse cx="43.5" cy="58.5" rx="3.4" ry="2" fill="#EC4899" fillOpacity="0.4" />
          <ellipse cx="76.5" cy="58.5" rx="3.4" ry="2" fill="#EC4899" fillOpacity="0.4" />

          {/* Warm Feminine Smile */}
          <motion.path
            d={isHappy ? 'M52 60.5 Q60 67 68 60.5' : 'M54 61 Q60 65.2 66 61'}
            fill="none"
            stroke="#F9A8D4"
            strokeWidth="2.3"
            strokeLinecap="round"
            animate={{ opacity: isThinking ? [0.45, 0.9, 0.45] : 0.95 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    </div>
  );
};

