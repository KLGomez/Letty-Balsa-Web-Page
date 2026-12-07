"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { ActiveVideoKey } from "@/components/AppShellContext";
import { EDITORIAL_EASE } from "@/components/sections/Reveal";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";

export interface VideoModalProps {
  videoKey: ActiveVideoKey;
  onClose: () => void;
}

interface VideoMeta {
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly src: string;
}

interface ResolvedVideoSource {
  readonly kind: "iframe" | "video";
  readonly url: string;
}

function resolveVideoSource(rawSrc: string): ResolvedVideoSource {
  const trimmed = rawSrc.trim();

  if (trimmed.includes("drive.google.com")) {
    const filePathMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const queryIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    const driveId = filePathMatch?.[1] ?? queryIdMatch?.[1];
    if (driveId) {
      return {
        kind: "iframe",
        url: `https://drive.google.com/file/d/${driveId}/preview`,
      };
    }
  }

  const youtubeShortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  const youtubeLongMatch = trimmed.match(
    /youtube\.com\/(?:watch\?v=|embed\/)([a-zA-Z0-9_-]+)/
  );
  const youtubeId = youtubeShortMatch?.[1] ?? youtubeLongMatch?.[1];
  if (youtubeId) {
    return {
      kind: "iframe",
      url: `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      kind: "iframe",
      url: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return {
    kind: "video",
    url: trimmed,
  };
}

function getVideoMeta(
  videoKey: Exclude<ActiveVideoKey, null>
): VideoMeta {
  const christian = landingContent.testimonials.items.find(
    (item) => item.videoKey === "christian"
  );
  const marcela = landingContent.testimonials.items.find(
    (item) => item.videoKey === "marcela"
  );

  switch (videoKey) {
    case "vsl":
      return {
        category: "Presentación VOICE METHOD®",
        title: landingContent.hero.vslLabel,
        description: `${siteConfig.founderName} · ${siteConfig.roleTitle}`,
        src: siteConfig.media.vslVideo,
      };
    case "christian":
      return {
        category: "Testimonio · Christian, IT Manager",
        title: `${christian?.name ?? "Christian"} · ${christian?.role ?? "IT Manager"}`,
        description: christian?.description ?? "",
        src: siteConfig.media.christianVideo,
      };
    case "marcela":
      return {
        category: "Testimonio · Marcela",
        title: `${marcela?.name ?? "Marcela"} · ${marcela?.role ?? siteConfig.brandName}`,
        description: marcela?.description ?? "",
        src: siteConfig.media.marcelaVideo,
      };
  }
}

export function VideoModal({ videoKey, onClose }: VideoModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isOpen = videoKey !== null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus();
    };
  }, [isOpen, onClose]);

  const videoMeta = videoKey ? getVideoMeta(videoKey) : null;
  const resolvedSource = videoMeta ? resolveVideoSource(videoMeta.src) : null;
  const hasVideoError =
    resolvedSource !== null && failedSrc === resolvedSource.url;

  return (
    <AnimatePresence>
      {videoMeta && (
        <motion.div
          key="video-backdrop"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 backdrop-blur-sm p-3 sm:p-6"
        >
          <motion.div
            key={`video-dialog-${videoKey}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-4xl bg-brand-navy border border-brand-gold text-brand-white shadow-2xl p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-brand-gold/25">
              <div>
                <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  {videoMeta.category}
                </span>
                <h2
                  id={titleId}
                  className="mt-1.5 font-sans text-lg sm:text-xl font-bold text-brand-white tracking-[-0.01em]"
                >
                  {videoMeta.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar reproductor de video"
                className="shrink-0 p-2 border border-brand-gold/35 text-brand-ivory hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Responsive Video Frame (supports Google Drive, YouTube, Vimeo and direct MP4) */}
            <div className="mt-5 bg-brand-navy-elevated border border-brand-gold/30 p-2 sm:p-3 flex items-center justify-center">
              {resolvedSource?.kind === "iframe" ? (
                <iframe
                  key={resolvedSource.url}
                  src={resolvedSource.url}
                  title={videoMeta.title}
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                  className="aspect-video w-full max-h-[75vh] border-0 bg-brand-navy"
                />
              ) : hasVideoError ? (
                <div className="w-full py-12 px-6 text-center bg-brand-navy border border-brand-gold/25">
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-brand-gold">
                    Recurso audiovisual no disponible temporalmente
                  </p>
                  <p className="mt-3 max-w-md mx-auto font-sans text-sm font-light text-brand-ivory/80 leading-relaxed">
                    Podés solicitar este material o coordinar tu entrevista
                    estratégica directamente con {siteConfig.founderName} por
                    WhatsApp al {siteConfig.contact.whatsappDisplay}.
                  </p>
                </div>
              ) : (
                <video
                  key={resolvedSource?.url}
                  src={resolvedSource?.url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => {
                    if (resolvedSource) {
                      setFailedSrc(resolvedSource.url);
                    }
                  }}
                  className="max-h-[75vh] w-auto max-w-full mx-auto block bg-brand-navy"
                />
              )}
            </div>

            {videoMeta.description && (
              <p className="mt-4 font-sans text-xs sm:text-sm font-light text-brand-ivory/80 leading-relaxed">
                {videoMeta.description}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
