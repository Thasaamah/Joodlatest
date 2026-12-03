import React, { useState } from 'react';
import { ClientComment, SCREENS_META, ScreenId } from '../data/joodData';
import {
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  Eye,
  EyeOff,
  MessageSquarePlus,
  RotateCcw,
  Trash2,
} from 'lucide-react';

interface ClientReviewPanelProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  comments: ClientComment[];
  pinMode: boolean;
  onTogglePinMode: () => void;
  showPins: boolean;
  onToggleShowPins: () => void;
  pendingPinCoords: { x: number; y: number } | null;
  onCancelPendingPin: () => void;
  onAddComment: (payload: {
    text: string;
    author: string;
    category: ClientComment['category'];
  }) => void;
  onToggleResolve: (id: string) => void;
  onDeleteComment: (id: string) => void;
  activeCommentId: string | null;
  onSelectComment: (comment: ClientComment) => void;
  onExportSummary: () => void;
  exportedNotice: boolean;
  onLoadSampleComments: () => void;
}

export const ClientReviewPanel: React.FC<ClientReviewPanelProps> = ({
  currentScreen,
  onNavigate,
  comments,
  pinMode,
  onTogglePinMode,
  showPins,
  onToggleShowPins,
  pendingPinCoords,
  onCancelPendingPin,
  onAddComment,
  onToggleResolve,
  onDeleteComment,
  activeCommentId,
  onSelectComment,
  onExportSummary,
  exportedNotice,
  onLoadSampleComments,
}) => {
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('Client');
  const [category, setCategory] = useState<ClientComment['category']>('UX Flow');
  const [filterScope, setFilterScope] = useState<'current' | 'all'>('all');

  const currentScreenMeta =
    SCREENS_META.find((s) => s.id === currentScreen) || SCREENS_META[0];

  const visibleComments =
    filterScope === 'current'
      ? comments.filter((c) => c.screenId === currentScreen)
      : comments;

  const openCount = comments.filter((c) => c.status === 'open').length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment({
      text: commentText.trim(),
      author: authorName.trim() || 'Client',
      category,
    });
    setCommentText('');
  };

  return (
    <aside className="flex flex-col gap-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
      {/* Screen Selector Strip */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold tracking-tight text-slate-900">
            Approved Design Screens
          </h2>
          <span className="text-xs text-slate-500">
            {currentScreenMeta.title}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          {currentScreenMeta.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SCREENS_META.map((screen) => {
            const active = screen.id === currentScreen;
            const count = comments.filter(
              (c) => c.screenId === screen.id && c.status === 'open'
            ).length;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => onNavigate(screen.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0B3B8C] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <span>{screen.shortTitle}</span>
                {count > 0 ? (
                  <span
                    className={`font-mono-num text-[10px] ${
                      active ? 'text-white/85' : 'text-[#F37021]'
                    }`}
                  >
                    ({count})
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-slate-100" />

      {/* Client Review Controls */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold tracking-tight text-slate-900">
              Client Review Notes
            </h2>
            <p className="text-xs text-slate-500">
              <span className="font-mono-num">{openCount}</span> open
              <span aria-hidden="true"> · </span>
              <span className="font-mono-num">{comments.length}</span> total
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onTogglePinMode}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pinMode
                  ? 'bg-[#F37021] text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Crosshair className="h-3.5 w-3.5" />
              <span>{pinMode ? 'Cancel Pin' : 'Pin Screen'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleShowPins}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              title={showPins ? 'Hide pins on phone' : 'Show pins on phone'}
              aria-label={showPins ? 'Hide pins on phone' : 'Show pins on phone'}
            >
              {showPins ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* New Comment Composer */}
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5 rounded-2xl bg-[#F8FAFC] p-3.5">
          {pendingPinCoords ? (
            <div className="flex items-center justify-between text-xs font-semibold text-[#0B3B8C]">
              <span>
                Pin attached at {pendingPinCoords.x}%, {pendingPinCoords.y}% on{' '}
                {currentScreenMeta.shortTitle}
              </span>
              <button
                type="button"
                onClick={onCancelPendingPin}
                className="text-slate-500 hover:text-slate-800"
              >
                Clear
              </button>
            </div>
          ) : null}

          <textarea
            rows={2}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder={`Log client feedback for ${currentScreenMeta.title}...`}
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0B3B8C] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                aria-label="Reviewer name"
                className="w-24 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#0B3B8C] focus:outline-none"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ClientComment['category'])}
                aria-label="Comment category"
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 focus:border-[#0B3B8C] focus:outline-none"
              >
                <option value="UX Flow">UX Flow</option>
                <option value="Visual">Visual</option>
                <option value="Copy">Copy</option>
                <option value="Feature">Feature</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={!commentText.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B3B8C] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#082B6B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              <span>Save Note</span>
            </button>
          </div>
        </form>

        {/* Filter & Export Bar */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setFilterScope('all')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                filterScope === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Screens
            </button>
            <button
              type="button"
              onClick={() => setFilterScope('current')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                filterScope === 'current'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              This Screen
            </button>
          </div>

          <button
            type="button"
            onClick={onExportSummary}
            disabled={comments.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-[#0B3B8C]" />
            <span>{exportedNotice ? 'Copied Summary' : 'Copy Summary'}</span>
          </button>
        </div>

        {/* Comments List */}
        <div className="mt-3 max-h-[260px] space-y-2 overflow-y-auto pr-0.5">
          {visibleComments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-6 text-center">
              <p className="text-xs font-medium text-slate-600">
                No client notes recorded{filterScope === 'current' ? ' for this screen' : ''} yet.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Click &ldquo;Pin Screen&rdquo; to mark an exact element, or type feedback above.
              </p>
              {comments.length === 0 ? (
                <button
                  type="button"
                  onClick={onLoadSampleComments}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Load Example Review Agenda
                </button>
              ) : null}
            </div>
          ) : (
            visibleComments.map((item) => {
              const isSelected = activeCommentId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectComment(item)}
                  className={`cursor-pointer rounded-2xl border p-3 transition ${
                    isSelected
                      ? 'border-[#0B3B8C] bg-[#F0F5FF]'
                      : 'border-slate-200/80 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="font-bold text-slate-900">{item.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.screenLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <div
                      className="flex items-center gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleResolve(item.id)}
                        className={`rounded-md p-1 transition ${
                          item.status === 'resolved'
                            ? 'text-emerald-600 hover:bg-emerald-50'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-emerald-600'
                        }`}
                        title={
                          item.status === 'resolved' ? 'Reopen note' : 'Mark resolved'
                        }
                      >
                        {item.status === 'resolved' ? (
                          <RotateCcw className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteComment(item.id)}
                        className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title="Delete note"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      item.status === 'resolved'
                        ? 'text-slate-400 line-through'
                        : 'text-slate-700'
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
};
