import type { ScriptEvent, GameState } from "@/types";

// 获取当前学期应触发的剧本事件
export function getSemesterEvents(
  state: GameState,
  scriptEvents: ScriptEvent[]
): ScriptEvent[] {
  return scriptEvents.filter(event => {
    // 检查是否已看过（不可重复的叙事事件）
    if (!event.repeatable && event.type === "narrative") {
      if (state.viewedNarratives.includes(event.id)) return false;
    }

    // 检查条件
    if (event.condition) {
      for (const [key, value] of Object.entries(event.condition)) {
        const actual = getStateValue(state, key);
        if (actual !== value) return false;
      }
    }

    return true;
  });
}

// 应用事件效果到游戏状态
export function applyEventEffects(
  state: GameState,
  effects: Record<string, number | boolean>
): GameState {
  const s = structuredClone(state);

  for (const [path, value] of Object.entries(effects)) {
    if (path.startsWith("skills.")) {
      const skillKey = path.split(".")[1] as keyof typeof s.skills;
      if (skillKey && typeof value === "number") {
        s.skills[skillKey] += value;
      }
    } else if (path.startsWith("player.")) {
      const playerKey = path.split(".")[1] as keyof typeof s.player;
      if (playerKey && typeof value === "number" && playerKey in s.player) {
        const p = s.player as unknown as Record<string, number>;
        p[playerKey] += value;
      }
    } else if (path.startsWith("flags.")) {
      const flagKey = path.split(".")[1];
      s.flags[flagKey] = Boolean(value);
    }
  }

  return s;
}

// 检查条件是否满足
export function checkCondition(
  state: GameState,
  condition: Record<string, number | boolean>
): boolean {
  for (const [key, value] of Object.entries(condition)) {
    const actual = getStateValue(state, key);
    if (actual !== value) return false;
  }
  return true;
}

function getStateValue(state: GameState, path: string): number | boolean {
  if (path.startsWith("skills.")) {
    const key = path.split(".")[1] as keyof typeof state.skills;
    return state.skills[key];
  }
  if (path.startsWith("player.")) {
    const key = path.split(".")[1] as keyof typeof state.player;
    return state.player[key] as number;
  }
  if (path.startsWith("flags.")) {
    const key = path.split(".")[1];
    return state.flags[key] || false;
  }
  return 0;
}
