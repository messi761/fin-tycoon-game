import type { GameEnding, GameState } from "@/types";
import { getSkillLevel } from "@/lib/engine/skillSystem";

export const ENDINGS: GameEnding[] = [
  {
    id: "wall_street_legend",
    name: "华尔街传奇",
    description: "你成为了全球金融界最令人敬畏的投资人。",
    summary: "从大学开始，你的投资天赋就无人能及。毕业后你进入顶级机构，十年后创立了自己的对冲基金，管理资产超过百亿美元。华尔街记住了你的名字。",
    rating: "S",
    condition: (s: GameState) =>
      s.player.money >= 500000 &&
      getSkillLevel(s.skills.finance) >= 15 &&
      s.flags["heavyInvestor"] === true,
  },
  {
    id: "quant_king",
    name: "量化之王",
    description: "你用代码和算法征服了金融市场。",
    summary: "你选择了量化这条路。Python是你的武器，数学是你的内功。你开发的交易策略在市场上所向披靡，成为量化圈的传奇人物。",
    rating: "S",
    condition: (s: GameState) =>
      getSkillLevel(s.skills.python) >= 15 &&
      getSkillLevel(s.skills.finance) >= 12 &&
      s.flags["quantPath"] === true,
  },
  {
    id: "fintech_pioneer",
    name: "金融科技先驱",
    description: "你用科技改变了整个金融行业的运作方式。",
    summary: "你创办的金融科技公司成为了行业独角兽。你的技术让金融服务惠及了数千万普通人。你不仅赚到了钱，更改变了世界。",
    rating: "S",
    condition: (s: GameState) =>
      s.flags["entrepreneur"] === true &&
      getSkillLevel(s.skills.python) >= 10 &&
      s.player.money >= 300000,
  },
  {
    id: "finance_tycoon",
    name: "金融大亨",
    description: "你按照自己规划的路线，一步步成为了金融界的大亨。",
    summary: "毕业后你进入了业内最好的机构，从分析师做到基金经理，再到合伙人。每一步都在你的计划之中。财富自由只是起点，你真正享受的是运筹帷幄的感觉。",
    rating: "A",
    condition: (s: GameState) =>
      s.player.money >= 200000 &&
      s.flags["had_internship"] === true,
  },
  {
    id: "wealthy_free",
    name: "财富自由",
    description: "你实现了大多数人的终极梦想——不再为钱工作。",
    summary: "大学四年的积累让你在毕业后迅速完成了资本原始积累。你不必再朝九晚五，可以选择自己喜欢的生活方式。这，就是自由。",
    rating: "A",
    condition: (s: GameState) =>
      s.player.money >= 150000 &&
      s.player.mood >= 60,
  },
  {
    id: "civil_servant",
    name: "考公上岸",
    description: "你选择了最稳定的路——为人民服务。",
    summary: "毕业后你考上了央行的公务员。工资不算高，但稳定且有意义。你用大学积累的金融知识为国家制定货币政策贡献力量。谁说这不是另一种成功？",
    rating: "B",
    condition: (s: GameState) =>
      s.flags["preparingPostgrad"] === true &&
      getSkillLevel(s.skills.finance) >= 8 &&
      s.player.money < 50000,
  },
  {
    id: "ordinary_life",
    name: "普通人生",
    description: "你没有成为传奇，但你过得很快乐。",
    summary: "毕业后你找了一份普通的工作，过着普通但充实的生活。虽然没有大富大贵，但你有一群好朋友，有一个温暖的小窝。有时候，平凡就是最大的不平凡。",
    rating: "B",
    condition: (s: GameState) =>
      s.player.mood >= 70 &&
      s.player.reputation >= 30 &&
      s.player.money < 80000,
  },
  {
    id: "salaryman",
    name: "社畜人生",
    description: "996是你的日常，KPI是你的噩梦。",
    summary: "你进了一家以高强度著称的公司。每天加班到深夜，周末也随时待命。工资不错，但你几乎没有自己的生活。你开始怀疑这一切是否值得。",
    rating: "C",
    condition: (s: GameState) =>
      s.player.energy < 30 &&
      s.player.mood < 40 &&
      s.flags["had_internship"] === true,
  },
  {
    id: "failed_startup",
    name: "创业失败",
    description: "你赌上了一切去创业，但市场是残酷的。",
    summary: "创业让你经历了人生的过山车——从激情到焦虑，从希望到绝望。公司最终没能撑过寒冬。但这段经历让你成长了太多。下一次，你会更强大。",
    rating: "C",
    condition: (s: GameState) =>
      s.flags["entrepreneur"] === true &&
      s.player.money < 10000,
  },
  {
    id: "seclusion",
    name: "隐居人生",
    description: "你选择了远离喧嚣，过自己想要的生活。",
    summary: "在经历了金融世界的起起落落后，你选择了一种不同的生活。你搬到了小城市，开了一家自己的书店。钱不多，但每一天都属于自己。",
    rating: "B",
    condition: (s: GameState) =>
      s.player.mood >= 80 &&
      s.player.reputation < 30 &&
      s.player.money < 50000,
  },
];

export function getEnding(state: GameState): GameEnding | null {
  // 按评级优先级返回第一个满足条件的结局
  const sorted = [...ENDINGS].sort((a, b) => {
    const order = { S: 0, A: 1, B: 2, C: 3 };
    return (order[a.rating as keyof typeof order] || 0) - (order[b.rating as keyof typeof order] || 0);
  });

  for (const ending of sorted) {
    try {
      if (ending.condition(state)) return ending;
    } catch {
      // ignore
    }
  }

  // 默认结局
  return ENDINGS.find(e => e.id === "ordinary_life") || ENDINGS[0];
}

// 计算人生评分
export function calculateLifeScore(state: GameState): {
  wealth: number;
  happiness: number;
  health: number;
  relationships: number;
  influence: number;
  total: number;
} {
  const wealth = Math.min(100, Math.floor(state.player.money / 2000));
  const happiness = state.player.mood;
  const health = state.player.energy;
  const relationships = Math.min(100, Object.values(state.npcRelationships || {})
    .reduce((sum, r) => sum + r.favorability, 0) / 5);
  const influence = Math.min(100, state.player.reputation);

  const total = Math.floor(
    wealth * 0.25 + happiness * 0.2 + health * 0.15 + relationships * 0.2 + influence * 0.2
  );

  return { wealth, happiness, health, relationships, influence, total };
}
