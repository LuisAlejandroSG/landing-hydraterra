"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
} from "lucide-react";

/**
 * MediaLightboxModal — Native <dialog closedby="any"> fullscreen media & zoom viewer.
 * Follows Modern Web Guidance (`dialog`):
 * - No manual role="dialog", aria-modal, or body overflow lock.
 * - Uses showModal() + overscroll-behavior: contain in globals.css.
 * - Progressive Safari coordinate-based light-dismiss fallback when `closedBy` is unsupported.
 * - Click-to-zoom (1x <-> 2.2x) with pointer pan for photos, packaging & PDF pages.
 */
export default function MediaLightboxModal({
  items = [],
  activeIndex = -1,
  onClose,
  onSelectIndex,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [pdfPageIdx, setPdfPageIdx] = useState(0);

  const isOpen = activeIndex >= 0 && activeIndex < items.length;
  const item = isOpen ? items[activeIndex] : null;

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const navigateTo = useCallback(
    (nextIdx) => {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setPdfPageIdx(0);
      onSelectIndex?.(nextIdx);
    },
    [onSelectIndex]
  );

  // Open/close native <dialog> via showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive Safari fallback for `closedby="any"` (pointer coordinate test)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  // Keyboard navigation (Left/Right arrows, +/- zoom) while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateTo((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateTo((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(3, Math.round((z + 0.5) * 10) / 10));
      } else if (e.key === "-") {
        setZoom((z) => {
          const next = Math.max(1, Math.round((z - 0.5) * 10) / 10);
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      } else if (e.key === "0") {
        resetZoom();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, items.length, navigateTo, resetZoom]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = "";
    resetZoom();
    setPdfPageIdx(0);
    onClose?.();
  };

  const toggleZoom = () => {
    if (zoom > 1) {
      resetZoom();
    } else {
      setZoom(2.1);
    }
  };

  const handlePointerDown = (e) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const currentImageSrc =
    item?.type === "pdf" && item.pages?.length
      ? item.pages[Math.min(pdfPageIdx, item.pages.length - 1)]
      : item?.src;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleClose}
      className="m-auto w-[calc(100vw-1rem)] sm:w-[calc(100vw-3rem)] max-w-6xl max-h-[94vh] rounded-md bg-[#0F2C19] text-white p-0 border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.6)] backdrop:bg-[#0A1D11]/85 backdrop:backdrop-blur-md overflow-hidden"
    >
      {item && (
        <div className="flex flex-col max-h-[94vh]">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/12 bg-[#154726]/90">
            <div className="min-w-0 flex items-center gap-3">
              <span className="shrink-0 bg-[#DDA83F] text-[#154726] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded">
                {item.badge}
              </span>
              <h1
                id={titleId}
                className="font-sans text-sm sm:text-base font-extrabold text-white truncate"
              >
                {item.title}
              </h1>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {item.type !== "video" && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => {
                        const next = Math.max(1, Math.round((z - 0.5) * 10) / 10);
                        if (next === 1) setPan({ x: 0, y: 0 });
                        return next;
                      })
                    }
                    disabled={zoom <= 1}
                    aria-label="Alejar zoom"
                    className="w-9 h-9 rounded bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="hidden sm:inline text-xs font-bold text-white/80 min-w-10 text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) => Math.min(3, Math.round((z + 0.5) * 10) / 10))
                    }
                    disabled={zoom >= 3}
                    aria-label="Acercar zoom"
                    className="w-9 h-9 rounded bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  {zoom > 1 && (
                    <button
                      type="button"
                      onClick={resetZoom}
                      aria-label="Restablecer zoom"
                      className="w-9 h-9 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </>
              )}

              {item.downloadUrl && (
                <a
                  href={item.downloadUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#58A646] hover:bg-[#499239] text-white text-xs font-extrabold px-3.5 py-2 rounded transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Descargar PDF</span>
                </a>
              )}

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Cerrar visor"
                className="w-9 h-9 rounded bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div className="relative flex-1 min-h-[340px] sm:min-h-[480px] bg-[#0B1F12] flex items-center justify-center overflow-hidden select-none">
            {/* Prev / Next Navigation Buttons */}
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Elemento anterior"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded bg-[#154726]/85 hover:bg-[#58A646] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo((activeIndex + 1) % items.length)}
                  aria-label="Elemento siguiente"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded bg-[#154726]/85 hover:bg-[#58A646] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {item.type === "video" ? (
              <div className="w-full h-full flex items-center justify-center p-4 sm:p-6">
                <video
                  key={item.src}
                  src={item.src}
                  poster={item.poster}
                  width={item.width || 720}
                  height={item.height || 1280}
                  controls
                  autoPlay
                  playsInline
                  className={`max-h-[62vh] w-auto max-w-full rounded-md shadow-2xl bg-black ${
                    item.colorGrade ? "video-dlog-grade" : ""
                  }`}
                />
              </div>
            ) : (
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onDoubleClick={toggleZoom}
                onClick={() => {
                  if (!isDragging && zoom === 1) toggleZoom();
                }}
                className={`w-full h-full flex items-center justify-center p-4 sm:p-6 overflow-hidden ${
                  zoom > 1
                    ? isDragging
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in"
                }`}
              >
                <img
                  key={currentImageSrc}
                  src={currentImageSrc}
                  alt={item.title}
                  width={1200}
                  height={900}
                  decoding="async"
                  draggable={false}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  }}
                  className="max-h-[62vh] max-w-full w-auto h-auto object-contain rounded-md shadow-2xl transition-transform duration-200 ease-out will-change-transform"
                />
              </div>
            )}

            {/* Hint Pill */}
            {item.type !== "video" && (
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white/85 text-[11px] font-semibold px-3.5 py-1 rounded border border-white/15">
                {zoom > 1
                  ? "Arrastra para explorar · Doble clic para restablecer"
                  : "Haz clic en la imagen para hacer zoom"}
              </div>
            )}
          </div>

          {/* Multi-page PDF Switcher */}
          {item.type === "pdf" && item.pages?.length > 1 && (
            <div className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#123920] border-t border-white/10">
              <FileText className="w-4 h-4 text-[#DDA83F]" />
              <span className="text-xs font-bold text-white/80 mr-1">
                Páginas del documento:
              </span>
              {item.pages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPdfPageIdx(idx);
                    resetZoom();
                  }}
                  className={`px-3 py-1 rounded text-xs font-extrabold transition-colors cursor-pointer ${
                    pdfPageIdx === idx
                      ? "bg-[#DDA83F] text-[#154726]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  Pág. {idx + 1}
                </button>
              ))}
            </div>
          )}

          {/* Footer Caption + Filmstrip */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#154726] border-t border-white/12 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-3xl">
                {item.caption}
              </p>
              <span className="text-xs font-bold text-[#A6E28F] shrink-0">
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            {items.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {items.map((thumbItem, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={thumbItem.id}
                      type="button"
                      onClick={() => navigateTo(idx)}
                      aria-label={`Ver ${thumbItem.title}`}
                      className={`relative shrink-0 w-14 h-11 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? "border-[#DDA83F] scale-105 opacity-100"
                          : "border-white/15 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img
                        src={thumbItem.thumb || thumbItem.poster || thumbItem.src}
                        alt=""
                        aria-hidden="true"
                        width={56}
                        height={44}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
