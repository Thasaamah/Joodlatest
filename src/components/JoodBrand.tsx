import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';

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

/**
 * Extracts only the official Qatar Foundation Sidra tree emblem (cropping out the text)
 * with transparent background, preserving its official QF forest-green color by default.
 */
export const SidraTreeIcon: React.FC<{
  className?: string;
  tone?: 'original' | 'gold';
}> = ({ className = '', tone = 'original' }) => {
  const [treeSrc, setTreeSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/aistudio/download__5__0a6ea649.jpg';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = w;
        srcCanvas.height = h;
        const srcCtx = srcCanvas.getContext('2d');
        if (!srcCtx) return;
        srcCtx.drawImage(img, 0, 0);
        const srcData = srcCtx.getImageData(0, 0, w, h).data;

        const rowHasInk = (y: number) => {
          const rowOffset = y * w * 4;
          for (let x = 0; x < w; x++) {
            const idx = rowOffset + x * 4;
            if (Math.min(srcData[idx], srcData[idx + 1], srcData[idx + 2]) < 215) {
              return true;
            }
          }
          return false;
        };

        let treeTop = 0;
        while (treeTop < h && !rowHasInk(treeTop)) treeTop++;
        if (treeTop >= h) return;

        let treeBottom = Math.floor(h * 0.54);
        let blankStreak = 0;
        const scanStart = Math.min(h - 1, Math.max(treeTop + Math.floor(h * 0.18), Math.floor(h * 0.34)));
        for (let y = scanStart; y < Math.floor(h * 0.72); y++) {
          if (!rowHasInk(y)) {
            blankStreak++;
            if (blankStreak >= 4) {
              treeBottom = y - blankStreak + 1;
              break;
            }
          } else {
            blankStreak = 0;
          }
        }

        let minX = w;
        let maxX = 0;
        for (let y = treeTop; y < treeBottom; y++) {
          const rowOffset = y * w * 4;
          for (let x = 0; x < w; x++) {
            const idx = rowOffset + x * 4;
            if (Math.min(srcData[idx], srcData[idx + 1], srcData[idx + 2]) < 225) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
            }
          }
        }

        const cropX = Math.max(0, minX - 2);
        const cropY = Math.max(0, treeTop - 2);
        const cropW = Math.max(1, Math.min(w - cropX, maxX - minX + 5));
        const cropH = Math.max(1, Math.min(h - cropY, treeBottom - treeTop + 4));

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) return;

        const outImg = outCtx.createImageData(cropW, cropH);
        const outData = outImg.data;

        for (let y = 0; y < cropH; y++) {
          for (let x = 0; x < cropW; x++) {
            const sIdx = ((cropY + y) * w + (cropX + x)) * 4;
            const dIdx = (y * cropW + x) * 4;
            const sr = srcData[sIdx];
            const sg = srcData[sIdx + 1];
            const sb = srcData[sIdx + 2];
            const minCh = Math.min(sr, sg, sb);

            let alpha = 0;
            if (minCh <= 185) {
              alpha = 255;
            } else if (minCh < 236) {
              alpha = Math.round(((236 - minCh) / (236 - 185)) * 255);
            }

            if (alpha > 0) {
              if (tone === 'gold') {
                const t = (x / cropW) * 0.55 + (y / cropH) * 0.45;
                outData[dIdx] = t < 0.5 ? Math.round(255 - (255 - 230) * (t * 2)) : Math.round(230 - (230 - 186) * ((t - 0.5) * 2));
                outData[dIdx + 1] = t < 0.5 ? Math.round(240 - (240 - 191) * (t * 2)) : Math.round(191 - (191 - 137) * ((t - 0.5) * 2));
                outData[dIdx + 2] = t < 0.5 ? Math.round(192 - (192 - 114) * (t * 2)) : Math.round(114 - (114 - 48) * ((t - 0.5) * 2));
              } else {
                outData[dIdx] = sr;
                outData[dIdx + 1] = sg;
                outData[dIdx + 2] = sb;
              }
              outData[dIdx + 3] = alpha;
            }
          }
        }

        outCtx.putImageData(outImg, 0, 0);
        const dataUrl = outCanvas.toDataURL('image/png');
        if (active) setTreeSrc(dataUrl);
      } catch {
        // Keep fallback SVG
      }
    };
    return () => {
      active = false;
    };
  }, [tone]);

  if (!treeSrc) {
    return (
      <svg viewBox="0 0 64 42" className={className} aria-hidden="true">
        <path
          d="M16 24c-6 0-10-4-10-9s5-9 11-9c2-3 7-5 13-5s11 2 14 5c6 0 12 4 12 9s-5 9-12 9c-3 3-9 4-14 4s-11-1-14-4z"
          fill={tone === 'gold' ? '#E6BF72' : '#0E4D3A'}
        />
        <path
          d="M26 26l3 10M33 25l-1 11M39 26l-4 10"
          stroke={tone === 'gold' ? '#E6BF72' : '#0E4D3A'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M12 37h40"
          stroke={tone === 'gold' ? '#E6BF72' : '#0E4D3A'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={treeSrc}
      alt="Qatar Foundation Sidra Tree"
      className={className}
      referrerPolicy="no-referrer"
    />
  );
};

interface JoodCenterpieceProps {
  isExiting: boolean;
  isDark?: boolean;
  language?: 'en' | 'ar';
}

/**
 * Synthesizes a light, airy ambient studio music progression over Web Audio API
 * (no spoken voiceover) paced to accompany the 5-second glass reveal and icon blast.
 */
const triggerSplashMusic = async (
  audioCtxRef: React.MutableRefObject<AudioContext | null>,
  masterGainRef: React.MutableRefObject<GainNode | null>,
  muted: boolean
): Promise<boolean> => {
  if (muted || typeof window === 'undefined') return false;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (ctx.state !== 'running') {
      return false;
    }

    const now = ctx.currentTime;
    if (masterGainRef.current) {
      try {
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.04);
      } catch {
        // ignore
      }
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.exponentialRampToValueAtTime(1.0, now + 0.08);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Gentle light ambient chime + warm pad progression (~4.65s)
    const notes: Array<{
      freq: number;
      t: number;
      dur: number;
      gain: number;
      attack?: number;
      warm?: boolean;
    }> = [
      // Soft ambient pad bed
      { freq: 261.63, t: 0.02, dur: 2.3, gain: 0.024, attack: 0.35, warm: true }, // C4
      { freq: 392.0, t: 0.1, dur: 2.4, gain: 0.02, attack: 0.35, warm: true },   // G4
      { freq: 293.66, t: 2.2, dur: 2.35, gain: 0.022, attack: 0.4, warm: true }, // D4
      { freq: 440.0, t: 2.3, dur: 2.25, gain: 0.018, attack: 0.4, warm: true },  // A4

      // Light opening celesta arpeggio (0.05s - 0.9s)
      { freq: 523.25, t: 0.06, dur: 0.75, gain: 0.042 },  // C5
      { freq: 659.25, t: 0.24, dur: 0.78, gain: 0.042 },  // E5
      { freq: 783.99, t: 0.42, dur: 0.85, gain: 0.045 },  // G5
      { freq: 987.77, t: 0.62, dur: 0.9, gain: 0.038 },   // B5
      { freq: 1174.66, t: 0.82, dur: 1.0, gain: 0.034 },  // D6

      // Radiant brand lock-in chord (1.02s)
      { freq: 523.25, t: 1.02, dur: 1.45, gain: 0.038 },  // C5
      { freq: 783.99, t: 1.04, dur: 1.45, gain: 0.038 },  // G5
      { freq: 1046.5, t: 1.06, dur: 1.55, gain: 0.044 },  // C6
      { freq: 1318.51, t: 1.1, dur: 1.45, gain: 0.026 },  // E6

      // Floating closing light notes (2.0s - 4.4s)
      { freq: 783.99, t: 2.05, dur: 0.95, gain: 0.032 },  // G5
      { freq: 987.77, t: 2.48, dur: 0.95, gain: 0.03 },   // B5
      { freq: 880.0, t: 2.94, dur: 1.0, gain: 0.032 },    // A5
      { freq: 783.99, t: 3.42, dur: 1.05, gain: 0.028 },  // G5
      { freq: 659.25, t: 3.88, dur: 0.9, gain: 0.024 },   // E5
    ];

    notes.forEach(({ freq, t, dur, gain, attack = 0.035, warm = false }) => {
      const osc = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const g = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'sine';
      oscHarm.type = warm ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + t);
      oscHarm.frequency.setValueAtTime(warm ? freq * 1.5 : freq * 2, now + t);

      harmGain.gain.setValueAtTime(warm ? 0.1 : 0.14, now + t);

      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.exponentialRampToValueAtTime(gain, now + t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

      osc.connect(g);
      oscHarm.connect(harmGain);
      harmGain.connect(g);
      g.connect(masterGain);

      osc.start(now + t);
      oscHarm.start(now + t);
      osc.stop(now + t + dur + 0.04);
      oscHarm.stop(now + t + dur + 0.04);
    });

    return true;
  } catch {
    return false;
  }
};

// Fluid Arabic calligraphy paths for "جود" (right-to-left: ج · و · د)
const JOOD_PATH_DAL = 'M 60 76 C 64 46, 118 45, 128 79 C 134 102, 116 116, 84 116 L 60 116';
const JOOD_PATH_WAW =
  'M 181 47 C 160 47, 146 62, 146 81 C 146 100, 160 115, 181 115 C 202 115, 214 100, 214 81 C 214 62, 202 47, 181 47 Z M 214 83 L 214 107 C 214 134, 186 146, 146 138';
const JOOD_PATH_JEEM = 'M 232 63 C 248 44, 294 45, 306 69 C 317 91, 302 115, 268 115 L 214 115';

/**
 * Advanced Liquid-Glass Flash Splash Stage:
 * 1. Multi-layered 3D refractive liquid glass Arabic calligraphy (جود) with moving studio light glint,
 *    chromatic bevel edges, and ambient colored caustics.
 * 2. Smooth crystal-to-brand lock-in with dual shockwave halo rings.
 * 3. Ballistic blast icons (Basketball, Dining Fork & Spoon, Discount Tag, Briefcase, Megaphone,
 *    Gift Box, Coffee Cup) matching the client's video that launch outward and fall down with gravity.
 * 4. Clean AI-Powered JOOD showcase reference below the emblem.
 */
const JoodFlashSplashStage: React.FC<JoodCenterpieceProps> = ({
  isExiting,
  isDark = false,
  language = 'en',
}) => {
  const isAr = language === 'ar';
  const uid = useId().replace(/:/g, '');

  const blue = isDark ? '#60A5FA' : '#0B4EA2';
  const magenta = isDark ? '#F472B6' : '#9E1F63';
  const orange = isDark ? '#FB923C' : '#E66517';

  const pathDal = JOOD_PATH_DAL;
  const pathWaw = JOOD_PATH_WAW;
  const pathJeem = JOOD_PATH_JEEM;

  // Video-matched 3D-shaded privilege icons with ballistic launch + gravity fall trajectories
  const blastFallingIcons = [
    {
      id: 'basketball',
      // Launches top-left, peaks, then falls down past bottom edge with spin
      x: [0, -108, -142, -168],
      y: [0, -88, 70, 290],
      scale: [0.25, 1.15, 1, 0.85],
      rotate: [0, -110, 85, 240],
      opacity: [0, 1, 1, 0],
      delay: 1.0,
      dur: 2.85,
      render: (
        <svg viewBox="0 0 48 48" className="h-11 w-11 drop-shadow-[0_10px_16px_rgba(234,88,12,0.35)]">
          <defs>
            <radialGradient id={`bball-${uid}`} cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="45%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
          </defs>
          <circle cx="24" cy="24" r="20" fill={`url(#bball-${uid})`} />
          <path
            d="M24 4v40M4 24h40M10 10c6 6 6 22 0 28M38 10c-6 6-6 22 0 28"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <ellipse cx="16" cy="14" rx="5" ry="2.5" transform="rotate(-30 16 14)" fill="#FFFFFF" opacity="0.45" />
        </svg>
      ),
    },
    {
      id: 'dining',
      x: [0, -68, -98, -124],
      y: [0, -112, 54, 285],
      scale: [0.2, 1.08, 0.96, 0.8],
      rotate: [0, -35, 25, 95],
      opacity: [0, 1, 1, 0],
      delay: 1.08,
      dur: 2.9,
      render: (
        <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-[0_10px_14px_rgba(11,78,162,0.3)]">
          <g transform="rotate(-25 24 24)">
            <rect x="13" y="8" width="4.5" height="32" rx="2.2" fill="#1D4ED8" />
            <path d="M10 8v10a5.2 5.2 0 0 0 10.5 0V8" fill="none" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
            <rect x="29" y="20" width="4.5" height="20" rx="2.2" fill="#F57E25" />
            <ellipse cx="31.2" cy="14" rx="5.8" ry="7.2" fill="#F57E25" />
            <ellipse cx="29.5" cy="12" rx="1.6" ry="2.8" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      ),
    },
    {
      id: 'tag',
      x: [0, -28, -56, -82],
      y: [0, -126, 48, 280],
      scale: [0.22, 1.12, 0.98, 0.82],
      rotate: [0, 28, -42, -115],
      opacity: [0, 1, 1, 0],
      delay: 1.16,
      dur: 2.85,
      render: (
        <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-[0_10px_16px_rgba(158,31,99,0.35)]">
          <defs>
            <linearGradient id={`tagg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#831843" />
            </linearGradient>
          </defs>
          <path d="M8 22V10a2.5 2.5 0 0 1 2.5-2.5H22l18 18-14 14L8 22z" fill={`url(#tagg-${uid})`} />
          <circle cx="15.5" cy="15.5" r="3" fill="#FFFFFF" />
          <path d="M21 26l9-9" stroke="#FBCFE8" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'travel-bag',
      x: [0, 108, 144, 172],
      y: [0, -96, 65, 295],
      scale: [0.25, 1.14, 1, 0.84],
      rotate: [0, 32, -28, -80],
      opacity: [0, 1, 1, 0],
      delay: 1.04,
      dur: 2.9,
      render: (
        <svg viewBox="0 0 48 48" className="h-11 w-11 drop-shadow-[0_10px_16px_rgba(29,78,216,0.35)]">
          <path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="#1E3A8A" strokeWidth="3.2" />
          <rect x="8" y="14" width="32" height="24" rx="6" fill="#0B4EA2" />
          <rect x="8" y="14" width="32" height="10" rx="5" fill="#2563EB" />
          <rect x="20" y="21" width="8" height="6" rx="1.8" fill="#F57E25" />
          <path d="M11 17h26" stroke="#93C5FD" strokeWidth="1.5" opacity="0.6" />
        </svg>
      ),
    },
    {
      id: 'megaphone',
      x: [0, 68, 102, 134],
      y: [0, -118, 52, 288],
      scale: [0.22, 1.12, 0.98, 0.82],
      rotate: [0, -28, 35, 105],
      opacity: [0, 1, 1, 0],
      delay: 1.12,
      dur: 2.88,
      render: (
        <svg viewBox="0 0 48 48" className="h-11 w-11 drop-shadow-[0_10px_16px_rgba(49,46,129,0.35)]">
          <path d="M12 20l22-9v24l-22-9v-6z" fill="#312E81" />
          <path d="M12 20l22-9v7l-22 6v-4z" fill="#4F46E5" />
          <path d="M34 11l5-2v28l-5-2V11z" fill="#9E1F63" />
          <rect x="14" y="27" width="5" height="10" rx="2" fill="#F57E25" />
          <rect x="7" y="19" width="6" height="8" rx="2" fill="#60A5FA" />
        </svg>
      ),
    },
    {
      id: 'gift',
      x: [0, 26, 52, 76],
      y: [0, -132, 46, 285],
      scale: [0.2, 1.1, 0.95, 0.8],
      rotate: [0, 22, -32, -90],
      opacity: [0, 1, 1, 0],
      delay: 1.2,
      dur: 2.84,
      render: (
        <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-[0_10px_16px_rgba(11,78,162,0.3)]">
          <rect x="10" y="20" width="28" height="20" rx="3.5" fill="#0B4EA2" />
          <rect x="8" y="14" width="32" height="7" rx="2.5" fill="#3B82F6" />
          <rect x="21" y="14" width="6" height="26" fill="#F57E25" />
          <path d="M24 14c-4-7-10-6-9-2 1 3 9 2 9 2zm0 0c4-7 10-6 9-2-1 3-9 2-9 2z" fill="#FBBF24" />
        </svg>
      ),
    },
    {
      id: 'coffee',
      x: [0, -142, -162, -178],
      y: [0, -48, 92, 295],
      scale: [0.2, 1.05, 0.94, 0.78],
      rotate: [0, -45, 20, 85],
      opacity: [0, 1, 1, 0],
      delay: 1.24,
      dur: 2.75,
      render: (
        <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-[0_10px_14px_rgba(230,101,23,0.32)]">
          <path d="M13 16h22l-2.8 24H15.8L13 16z" fill="#E66517" />
          <path d="M11 12h26v4H11z" fill="#0B4EA2" />
          <path d="M15 24h18l-1 9H16l-1-9z" fill="#FFF7ED" opacity="0.92" />
          <circle cx="24" cy="28.5" r="2.6" fill="#9E1F63" />
        </svg>
      ),
    },
    {
      id: 'ai-star',
      x: [0, 144, 164, 182],
      y: [0, -52, 88, 292],
      scale: [0.2, 1.08, 0.96, 0.78],
      rotate: [0, 55, 120, 210],
      opacity: [0, 1, 1, 0],
      delay: 1.28,
      dur: 2.72,
      render: (
        <svg viewBox="0 0 48 48" className="h-9 w-9 drop-shadow-[0_8px_14px_rgba(158,31,99,0.35)]">
          <defs>
            <linearGradient id={`aistar-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path d="M24 4 Q24 24 44 24 Q24 24 24 44 Q24 24 4 24 Q24 24 24 4 Z" fill={`url(#aistar-${uid})`} />
        </svg>
      ),
    },
  ];

  // Micro crystal droplets that scatter upward and fall gently with gravity
  const droplets = [
    { x: [-15, -75, -92], y: [-10, -95, 220], color: blue, delay: 1.03 },
    { x: [15, 82, 98], y: [-12, -104, 230], color: orange, delay: 1.07 },
    { x: [-8, -42, -55], y: [-8, -135, 240], color: magenta, delay: 1.11 },
    { x: [10, 46, 60], y: [-10, -128, 235], color: blue, delay: 1.15 },
    { x: [-20, -122, -140], y: [5, -62, 215], color: orange, delay: 1.18 },
    { x: [20, 118, 138], y: [5, -68, 225], color: magenta, delay: 1.2 },
  ];

  return (
    <motion.div
      className="relative flex w-full flex-1 flex-col items-center justify-center overflow-visible select-none"
      initial={{ opacity: 0 }}
      animate={isExiting ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
      transition={{ duration: isExiting ? 0.35 : 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Multi-Color Refractive Caustic Aura Behind Glass Emblem */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        animate={{ scale: [0.85, 1.15, 1], opacity: [0.45, 0.9, 0.65] }}
        transition={{ duration: 2.8, ease: 'easeInOut' }}
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(96,165,250,0.28) 0%, rgba(158,31,99,0.22) 45%, rgba(245,126,37,0.16) 72%, transparent 82%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(11,78,162,0.13) 44%, rgba(158,31,99,0.10) 64%, rgba(245,126,37,0.11) 78%, transparent 88%)',
        }}
      />

      {/* "Welcome to" Eyebrow Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mb-1 flex items-center gap-1.5"
      >
        <Sparkles className={`h-3.5 w-3.5 ${isDark ? 'text-amber-300' : 'text-[#E66517]'}`} />
        <span
          className={`text-[14px] font-semibold tracking-wide ${
            isDark ? 'text-slate-100' : 'text-[#082B6B]'
          }`}
        >
          {isAr ? 'أهلاً بكم في' : 'Welcome to'}
        </span>
      </motion.div>

      {/* Main Kinetic Glass + Gravity Blast Stage */}
      <div className="relative flex h-56 w-full items-center justify-center overflow-visible">
        {/* Dual Crystal Shockwave Rings on Lock-In */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-[#9E1F63]/45"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.4, 2.05], opacity: [0, 0.75, 0] }}
          transition={{ duration: 1.2, delay: 0.98, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-36 w-36 rounded-full border border-[#0B4EA2]/40"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.4, 2.35], opacity: [0, 0.55, 0] }}
          transition={{ duration: 1.35, delay: 1.08, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Micro Prism Droplets Bursting Up & Falling Down */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-25 flex items-center justify-center overflow-visible"
        >
          {droplets.map((d, idx) => (
            <motion.div
              key={idx}
              className="absolute h-2 w-2 rounded-full"
              style={{ backgroundColor: d.color, boxShadow: `0 0 8px ${d.color}` }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: d.x,
                y: d.y,
                scale: [0, 1.2, 0.6],
                opacity: [0, 0.95, 0],
              }}
              transition={{
                duration: 2.1,
                delay: d.delay,
                times: [0, 0.25, 1],
                ease: [0.2, 0.8, 0.4, 1],
              }}
            />
          ))}
        </div>

        {/* Ballistic Video-Matched Blast Icons that Launch Outward & Fall Down with Gravity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible"
        >
          {blastFallingIcons.map((icon) => (
            <motion.div
              key={icon.id}
              className="absolute"
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: icon.x,
                y: icon.y,
                scale: icon.scale,
                rotate: icon.rotate,
                opacity: icon.opacity,
              }}
              transition={{
                duration: icon.dur,
                delay: icon.delay,
                times: [0, 0.22, 0.52, 1],
                ease: ['easeOut', 'easeInOut', 'easeIn'],
              }}
            >
              {icon.render}
            </motion.div>
          ))}
        </div>

        {/* Hero Emblem: Ultra-Rich 3D Refractive Glass Morph -> Glossy Satin Brand JOOD (جود) */}
        <motion.div
          className="relative z-20 flex w-[278px] flex-col items-center justify-center"
          style={{ perspective: 900 }}
          initial={{ scale: 0.72, rotateX: 26, rotateY: -22 }}
          animate={{
            scale: [0.72, 1.07, 1],
            rotateX: [26, -6, 0],
            rotateY: [-22, 8, 0],
          }}
          transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-full">
            {/* Layer 1: Multi-Layer 3D Liquid-Crystal Refractive Glass (0.0s -> 1.35s) */}
            <motion.svg
              viewBox="0 0 360 175"
              className="h-auto w-full overflow-visible drop-shadow-[0_22px_32px_rgba(11,78,162,0.22)]"
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 1, 0] }}
              transition={{ duration: 1.48, times: [0, 0.65, 1], ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`glass-body-blue-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.88" />
                  <stop offset="38%" stopColor="#60A5FA" stopOpacity="0.52" />
                  <stop offset="78%" stopColor="#2563EB" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id={`glass-body-mag-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCE7F3" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#F472B6" stopOpacity="0.52" />
                  <stop offset="78%" stopColor="#DB2777" stopOpacity="0.64" />
                  <stop offset="100%" stopColor="#831843" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id={`glass-body-org-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7ED" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#FDBA74" stopOpacity="0.56" />
                  <stop offset="78%" stopColor="#F57E25" stopOpacity="0.66" />
                  <stop offset="100%" stopColor="#9A3412" stopOpacity="0.88" />
                </linearGradient>

                {/* Clip path to sweep specular light glint right across the glass letters */}
                <clipPath id={`jood-glass-clip-${uid}`}>
                  <path d={pathDal} strokeWidth="20" />
                  <path d={pathWaw} strokeWidth="20" />
                  <path d={pathJeem} strokeWidth="20" />
                </clipPath>
              </defs>

              {/* Stepped 3D Glass Thickness Extrusion */}
              {[5, 3, 1.5].map((offset, idx) => (
                <g
                  key={offset}
                  transform={`translate(${offset}, ${offset * 1.3})`}
                  opacity={0.14 + idx * 0.08}
                >
                  <path d={pathDal} fill="none" stroke="#082B6B" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={pathWaw} fill="none" stroke="#500724" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={pathJeem} fill="none" stroke="#7C2D12" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="268" cy="144" r="10" fill="#7C2D12" />
                </g>
              ))}

              {/* Main Translucent Crystal Body */}
              <motion.path
                d={pathDal}
                fill="none"
                stroke={`url(#glass-body-blue-${uid})`}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.08 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d={pathWaw}
                fill="none"
                stroke={`url(#glass-body-mag-${uid})`}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.08 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.82, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d={pathJeem}
                fill="none"
                stroke={`url(#glass-body-org-${uid})`}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.08 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.78, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              />
              <circle cx="268" cy="144" r="10" fill={`url(#glass-body-org-${uid})`} />

              {/* Inner Chromatic Refraction Edge + Crisp White Specular Rim */}
              <g transform="translate(1.2, 1.4)" opacity="0.45">
                <path d={pathDal} fill="none" stroke="#67E8F9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathWaw} fill="none" stroke="#F9A8D4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathJeem} fill="none" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <g transform="translate(-1.8, -2.8)" opacity="0.9">
                <path d={pathDal} fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathWaw} fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathJeem} fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="266.2" cy="141" r="3.4" fill="#FFFFFF" />
              </g>
            </motion.svg>

            {/* Layer 2: Glossy Satin-Glass Brand Color Lock-in (Retains Glass Sheen!) */}
            <motion.svg
              viewBox="0 0 360 175"
              className="absolute inset-0 h-auto w-full overflow-visible drop-shadow-[0_14px_24px_rgba(11,78,162,0.18)]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: [0.96, 1.06, 1] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.9, ease: 'easeOut' },
                scale: { duration: 0.75, delay: 0.9, ease: [0.16, 1, 0.3, 1] },
              }}
              aria-label="JOOD"
            >
              <defs>
                <linearGradient id={`satin-blue-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? '#93C5FD' : '#2563EB'} />
                  <stop offset="55%" stopColor={blue} />
                  <stop offset="100%" stopColor="#082B6B" />
                </linearGradient>
                <linearGradient id={`satin-mag-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? '#F9A8D4' : '#C0267D'} />
                  <stop offset="55%" stopColor={magenta} />
                  <stop offset="100%" stopColor="#6D0B44" />
                </linearGradient>
                <linearGradient id={`satin-org-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isDark ? '#FDBA74' : '#FB923C'} />
                  <stop offset="55%" stopColor={orange} />
                  <stop offset="100%" stopColor="#B84408" />
                </linearGradient>
              </defs>

              <path d={pathDal} fill="none" stroke={`url(#satin-blue-${uid})`} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              <path d={pathWaw} fill="none" stroke={`url(#satin-mag-${uid})`} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              <path d={pathJeem} fill="none" stroke={`url(#satin-org-${uid})`} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="268" cy="144" r="10" fill={`url(#satin-org-${uid})`} />

              {/* Persistent Glass Bevel Rim on Satin Brand Mark */}
              <g transform="translate(-1.2, -2.2)" opacity="0.45">
                <path d={pathDal} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathWaw} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d={pathJeem} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="266.5" cy="141.5" r="2.8" fill="#FFFFFF" />
              </g>
            </motion.svg>

            {/* Animated Sweeping Glass Light Glint Across Emblem (twice within 5s) */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-0 w-16 -skew-x-24 rounded-full blur-md"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.72) 50%, transparent 100%)',
              }}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: [-30, 310], opacity: [0, 0.85, 0] }}
              transition={{
                duration: 1.25,
                delay: 0.45,
                repeat: 1,
                repeatDelay: 1.25,
                ease: 'easeInOut',
              }}
            />
          </div>

          {/* Ground Contact Elliptical Glass Reflection Shadow */}
          <motion.div
            aria-hidden="true"
            className="mt-1 h-3 w-48 rounded-full blur-md"
            initial={{ scaleX: 0.45, opacity: 0 }}
            animate={{ scaleX: [0.45, 1.1, 0.95], opacity: [0, 0.4, 0.28] }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: isDark
                ? 'radial-gradient(ellipse, rgba(96,165,250,0.45) 0%, transparent 75%)'
                : 'radial-gradient(ellipse, rgba(11,78,162,0.24) 0%, transparent 75%)',
            }}
          />
        </motion.div>
      </div>

      {/* Clean AI-Powered JOOD Reference (Zero-Pill Shimmer Typography) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mt-3 flex flex-col items-center text-center"
      >
        <div className="flex items-center gap-1.5">
          <Sparkles className={`h-3.5 w-3.5 ${isDark ? 'text-sky-300' : 'text-[#9E1F63]'}`} />
          <span
            className={`bg-gradient-to-r bg-clip-text text-[12px] font-extrabold tracking-tight text-transparent ${
              isDark
                ? 'from-sky-300 via-pink-300 to-amber-300'
                : 'from-[#0B4EA2] via-[#9E1F63] to-[#E66517]'
            }`}
          >
            {isAr ? 'جود المدعوم بالذكاء الاصطناعي' : 'AI-Powered JOOD'}
          </span>
          <span aria-hidden="true" className={isDark ? 'text-slate-500' : 'text-slate-400'}>
            ·
          </span>
          <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isAr ? 'امتيازات ذكية واكتشاف فوري' : 'Smart Privileges & Discovery'}
          </span>
        </div>

        {/* Animated Neural Light Pulse Hairline */}
        <div
          className={`mt-2 h-[1.5px] w-44 overflow-hidden rounded-full ${
            isDark ? 'bg-white/10' : 'bg-slate-200/70'
          }`}
        >
          <motion.div
            className="h-full w-20 rounded-full bg-gradient-to-r from-transparent via-[#9E1F63] to-transparent"
            animate={{ x: ['-100%', '260%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </motion.div>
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
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const onEnterRef = React.useRef(onEnter);
  onEnterRef.current = onEnter;

  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  const silenceMusic = useCallback(() => {
    try {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (ctx && master && ctx.state === 'running') {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
    } catch {
      // ignore
    }
  }, []);

  const triggerMusic = useCallback(
    (forceUnmute = false) => {
      const nextMuted = forceUnmute ? false : isMuted;
      if (forceUnmute) setIsMuted(false);
      triggerSplashMusic(audioCtxRef, masterGainRef, nextMuted);
    },
    [isMuted]
  );

  useEffect(() => {
    setIsExiting(false);
    triggerSplashMusic(audioCtxRef, masterGainRef, isMuted);

    const fadeTimer = window.setTimeout(() => {
      setIsExiting(true);
      silenceMusic();
    }, 4650);
    const navTimer = window.setTimeout(() => {
      onEnterRef.current();
    }, 5000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(navTimer);
      silenceMusic();
    };
  }, [replayKey, silenceMusic]);

  return (
    <motion.div
      key={replayKey}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => {
        if (!isMuted && audioCtxRef.current?.state === 'suspended') {
          triggerMusic(false);
        }
      }}
      className="relative flex flex-1 flex-col justify-between overflow-hidden px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      {/* Top Co-Branded Lockup: Qatar Foundation Logo + JOOD Logo with Bilingual Subtitles + Voice Toggle */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-start justify-between gap-2 pt-2"
        dir="ltr"
      >
        <div className="flex items-center gap-3">
          <div
            className={`shrink-0 ${
              isDark ? 'rounded-xl bg-white/95 px-2.5 py-1 shadow-xs' : ''
            }`}
          >
            <TransparentQfLogo className="h-14 w-auto object-contain" />
          </div>

          <span
            aria-hidden="true"
            className={`h-13 w-px shrink-0 ${isDark ? 'bg-white/20' : 'bg-slate-300/80'}`}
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
              dir="rtl"
              className={`mt-1 text-[10.5px] leading-tight font-bold whitespace-nowrap ${
                isDark ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              برنامج جود للامتيازات
            </p>
            <p
              className={`mt-0.5 text-[8px] font-bold tracking-[0.2em] whitespace-nowrap uppercase ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              JOOD PRIVILEGE PROGRAM
            </p>

            <div
              className={`mt-1.5 h-[3px] w-24 overflow-hidden rounded-full ${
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
        </div>

        {/* Light Music Toggle Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (isMuted) {
              triggerMusic(true);
            } else {
              setIsMuted(true);
              silenceMusic();
            }
          }}
          className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition active:scale-95 ${
            isDark
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-white/85 bg-white/65 text-[#082B6B] hover:bg-white'
          }`}
          aria-label={isMuted ? (isAr ? 'تشغيل الموسيقى' : 'Unmute splash music') : (isAr ? 'كتم الموسيقى' : 'Mute splash music')}
          title={isMuted ? (isAr ? 'تشغيل الموسيقى' : 'Unmute splash music') : (isAr ? 'كتم الموسيقى' : 'Mute splash music')}
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </motion.header>

      {/* Center Stage: Rich Liquid-Glass Flash Splash + Ballistic Gravity Blast */}
      <JoodFlashSplashStage isExiting={isExiting} isDark={isDark} language={language} />

      {/* Bottom Auto-Advance Progress & Original Powered by Qatar Foundation Procurement Attribution */}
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
            transition={{ duration: 4.85, ease: 'easeInOut' }}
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
 * Login screen top section featuring the exact JOOD wordmark & bilingual subtitles from the splash screen header.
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
      className={`relative overflow-hidden pb-3 transition-colors duration-300 ${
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

      {/* Same JOOD Top Logo & Bilingual Wordings as Splash Screen */}
      <div className="relative z-10 mt-1 flex flex-col items-center px-6 text-center">
        <motion.div
          className="flex flex-col items-center select-none"
          aria-label="JOOD"
          dir="ltr"
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[46px] leading-none font-extrabold tracking-[-0.04em]">
            <span className={isDark ? 'text-[#60A5FA]' : 'text-[#0B4EA2]'}>J</span>
            <span
              className={`-ml-1.5 inline-block ${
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

          <p
            dir="rtl"
            className={`mt-1.5 text-[12.5px] leading-tight font-bold whitespace-nowrap ${
              isDark ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            برنامج جود للامتيازات
          </p>
          <p
            className={`mt-0.5 text-[9.5px] font-bold tracking-[0.2em] whitespace-nowrap uppercase ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            JOOD PRIVILEGE PROGRAM
          </p>

          <div
            className={`mt-2 h-[3px] w-28 overflow-hidden rounded-full ${
              isDark ? 'bg-white/15' : 'bg-slate-200/80'
            }`}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#F57E25] via-[#9E1F63] to-[#0B4EA2]"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>

        {title || subtitle ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-2.5"
          >
            {title ? (
              <h1
                className={`text-[20px] leading-tight font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-[#082B6B]'
                }`}
              >
                {title}
              </h1>
            ) : null}
            {subtitle ? (
              <p
                className={`mt-1 text-[11px] font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {subtitle}
              </p>
            ) : null}
          </motion.div>
        ) : null}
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
 * Combined AI JOOD Concierge Mascot (Fusion of V1 Tech Robot + V2 Arabic Female Avatar):
 * Merges the client's current Arabic female concierge (sleek black hijab with fluttering scarf tail,
 * warm expressive face, oversized rounded-square glasses with curled lashes, floating abaya capsule & hands)
 * with V1's beloved JOOD tech identity (tri-color Blue/Magenta/Orange smart-frame accents, glowing orange
 * top antenna orb, headset comms, 3-dot JOOD chest pill, hover cone, and orbiting halo arcs).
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
        animate={isThinking ? { y: [0, -2, 0], rotate: [0, -2.5, 2.5, 0] } : { y: [0, -1.5, 0] }}
        transition={{
          duration: isThinking ? 1.15 : 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`joodTriMini-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="50%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
          <linearGradient id={`joodHijabMini-${uid}`} x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#262A34" />
            <stop offset="100%" stopColor="#0F1117" />
          </linearGradient>
          <linearGradient id={`joodFaceMini-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ECCBB0" />
            <stop offset="100%" stopColor="#DDA982" />
          </linearGradient>
        </defs>

        {/* V1 Top Antenna & Glowing Orange Orb */}
        <line x1="32" y1="11.5" x2="32" y2="6.5" stroke="#0B4EA2" strokeWidth="2.1" strokeLinecap="round" />
        <motion.circle
          cx="32"
          cy="5.2"
          r="3.1"
          fill="#F57E25"
          stroke="#FFFFFF"
          strokeWidth="1.1"
          animate={isThinking ? { scale: [1, 1.35, 1] } : { opacity: [0.85, 1, 0.85] }}
          transition={{ duration: isThinking ? 0.8 : 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 5.2px' }}
        />

        {/* V2 Fluttering Black Scarf Tail on Right */}
        <path
          d="M42 43.5 C48.5 44 53.5 41.5 54.5 37 C52 38.5 48.5 39 44.5 38.5 Z"
          fill="#151821"
          stroke="#2D3342"
          strokeWidth="0.9"
        />

        {/* V2 Sleek Black Hijab Head Hood with V1 Tri-Color Rim Accent */}
        <circle
          cx="32"
          cy="27"
          r="16.5"
          fill={`url(#joodHijabMini-${uid})`}
          stroke={`url(#joodTriMini-${uid})`}
          strokeWidth="1.7"
        />

        {/* V1 Compact Headset Ear-Comms */}
        <rect x="13" y="22.5" width="3.8" height="9" rx="1.9" fill="#0B4EA2" stroke="#FFFFFF" strokeWidth="0.9" />
        <rect x="47.2" y="22.5" width="3.8" height="9" rx="1.9" fill="#F57E25" stroke="#FFFFFF" strokeWidth="0.9" />

        {/* V2 Warm Arabic Female Face */}
        <ellipse cx="32" cy="28" rx="11.5" ry="12" fill={`url(#joodFaceMini-${uid})`} />

        {/* Expressive Brows */}
        <path d="M23.8 20.5 Q26.5 19.2 29.2 20.4" fill="none" stroke="#1E2028" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M34.8 20.4 Q37.5 19.2 40.2 20.5" fill="none" stroke="#1E2028" strokeWidth="1.2" strokeLinecap="round" />

        {/* Fusion Smart-Glasses (V2 Oversized Rounded-Square Frames + V1 Blue/Orange/Magenta Tech Accents) */}
        <g>
          {/* Left Smart Lens */}
          <rect
            x="17.8"
            y="21.5"
            width="12.4"
            height="10.4"
            rx="4"
            fill="#0A193A"
            fillOpacity="0.16"
            stroke="#11131A"
            strokeWidth="2.3"
          />
          <rect
            x="17.8"
            y="21.5"
            width="12.4"
            height="10.4"
            rx="4"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />

          {/* Right Smart Lens */}
          <rect
            x="33.8"
            y="21.5"
            width="12.4"
            height="10.4"
            rx="4"
            fill="#0A193A"
            fillOpacity="0.16"
            stroke="#11131A"
            strokeWidth="2.3"
          />
          <rect
            x="33.8"
            y="21.5"
            width="12.4"
            height="10.4"
            rx="4"
            fill="none"
            stroke="#FB923C"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />

          {/* Bridge with Magenta AI Node */}
          <line x1="30.2" y1="25.5" x2="33.8" y2="25.5" stroke="#11131A" strokeWidth="2.2" />
          <circle cx="32" cy="25.5" r="1.4" fill="#EC4899" />
        </g>

        {/* Animated Expressive Eyes + Curled Lashes Behind Glasses */}
        <motion.g
          animate={isThinking ? { x: [-1.2, 1.2, -1.2] } : { scaleY: [1, 1, 0.12, 1, 1] }}
          transition={
            isThinking
              ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '32px 26.8px' }}
        >
          {/* Eyelashes */}
          <path d="M21.5 24.4 L20 22.8 M22.8 23.8 L22.2 22.2" stroke="#11131A" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M42.5 24.4 L44 22.8 M41.2 23.8 L41.8 22.2" stroke="#11131A" strokeWidth="1.1" strokeLinecap="round" />
          {/* Pupils */}
          <ellipse cx="24.8" cy="26.8" rx="1.9" ry="2.7" fill="#11131A" />
          <ellipse cx="39.2" cy="26.8" rx="1.9" ry="2.7" fill="#11131A" />
          <circle cx="24.2" cy="25.8" r="0.7" fill="#FFFFFF" />
          <circle cx="38.6" cy="25.8" r="0.7" fill="#FFFFFF" />
        </motion.g>

        {/* Warm Maroon Smile */}
        <path
          d={isHappy ? 'M28.2 35 Q32 38.2 35.8 35' : 'M29 35.2 Q32 37.3 35 35.2'}
          fill="none"
          stroke="#9E1F63"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* V2 Floating Abaya Torso + V1 3-Dot Brand Pill */}
        <path
          d="M21 43 C21 40.5 43 40.5 43 43 C43.5 50.5 39.5 55.5 32 55.5 C24.5 55.5 20.5 50.5 21 43 Z"
          fill={`url(#joodHijabMini-${uid})`}
          stroke={`url(#joodTriMini-${uid})`}
          strokeWidth="1.4"
        />
        <rect x="24.5" y="45.5" width="15" height="6" rx="3" fill="#FFFFFF" />
        <circle cx="28.3" cy="48.5" r="1.25" fill="#0B4EA2" />
        <circle cx="32" cy="48.5" r="1.25" fill="#9E1F63" />
        <circle cx="35.7" cy="48.5" r="1.25" fill="#F57E25" />

        {/* Cute Floating Hands (V2 Style) */}
        <circle cx="15" cy="49.5" r="3" fill={`url(#joodFaceMini-${uid})`} stroke="#FFFFFF" strokeWidth="0.9" />
        <circle cx="49" cy="49.5" r="3" fill={`url(#joodFaceMini-${uid})`} stroke="#FFFFFF" strokeWidth="0.9" />
      </motion.svg>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${dimClass} ${className}`}>
      {/* Soft glowing aura matching JOOD tri-color brand */}
      <motion.div
        className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-tr from-[#0B4EA2]/25 via-[#9E1F63]/22 to-[#F57E25]/30 blur-md"
        animate={{
          scale: isThinking ? [1, 1.22, 1] : [0.95, 1.1, 0.95],
          opacity: isThinking ? [0.65, 0.95, 0.65] : [0.45, 0.78, 0.45],
        }}
        transition={{ duration: isThinking ? 1.2 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg viewBox="0 0 124 128" className="relative z-10 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`joodTriRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="50%" stopColor="#9E1F63" />
            <stop offset="100%" stopColor="#F57E25" />
          </linearGradient>
          <linearGradient id={`joodHijabBody-${uid}`} x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#2B303C" />
            <stop offset="55%" stopColor="#171A23" />
            <stop offset="100%" stopColor="#0D0F16" />
          </linearGradient>
          <linearGradient id={`joodWarmSkin-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EED0B7" />
            <stop offset="100%" stopColor="#DDB08B" />
          </linearGradient>
          <linearGradient id={`joodGlassSheen-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* V1 Orbiting Tri-Color Halo Arcs & Sidra Sparkles */}
        <motion.g
          style={{ transformOrigin: '62px 64px' }}
          animate={{ rotate: isThinking ? 360 : [0, 7, 0, -7, 0] }}
          transition={
            isThinking
              ? { duration: 2.8, repeat: Infinity, ease: 'linear' }
              : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path
            d="M17 50 A46 46 0 0 1 56 16"
            fill="none"
            stroke="#0B4EA2"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M78 19 A46 46 0 0 1 107 64"
            fill="none"
            stroke="#F57E25"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          <path
            d="M95 96 A46 46 0 0 1 29 98"
            fill="none"
            stroke="#9E1F63"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          <path
            d="M104 25 L105.6 28.8 L109.5 30.4 L105.6 32 L104 35.8 L102.4 32 L98.5 30.4 L102.4 28.8 Z"
            fill="#F57E25"
          />
          <path
            d="M18 85 L19.2 88 L22.2 89.2 L19.2 90.4 L18 93.4 L16.8 90.4 L13.8 89.2 L16.8 88 Z"
            fill="#EC4899"
          />
        </motion.g>

        {/* Soft Levitation Ground Shadow (V1 + V2 Hover) */}
        <motion.ellipse
          cx="62"
          cy="121"
          rx="20"
          ry="3.6"
          fill="#082B6B"
          animate={{
            rx: isThinking ? [18, 14, 18] : [20, 16.5, 20],
            opacity: [0.18, 0.08, 0.18],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Levitating Combined AI JOOD Character */}
        <motion.g
          animate={
            isThinking
              ? { y: [0, -4.5, 0], rotate: [-1.4, 1.4, -1.4] }
              : isHappy
                ? { y: [0, -5.5, 0], scale: [1, 1.03, 1] }
                : { y: [0, -3.5, 0] }
          }
          transition={{ duration: isThinking ? 1.3 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '62px 64px' }}
        >
          {/* V1 Top Antenna Stem + Glowing Orange Orb */}
          <line x1="62" y1="22" x2="62" y2="11.5" stroke="#0B4EA2" strokeWidth="3.2" strokeLinecap="round" />
          <motion.circle
            cx="62"
            cy="9.2"
            r="5"
            fill="#F57E25"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            animate={isThinking ? { scale: [1, 1.3, 1] } : { opacity: [0.9, 1, 0.9] }}
            transition={{ duration: isThinking ? 0.85 : 2.2, repeat: Infinity }}
            style={{ transformOrigin: '62px 9.2px' }}
          />
          {isThinking || isHappy ? (
            <motion.circle
              cx="62"
              cy="9.2"
              r="7.4"
              fill="none"
              stroke="#F57E25"
              strokeWidth="1.6"
              animate={{ scale: [0.85, 2.2], opacity: [0.8, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '62px 9.2px' }}
            />
          ) : null}

          {/* V1 Subtle Orange Hover Cone Below Abaya */}
          <path d="M53 107 L62 115.5 L71 107 Z" fill="#F57E25" opacity="0.88" />

          {/* V2 Fluttering Black Shayla Scarf Tail on Right */}
          <motion.path
            d="M80 83 C92 84 102 79 104 71.5 C99 74.5 92 75.5 84 74.5 Z"
            fill="#141720"
            stroke={`url(#joodTriRim-${uid})`}
            strokeWidth="1.4"
            animate={{ rotate: [0, 3.5, -1.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '82px 79px' }}
          />

          {/* V2 Rounded Black Abaya Floating Torso Enhanced with V1 Tri-Color Rim */}
          <path
            d="M41 81 C41 75.5 83 75.5 83 81 C84 96.5 76.5 107.5 62 107.5 C47.5 107.5 40 96.5 41 81 Z"
            fill={`url(#joodHijabBody-${uid})`}
            stroke={`url(#joodTriRim-${uid})`}
            strokeWidth="2.4"
          />

          {/* V1 Signature White 3-Dot JOOD Brand Chest Pill */}
          <rect
            x="47"
            y="87.5"
            width="30"
            height="12.5"
            rx="6.25"
            fill="#FFFFFF"
            stroke={`url(#joodTriRim-${uid})`}
            strokeWidth="1.6"
          />
          <circle cx="54.5" cy="93.75" r="2.2" fill="#0B4EA2" />
          <circle cx="62" cy="93.75" r="2.2" fill="#9E1F63" />
          <circle cx="69.5" cy="93.75" r="2.2" fill="#F57E25" />

          {/* V2 Sleek Floating Hands (Gently Animated) */}
          <motion.circle
            cx="29"
            cy="92"
            r="6.2"
            fill={`url(#joodWarmSkin-${uid})`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            animate={isHappy || isThinking ? { y: [0, -3.5, 0], x: [0, -1, 0] } : { y: [0, -2, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="95"
            cy="91"
            r="6.2"
            fill={`url(#joodWarmSkin-${uid})`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            animate={isHappy || isThinking ? { y: [0, -4.5, 0], x: [0, 1.5, 0] } : { y: [0, -2.5, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Floating Orange AI Spark Orb Above Right Hand */}
          <motion.circle
            cx="102"
            cy="80"
            r="3"
            fill="#F57E25"
            stroke="#FFFFFF"
            strokeWidth="1.1"
            animate={{ y: [0, -3.5, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* V1 Smart Headset Ear-Comms Flanking Hijab */}
          <rect x="26" y="42" width="7.2" height="17" rx="3.6" fill="#0B4EA2" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="90.8" y="42" width="7.2" height="17" rx="3.6" fill="#F57E25" stroke="#FFFFFF" strokeWidth="1.6" />

          {/* V2 Sleek Black Hijab Head Hood with V1 Tri-Color Edge Piping */}
          <circle
            cx="62"
            cy="50"
            r="30.5"
            fill={`url(#joodHijabBody-${uid})`}
            stroke={`url(#joodTriRim-${uid})`}
            strokeWidth="3.1"
          />

          {/* Soft Silk Sheen Highlight on Crown of Hijab */}
          <path
            d="M41 29.5 Q62 21 83 29.5"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Delicate Wrapped Hijab Neck Fold (from V2) */}
          <path
            d="M40 73 Q62 81.5 84 73"
            fill="none"
            stroke="#2E3342"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* V2 Warm Arabic Female Face Framed Inside Hijab */}
          <ellipse cx="62" cy="51.5" rx="21.5" ry="22.5" fill={`url(#joodWarmSkin-${uid})`} />

          {/* Expressive Dark Arched Eyebrows */}
          <path
            d="M45 36.5 Q50.5 33.8 55.8 36.2"
            fill="none"
            stroke="#1D1F27"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M68.2 36.2 Q73.5 33.8 79 36.5"
            fill="none"
            stroke="#1D1F27"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Soft Rosy Blush & Warm JOOD-Magenta Lips (from V2) */}
          <ellipse cx="44" cy="59.5" rx="3.5" ry="2" fill="#EC4899" fillOpacity="0.24" />
          <ellipse cx="80" cy="59.5" rx="3.5" ry="2" fill="#EC4899" fillOpacity="0.24" />
          <motion.path
            d={isHappy ? 'M54 64.2 Q62 70.5 70 64.2' : 'M55.5 64.5 Q62 68.8 68.5 64.5'}
            fill="none"
            stroke="#9E1F63"
            strokeWidth="2.8"
            strokeLinecap="round"
            animate={{ opacity: isThinking ? [0.65, 1, 0.65] : 1 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          {/* Subtle upper lip bow accent */}
          <path
            d="M57.5 64.3 Q60 62.7 62 64 Q64 62.7 66.5 64.3"
            fill="none"
            stroke="#831843"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Animated Expressive Eyes + Curled Eyelashes (V2) */}
          <motion.g
            animate={
              isThinking
                ? { x: [-2.4, 2.4, -2.4], scaleY: [1, 0.9, 1] }
                : { scaleY: [1, 1, 0.1, 1, 1] }
            }
            transition={
              isThinking
                ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 3.6, times: [0, 0.46, 0.5, 0.54, 1], repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '62px 48.5px' }}
          >
            {/* Left Eye & Curled Winged Lashes */}
            <path
              d="M44.5 44.2 L41 41.2 M47 42.6 L45.2 39.8 M49.8 42.2 L49.4 39.6"
              fill="none"
              stroke="#14161D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="49.5" cy="48.5" rx="3.4" ry="5.2" fill="#14161D" />
            <circle cx="48.3" cy="46.4" r="1.35" fill="#FFFFFF" />

            {/* Right Eye & Curled Winged Lashes */}
            <path
              d="M79.5 44.2 L83 41.2 M77 42.6 L78.8 39.8 M74.2 42.2 L74.6 39.6"
              fill="none"
              stroke="#14161D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="74.5" cy="48.5" rx="3.4" ry="5.2" fill="#14161D" />
            <circle cx="73.3" cy="46.4" r="1.35" fill="#FFFFFF" />
          </motion.g>

          {/* Signature Oversized Rounded-Square Smart Glasses (V2 Shape + V1 JOOD AI Tech Bridge & Dual Rim) */}
          <g>
            {/* Left Lens Glass Tint */}
            <rect x="35.5" y="38.2" width="23.5" height="20.5" rx="7.2" fill={`url(#joodGlassSheen-${uid})`} />
            {/* Left Bold Dark Frame + Subtle Sky-Blue AI Rim */}
            <rect
              x="35.5"
              y="38.2"
              width="23.5"
              height="20.5"
              rx="7.2"
              fill="none"
              stroke="#0E1017"
              strokeWidth="4.1"
            />
            <rect
              x="35.5"
              y="38.2"
              width="23.5"
              height="20.5"
              rx="7.2"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.25"
              strokeOpacity="0.85"
            />

            {/* Right Lens Glass Tint */}
            <rect x="65" y="38.2" width="23.5" height="20.5" rx="7.2" fill={`url(#joodGlassSheen-${uid})`} />
            {/* Right Bold Dark Frame + Subtle Orange AI Rim */}
            <rect
              x="65"
              y="38.2"
              width="23.5"
              height="20.5"
              rx="7.2"
              fill="none"
              stroke="#0E1017"
              strokeWidth="4.1"
            />
            <rect
              x="65"
              y="38.2"
              width="23.5"
              height="20.5"
              rx="7.2"
              fill="none"
              stroke="#FB923C"
              strokeWidth="1.25"
              strokeOpacity="0.85"
            />

            {/* Glasses Center Bridge + Glowing Magenta AI Node */}
            <path d="M58.5 45.8 Q62 44.2 65.5 45.8" fill="none" stroke="#0E1017" strokeWidth="3.6" />
            <circle cx="62" cy="45.2" r="2.2" fill="#EC4899" stroke="#FFFFFF" strokeWidth="0.7" />

            {/* Subtle Diagonal Lens Reflection Glints */}
            <path
              d="M39.5 43.5 L44.5 40.5"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M69 43.5 L74 40.5"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
};


