"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type ActiveVideoKey = "vsl" | "christian" | "marcela" | null;

export interface AppShellContextValue {
  readonly admissionOpen: boolean;
  readonly presetProgramId: string | null;
  readonly activeVideoKey: ActiveVideoKey;
  readonly openAdmission: (programId?: string) => void;
  readonly closeAdmission: () => void;
  readonly openVideo: (videoKey: Exclude<ActiveVideoKey, null>) => void;
  readonly closeVideo: () => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

export function AppShellProvider({ children }: { children: ReactNode }) {
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [presetProgramId, setPresetProgramId] = useState<string | null>(null);
  const [activeVideoKey, setActiveVideoKey] = useState<ActiveVideoKey>(null);

  const openAdmission = useCallback((programId?: string) => {
    setPresetProgramId(programId ?? null);
    setAdmissionOpen(true);
  }, []);

  const closeAdmission = useCallback(() => {
    setAdmissionOpen(false);
    setPresetProgramId(null);
  }, []);

  const openVideo = useCallback(
    (videoKey: Exclude<ActiveVideoKey, null>) => {
      setActiveVideoKey(videoKey);
    },
    []
  );

  const closeVideo = useCallback(() => {
    setActiveVideoKey(null);
  }, []);

  const value = useMemo<AppShellContextValue>(
    () => ({
      admissionOpen,
      presetProgramId,
      activeVideoKey,
      openAdmission,
      closeAdmission,
      openVideo,
      closeVideo,
    }),
    [
      admissionOpen,
      presetProgramId,
      activeVideoKey,
      openAdmission,
      closeAdmission,
      openVideo,
      closeVideo,
    ]
  );

  return (
    <AppShellContext.Provider value={value}>
      {children}
    </AppShellContext.Provider>
  );
}

export function useAppShell(): AppShellContextValue {
  const context = useContext(AppShellContext);
  if (!context) {
    throw new Error("useAppShell must be used within an AppShellProvider.");
  }
  return context;
}
