import type { Talent } from "@/types";

export const TALENT_POOL: Talent[] = [
  {
    id: "financial_genius",
    name: "财商惊人",
    description: "投资收益 +20%",
    rarity: "gold",
    effects: { "investment_boost": 0.2 },
  },
  {
    id: "photographic_memory",
    name: "过目不忘",
    description: "学习效率 +30%",
    rarity: "purple",
    effects: { "study_boost": 0.3 },
  },
  {
    id: "social_butterfly",
    name: "社交达人",
    description: "社交经验 +25%",
    rarity: "blue",
    effects: { "social_boost": 0.25 },
  },
  {
    id: "born_speaker",
    name: "天生演说家",
    description: "演讲经验 +25%，实习收入 +10%",
    rarity: "purple",
    effects: { "speech_boost": 0.25, "income_boost": 0.1 },
  },
  {
    id: "coding_prodigy",
    name: "编程奇才",
    description: "Python 和 Excel 学习效率 +20%",
    rarity: "blue",
    effects: { "python_boost": 0.2, "excel_boost": 0.2 },
  },
  {
    id: "early_bird",
    name: "早起的鸟儿",
    description: "每周额外恢复 10 点体力",
    rarity: "white",
    effects: { "energy_bonus": 10 },
  },
  {
    id: "optimist",
    name: "乐观主义者",
    description: "心情下降速度减半",
    rarity: "white",
    effects: { "mood_decay_reduction": 0.5 },
  },
  {
    id: "lucky_one",
    name: "天选之人",
    description: "随机事件触发率 +15%，正面事件概率提升",
    rarity: "purple",
    effects: { "luck_boost": 0.15 },
  },
  {
    id: "rich_dad",
    name: "富二代",
    description: "初始资金 +10000，实习收入 +15%",
    rarity: "gold",
    effects: { "starting_money": 10000, "income_boost": 0.15 },
  },
  {
    id: "hard_worker",
    name: "卷王",
    description: "所有技能经验获取 +10%",
    rarity: "blue",
    effects: { "all_skill_boost": 0.1 },
  },
  {
    id: "networker",
    name: "人脉广阔",
    description: "声望获取 +30%",
    rarity: "blue",
    effects: { "reputation_boost": 0.3 },
  },
  {
    id: "iron_will",
    name: "钢铁意志",
    description: "体力消耗 -20%",
    rarity: "white",
    effects: { "energy_cost_reduction": 0.2 },
  },
];

export const HIDDEN_TALENTS: Talent[] = [
  {
    id: "dragon_blood",
    name: "龙裔血脉",
    description: "全技能经验 +30%，每周额外恢复 20 体力",
    rarity: "gold",
    effects: { "all_skill_boost": 0.3, "energy_bonus": 20 },
    hidden: true,
  },
  {
    id: "phoenix_rebirth",
    name: "凤凰涅槃",
    description: "投资收益 +40%，随机事件触发率 +25%",
    rarity: "gold",
    effects: { "investment_boost": 0.4, "luck_boost": 0.25 },
    hidden: true,
  },
  {
    id: "sage_wisdom",
    name: "贤者之智",
    description: "学习效率 +50%，心情下降速度减半",
    rarity: "gold",
    effects: { "study_boost": 0.5, "mood_decay_reduction": 0.5 },
    hidden: true,
  },
  {
    id: "shadow_master",
    name: "暗影大师",
    description: "体力消耗 -30%，声望获取 +40%",
    rarity: "purple",
    effects: { "energy_cost_reduction": 0.3, "reputation_boost": 0.4 },
    hidden: true,
  },
  {
    id: "golden_touch",
    name: "点金之手",
    description: "初始资金 +50000，实习收入 +30%",
    rarity: "gold",
    effects: { "starting_money": 50000, "income_boost": 0.3 },
    hidden: true,
  },
];

export function drawTalents(count: number = 3, destinyPoints: number = 0): Talent[] {
  const pool = [...TALENT_POOL];
  if (destinyPoints >= 50) {
    pool.push(...HIDDEN_TALENTS);
  }
  const drawn: Talent[] = [];

  const weightedPool: Talent[] = [];
  for (const talent of pool) {
    const weight =
      talent.rarity === "gold" ? 5 :
      talent.rarity === "purple" ? 15 :
      talent.rarity === "blue" ? 30 :
      50;
    for (let i = 0; i < weight; i++) {
      weightedPool.push(talent);
    }
  }

  const shuffled = weightedPool.sort(() => Math.random() - 0.5);
  const seen = new Set<string>();

  for (const talent of shuffled) {
    if (drawn.length >= count) break;
    if (!seen.has(talent.id)) {
      seen.add(talent.id);
      drawn.push(talent);
    }
  }

  const hasRare = drawn.some(t => t.rarity === "blue" || t.rarity === "purple" || t.rarity === "gold");
  if (!hasRare) {
    const rarePool = pool.filter(t => t.rarity !== "white");
    const rare = rarePool[Math.floor(Math.random() * rarePool.length)];
    drawn[Math.floor(Math.random() * drawn.length)] = rare;
  }

  if (destinyPoints >= 50) {
    const hasGold = drawn.some(t => t.rarity === "gold");
    if (!hasGold) {
      const goldPool = pool.filter(t => t.rarity === "gold");
      const gold = goldPool[Math.floor(Math.random() * goldPool.length)];
      drawn[Math.floor(Math.random() * drawn.length)] = gold;
    }
  }

  return drawn;
}
