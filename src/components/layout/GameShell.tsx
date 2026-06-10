"use client";

import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { EventLog } from "./EventLog";
import { StatusBar } from "../game/StatusBar";
import { OfflineModal } from "../game/OfflineModal";
import { useGame } from "@/hooks/useGameState";
import { useOffline } from "@/hooks/useOffline";

export function GameShell({ children }: { children: ReactNode }) {
  const { state } = useGame();
  const { offlineResult, showModal, applyOffline, dismissOffline } = useOffline();
  const showChrome = state.gamePhase === "playing" || state.gamePhase === "ended";

  if (!showChrome) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <StatusBar player={state.player} />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </main>
      <EventLog events={state.timeline} />

      {showModal && offlineResult && (
        <OfflineModal
          result={offlineResult}
          onApply={applyOffline}
          onDismiss={dismissOffline}
        />
      )}
    </div>
  );
}
