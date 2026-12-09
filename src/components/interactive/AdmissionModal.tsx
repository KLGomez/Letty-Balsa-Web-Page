"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Mail,
  MessageCircle,
  X,
} from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/sections/Reveal";
import { BrandButton } from "@/components/ui";
import {
  type AdmissionLevelId,
  type AdmissionProfileId,
  type AdmissionUrgencyId,
  landingContent,
} from "@/data/landingContent";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export interface AdmissionModalProps {
  isOpen: boolean;
  presetProgramId: string | null;
  onClose: () => void;
}

interface PresetProgramSummary {
  readonly id: string;
  readonly tier: string;
  readonly title: string;
  readonly investment: string;
  readonly timeframe: string;
  readonly rationale: string;
}

type ModalStep = "preset" | "profile" | "level" | "urgency" | "result";

function resolvePresetProgram(
  programId: string | null
): PresetProgramSummary | null {
  if (!programId) {
    return null;
  }

  const { programs, experiences } = landingContent;

  if (programId === programs.eliteVoice.id) {
    return {
      id: programs.eliteVoice.id,
      tier: programs.eliteVoice.tier,
      title: programs.eliteVoice.title,
      investment: programs.eliteVoice.investment,
      timeframe: `${programs.eliteVoice.duration} · ${programs.eliteVoice.prerequisite}`,
      rationale: programs.eliteVoice.description,
    };
  }

  const oneToOne = programs.oneToOnePackages.items.find(
    (item) => item.id === programId
  );
  if (oneToOne) {
    return {
      id: oneToOne.id,
      tier: programs.oneToOnePackages.title.toUpperCase(),
      title: oneToOne.name,
      investment: oneToOne.investment,
      timeframe: `${oneToOne.hours} horas · ${oneToOne.window} · ${oneToOne.paymentScheme}`,
      rationale: oneToOne.idealFor,
    };
  }

  if (programId === programs.emergencySessions.id) {
    return {
      id: programs.emergencySessions.id,
      tier: programs.emergencySessions.tier,
      title: programs.emergencySessions.title,
      investment: programs.emergencySessions.investment,
      timeframe: `${programs.emergencySessions.bookingWindow} · ${programs.emergencySessions.followUpInvestment}`,
      rationale: programs.emergencySessions.description,
    };
  }

  if (programId === programs.executiveStrategyDivision.id) {
    return {
      id: programs.executiveStrategyDivision.id,
      tier: programs.executiveStrategyDivision.tier,
      title: programs.executiveStrategyDivision.title,
      investment: programs.executiveStrategyDivision.investment,
      timeframe: programs.executiveStrategyDivision.prerequisite,
      rationale: programs.executiveStrategyDivision.description,
    };
  }

  if (programId === programs.voiceFoundations.id) {
    return {
      id: programs.voiceFoundations.id,
      tier: programs.voiceFoundations.tier,
      title: programs.voiceFoundations.title,
      investment: programs.voiceFoundations.investment,
      timeframe: `${programs.voiceFoundations.targetLevel} · ${programs.voiceFoundations.format}`,
      rationale: programs.voiceFoundations.description,
    };
  }

  if (programId === programs.fluencyKits.id) {
    return {
      id: programs.fluencyKits.id,
      tier: programs.fluencyKits.tier,
      title: programs.fluencyKits.title,
      investment: programs.fluencyKits.investment,
      timeframe: programs.fluencyKits.format,
      rationale: programs.fluencyKits.description,
    };
  }

  if (programId === "cmp-experiences") {
    return {
      id: "cmp-experiences",
      tier: "INVITATION ONLY · ENCUENTROS CURADOS",
      title: `${siteConfig.brandName} Experiences`,
      investment: experiences.investment,
      timeframe: experiences.groupParameters,
      rationale: experiences.description,
    };
  }

  return null;
}

