import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface InlinePdfViewerProps {
  url: string;
  isDark?: boolean;
}

export const InlinePdfViewer: React.FC<InlinePdfViewerProps> = ({ url, isDark = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) {
        setContainerWidth((prev) => (Math.abs(prev - next) > 4 ? next : prev));
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => updateWidth());
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (!url || containerWidth <= 0) return;

    let cancelled = false;
    const activeRenderTasks: Array<{ cancel: () => void }> = [];
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    const renderPdf = async () => {
      setLoading(true);
      setError(null);

      const host = pagesRef.current;
      if (host) {
        host.innerHTML = '';
      }

      try {
        loadingTask = pdfjsLib.getDocument({
          url,
          withCredentials: false,
        });

        const pdf = await loadingTask.promise;
        loadedDoc = pdf;

        if (cancelled || !pagesRef.current) return;

        const targetWidth = Math.max(containerWidth - 16, 200);
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) break;

          const page = await pdf.getPage(pageNum);
          if (cancelled) break;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = targetWidth / baseViewport.width;
          const displayViewport = page.getViewport({ scale: fitScale });
          const renderViewport = page.getViewport({ scale: fitScale * dpr });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(displayViewport.width)}px`;
          canvas.style.height = `${Math.floor(displayViewport.height)}px`;
          canvas.className = 'block w-full h-auto rounded-xl bg-white shadow-md select-none';
          canvas.oncontextmenu = (e) => e.preventDefault();

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          pagesRef.current?.appendChild(canvas);

          const renderTask = page.render({
            canvas,
            canvasContext: ctx,
            viewport: renderViewport,
          });
          activeRenderTasks.push(renderTask);

          await renderTask.promise;
        }

        if (!cancelled) {
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to render inline PDF:', err);
          setError('Unable to load PDF preview.');
          setLoading(false);
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      activeRenderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // ignore cancellation errors
        }
      });
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
      if (loadedDoc) {
        loadedDoc.cleanup().catch(() => {});
      }
    };
  }, [url, containerWidth]);

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      className="no-scrollbar relative h-full w-full flex-1 overflow-y-auto overflow-x-hidden p-2 select-none"
    >
      {loading ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div
            className={`h-7 w-7 animate-spin rounded-full border-2 border-t-transparent ${
              isDark ? 'border-white/70' : 'border-[#0B4EA2]'
            }`}
          />
        </div>
      ) : null}

      {error ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
          <p className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{error}</p>
        </div>
      ) : null}

      <div
        ref={pagesRef}
        className={`flex flex-col items-center gap-2.5 ${loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-200'}`}
      />
    </div>
  );
};
