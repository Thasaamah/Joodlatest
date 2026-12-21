import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';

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
 * Synthesizes a fresh, tranquil Eb-major9 ambient harmonic soundscape over Web Audio API
 * (filtered warm pad + delicate orbital harp notes + luminous convergence swell, ~4.65s).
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
    masterGain.gain.exponentialRampToValueAtTime(0.92, now + 0.12);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Gentle global low-pass warmth filter
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(920, now);
    warmFilter.frequency.linearRampToValueAtTime(1750, now + 2.35);
    warmFilter.frequency.linearRampToValueAtTime(760, now + 4.55);
    warmFilter.Q.setValueAtTime(0.7, now);
    warmFilter.connect(masterGain);

    // 1. Lush ambient EbMaj9 atmospheric pad beds
    const padVoices: Array<{ freq: number; t: number; dur: number; gain: number }> = [
      { freq: 155.56, t: 0.02, dur: 4.5, gain: 0.024 }, // Eb3
      { freq: 233.08, t: 0.08, dur: 4.4, gain: 0.018 }, // Bb3
      { freq: 349.23, t: 0.18, dur: 2.3, gain: 0.014 }, // F4
      { freq: 392.0, t: 2.05, dur: 2.45, gain: 0.018 }, // G4
      { freq: 293.66, t: 2.15, dur: 2.35, gain: 0.014 }, // D4
    ];

    padVoices.forEach(({ freq, t, dur, gain }) => {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const g = ctx.createGain();

      oscA.type = 'sine';
      oscB.type = 'triangle';
      oscA.frequency.setValueAtTime(freq, now + t);
      oscB.frequency.setValueAtTime(freq * 1.0025, now + t); // subtle organic chorus detune

      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.28, now + t);

      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.exponentialRampToValueAtTime(gain, now + t + 0.55);
      g.gain.setValueAtTime(gain * 0.9, now + t + dur * 0.65);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

      oscA.connect(g);
      oscB.connect(bGain);
      bGain.connect(g);
      g.connect(warmFilter);

      oscA.start(now + t);
      oscB.start(now + t);
      oscA.stop(now + t + dur + 0.05);
      oscB.stop(now + t + dur + 0.05);
    });

    // 2. Orbital harp shimmer notes synced to the circulating JOOD letters (0.08s -> 2.15s)
    //    and radiant convergence chord when the letters group at center (~2.28s)
    const tones: Array<{ freq: number; t: number; dur: number; gain: number; shimmer?: boolean }> = [
      // Gentle circulation motifs
      { freq: 622.25, t: 0.1, dur: 0.85, gain: 0.028 },  // Eb5
      { freq: 783.99, t: 0.42, dur: 0.85, gain: 0.026 }, // G5
      { freq: 932.33, t: 0.74, dur: 0.92, gain: 0.028 }, // Bb5
      { freq: 698.46, t: 1.08, dur: 0.88, gain: 0.024 }, // F5
      { freq: 783.99, t: 1.4, dur: 0.9, gain: 0.028 },   // G5
      { freq: 1174.66, t: 1.72, dur: 1.05, gain: 0.024, shimmer: true }, // D6

      // Unified wordmark convergence chord (2.22s)
      { freq: 311.13, t: 2.22, dur: 1.9, gain: 0.026 },  // Eb4
      { freq: 466.16, t: 2.24, dur: 1.9, gain: 0.024 },  // Bb4
      { freq: 622.25, t: 2.26, dur: 1.95, gain: 0.032 }, // Eb5
      { freq: 783.99, t: 2.29, dur: 1.95, gain: 0.028 }, // G5
      { freq: 1046.5, t: 2.34, dur: 1.85, gain: 0.02, shimmer: true }, // C6
      { freq: 1396.91, t: 2.42, dur: 1.6, gain: 0.014, shimmer: true }, // F6

      // Serene floating echo tail
      { freq: 932.33, t: 3.15, dur: 1.25, gain: 0.022 }, // Bb5
      { freq: 783.99, t: 3.65, dur: 1.0, gain: 0.018 },  // G5
    ];

    tones.forEach(({ freq, t, dur, gain, shimmer = false }) => {
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const g = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'sine';
      harm.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + t);
      harm.frequency.setValueAtTime(shimmer ? freq * 2 : freq * 1.5, now + t);

      harmGain.gain.setValueAtTime(shimmer ? 0.16 : 0.09, now + t);

      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.exponentialRampToValueAtTime(gain, now + t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

      osc.connect(g);
      harm.connect(harmGain);
      harmGain.connect(g);
      g.connect(warmFilter);

      osc.start(now + t);
      harm.start(now + t);
      osc.stop(now + t + dur + 0.04);
      harm.stop(now + t + dur + 0.04);
    });

    return true;
  } catch {
    return false;
  }
};

