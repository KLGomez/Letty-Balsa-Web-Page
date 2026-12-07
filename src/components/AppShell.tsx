"use client";

import type { ReactNode } from "react";
import { AppShellProvider, useAppShell } from "@/components/AppShellContext";
import { AdmissionModal } from "@/components/interactive/AdmissionModal";
import { VideoModal } from "@/components/interactive/VideoModal";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";

function AppShellFrame({ children }: { children: ReactNode }) {
  const {
    admissionOpen,
    presetProgramId,
    activeVideoKey,
    closeAdmission,
    closeVideo,
  } = useAppShell();

  return (
    <div
      className="min-h-screen flex flex-col bg-brand-navy text-brand-white"
      data-admission-open={admissionOpen}
      data-preset-program={presetProgramId ?? ""}
      data-active-video={activeVideoKey ?? ""}
    >
      <Navbar />

      <main className="flex-1">{children}</main>

      <Footer />

      <AdmissionModal
        isOpen={admissionOpen}
        presetProgramId={presetProgramId}
        onClose={closeAdmission}
      />
      <VideoModal videoKey={activeVideoKey} onClose={closeVideo} />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <AppShellProvider>
      <AppShellFrame>{children}</AppShellFrame>
    </AppShellProvider>
  );
}
