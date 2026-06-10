import type { Skills } from "@/types";

export interface GameItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic";
  effects: Partial<Record<keyof Skills, number>> & { money?: number; energy?: number; reputation?: number };
  flagRequired?: string; // game flag that must be set to acquire
  semesterMin?: number;
}

export const ALL_ITEMS: GameItem[] = [
  {
    id: "finance_textbook",
    name: "《证券分析》格雷厄姆",
    description: "价值投资的圣经，常读常新。",
    icon: "📕",
    rarity: "common",
    effects: { finance: 2 },
    semesterMin: 1,
  },
  {
    id: "laptop",
    name: "ThinkPad 笔记本电脑",
    description: "编程和数据分析的好帮手。",
    icon: "💻",
    rarity: "common",
    effects: { python: 3, excel: 2 },
    semesterMin: 1,
  },
  {
    id: "calculator",
    name: "金融计算器 BA II Plus",
    description: "金融专业人手一台的计算神器。",
    icon: "🧮",
    rarity: "common",
    effects: { finance: 3 },
    semesterMin: 2,
  },
  {
    id: "suit",
    name: "定制西装",
    description: "面试和正式场合的必备装备。",
    icon: "👔",
    rarity: "rare",
    effects: { social: 3, speech: 3 },
    semesterMin: 3,
  },
  {
    id: "bloomberg_cert",
    name: "Bloomberg 终端证书",
    description: "证明你熟练掌握 Bloomberg 终端操作。",
    icon: "📜",
    rarity: "rare",
    effects: { finance: 5 },
    flagRequired: "had_internship",
  },
  {
    id: "kindle",
    name: "Kindle 电子书",
    description: "随身携带的图书馆，学习效率提升。",
    icon: "📱",
    rarity: "common",
    effects: { finance: 1, python: 1, excel: 1, social: 1, speech: 1 },
    semesterMin: 2,
  },
  {
    id: "gym_card",
    name: "健身房年卡",
    description: "保持健康体魄，才能卷得动。",
    icon: "🏋️",
    rarity: "common",
    effects: { energy: 10 },
    semesterMin: 1,
  },
  {
    id: "club_president_badge",
    name: "社团主席徽章",
    description: "代表着领导力和影响力。",
    icon: "🏅",
    rarity: "epic",
    effects: { social: 5, reputation: 30 },
    flagRequired: "became_club_leader",
  },
  {
    id: "competition_trophy",
    name: "竞赛冠军奖杯",
    description: "学术竞赛的最高荣誉。",
    icon: "🏆",
    rarity: "epic",
    effects: { finance: 4, reputation: 40 },
    flagRequired: "won_competition",
  },
  {
    id: "lucky_pen",
    name: "幸运钢笔",
    description: "考试必过的幸运物（心理作用）。",
    icon: "🖊️",
    rarity: "rare",
    effects: { speech: 4 },
    semesterMin: 4,
  },
  {
    id: "networking_card",
    name: "镀金名片",
    description: "在社交场合让人印象深刻。",
    icon: "💳",
    rarity: "rare",
    effects: { social: 4 },
    semesterMin: 5,
  },
  {
    id: "mentor_contact",
    name: "导师推荐信",
    description: "来自金融系教授的重量级推荐。",
    icon: "✉️",
    rarity: "epic",
    effects: { finance: 6, reputation: 25 },
    flagRequired: "became_club_leader",
  },
];

// 计算已拥有装备的总加成
export interface ItemBonuses {
  skillBonus: Partial<Record<string, number>>;
  energyBonus: number;
  reputationBonus: number;
  incomeBonus: number;
}

export function getItemBonuses(ownedItemIds: string[]): ItemBonuses {
  const bonuses: ItemBonuses = {
    skillBonus: {},
    energyBonus: 0,
    reputationBonus: 0,
    incomeBonus: 0,
  };

  for (const itemId of ownedItemIds) {
    const item = ALL_ITEMS.find(it => it.id === itemId);
    if (!item) continue;

    for (const [key, value] of Object.entries(item.effects)) {
      if (key === "money") {
        bonuses.incomeBonus += (value as number) || 0;
      } else if (key === "energy") {
        bonuses.energyBonus += (value as number) || 0;
      } else if (key === "reputation") {
        bonuses.reputationBonus += (value as number) || 0;
      } else {
        bonuses.skillBonus[key] = (bonuses.skillBonus[key] || 0) + (value as number || 0);
      }
    }
  }

  return bonuses;
}

// Get items the player has access to based on game state
export function getAvailableItems(
  ownedItemIds: string[],
  flags: Record<string, boolean>,
  semester: number
): { owned: GameItem[]; locked: GameItem[] } {
  const owned = ALL_ITEMS.filter(item => ownedItemIds.includes(item.id));

  const locked = ALL_ITEMS.filter(item => {
    if (ownedItemIds.includes(item.id)) return false;
    if (item.semesterMin && semester < item.semesterMin) return false;
    if (item.flagRequired && !flags[item.flagRequired]) return false;
    return true;
  });

  return { owned, locked };
}
