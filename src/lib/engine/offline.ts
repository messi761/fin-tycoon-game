import type { GameState, TimelineEvent, Skills } from "@/types";
import { advanceWeek } from "./gameLoop";

export interface OfflineResult {
  weeksPassed: number;
  events: TimelineEvent[];
  newAchievements: string[];
  finalState: GameState;
  summary: OfflineSummary;
}

export interface OfflineSummary {
  moneyGained: number;
  skillGains: Partial<Record<keyof Skills, number>>;
  reputationGained: number;
  moodChange: number;
  highlights: string[];
}

// 计算离线进度
export function calculateOfflineProgress(state: GameState): OfflineResult {
  const lastOnline = new Date(state.meta.lastOnline);
  const now = new Date();
  const diffMs = now.getTime() - lastOnline.getTime();

  // 每 30 秒现实时间 = 1 周游戏时间
  const weeksPassed = Math.floor(diffMs / 30000);

  // 最多模拟 4 周（防止离线太久导致数值爆炸）
  const maxWeeks = Math.min(weeksPassed, 4);
  const emptySummary: OfflineSummary = {
    moneyGained: 0, skillGains: {}, reputationGained: 0, moodChange: 0, highlights: [],
  };
  if (maxWeeks <= 0) {
    return { weeksPassed: 0, events: [], newAchievements: [], finalState: state, summary: emptySummary };
  }

  const originalState = structuredClone(state);
  let s = state;
  const allEvents: TimelineEvent[] = [];
  const allAchievements: Set<string> = new Set();
  const highlights: string[] = [];

  for (let i = 0; i < maxWeeks; i++) {
    const result = advanceWeek(s);
    s = result.newState;
    allEvents.push(...result.events);
    for (const ach of result.newAchievements) {
      allAchievements.add(ach);
    }
    for (const evt of result.events) {
      if (evt.type === "milestone" || evt.type === "career" || evt.type === "investment") {
        highlights.push(evt.title);
      }
    }
    if (result.gameEnded) break;
  }

  const skillGains: Partial<Record<keyof Skills, number>> = {};
  const skillKeys: (keyof Skills)[] = ["finance", "python", "excel", "social", "speech"];
  for (const key of skillKeys) {
    const gained = s.skills[key] - originalState.skills[key];
    if (gained > 0) skillGains[key] = gained;
  }

  return {
    weeksPassed: maxWeeks,
    events: allEvents,
    newAchievements: Array.from(allAchievements),
    finalState: s,
    summary: {
      moneyGained: s.player.money - originalState.player.money,
      skillGains,
      reputationGained: s.player.reputation - originalState.player.reputation,
      moodChange: s.player.mood - originalState.player.mood,
      highlights: highlights.slice(0, 5),
    },
  };
}
