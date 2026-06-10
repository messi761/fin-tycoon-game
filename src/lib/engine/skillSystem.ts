import type { Skills, GameState } from "@/types";
import { SKILL_NAMES } from "@/lib/constants";
import { getItemBonuses } from "@/lib/data/items";

// 计算技能升级所需经验
export function xpForLevel(level: number): number {
  return Math.floor(10 * Math.pow(1.5, level));
}

// 获取技能等级 (基于经验值)
export function getSkillLevel(xp: number): number {
  let level = 0;
  let totalXpNeeded = 0;
  while (true) {
    totalXpNeeded += xpForLevel(level);
    if (xp < totalXpNeeded) return level;
    level++;
  }
}

// 获取当前等级的进度 (0-1)
export function getLevelProgress(xp: number): number {
  const currentLevel = getSkillLevel(xp);
  let xpForCurrent = 0;
  for (let i = 0; i < currentLevel; i++) {
    xpForCurrent += xpForLevel(i);
  }
  const xpIntoLevel = xp - xpForCurrent;
  return xpIntoLevel / xpForLevel(currentLevel);
}

// 获取天赋加成
function getTalentBoost(state: GameState, skillKey: keyof Skills): number {
  const talent = state.talents.find(t => t.id === state.player.selectedTalent);
  if (!talent) return 0;

  const effects = talent.effects;
  const studyBoost = effects["study_boost"] || 0;
  const allSkillBoost = effects["all_skill_boost"] || 0;
  const specificBoost = effects[`${skillKey}_boost`] || 0;

  return studyBoost + allSkillBoost + specificBoost;
}

// 获取装备对指定技能的加成
function getItemBoost(state: GameState, skillKey: keyof Skills): number {
  const bonuses = getItemBonuses(state.ownedItems || []);
  return bonuses.skillBonus[skillKey] || 0;
}

// 学习一个技能，获得经验
export interface StudyResult {
  skillKey: keyof Skills;
  xpGained: number;
  leveledUp: boolean;
  newLevel: number;
}

export function studySkill(
  state: GameState,
  skillKey: keyof Skills,
  baseXp: number
): StudyResult {
  const oldLevel = getSkillLevel(state.skills[skillKey]);
  const talentBoost = getTalentBoost(state, skillKey);
  const itemBoost = getItemBoost(state, skillKey);
  const xpGained = Math.floor(baseXp * (1 + talentBoost)) + itemBoost;
  const newXp = state.skills[skillKey] + xpGained;
  const newLevel = getSkillLevel(newXp);

  return {
    skillKey,
    xpGained,
    leveledUp: newLevel > oldLevel,
    newLevel,
  };
}

// 获取所有技能摘要
export function getSkillsSummary(state: GameState) {
  return (Object.keys(SKILL_NAMES) as (keyof Skills)[]).map((key) => {
    const xp = state.skills[key];
    const level = getSkillLevel(xp);
    const progress = getLevelProgress(xp);
    return {
      key,
      name: SKILL_NAMES[key],
      xp,
      level,
      progress,
      xpToNext: xpForLevel(level),
    };
  });
}
