"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { GameState } from "@/types";
import { loadGame, saveGame, createInitialState, hasSave, readDestinyPoints } from "@/lib/storage";
import { drawTalents } from "@/lib/data/talents";

interface GameContextType {
  state: GameState;
  updateState: (updater: (prev: GameState) => GameState) => void;
  startNewGame: (playerName?: string) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

function getInitialState(): GameState {
  const saved = loadGame();
  if (saved) return saved;
  const dp = readDestinyPoints();
  const talents = drawTalents(3, dp);
  return createInitialState(talents);
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(getInitialState);
  useEffect(() => {
    const saved = loadGame();
    if (saved) setState(saved);
  }, []);

  const updateState = useCallback((updater: (prev: GameState) => GameState) => {
    setState((prev) => {
      const next = updater(prev);
      saveGame(next);
      return next;
    });
  }, []);

  const startNewGame = useCallback((playerName?: string) => {
    const dp = readDestinyPoints();
    const talents = drawTalents(3, dp);
    const newState = createInitialState(talents);
    if (playerName) newState.player.name = playerName;
    newState.gamePhase = "talent_select";
    setState(newState);
    saveGame(newState);
  }, []);

  const resetGame = useCallback(() => {
    const dp = readDestinyPoints();
    const talents = drawTalents(3, dp);
    const newState = createInitialState(talents);
    setState(newState);
    saveGame(newState);
  }, []);

  return (
    <GameContext.Provider value={{ state, updateState, startNewGame, resetGame }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame 必须在 GameProvider 内使用");
  return ctx;
}

export function useHasSave() {
  const [has, setHas] = useState(false);
  useEffect(() => { setHas(hasSave()); }, []);
  return has;
}
