import type { Title, GameState } from "@/types";
import { getSkillLevel } from "@/lib/engine/skillSystem";

export const TITLES: Title[] = [
  // 技能称号
  {
    id: "finance_god",
    name: "金融学神",
    description: "金融学达到 Lv20",
    category: "skill",
    icon: "🎓",
    condition: (s: GameState) => getSkillLevel(s.skills.finance) >= 20,
  },
  {
    id: "python_master_title",
    name: "Python 大师",
    description: "Python 达到 Lv15",
    category: "skill",
    icon: "🐍",
    condition: (s: GameState) => getSkillLevel(s.skills.python) >= 15,
  },
  {
    id: "excel_wizard",
    name: "Excel 巫师",
    description: "Excel 达到 Lv15",
    category: "skill",
    icon: "📊",
    condition: (s: GameState) => getSkillLevel(s.skills.excel) >= 15,
  },
  {
    id: "social_king",
    name: "社交之王",
    description: "社交能力达到 Lv15",
    category: "social",
    icon: "👑",
    condition: (s: GameState) => getSkillLevel(s.skills.social) >= 15,
  },
  {
    id: "eloquent",
    name: "演说家",
    description: "演讲能力达到 Lv15",
    category: "social",
    icon: "🎤",
    condition: (s: GameState) => getSkillLevel(s.skills.speech) >= 15,
  },
  {
    id: "renaissance_man",
    name: "全能学霸",
    description: "所有技能达到 Lv10",
    category: "skill",
    icon: "🌟",
    condition: (s: GameState) =>
      getSkillLevel(s.skills.finance) >= 10 &&
      getSkillLevel(s.skills.python) >= 10 &&
      getSkillLevel(s.skills.excel) >= 10 &&
      getSkillLevel(s.skills.social) >= 10 &&
      getSkillLevel(s.skills.speech) >= 10,
  },
  // 财富称号
  {
    id: "ten_thousandaire",
    name: "万元户",
    description: "资产达到 10,000 元",
    category: "wealth",
    icon: "💰",
    condition: (s: GameState) => s.player.money >= 10000,
  },
  {
    id: "millionaire",
    name: "百万富翁",
    description: "资产达到 1,000,000 元",
    category: "wealth",
    icon: "💎",
    condition: (s: GameState) => s.player.money >= 1000000,
  },
  {
    id: "stock_god",
    name: "宿舍股神",
    description: "用 100 元本金赚到 1,000,000 元",
    category: "hidden",
    icon: "🦍",
    condition: (s: GameState) =>
      s.investments.some(inv => inv.invested <= 100 && inv.currentValue >= 1000000),
  },
  // 职业称号
  {
    id: "intern_star",
    name: "实习达人",
    description: "完成两次以上实习",
    category: "career",
    icon: "💼",
    condition: (s: GameState) => s.flags["had_internship"] === true,
  },
  {
    id: "club_president",
    name: "社团领袖",
    description: "担任社团会长",
    category: "social",
    icon: "🏅",
    condition: (s: GameState) => s.flags["became_club_leader"] === true,
  },
  {
    id: "champion",
    name: "竞赛冠军",
    description: "赢得学术竞赛",
    category: "career",
    icon: "🏆",
    condition: (s: GameState) => s.flags["won_competition"] === true,
  },
  {
    id: "quant_king_title",
    name: "量化之王",
    description: "走上量化道路并通关",
    category: "hidden",
    icon: "🤖",
    condition: (s: GameState) =>
      s.flags["quantPath"] === true && s.gamePhase === "ended",
  },
  {
    id: "entrepreneur_title",
    name: "创业教父",
    description: "尝试创业",
    category: "hidden",
    icon: "🚀",
    condition: (s: GameState) => s.flags["entrepreneur"] === true,
  },
  // 社交称号
  {
    id: "network_master",
    name: "人脉之王",
    description: "声望达到 300",
    category: "social",
    icon: "🤝",
    condition: (s: GameState) => s.player.reputation >= 300,
  },
  {
    id: "mentor_title",
    name: "良师益友",
    description: "指导过学弟学妹",
    category: "social",
    icon: "📖",
    condition: (s: GameState) => s.flags["mentoredOthers"] === true,
  },
  {
    id: "best_friend",
    name: "挚友相伴",
    description: "与陈浩好感度达到 80",
    category: "social",
    icon: "💛",
    condition: (s: GameState) => {
      const rel = s.npcRelationships?.["chenhao"];
      return rel ? rel.favorability >= 80 : false;
    },
  },
  // 隐藏称号
  {
    id: "time_traveler",
    name: "时间旅行者",
    description: "使用过快照回溯",
    category: "hidden",
    icon: "⏰",
    condition: (s: GameState) => s.snapshots.length > 4, // semester snapshots + at least 1 manual
  },
  {
    id: "collector",
    name: "装备收藏家",
    description: "收集 8 件以上装备",
    category: "hidden",
    icon: "🎒",
    condition: (s: GameState) => (s.ownedItems || []).length >= 8,
  },
  {
    id: "rebirth_title",
    name: "重生者",
    description: "完成二周目",
    category: "hidden",
    icon: "🔄",
    condition: (s: GameState) => s.rebirthCount >= 1,
  },
];

export function checkTitles(state: GameState): string[] {
  const newTitles: string[] = [];
  for (const title of TITLES) {
    if (state.unlockedTitles.includes(title.id)) continue;
    try {
      if (title.condition(state)) {
        newTitles.push(title.id);
      }
    } catch {
      // ignore
    }
  }
  return newTitles;
}
