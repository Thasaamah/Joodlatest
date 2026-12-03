import React, { useEffect, useState } from 'react';
import {
  ClientComment,
  SCREENS_META,
  ScreenId,
} from './data/joodData';
import { MobileAppPrototype } from './components/MobileAppPrototype';
import { ClientReviewPanel } from './components/ClientReviewPanel';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';

const COMMENTS_STORAGE_KEY = 'jood-prototype-client-comments-v1';

const APPROVED_SEQUENCE: ScreenId[] = [
  'splash',
  'login',
  'home',
  'offer-details',
  'digital-card',
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [selectedOfferId, setSelectedOfferId] = useState<string>('caribou-coffee');
  const [presentationMode, setPresentationMode] = useState(false);
  const [showReferenceSheet, setShowReferenceSheet] = useState(false);
  const [splashReplayKey, setSplashReplayKey] = useState(0);

  // Client review state
  const [comments, setComments] = useState<ClientComment[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMMENTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ClientComment[]) : [];
    } catch {
      return [];
    }
  });
  const [pinMode, setPinMode] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [pendingPinCoords, setPendingPinCoords] = useState<{ x: number; y: number } | null>(null);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [exportedNotice, setExportedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  // Keyboard navigation when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setShowReferenceSheet(false);
        setPinMode(false);
        if (presentationMode) setPresentationMode(false);
        return;
      }

      const idx = APPROVED_SEQUENCE.indexOf(currentScreen);
      if (idx === -1) return;

      if (e.key === 'ArrowRight') {
        const next = APPROVED_SEQUENCE[(idx + 1) % APPROVED_SEQUENCE.length];
        setCurrentScreen(next);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          APPROVED_SEQUENCE[(idx - 1 + APPROVED_SEQUENCE.length) % APPROVED_SEQUENCE.length];
        setCurrentScreen(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentScreen, presentationMode]);

  const handleStepApproved = (direction: -1 | 1) => {
    const idx = APPROVED_SEQUENCE.indexOf(currentScreen);
    const safeIdx = idx === -1 ? 2 : idx;
    const nextIdx = (safeIdx + direction + APPROVED_SEQUENCE.length) % APPROVED_SEQUENCE.length;
    setCurrentScreen(APPROVED_SEQUENCE[nextIdx]);
  };

  const handleCreatePinAt = (xPercent: number, yPercent: number) => {
    setPendingPinCoords({ x: xPercent, y: yPercent });
    setPinMode(false);
    setShowPins(true);
  };

  const handleAddComment = (payload: {
    text: string;
    author: string;
    category: ClientComment['category'];
  }) => {
    const meta = SCREENS_META.find((s) => s.id === currentScreen);
    const newComment: ClientComment = {
      id: `note-${Date.now()}`,
      screenId: currentScreen,
      screenLabel: meta ? meta.shortTitle : currentScreen,
      xPercent: pendingPinCoords?.x,
      yPercent: pendingPinCoords?.y,
      author: payload.author,
      text: payload.text,
      category: payload.category,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [newComment, ...prev]);
    setPendingPinCoords(null);
    setActiveCommentId(newComment.id);
  };

  const handleToggleResolve = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === 'open' ? 'resolved' : 'open' } : c
      )
    );
  };

  const handleDeleteComment = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    if (activeCommentId === id) setActiveCommentId(null);
  };

  const handleSelectComment = (comment: ClientComment) => {
    setCurrentScreen(comment.screenId);
    setActiveCommentId(comment.id);
  };

  const handleExportSummary = () => {
    const lines = [
      '# JOOD Mobile App — Client Review Notes',
      '',
      ...comments.map(
        (c, i) =>
          `${i + 1}. [${c.status.toUpperCase()}] **${c.screenLabel}** (${c.category}) — ${c.author}: ${c.text}`
      ),
    ];
    navigator.clipboard?.writeText(lines.join('\n'));
    setExportedNotice(true);
    window.setTimeout(() => setExportedNotice(false), 2400);
  };

  const handleLoadSampleComments = () => {
    const samples: ClientComment[] = [
      {
        id: 'sample-1',
        screenId: 'home',
        screenLabel: 'Home',
        xPercent: 79,
        yPercent: 31,
        author: 'Client',
        text: 'Make the QR thumbnail slightly larger on the Home card for quicker tap access.',
        category: 'Visual',
        status: 'open',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'sample-2',
        screenId: 'offer-details',
        screenLabel: 'Offer',
        xPercent: 50,
        yPercent: 25,
        author: 'Client',
        text: 'Ensure Caribou Coffee shows consistent 20% discount across Home and Offer Details.',
        category: 'Copy',
        status: 'open',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'sample-3',
        screenId: 'digital-card',
        screenLabel: 'My Card',
        xPercent: 50,
        yPercent: 72,
        author: 'Client',
        text: 'Confirm live QR refresh interval and Apple/Google Wallet pass availability.',
        category: 'Feature',
        status: 'open',
        createdAt: new Date().toISOString(),
      },
    ];
    setComments(samples);
    setActiveCommentId(samples[0].id);
  };

  const screenComments = comments.filter((c) => c.screenId === currentScreen);
  const currentMeta = SCREENS_META.find((s) => s.id === currentScreen) || SCREENS_META[0];

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-slate-900">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#prototype"
            onClick={(e) => {
              e.preventDefault();
              setCurrentScreen('home');
            }}
            className="text-lg font-extrabold tracking-tight text-[#082B6B] whitespace-nowrap shrink-0"
          >
            JOOD Prototype Studio
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setCurrentScreen('splash')}
              className="hover:text-[#082B6B] hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Launch
            </button>
            <button
              type="button"
              onClick={() => setCurrentScreen('login')}
              className="hover:text-[#082B6B] hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setCurrentScreen('home')}
              className="hover:text-[#082B6B] hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setCurrentScreen('digital-card')}
              className="hover:text-[#082B6B] hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Digital Card
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setPresentationMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B3B8C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#082B6B] whitespace-nowrap shrink-0"
            >
              {presentationMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Exit Clean View</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Present Clean</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main
        id="prototype"
        className={`mx-auto max-w-[1200px] px-4 py-8 sm:px-6 ${
          presentationMode ? 'flex flex-col items-center' : 'grid grid-cols-1 items-start gap-8 lg:grid-cols-12'
        }`}
      >
        {/* Left / Center Stage: Interactive Mobile Prototype */}
        <section
          className={`flex flex-col items-center ${
            presentationMode ? 'w-full' : 'lg:col-span-6'
          }`}
        >
          {/* Compact Controls Bar above Phone */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowReferenceSheet(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
            >
              <ImageIcon className="h-3.5 w-3.5 text-[#0B3B8C]" />
              <span>Approved Sheet</span>
            </button>

            {currentScreen === 'splash' ? (
              <button
                type="button"
                onClick={() => setSplashReplayKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#F37021]" />
                <span>Replay Splash</span>
              </button>
            ) : null}
          </div>

          {/* Interactive Device */}
          <MobileAppPrototype
            currentScreen={currentScreen}
            onNavigate={(screen) => {
              setCurrentScreen(screen);
              setPendingPinCoords(null);
            }}
            selectedOfferId={selectedOfferId}
            onSelectOffer={setSelectedOfferId}
            pinMode={pinMode}
            showPins={showPins && !presentationMode}
            screenComments={screenComments}
            activeCommentId={activeCommentId}
            onSelectComment={(id) => setActiveCommentId(id)}
            onCreatePinAt={handleCreatePinAt}
            splashReplayKey={splashReplayKey}
          />

          {/* Stepper below Device */}
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleStepApproved(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs hover:bg-slate-50"
              aria-label="Previous screen"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-center">
              <p className="text-xs font-bold text-slate-900">{currentMeta.title}</p>
              <p className="text-[11px] text-slate-500">Tap any card or button inside the phone</p>
            </div>
            <button
              type="button"
              onClick={() => handleStepApproved(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs hover:bg-slate-50"
              aria-label="Next screen"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Right Column: Client Review & Feedback Panel */}
        {!presentationMode ? (
          <div className="lg:col-span-6">
            <ClientReviewPanel
              currentScreen={currentScreen}
              onNavigate={(screen) => {
                setCurrentScreen(screen);
                setPendingPinCoords(null);
              }}
              comments={comments}
              pinMode={pinMode}
              onTogglePinMode={() => {
                setPinMode((v) => !v);
                setPendingPinCoords(null);
              }}
              showPins={showPins}
              onToggleShowPins={() => setShowPins((v) => !v)}
              pendingPinCoords={pendingPinCoords}
              onCancelPendingPin={() => setPendingPinCoords(null)}
              onAddComment={handleAddComment}
              onToggleResolve={handleToggleResolve}
              onDeleteComment={handleDeleteComment}
              activeCommentId={activeCommentId}
              onSelectComment={handleSelectComment}
              onExportSummary={handleExportSummary}
              exportedNotice={exportedNotice}
              onLoadSampleComments={handleLoadSampleComments}
            />
          </div>
        ) : null}
      </main>

      {/* Reference Approved Design Sheet Modal */}
      {showReferenceSheet ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowReferenceSheet(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Approved Design Reference Sheet
                </h2>
                <p className="text-xs text-slate-500">
                  Original 7-screen specification used to build this interactive prototype
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReferenceSheet(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Close reference sheet"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[calc(90vh-80px)] space-y-6 overflow-y-auto bg-slate-50 p-6">
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-600">
                  Client Light Splash Direction
                </p>
                <img
                  src="/assets/aistudio/image_5258ec18.png"
                  alt="Updated Light Splash Screen Reference"
                  className="mx-auto max-h-[42vh] w-auto rounded-xl border border-slate-200 bg-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-600">
                  Full 7-Screen Mobile Application Sheet
                </p>
                <img
                  src="/assets/aistudio/image_913c6ced.png"
                  alt="Approved JOOD Mobile Application Design Sheet"
                  className="mx-auto max-h-[65vh] w-auto rounded-xl border border-slate-200 bg-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
