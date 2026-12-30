import React, { useState } from 'react';
import { ChevronRight, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  variant?: 'pill' | 'row';
  isDark?: boolean;
  isAr?: boolean;
  onToast?: (msg: string) => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'pill',
  isDark = false,
  isAr = false,
  onToast,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onToast?.(isAr ? 'تم تثبيت تطبيق جود' : 'JOOD app installed');
      }
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const iosGuideModal = showIOSGuide ? (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-sm"
      onClick={() => setShowIOSGuide(false)}
    >
      <div
        className={`w-full max-w-[400px] rounded-t-[28px] border-t p-5 backdrop-blur-2xl ${
          isDark
            ? 'border-white/20 bg-[#0B1E47]/85 text-white shadow-[0_-16px_42px_rgba(2,6,23,0.65)]'
            : 'border-white/90 bg-white/85 text-slate-900 shadow-[0_-16px_42px_rgba(11,78,162,0.16)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`mx-auto mb-3 h-1 w-10 rounded-full ${
            isDark ? 'bg-white/25' : 'bg-slate-300/80'
          }`}
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4.5 w-4.5 text-[#0B4EA2]" />
            <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
              {isAr ? 'تثبيت تطبيق جود على آيفون' : 'Install JOOD on iPhone / iPad'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowIOSGuide(false)}
            className={`rounded-full p-1 ${
              isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-500 hover:bg-white/70'
            }`}
            aria-label={isAr ? 'إغلاق' : 'Close'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`mt-3 space-y-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed ${
            isDark
              ? 'border-white/14 bg-white/[0.06] text-slate-200'
              : 'border-white/80 bg-white/55 text-slate-700'
          }`}
        >
          <p className="flex items-center gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B4EA2] text-[10px] font-bold text-white">
              1
            </span>
            <span>
              {isAr ? (
                <>
                  اضغط على زر <strong>المشاركة</strong> <Share className="inline h-3.5 w-3.5" /> في شريط Safari.
                </>
              ) : (
                <>
                  Tap the <strong>Share</strong> button <Share className="inline h-3.5 w-3.5" /> in Safari.
                </>
              )}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9E1F63] text-[10px] font-bold text-white">
              2
            </span>
            <span>
              {isAr ? (
                <>
                  مرر للأسفل واضغط <strong>إضافة إلى الشاشة الرئيسية</strong>.
                </>
              ) : (
                <>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </>
              )}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowIOSGuide(false)}
          className="mt-4 min-h-[42px] w-full rounded-full bg-[#0B4EA2] text-xs font-bold text-white"
        >
          {isAr ? 'حسناً' : 'Got it'}
        </button>
      </div>
    </div>
  ) : null;

  if (variant === 'row') {
    return (
      <>
        <button
          type="button"
          onClick={handleAction}
          className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 transition ${
            isAr ? 'text-right' : 'text-left'
          } ${isDark ? 'hover:bg-white/5' : 'hover:bg-[#F8FAFE]'}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border ${
                isDark
                  ? 'border-sky-400/35 bg-sky-500/20'
                  : 'border-[#0B4EA2]/15 bg-[#EFF5FF]'
              }`}
            >
              <Download className={`h-4 w-4 ${isDark ? 'text-sky-300' : 'text-[#0B4EA2]'}`} />
            </div>
            <div className="min-w-0">
              <p className={`text-[12px] font-bold ${isDark ? 'text-white' : 'text-[#082B6B]'}`}>
                {isAr ? 'تثبيت تطبيق جود' : 'Install JOOD App'}
              </p>
              <p className="truncate text-[10px] font-medium text-slate-400">
                {isIOS
                  ? isAr
                    ? 'إضافة إلى الشاشة الرئيسية'
                    : 'Add to iPhone Home Screen'
                  : isAr
                    ? 'الوصول الفوري للعروض المحفوظة'
                    : 'Launch full-screen with saved access'}
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
        </button>
        {iosGuideModal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleAction}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-bold backdrop-blur-md transition active:scale-95 ${
          isDark
            ? 'border-white/22 bg-white/[0.12] text-white hover:bg-white/20'
            : 'border-white/85 bg-white/68 text-[#0B4EA2] shadow-xs hover:bg-white/90'
        }`}
      >
        <Download className="h-3 w-3" />
        <span>{isAr ? 'تثبيت' : 'Install'}</span>
      </button>
      {iosGuideModal}
    </>
  );
};

export const OfflineIndicator: React.FC<{ isAr?: boolean }> = ({ isAr = false }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="pointer-events-none absolute inset-x-4 top-3 z-50 flex justify-center">
      <div className="flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-500/90 px-3 py-1 text-[10.5px] font-bold text-white shadow-md backdrop-blur-xl">
        <WifiOff className="h-3 w-3" />
        <span>
          {isAr
            ? 'لا يوجد اتصال — العروض المحفوظة متاحة'
            : 'No Connection — Saved offers & card ready'}
        </span>
      </div>
    </div>
  );
};
