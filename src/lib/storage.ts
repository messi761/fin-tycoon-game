import type { GameState } from "@/types";
import { GAME_VERSION, INITIAL_META, INITIAL_PLAYER, INITIAL_SKILLS } from "./constants";

import { createInitialRelationships } from "./data/npcs";

const STORAGE_KEY = "fin-tycoon-save";

export function createInitialState(talents: GameState["talents"]): GameState {
  return {
    meta: { ...INITIAL_META },
    player: { ...INITIAL_PLAYER },
    skills: { ...INITIAL_SKILLS },
    talents,
    flags: {},
    timeline: [],
    achievements: [],
    snapshots: [],
    investments: [],
    currentEventIndex: {},
    viewedNarratives: [],
    ownedItems: [],
    npcRelationships: createInitialRelationships(),
    worldEvents: [],
    unlockedTitles: [],
    destinyPoints: readDestinyPoints(),
    rebirthCount: readRebirthCount(),
    huabei: {
      creditLimit: 3000,
      availableCredit: 3000,
      usedCredit: 0,
      dueDate: 3,         // 每月第3周为还款日
      overdueWeeks: 0,
      interestRate: 0.05, // 每周5%逾期利息
    },
    gamePhase: "intro",
  };
}

export function saveGame(state: GameState): void {
  try {
    state.meta.lastSaved = new Date().toISOString();
    state.meta.lastOnline = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("存档失败:", e);
  }
}

export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw) as GameState;
    if (state.meta.version < GAME_VERSION) {
      return migrateState(state);
    }
    return state;
  } catch (e) {
    console.error("读档失败:", e);
    return null;
  }
}

function migrateState(state: GameState): GameState {
  state.meta.version = GAME_VERSION;
  return state;
}

export function deleteSave(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasSave(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}

export function readDestinyPoints(): number {
  try {
    const raw = localStorage.getItem("fin-tycoon-destiny");
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export function readRebirthCount(): number {
  try {
    const raw = localStorage.getItem("fin-tycoon-rebirth");
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch {
    return 0;
  }
}
