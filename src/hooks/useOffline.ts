"use client";

import { useEffect, useState, useCallback } from "react";
import { calculateOfflineProgress } from "@/lib/engine/offline";
import { useGame } from "./useGameState";
import type { OfflineResult } from "@/lib/engine/offline";

export function useOffline() {
  const { state, updateState } = useGame();
  const [offlineResult, setOfflineResult] = useState<OfflineResult | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (state.gamePhase !== "playing") return;
    if (!state.meta.lastOnline) return;

    const result = calculateOfflineProgress(state);
    if (result.weeksPassed > 0 && result.events.length > 0) {
      setOfflineResult(result);
      setShowModal(true);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const applyOffline = useCallback(() => {
    if (!offlineResult) return;
    updateState(() => {
      offlineResult.finalState.meta.lastOnline = new Date().toISOString();
      return offlineResult.finalState;
    });
    setShowModal(false);
  }, [offlineResult, updateState]);

  const dismissOffline = useCallback(() => {
    updateState(prev => {
      const next = { ...prev };
      next.meta.lastOnline = new Date().toISOString();
      return next;
    });
    setShowModal(false);
  }, [updateState]);

  return {
    offlineResult,
    showModal,
    applyOffline,
    dismissOffline,
  };
}
