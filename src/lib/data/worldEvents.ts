import type { WorldEvent } from "@/types";

// 世界事件池 — 每年随机触发一个
const WORLD_EVENT_POOL: WorldEvent[] = [
  {
    id: "bull_market",
    year: 0,
    category: "economy",
    title: "大牛市",
    description: "A股迎来一轮大牛市，上证指数突破4000点。全民炒股热潮席卷全国。",
    effects: { investmentModifier: 2.0, opportunityBonus: 0.2 },
  },
  {
    id: "bear_market",
    year: 0,
    category: "economy",
    title: "熊市寒冬",
    description: "全球市场震荡，A股持续阴跌。投资者信心低迷，市场成交量萎缩。",
    effects: { investmentModifier: 0.3, jobDifficulty: 0.2 },
  },
  {
    id: "economic_crisis",
    year: 0,
    category: "crisis",
    title: "经济危机",
    description: "全球性经济衰退来袭。企业裁员、消费萎缩、资产价格暴跌。",
    effects: { investmentModifier: 0.1, jobDifficulty: 0.5, moodEffect: -10 },
  },
  {
    id: "ai_revolution",
    year: 0,
    category: "technology",
    title: "AI 革命",
    description: "大语言模型和通用人工智能取得突破性进展。金融科技行业迎来爆发式增长。",
    effects: { opportunityBonus: 0.3, investmentModifier: 1.5 },
  },
  {
    id: "new_energy_boom",
    year: 0,
    category: "technology",
    title: "新能源浪潮",
    description: "光伏和储能技术实现重大突破。新能源板块成为市场最大主线。",
    effects: { investmentModifier: 1.8, opportunityBonus: 0.15 },
  },
  {
    id: "job_winter",
    year: 0,
    category: "social",
    title: "就业寒冬",
    description: "各大企业缩减校招名额，毕业生就业形势严峻。",
    effects: { jobDifficulty: 0.4, moodEffect: -5 },
  },
  {
    id: "policy_easing",
    year: 0,
    category: "policy",
    title: "政策宽松期",
    description: "央行降准降息，财政政策积极。创业和投资环境大幅改善。",
    effects: { investmentModifier: 1.6, opportunityBonus: 0.25, jobDifficulty: -0.2 },
  },
  {
    id: "fintech_boom",
    year: 0,
    category: "technology",
    title: "金融科技热潮",
    description: "区块链、数字货币、智能投顾成为风口。金融科技人才供不应求。",
    effects: { opportunityBonus: 0.35, investmentModifier: 1.4 },
  },
  {
    id: "trade_war",
    year: 0,
    category: "policy",
    title: "贸易摩擦加剧",
    description: "大国贸易关系紧张，进出口受到冲击。市场不确定性大幅上升。",
    effects: { investmentModifier: 0.5, jobDifficulty: 0.15, moodEffect: -5 },
  },
  {
    id: "housing_crisis",
    year: 0,
    category: "social",
    title: "楼市深度调整",
    description: "房地产市场持续下行，相关产业链受到波及。但资金开始流入股市。",
    effects: { investmentModifier: 1.3, jobDifficulty: 0.1 },
  },
  {
    id: "stable_growth",
    year: 0,
    category: "economy",
    title: "经济平稳增长",
    description: "宏观经济保持稳定增长，市场情绪温和偏乐观。",
    effects: { investmentModifier: 1.1 },
  },
  {
    id: "crypto_surge",
    year: 0,
    category: "technology",
    title: "加密货币狂潮",
    description: "比特币突破历史新高，加密货币市场总市值突破5万亿美元。",
    effects: { investmentModifier: 3.0, opportunityBonus: 0.2 },
  },
];

// 根据年份伪随机选择一个世界事件
export function getWorldEvent(year: number): WorldEvent {
  const idx = (year * 17 + year * year * 7) % WORLD_EVENT_POOL.length;
  const event = { ...WORLD_EVENT_POOL[idx], year };
  return event;
}

// 获取世界事件描述文本
export function getWorldEventDescription(event: WorldEvent): string {
  let impact = "";
  if (event.effects.investmentModifier && event.effects.investmentModifier > 1.3) {
    impact += "投资环境良好，收益提升。";
  } else if (event.effects.investmentModifier && event.effects.investmentModifier < 0.7) {
    impact += "投资风险加大，收益下降。";
  }
  if (event.effects.jobDifficulty && event.effects.jobDifficulty > 0.2) {
    impact += "就业竞争激烈。";
  }
  if (event.effects.opportunityBonus && event.effects.opportunityBonus > 0) {
    impact += "机遇增多。";
  }
  return impact;
}