export function AdmissionModal({
  isOpen,
  presetProgramId,
  onClose,
}: AdmissionModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="admission-backdrop"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key={`admission-dialog-${presetProgramId ?? "default"}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-3xl bg-brand-navy border border-brand-gold text-brand-white shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
          >
            <AdmissionModalBody
              key={presetProgramId ?? "default"}
              titleId={titleId}
              presetProgramId={presetProgramId}
              onClose={onClose}
              closeButtonRef={closeButtonRef}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AdmissionModalBodyProps {
  titleId: string;
  presetProgramId: string | null;
  onClose: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
}

function AdmissionModalBody({
  titleId,
  presetProgramId,
  onClose,
  closeButtonRef,
}: AdmissionModalBodyProps) {
  const { admissionFlow } = landingContent;
  const presetProgram = useMemo(
    () => resolvePresetProgram(presetProgramId),
    [presetProgramId]
  );

  const [step, setStep] = useState<ModalStep>(
    presetProgram ? "preset" : "profile"
  );
  const [profileId, setProfileId] = useState<AdmissionProfileId | null>(null);
  const [levelId, setLevelId] = useState<AdmissionLevelId | null>(null);
  const [urgencyId, setUrgencyId] = useState<AdmissionUrgencyId | null>(null);
  const [usedPresetDirect, setUsedPresetDirect] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contextNote, setContextNote] = useState("");

  const selectedProfile = useMemo(
    () => admissionFlow.profiles.find((p) => p.id === profileId) ?? null,
    [admissionFlow.profiles, profileId]
  );
  const selectedLevel = useMemo(
    () => admissionFlow.levels.find((l) => l.id === levelId) ?? null,
    [admissionFlow.levels, levelId]
  );
  const selectedUrgency = useMemo(
    () => admissionFlow.urgencies.find((u) => u.id === urgencyId) ?? null,
    [admissionFlow.urgencies, urgencyId]
  );

  const qualifierRecommendation = useMemo(() => {
    if (!levelId || !urgencyId) {
      return null;
    }
    return admissionFlow.recommendations[levelId][urgencyId];
  }, [admissionFlow.recommendations, levelId, urgencyId]);

  const activeOutcome = useMemo(() => {
    if (usedPresetDirect && presetProgram) {
      return {
        programId: presetProgram.id,
        programName: presetProgram.title,
        investment: presetProgram.investment,
        timeframe: presetProgram.timeframe,
        rationale: presetProgram.rationale,
        secondaryOption: undefined as string | undefined,
        isPresetDirect: true,
      };
    }

    if (qualifierRecommendation) {
      return {
        programId: qualifierRecommendation.programId,
        programName: qualifierRecommendation.programName,
        investment: qualifierRecommendation.investment,
        timeframe: qualifierRecommendation.timeframe,
        rationale: qualifierRecommendation.rationale,
        secondaryOption: qualifierRecommendation.secondaryOption,
        isPresetDirect: false,
      };
    }

    return null;
  }, [presetProgram, qualifierRecommendation, usedPresetDirect]);

  const isUrgentWindow =
    urgencyId === "INMEDIATA_14D" ||
    activeOutcome?.programId === "emergency-sessions" ||
    activeOutcome?.programId === "emergency-or-esd";

  const formattedMessage = useMemo(() => {
    if (!activeOutcome) {
      return "";
    }

    const lines: string[] = [
      `Estimada Letty, solicito coordinar una entrevista estratégica de admisión en ${siteConfig.brandName}.`,
    ];

    const trimmedName = contactName.trim();
    if (trimmedName) {
      lines.push(`Nombre / Rol / Empresa: ${trimmedName}`);
    }

    lines.push(`Línea de interés: ${activeOutcome.programName}`);

    if (!activeOutcome.isPresetDirect) {
      if (selectedProfile) {
        lines.push(`Perfil: ${selectedProfile.label}`);
      }
      if (selectedLevel) {
        lines.push(`Nivel estimado: ${selectedLevel.label}`);
      }
      if (selectedUrgency) {
        lines.push(`Horizonte: ${selectedUrgency.label}`);
      }
    }

    const trimmedContext = contextNote.trim();
    if (trimmedContext) {
      lines.push(`Contexto de la próxima conversación: ${trimmedContext}`);
    }

    lines.push(
      "Quedo a disposición para confirmar día y horario de la entrevista. Muchas gracias."
    );

    return lines.join("\n");
  }, [
    activeOutcome,
    contactName,
    contextNote,
    selectedLevel,
    selectedProfile,
    selectedUrgency,
  ]);

  const bookingUrl = siteConfig.contact.bookingUrl.trim();
  const hasBookingUrl = bookingUrl.length > 0;
  const whatsappHref = getWhatsAppUrl(formattedMessage);
  const mailtoHref = activeOutcome
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        `Entrevista Estratégica — ${activeOutcome.programName} | ${siteConfig.brandName}`
      )}&body=${encodeURIComponent(formattedMessage)}`
    : `mailto:${siteConfig.contact.email}`;

  const currentStepIndex =
    step === "profile" ? 0 : step === "level" ? 1 : step === "urgency" ? 2 : -1;

  return (
    <div className="p-6 sm:p-9">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-brand-gold/25">
        <div>
          <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
            {admissionFlow.eyebrow}
          </span>
          <h2
            id={titleId}
            className="mt-2 font-sans text-xl sm:text-2xl font-bold text-brand-white tracking-[-0.02em]"
          >
            {admissionFlow.headline.prefix}
            <span className="font-serif italic font-normal text-brand-gold text-[1.12em]">
              {admissionFlow.headline.accent}
            </span>
            {admissionFlow.headline.suffix}
          </h2>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana de admisión"
          className="shrink-0 p-2 border border-brand-gold/35 text-brand-ivory hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Step Indicator for 3-step qualifier */}
      {(step === "profile" || step === "level" || step === "urgency") && (
        <div
          className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2"
          aria-label="Progreso del cualificador"
        >
          {admissionFlow.steps.map((stepLabel, idx) => {
            const isActive = idx === currentStepIndex;
            const isCompleted =
              (idx === 0 && profileId !== null && currentStepIndex > 0) ||
              (idx === 1 && levelId !== null && currentStepIndex > 1);
            const targetStep: ModalStep =
              idx === 0 ? "profile" : idx === 1 ? "level" : "urgency";

            return (
              <button
                key={stepLabel}
                type="button"
                disabled={!isCompleted && !isActive}
                onClick={() => {
                  if (isCompleted) {
                    setStep(targetStep);
                  }
                }}
                className={`px-3.5 py-2.5 border text-left font-sans text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors flex items-center justify-between gap-2 ${
                  isActive
                    ? "bg-brand-gold text-brand-navy border-brand-gold"
                    : isCompleted
                      ? "bg-brand-navy-elevated text-brand-ivory border-brand-gold/50 hover:border-brand-gold cursor-pointer"
                      : "bg-brand-navy-elevated/50 text-brand-ivory/60 border-brand-gold/20 cursor-default"
                }`}
              >
                <span className="truncate">{stepLabel}</span>
                {isCompleted && (
                  <Check className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* VIEW: PRESET PROGRAM SUMMARY */}
      {step === "preset" && presetProgram && (
        <div className="mt-6 space-y-6">
          <div className="bg-brand-navy-elevated border border-brand-gold/40 p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                {presetProgram.tier}
              </span>
              <span className="font-serif text-2xl sm:text-3xl text-brand-gold leading-none">
                {presetProgram.investment}
              </span>
            </div>

            <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-brand-white">
              {presetProgram.title}
            </h3>

            <p className="mt-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80">
              {presetProgram.timeframe}
            </p>

            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/90">
              {presetProgram.rationale}
            </p>
          </div>

          <p className="font-sans text-xs sm:text-sm font-light text-brand-ivory/80 leading-relaxed">
            Podés pasar directamente a coordinar tu entrevista para esta línea
            o completar el filtro estratégico de 3 pasos para confirmar si es el
            formato óptimo para tu nivel y horizonte actual.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5">
            <BrandButton
              variant="primary"
              size="md"
              fullWidth
              icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
              onClick={() => {
                setUsedPresetDirect(true);
                setStep("result");
              }}
            >
              Coordinar entrevista directa
            </BrandButton>

            <BrandButton
              variant="outline-gold"
              size="md"
              fullWidth
              onClick={() => {
                setUsedPresetDirect(false);
                setStep("profile");
              }}
            >
              Completar los 3 filtros
            </BrandButton>
          </div>
        </div>
      )}

      {/* VIEW: STEP 1 — PROFILE */}
      {step === "profile" && (
        <div className="mt-6">
          <p className="font-sans text-sm font-light text-brand-ivory/85 leading-relaxed">
            {admissionFlow.subheadline}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {admissionFlow.profiles.map((profile) => {
              const selected = profileId === profile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => {
                    setProfileId(profile.id);
                    setUsedPresetDirect(false);
                    setStep("level");
                  }}
                  className={`text-left p-4 sm:p-5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold ${
                    selected
                      ? "bg-brand-navy-elevated border-brand-gold"
                      : "bg-brand-navy-elevated/70 border-brand-gold/25 hover:border-brand-gold"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-sans text-sm sm:text-base font-semibold text-brand-white">
                      {profile.label}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-brand-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 font-sans text-xs font-light leading-relaxed text-brand-ivory/80">
                    {profile.detail}
                  </p>
                </button>
              );
            })}
          </div>

          {presetProgram && (
            <div className="mt-6 pt-4 border-t border-brand-gold/20">
              <button
                type="button"
                onClick={() => setStep("preset")}
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80 hover:text-brand-gold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Volver a {presetProgram.title}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW: STEP 2 — LEVEL */}
      {step === "level" && (
        <div className="mt-6">
          <div className="space-y-3.5">
            {admissionFlow.levels.map((level) => {
              const selected = levelId === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => {
                    setLevelId(level.id);
                    setStep("urgency");
                  }}
                  className={`w-full text-left p-5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold ${
                    selected
                      ? "bg-brand-navy-elevated border-brand-gold"
                      : "bg-brand-navy-elevated/70 border-brand-gold/25 hover:border-brand-gold"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-sans text-sm sm:text-base font-semibold text-brand-white">
                        {level.label}
                      </span>
                      <p className="mt-1.5 font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/85">
                        {level.detail}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-brand-gold shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-brand-gold/20">
            <button
              type="button"
              onClick={() => setStep("profile")}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Volver al paso anterior</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW: STEP 3 — URGENCY */}
      {step === "urgency" && (
        <div className="mt-6">
          <div className="space-y-3.5">
            {admissionFlow.urgencies.map((urgency) => {
              const selected = urgencyId === urgency.id;
              const isImmediate = urgency.id === "INMEDIATA_14D";

              return (
                <button
                  key={urgency.id}
                  type="button"
                  onClick={() => {
                    setUrgencyId(urgency.id);
                    setStep("result");
                  }}
                  className={`w-full text-left p-5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold ${
                    selected
                      ? "bg-brand-navy-elevated border-brand-gold"
                      : "bg-brand-navy-elevated/70 border-brand-gold/25 hover:border-brand-gold"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {isImmediate && (
                        <span className="inline-block mb-2 border border-brand-gold/60 bg-brand-navy px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                          Atención prioritaria · Ventana 48h
                        </span>
                      )}
                      <p className="font-sans text-sm sm:text-base font-semibold text-brand-white">
                        {urgency.label}
                      </p>
                      <p className="mt-1.5 font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/85">
                        {urgency.detail}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-brand-gold shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-brand-gold/20">
            <button
              type="button"
              onClick={() => setStep("level")}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Volver al paso anterior</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW: RESULT & CONVERSION ROUTING */}
      {step === "result" && activeOutcome && (
        <div className="mt-6 space-y-6">
          {isUrgentWindow && (
            <div className="border border-brand-gold bg-brand-navy-elevated px-4 py-3 flex items-start gap-3">
              <AlertTriangle
                className="w-4 h-4 text-brand-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-sans text-xs sm:text-sm text-brand-ivory leading-relaxed">
                <strong className="font-semibold text-brand-gold">
                  Prioridad de evento inminente (&lt;14 días):
                </strong>{" "}
                Emergency Sessions se reservan hasta 48 horas antes de tu
                instancia crítica para activar voz, simulación y protocolo
                Executive Performance Reset™.
              </p>
            </div>
          )}

          <div className="bg-brand-navy-elevated border border-brand-gold/45 p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                {activeOutcome.isPresetDirect
                  ? "Línea seleccionada"
                  : "Recomendación estratégica"}
              </span>
              <span className="font-serif text-2xl sm:text-3xl text-brand-gold leading-none">
                {activeOutcome.investment}
              </span>
            </div>

            <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-brand-white">
              {activeOutcome.programName}
            </h3>

            <p className="mt-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80">
              {activeOutcome.timeframe}
            </p>

            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/90">
              {activeOutcome.rationale}
            </p>

            <p className="mt-3 font-sans text-xs font-light text-brand-taupe">
              Los honorarios vigentes se presentan por escrito tras la entrevista estratégica de diagnóstico.
            </p>

            {activeOutcome.secondaryOption && (
              <p className="mt-4 pt-4 border-t border-brand-gold/20 font-serif italic text-base sm:text-lg text-brand-gold">
                {activeOutcome.secondaryOption}
              </p>
            )}
          </div>

          {/* Summary pills + Edit option */}
          {!activeOutcome.isPresetDirect && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="border border-brand-gold/25 bg-brand-navy-elevated/60 p-3">
                <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-brand-gold">
                  Perfil
                </span>
                <span className="mt-1 block font-sans text-xs text-brand-ivory">
                  {selectedProfile?.label}
                </span>
              </div>
              <div className="border border-brand-gold/25 bg-brand-navy-elevated/60 p-3">
                <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-brand-gold">
                  Nivel estimado
                </span>
                <span className="mt-1 block font-sans text-xs text-brand-ivory">
                  {selectedLevel?.label}
                </span>
              </div>
              <div className="border border-brand-gold/25 bg-brand-navy-elevated/60 p-3">
                <span className="block font-sans text-[10px] uppercase tracking-[0.18em] text-brand-gold">
                  Horizonte
                </span>
                <span className="mt-1 block font-sans text-xs text-brand-ivory">
                  {selectedUrgency?.label}
                </span>
              </div>
            </div>
          )}

          {/* Optional executive context fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="admission-contact-name"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-ivory/85 mb-2"
              >
                Nombre y rol / empresa (opcional)
              </label>
              <input
                id="admission-contact-name"
                type="text"
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                placeholder="Ej. María Gómez · VP Operations"
                className="w-full bg-brand-navy-elevated border border-brand-gold/35 px-3.5 py-2.5 font-sans text-sm text-brand-white placeholder:text-brand-ivory/45 focus:outline-none focus:border-brand-gold"
              />
            </div>

            <div>
              <label
                htmlFor="admission-context-note"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-brand-ivory/85 mb-2"
              >
                Contexto de tu próxima conversación (opcional)
              </label>
              <input
                id="admission-context-note"
                type="text"
                value={contextNote}
                onChange={(event) => setContextNote(event.target.value)}
                placeholder="Ej. Directorio regional en Londres"
                className="w-full bg-brand-navy-elevated border border-brand-gold/35 px-3.5 py-2.5 font-sans text-sm text-brand-white placeholder:text-brand-ivory/45 focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          {/* Final Conversion Actions */}
          <div className="space-y-3 pt-2">
            {hasBookingUrl ? (
              <>
                <BrandButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<Calendar className="w-4 h-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Agendar entrevista estratégica
                </BrandButton>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <BrandButton
                    variant="outline-gold"
                    size="md"
                    fullWidth
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    }
                    iconPosition="left"
                  >
                    Coordinar por WhatsApp
                  </BrandButton>

                  <BrandButton
                    variant="outline-gold"
                    size="md"
                    fullWidth
                    href={mailtoHref}
                    icon={<Mail className="w-4 h-4" aria-hidden="true" />}
                    iconPosition="left"
                  >
                    Enviar por correo formal
                  </BrandButton>
                </div>
              </>
            ) : (
              <>
                <BrandButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  }
                  iconPosition="left"
                >
                  Coordinar entrevista por WhatsApp
                </BrandButton>

                <BrandButton
                  variant="outline-gold"
                  size="md"
                  fullWidth
                  href={mailtoHref}
                  icon={<Mail className="w-4 h-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Enviar solicitud formal por correo
                </BrandButton>
              </>
            )}
          </div>

          {/* Footer Controls */}
          <div className="pt-4 border-t border-brand-gold/20 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setUsedPresetDirect(false);
                setStep("profile");
              }}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {activeOutcome.isPresetDirect
                  ? "Realizar filtro de 3 pasos"
                  : "Modificar respuestas"}
              </span>
            </button>

            <span className="font-sans text-[11px] text-brand-ivory/70">
              {siteConfig.contact.whatsappDisplay} · {siteConfig.contact.email}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
