"use client";

import { useEffect, useId, useRef } from "react";

let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

const PHASE_TONES = {
  green: "bg-[#58A646]/15 border-[#58A646]/30",
  blue: "bg-[#3FA9D6]/15 border-[#3FA9D6]/30",
  gold: "bg-[#D4A843]/20 border-[#D4A843]/40",
};

export default function Modal({ isOpen, onClose, data }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  // Animated close helper with fallback for browsers lacking overlay/discrete display transitions
  const requestAnimatedClose = async (dialog) => {
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    if (dialog.open) {
      dialog.close();
    }
  };

  // Sync React open state with native <dialog>.showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && data) {
      dialog.removeAttribute("data-closing");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      requestAnimatedClose(dialog);
    }
  }, [isOpen, data]);

  // Wire native close, cancel (for exit animation fallback), and light-dismiss fallback for browsers without `closedby`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    const handleCancel = (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        requestAnimatedClose(dialog);
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    // Fallback for browsers without <dialog closedby="any"> support (e.g., Safari)
    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        requestAnimatedClose(dialog);
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby={titleId}
      className={`hydra-dialog bg-white border border-[#DDE5DF] rounded-lg w-[calc(100%-2rem)] p-5 sm:p-7 text-[#111F17] shadow-2xl ${
        data?.pdfPreview || data?.videoUrl ? "max-w-4xl" : "max-w-lg"
      }`}
    >
      {data && (
        <div>
          <button
            type="button"
            autoFocus
            onClick={() => requestAnimatedClose(dialogRef.current)}
            className="absolute top-4 right-4 min-w-11 min-h-9 px-3 rounded-md bg-[#F4F8F5] hover:bg-[#EAF4EC] border border-[#DDE5DF] text-[#2F742C] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar ventana"
          >
            <span className="text-xs font-semibold">Cerrar</span>
          </button>

          {data.badge && (
            <div className="inline-flex items-center gap-1.5 bg-[#EAF4EC] text-[#1F6332] border border-[#C6DEC9] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-md mb-3">
              <span>{data.badge}</span>
            </div>
          )}

          <h2
            id={titleId}
            className="text-xl sm:text-2xl font-display font-bold text-[#2F742C] mb-4 pr-20 leading-snug"
          >
            {data.title}
          </h2>

          <div className="text-sm leading-relaxed space-y-3 bg-[#F7F9F7] p-4 sm:p-5 rounded-lg border border-[#E4ECE6] mb-5 max-h-[70vh] overflow-y-auto text-[#34443A]">
            {data.videoUrl && (
              <div className="rounded-md overflow-hidden bg-[#286426] aspect-video mb-3">
                <video
                  src={data.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                >
                  Tu navegador no soporta video HTML5.
                </video>
              </div>
            )}

            {data.pdfPreview && data.pdfUrl && (
              <div className="space-y-2.5">
                <div className="hidden sm:block rounded-md overflow-hidden border border-[#DDE5DF] bg-white h-[58vh]">
                  <iframe
                    src={data.pdfUrl}
                    title={data.title}
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="sm:hidden p-4 rounded-md bg-white border border-[#DDE5DF] text-center space-y-2">
                  <p className="text-sm font-semibold text-[#2F742C]">
                    Vista previa embebida optimizada para escritorio.
                  </p>
                  <p className="text-xs text-[#425247]">
                    Abre o descarga el PDF oficial directamente en tu dispositivo móvil con el botón inferior.
                  </p>
                </div>
              </div>
            )}

            {data.sections?.map((section, idx) => (
              <p key={idx}>
                {section.label && (
                  <strong className="text-[#111F17]">{section.label}: </strong>
                )}
                {section.text}
              </p>
            ))}

            {data.phases && (
              <div className="space-y-2.5">
                {data.phases.map((phase) => (
                  <div
                    key={phase.title}
                    className={`p-3.5 rounded-lg border ${
                      PHASE_TONES[phase.tone] || PHASE_TONES.green
                    }`}
                  >
                    <strong className="text-[#2F742C] block text-xs font-bold mb-0.5">
                      {phase.title}
                    </strong>
                    <span className="text-[#34443A] text-xs sm:text-sm leading-relaxed">
                      {phase.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-end gap-2.5">
            {data.pdfUrl && (
              <a
                href={data.pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-gradient text-white text-sm font-semibold px-5 py-2.5 min-h-11 rounded-md shadow-xs inline-flex items-center justify-center"
              >
                Descargar PDF oficial
              </a>
            )}
            <button
              type="button"
              onClick={() => requestAnimatedClose(dialogRef.current)}
              className="border border-[#CBD6CE] hover:border-[#1F6332] bg-white text-[#2F742C] text-sm font-semibold px-5 py-2.5 min-h-11 rounded-md hover:bg-[#F4F8F5] transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