// Parametric rounded infinity curve helper inside a full-bleed 360x260 orbital stage
const INFINITY_CX = 180;
const INFINITY_CY = 130;

const infinityVariantPoint = (
  theta: number,
  rx = 122,
  ry = 68,
  rotRad = 0
) => {
  const s = Math.sin(theta);
  const c = Math.cos(theta);
  const rawX = rx * s;
  const rawY = -ry * s * c * (1.48 - 0.48 * Math.cos(2 * theta));
  if (rotRad === 0) {
    return { x: INFINITY_CX + rawX, y: INFINITY_CY + rawY };
  }
  const cosR = Math.cos(rotRad);
  const sinR = Math.sin(rotRad);
  return {
    x: INFINITY_CX + rawX * cosR - rawY * sinR,
    y: INFINITY_CY + rawX * sinR + rawY * cosR,
  };
};

const buildInfinitySvgPath = (rx = 122, ry = 68, rotDeg = 0, steps = 112) => {
  const rotRad = (rotDeg * Math.PI) / 180;
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const { x, y } = infinityVariantPoint(theta, rx, ry, rotRad);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(' ')} Z`;
};

const INFINITY_MAIN_PATH = buildInfinitySvgPath(122, 68, 0);
const INFINITY_OUTER_BLUE_PATH = buildInfinitySvgPath(192, 80, 0);
const INFINITY_MID_PEACH_PATH = buildInfinitySvgPath(162, 66, 0);
const INFINITY_INNER_PLUM_PATH = buildInfinitySvgPath(144, 60, 0);

const buildOrbitKeyframes = (thetas: number[], anchorX: number, anchorY: number) => {
  const xs: number[] = [];
  const ys: number[] = [];
  thetas.forEach((theta) => {
    const pt = infinityVariantPoint(theta, 122, 68, 0);
    xs.push(Number((pt.x - INFINITY_CX - anchorX).toFixed(2)));
    ys.push(Number((pt.y - INFINITY_CY - anchorY).toFixed(2)));
  });
  // Smooth convergence home to unified wordmark at (0, 0)
  xs.push(0, 0);
  ys.push(0, 0);
  return { x: xs, y: ys };
};

// Pixel-matched official "جود" geometric Arabic paths centered at (0, 0) (3 tangent circles R=20.5, SW=7.4)
const ORIGINAL_DAL_PATH = 'M -61.5 0 A 20.5 20.5 0 1 1 -41 20.5 L -61.5 20.5';
const ORIGINAL_WAW_LOOP_PATH =
  'M 20.5 0 A 20.5 20.5 0 1 0 -20.5 0 A 20.5 20.5 0 1 0 20.5 0 Z';
const ORIGINAL_WAW_TAIL_PATH = 'M 20.5 0 L 20.5 16.5 A 20.5 20.5 0 0 1 0.5 37.0';
const ORIGINAL_JEEM_PATH = 'M 20.5 0 A 20.5 20.5 0 1 1 41 20.5 L 20.5 20.5';

const ORIGINAL_STROKE_WIDTH = 7.4;
const ORIGINAL_DOT_CX = 40.5;
const ORIGINAL_DOT_CY = 34.5;
const ORIGINAL_DOT_R = 5.8;

/**
 * Pixel-Matched Infinity Splash Stage:
 * 1. Woven concentric circular & elliptical orbital hairlines + nested edge-to-edge infinity loops.
 * 2. Glowing gradient infinity ribbon (∞) with luminous white center crossing halo.
 * 3. Original overlapping Arabic "جود" glyphs (blue د, magenta و, orange ج + dot) circulating smoothly
 *    along the infinity lines and then grouping into the single unified wordmark.
 */
const JoodFlashSplashStage: React.FC<JoodCenterpieceProps> = ({
  isExiting,
  isDark = false,
}) => {
  const uid = useId().replace(/:/g, '');

  const blue = isDark ? '#60A5FA' : '#0142A5';
  const magenta = isDark ? '#F472B6' : '#B9056F';
  const orange = isDark ? '#FB923C' : '#FD7112';
  const overlapDalWaw = isDark ? '#C084FC' : '#8F0367';
  const overlapWawJeem = isDark ? '#FB7185' : '#BF0329';

  // Orbit paths sampled directly along the drawn infinity curve before grouping into (0, 0)
  const dalOrbit = buildOrbitKeyframes(
    [1.18 * Math.PI, 1.38 * Math.PI, 1.56 * Math.PI, 1.76 * Math.PI, 1.96 * Math.PI, 2.12 * Math.PI, 1.88 * Math.PI],
    -41,
    0
  );
  const wawOrbit = buildOrbitKeyframes(
    [-0.28 * Math.PI, 0.04 * Math.PI, 0.36 * Math.PI, 0.72 * Math.PI, 1.04 * Math.PI, 1.38 * Math.PI, 1.78 * Math.PI],
    0,
    8
  );
  const jeemOrbit = buildOrbitKeyframes(
    [0.14 * Math.PI, 0.36 * Math.PI, 0.56 * Math.PI, 0.78 * Math.PI, 0.98 * Math.PI, 0.72 * Math.PI, 0.32 * Math.PI],
    41,
    8
  );

  // Keyframe timestamps over 3.2s circulation + lock-in choreography
  const orbitTimes = [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.88, 1];

  const sparkles = [
    { x: 64, y: 44, color: isDark ? '#93C5FD' : '#4F72C8', size: 8, delay: 0.2 },
    { x: 266, y: 41, color: isDark ? '#FDBA74' : '#F59E56', size: 8.5, delay: 0.55 },
    { x: 79, y: 232, color: isDark ? '#FDBA74' : '#F49A74', size: 7.5, delay: 0.85 },
    { x: 273, y: 230, color: isDark ? '#F472B6' : '#B84F8C', size: 8, delay: 0.4 },
  ];

  const wovenEllipses = [
    { cx: 180, cy: 130, rx: 112, ry: 90, rot: -16 },
    { cx: 180, cy: 130, rx: 112, ry: 90, rot: 16 },
    { cx: 176, cy: 132, rx: 106, ry: 94, rot: -38 },
    { cx: 184, cy: 128, rx: 106, ry: 94, rot: 38 },
    { cx: 180, cy: 130, rx: 98, ry: 98, rot: 0 },
  ];

  return (
    <motion.div
      className="relative flex w-full flex-1 flex-col items-center justify-center overflow-visible select-none"
      initial={{ opacity: 0 }}
      animate={isExiting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
      transition={{ duration: isExiting ? 0.35 : 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Luminous Soft White Center Aura Behind Crossing & Wordmark */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        initial={{ scale: 0.78, opacity: 0.45 }}
        animate={{ scale: [0.78, 1.05, 1], opacity: [0.45, 0.98, 0.92] }}
        transition={{ duration: 2.9, ease: 'easeInOut' }}
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(96,165,250,0.16) 45%, rgba(158,31,99,0.12) 72%, transparent 86%)'
            : 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.92) 44%, rgba(245,126,37,0.05) 74%, transparent 90%)',
        }}
      />

      {/* Full-Bleed Edge-to-Edge Orbital Rings + Glowing Infinity Ribbon + Original "جود" Logo */}
      <div className="relative -mx-5 flex w-[calc(100%+2.5rem)] items-center justify-center overflow-visible">
        <svg
          viewBox="0 0 360 260"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="JOOD"
        >
          <defs>
            <linearGradient id={`inf-ribbon-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor={isDark ? '#60A5FA' : '#5876C6'} />
              <stop offset="30%" stopColor={isDark ? '#818CF8' : '#7E68AF'} />
              <stop offset="50%" stopColor={isDark ? '#F472B6' : '#BC6C9B'} />
              <stop offset="72%" stopColor={isDark ? '#FB923C' : '#EF9677'} />
              <stop offset="100%" stopColor={isDark ? '#FDBA74' : '#F6A47C'} />
            </linearGradient>

            <linearGradient id={`inf-glow-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#0B4EA2" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#9E1F63" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F57E25" stopOpacity="0.14" />
            </linearGradient>

            <radialGradient id={`center-bloom-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.26' : '1'} />
              <stop offset="52%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.1' : '0.82'} />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            <mask id={`splash-dal-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
              <path
                d={ORIGINAL_DAL_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>

            <mask id={`splash-waw-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
              <path
                d={ORIGINAL_WAW_LOOP_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ORIGINAL_WAW_TAIL_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>

          {/* Outer Large Faint Circle + Woven Tilted Elliptical Rings + Nested Infinity Hairlines */}
          <motion.g
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '180px 130px' }}
          >
            {/* Outer delicate halo circle */}
            <circle
              cx="180"
              cy="130"
              r="118"
              fill="none"
              stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(148,160,192,0.28)'}
              strokeWidth="0.75"
            />

            {/* Woven elliptical orbital halo */}
            {wovenEllipses.map((el, i) => (
              <ellipse
                key={i}
                cx={el.cx}
                cy={el.cy}
                rx={el.rx}
                ry={el.ry}
                transform={`rotate(${el.rot} ${el.cx} ${el.cy})`}
                fill="none"
                stroke={isDark ? 'rgba(148,163,184,0.15)' : 'rgba(148,160,192,0.26)'}
                strokeWidth="0.75"
              />
            ))}

            {/* Outer Blue-Lavender Infinity Hairline Extending Past Screen Edges */}
            <path
              d={INFINITY_OUTER_BLUE_PATH}
              fill="none"
              stroke={isDark ? 'rgba(96,165,250,0.26)' : 'rgba(128,144,202,0.34)'}
              strokeWidth="1.25"
            />
            {/* Middle Warm-Peach Infinity Hairline */}
            <path
              d={INFINITY_MID_PEACH_PATH}
              fill="none"
              stroke={isDark ? 'rgba(251,146,60,0.26)' : 'rgba(244,162,130,0.4)'}
              strokeWidth="1.15"
            />
            {/* Inner Soft Plum-Lavender Infinity Hairline */}
            <path
              d={INFINITY_INNER_PLUM_PATH}
              fill="none"
              stroke={isDark ? 'rgba(244,114,182,0.2)' : 'rgba(201,164,197,0.36)'}
              strokeWidth="0.95"
            />
          </motion.g>

          {/* Main Luminous Infinity Ribbon (∞) */}
          <motion.path
            d={INFINITY_MAIN_PATH}
            fill="none"
            stroke={`url(#inf-glow-${uid})`}
            strokeWidth="13.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.15, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d={INFINITY_MAIN_PATH}
            fill="none"
            stroke={`url(#inf-ribbon-${uid})`}
            strokeWidth="7.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.1, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Soft Center Crossing Illumination Disc Fading Ribbon Behind "جود" */}
          <motion.circle
            cx="180"
            cy="130"
            r="64"
            fill={`url(#center-bloom-${uid})`}
            initial={{ scale: 0.65, opacity: 0.45 }}
            animate={{ scale: [0.7, 1.06, 1], opacity: [0.45, 1, 0.98] }}
            transition={{ duration: 3.0, ease: 'easeInOut' }}
            style={{ transformOrigin: '180px 130px' }}
          />

          {/* 4 Micro 4-Point Sparkles Framing the Orbital Field */}
          {sparkles.map((sp, i) => (
            <motion.g
              key={i}
              transform={`translate(${sp.x}, ${sp.y})`}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0.45, 1, 0.55], scale: [0.85, 1.15, 0.9] }}
              transition={{
                duration: 2.6,
                delay: sp.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path
                d={`M 0 ${-sp.size / 2} Q 0 0 ${sp.size / 2} 0 Q 0 0 0 ${sp.size / 2} Q 0 0 ${-sp.size / 2} 0 Q 0 0 0 ${-sp.size / 2} Z`}
                fill={sp.color}
              />
            </motion.g>
          ))}

          {/* Exact-Width Original Overlapping "جود" Letters Circulating & Grouping */}
          <g transform="translate(180, 124) scale(0.71)" style={{ isolation: 'isolate' }}>
            {/* Blue "د" */}
            <motion.g
              initial={{ x: dalOrbit.x[0], y: dalOrbit.y[0], scale: 0.72, opacity: 0, rotate: -14 }}
              animate={{
                x: dalOrbit.x,
                y: dalOrbit.y,
                scale: [0.72, 0.78, 0.8, 0.82, 0.8, 0.84, 0.9, 1.02, 1],
                rotate: [-14, 10, -8, 12, -6, 8, -4, 0, 0],
                opacity: [0, 1, 1, 1, 1, 1, 1, 0.15, 0],
              }}
              transition={{
                duration: 3.2,
                times: orbitTimes,
                ease: 'easeInOut',
              }}
              style={{
                transformOrigin: '-41px 0px',
                mixBlendMode: isDark ? 'screen' : 'multiply',
              }}
            >
              <path
                d={ORIGINAL_DAL_PATH}
                fill="none"
                stroke={blue}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Magenta "و" */}
            <motion.g
              initial={{ x: wawOrbit.x[0], y: wawOrbit.y[0], scale: 0.72, opacity: 0, rotate: 12 }}
              animate={{
                x: wawOrbit.x,
                y: wawOrbit.y,
                scale: [0.72, 0.78, 0.8, 0.82, 0.8, 0.85, 0.9, 1.02, 1],
                rotate: [12, -10, 8, -10, 6, -6, 4, 0, 0],
                opacity: [0, 1, 1, 1, 1, 1, 1, 0.15, 0],
              }}
              transition={{
                duration: 3.2,
                times: orbitTimes,
                ease: 'easeInOut',
              }}
              style={{
                transformOrigin: '0px 8px',
                mixBlendMode: isDark ? 'screen' : 'multiply',
              }}
            >
              <path
                d={ORIGINAL_WAW_LOOP_PATH}
                fill="none"
                stroke={magenta}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ORIGINAL_WAW_TAIL_PATH}
                fill="none"
                stroke={magenta}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Orange "ج" + Dot */}
            <motion.g
              initial={{ x: jeemOrbit.x[0], y: jeemOrbit.y[0], scale: 0.72, opacity: 0, rotate: 14 }}
              animate={{
                x: jeemOrbit.x,
                y: jeemOrbit.y,
                scale: [0.72, 0.78, 0.8, 0.82, 0.8, 0.85, 0.9, 1.02, 1],
                rotate: [14, -12, 10, -8, 10, -6, 4, 0, 0],
                opacity: [0, 1, 1, 1, 1, 1, 1, 0.15, 0],
              }}
              transition={{
                duration: 3.2,
                times: orbitTimes,
                ease: 'easeInOut',
              }}
              style={{
                transformOrigin: '41px 8px',
                mixBlendMode: isDark ? 'screen' : 'multiply',
              }}
            >
              <path
                d={ORIGINAL_JEEM_PATH}
                fill="none"
                stroke={orange}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={ORIGINAL_DOT_CX} cy={ORIGINAL_DOT_CY} r={ORIGINAL_DOT_R} fill={orange} />
            </motion.g>

            {/* Exact brand-color intersection overlay fading in smoothly on convergence */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0, 0, 0, 0, 0, 0.85, 1] }}
              transition={{ duration: 3.2, times: orbitTimes, ease: 'easeOut' }}
            >
              <path
                d={ORIGINAL_DAL_PATH}
                fill="none"
                stroke={blue}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ORIGINAL_WAW_LOOP_PATH}
                fill="none"
                stroke={magenta}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ORIGINAL_WAW_TAIL_PATH}
                fill="none"
                stroke={magenta}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={ORIGINAL_JEEM_PATH}
                fill="none"
                stroke={orange}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={ORIGINAL_DOT_CX} cy={ORIGINAL_DOT_CY} r={ORIGINAL_DOT_R} fill={orange} />
              <path
                d={ORIGINAL_WAW_LOOP_PATH}
                fill="none"
                stroke={overlapDalWaw}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
                mask={`url(#splash-dal-mask-${uid})`}
              />
              <path
                d={ORIGINAL_JEEM_PATH}
                fill="none"
                stroke={overlapWawJeem}
                strokeWidth={ORIGINAL_STROKE_WIDTH}
                strokeLinecap="round"
                strokeLinejoin="round"
                mask={`url(#splash-waw-mask-${uid})`}
              />
            </motion.g>
          </g>
        </svg>
      </div>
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

  // Split "Biometric sign-in · member@example.com" cleanly into stacked lines
  const hintParts = autoLoginHint ? autoLoginHint.split('·').map((s) => s.trim()) : [];
  const hintTitle = hintParts[0] || null;
  const hintEmail = hintParts[1] || null;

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
      {/* Top Header: Centered Qatar Foundation Logo + Discreet Audio Toggle */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-center pt-5"
        dir="ltr"
      >
        <div
          className={`shrink-0 ${
            isDark ? 'rounded-xl bg-white/95 px-3 py-1.5 shadow-xs' : ''
          }`}
        >
          <TransparentQfLogo className="h-16 w-auto object-contain" />
        </div>

        {/* Discreet Audio Toggle Button */}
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
          className={`absolute top-4 right-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
            isDark
              ? 'text-white/55 hover:bg-white/10 hover:text-white'
              : 'text-[#082B6B]/45 hover:bg-white/60 hover:text-[#082B6B]'
          }`}
          aria-label={isMuted ? (isAr ? 'تشغيل الموسيقى' : 'Unmute splash music') : (isAr ? 'كتم الموسيقى' : 'Mute splash music')}
          title={isMuted ? (isAr ? 'تشغيل الموسيقى' : 'Unmute splash music') : (isAr ? 'كتم الموسيقى' : 'Mute splash music')}
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </motion.header>

      {/* Center Stage: Edge-to-Edge Infinity Lines + Circulating Original JOOD (جود) Logo */}
      <JoodFlashSplashStage isExiting={isExiting} isDark={isDark} language={language} />

      {/* Bottom Status, Progress Bar & Qatar Foundation Procurement Attribution */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {hintTitle ? (
          <div className="mb-3.5 flex flex-col items-center">
            <p
              className={`text-[13px] font-bold tracking-tight ${
                isDark ? 'text-sky-200' : 'text-[#0B4EA2]'
              }`}
            >
              {hintTitle}
            </p>
            {hintEmail ? (
              <p
                className={`mt-0.5 text-[11px] font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {hintEmail}
              </p>
            ) : null}
          </div>
        ) : null}

        <div
          className={`mb-5 h-[3px] w-44 overflow-hidden rounded-full ${
            isDark ? 'bg-white/15' : 'bg-[#DCE4F0]'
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
          className={`text-[11px] font-bold tracking-tight ${
            isDark ? 'text-emerald-300' : 'text-[#0E4D3A]'
          }`}
        >
          {isAr
            ? 'بدعم من إدارة المشتريات في مؤسسة قطر'
            : 'Powered by Qatar Foundation Procurement'}
        </p>
        <p className={`mt-1 text-[9.5px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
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
 * Reusable static original geometric Arabic "جود" mark pixel-matched to the official logo
 * (concentric tangent circles R=20.5, exact plum #8F0367 & crimson #BF0329 intersections).
 */
export const OriginalJoodMark: React.FC<{
  isDark?: boolean;
  className?: string;
}> = ({ isDark = false, className = 'w-36 h-auto' }) => {
  const uid = useId().replace(/:/g, '');
  const blue = isDark ? '#60A5FA' : '#0142A5';
  const magenta = isDark ? '#F472B6' : '#B9056F';
  const orange = isDark ? '#FB923C' : '#FD7112';
  const overlapDalWaw = isDark ? '#C084FC' : '#8F0367';
  const overlapWawJeem = isDark ? '#FB7185' : '#BF0329';

  return (
    <svg
      viewBox="-66 -25 132 67"
      className={`block overflow-visible ${className}`}
      role="img"
      aria-label="JOOD"
    >
      <defs>
        <mask id={`dal-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
          <path
            d={ORIGINAL_DAL_PATH}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={ORIGINAL_STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
        <mask id={`waw-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
          <path
            d={ORIGINAL_WAW_LOOP_PATH}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={ORIGINAL_STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ORIGINAL_WAW_TAIL_PATH}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={ORIGINAL_STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      <g>
        <path
          d={ORIGINAL_DAL_PATH}
          fill="none"
          stroke={blue}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={ORIGINAL_WAW_LOOP_PATH}
          fill="none"
          stroke={magenta}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={ORIGINAL_WAW_TAIL_PATH}
          fill="none"
          stroke={magenta}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={ORIGINAL_JEEM_PATH}
          fill="none"
          stroke={orange}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={ORIGINAL_DOT_CX} cy={ORIGINAL_DOT_CY} r={ORIGINAL_DOT_R} fill={orange} />

        {/* Exact brand intersection colors */}
        <path
          d={ORIGINAL_WAW_LOOP_PATH}
          fill="none"
          stroke={overlapDalWaw}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#dal-mask-${uid})`}
        />
        <path
          d={ORIGINAL_JEEM_PATH}
          fill="none"
          stroke={overlapWawJeem}
          strokeWidth={ORIGINAL_STROKE_WIDTH}
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#waw-mask-${uid})`}
        />
      </g>
    </svg>
  );
};

/**
 * Signup / Login header matching client layout:
 * Left back circle button, top-centered Qatar Foundation logo, large centered original "جود" logo,
 * and clean Arabic/English program titles.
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
      {topSlot}

      {/* Top Navigation Row: Left Back Control + Top-Centered Qatar Foundation Logo */}
      <div className="relative z-10 flex items-center justify-center px-5 pt-2">
        <button
          type="button"
          onClick={onBack}
          className={`absolute top-2 left-5 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md shadow-xs transition active:scale-95 ${
            isDark
              ? 'border-white/20 bg-white/12 text-white hover:bg-white/20'
              : 'border-white/90 bg-white/90 text-[#0B4EA2] hover:bg-white'
          }`}
          aria-label={isAr ? 'العودة للبداية' : 'Back to Splash'}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 rtl:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div
          className={`shrink-0 ${
            isDark ? 'rounded-xl bg-white/95 px-2.5 py-1 shadow-xs' : ''
          }`}
        >
          <TransparentQfLogo className="h-13 w-auto object-contain" />
        </div>
      </div>

      {/* Centered Original "جود" Logo & Bilingual Program Subtitles */}
      <div className="relative z-10 mt-4 flex flex-col items-center px-6 text-center">
        <motion.div
          className="flex w-[156px] flex-col items-center select-none"
          aria-label="JOOD"
          dir="ltr"
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <OriginalJoodMark isDark={isDark} className="h-auto w-full" />

          <p
            dir="rtl"
            className={`font-arabic mt-2.5 w-full text-center text-[11.2px] leading-none font-bold whitespace-nowrap ${
              isDark ? 'text-slate-100' : 'text-[#1D2025]'
            }`}
          >
            برنامــــج جــــود للامتيــــــازات
          </p>
          <p
            className={`mt-1 w-full text-center text-[8.8px] leading-none font-semibold tracking-[0.115em] whitespace-nowrap uppercase ${
              isDark ? 'text-slate-300' : 'text-[#2E3138]'
            }`}
          >
            JOOD PRIVILEGE PROGRAM
          </p>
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
  const uid = useId().replace(/:/g, '');

  return (
    <div
      onClick={onExplore}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onExplore();
      }}
      className={`group relative mt-3.5 cursor-pointer overflow-hidden rounded-[22px] border p-4 transition active:scale-[0.99] ${
        isDark
          ? 'border-white/15 bg-[#0E2452]/90 shadow-[0_12px_28px_rgba(2,8,23,0.45)] hover:border-white/25'
          : 'border-[#ECECF0] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.055)] hover:border-[#DCE3EE]'
      }`}
    >
      {/* Top Row: Partner Tag + Mall of Qatar Chromatic Bars */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9.5px] font-bold ${
            isDark
              ? 'border-white/15 bg-white/10 text-white'
              : 'border-[#EAE6E0] bg-white text-[#154894]'
          }`}
        >
          <motion.span
            className="h-2 w-2 rounded-full bg-[#FF7F33]"
            animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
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

      {/* Main Content Split: Editorial Left + Upright Tri-Color Shopping Bags Right */}
      <div className="relative z-10 mt-2.5 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span
              className={`text-[28px] leading-none font-extrabold tracking-tight ${
                isDark ? 'text-[#F472B6]' : 'text-[#B91272]'
              }`}
            >
              100+
            </span>
            <span
              className={`text-[15px] font-extrabold tracking-tight ${
                isDark ? 'text-sky-200' : 'text-[#154894]'
              }`}
            >
              {isAr ? 'متجر' : 'Stores'}
            </span>
          </div>
          <p
            className={`mt-2 max-w-[165px] text-[11.5px] leading-snug font-medium ${
              isDark ? 'text-slate-300' : 'text-[#5C6678]'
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
            className="mt-3.5 inline-flex min-h-[36px] items-center gap-2 rounded-2xl bg-[#154894] px-4 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#0F3A7A] active:scale-95"
          >
            <span>{isAr ? 'استكشف الخصومات' : 'Explore Discounts'}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
          </button>
        </div>

        {/* Right Stage: Upright Tri-Color Shopping Bags Cluster with Official جود Badge + % Orbs */}
        <div className="relative flex h-[108px] w-[114px] shrink-0 items-center justify-center">
          {/* Floating Orange % Badge Top-Left */}
          <motion.div
            className="absolute top-1 left-0 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-[#FF7F33] text-[10px] font-extrabold text-white shadow-xs"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            %
          </motion.div>

          {/* Floating Blue % Badge Bottom-Right */}
          <motion.div
            className="absolute right-0 bottom-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-[#154894] text-[10px] font-extrabold text-white shadow-xs"
            animate={{ y: [0, 2.5, 0] }}
            transition={{ duration: 3.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            %
          </motion.div>

          {/* Upright Tri-Color Shopping Bags Cluster */}
          <motion.svg
            viewBox="0 0 112 96"
            className="relative z-10 h-[96px] w-[112px] overflow-visible"
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <defs>
              <mask id={`moq-dal-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
                <path
                  d={ORIGINAL_DAL_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
              <mask id={`moq-waw-mask-${uid}`} maskUnits="userSpaceOnUse" x="-75" y="-35" width="150" height="85">
                <path
                  d={ORIGINAL_WAW_LOOP_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={ORIGINAL_WAW_TAIL_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
            </defs>

            {/* Back Left Solid Cobalt Blue Bag */}
            <g>
              <path
                d="M22 33 C22 19, 41 19, 41 33"
                fill="none"
                stroke="#0066CC"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <rect x="13" y="31" width="38" height="47" rx="5.5" fill="#0066CC" />
            </g>

            {/* Back Right Solid Warm Orange Bag */}
            <g>
              <path
                d="M71 33 C71 19, 90 19, 90 33"
                fill="none"
                stroke="#FF7F33"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <rect x="61" y="31" width="38" height="47" rx="5.5" fill="#FF7F33" />
            </g>

            {/* Center Front Solid Magenta JOOD Bag */}
            <g>
              <path
                d="M44 25 C44 10, 68 10, 68 25"
                fill="none"
                stroke="#B12379"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <rect x="33" y="23" width="46" height="51" rx="6" fill="#B12379" />

              {/* Crisp White Card Label inside Center Bag */}
              <rect x="41" y="38.5" width="30" height="20" rx="3.2" fill="#FFFFFF" />

              {/* Official Mini Arabic جود Mark centered inside White Tag */}
              <g transform="translate(56, 47.4) scale(0.165)">
                <path
                  d={ORIGINAL_DAL_PATH}
                  fill="none"
                  stroke="#0142A5"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={ORIGINAL_WAW_LOOP_PATH}
                  fill="none"
                  stroke="#B9056F"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={ORIGINAL_WAW_TAIL_PATH}
                  fill="none"
                  stroke="#B9056F"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={ORIGINAL_JEEM_PATH}
                  fill="none"
                  stroke="#FD7112"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={ORIGINAL_DOT_CX} cy={ORIGINAL_DOT_CY} r={ORIGINAL_DOT_R} fill="#FD7112" />
                <path
                  d={ORIGINAL_WAW_LOOP_PATH}
                  fill="none"
                  stroke="#8F0367"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  mask={`url(#moq-dal-mask-${uid})`}
                />
                <path
                  d={ORIGINAL_JEEM_PATH}
                  fill="none"
                  stroke="#BF0329"
                  strokeWidth={ORIGINAL_STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  mask={`url(#moq-waw-mask-${uid})`}
                />
              </g>
            </g>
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


