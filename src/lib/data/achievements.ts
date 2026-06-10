import type { Achievement, GameState } from "@/types";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_money",
    name: "第一桶金",
    description: "资产达到 10,000 元",
    category: "money",
    icon: "💰",
    condition: (s: GameState) => s.player.money >= 10000,
  },
  {
    id: "rich_student",
    name: "小有积蓄",
    description: "资产达到 100,000 元",
    category: "money",
    icon: "💎",
    condition: (s: GameState) => s.player.money >= 100000,
  },
  {
    id: "finance_master",
    name: "金融学霸",
    description: "金融学达到 Lv10",
    category: "skill",
    icon: "📚",
    condition: (s: GameState) => s.skills.finance >= 10,
  },
  {
    id: "python_master",
    name: "代码高手",
    description: "Python 达到 Lv10",
    category: "skill",
    icon: "🐍",
    condition: (s: GameState) => s.skills.python >= 10,
  },
  {
    id: "social_elite",
    name: "社交精英",
    description: "社交能力达到 Lv10",
    category: "social",
    icon: "🤝",
    condition: (s: GameState) => s.skills.social >= 10,
  },
  {
    id: "first_internship",
    name: "初入职场",
    description: "完成第一次实习",
    category: "career",
    icon: "💼",
    condition: (s: GameState) => s.flags["had_internship"] === true,
  },
  {
    id: "club_leader",
    name: "社团领袖",
    description: "成为社团负责人",
    category: "social",
    icon: "👑",
    condition: (s: GameState) => s.flags["became_club_leader"] === true,
  },
  {
    id: "competition_winner",
    name: "竞赛冠军",
    description: "赢得一次学术竞赛",
    category: "career",
    icon: "🏆",
    condition: (s: GameState) => s.flags["won_competition"] === true,
  },
  {
    id: "dorm_god",
    name: "宿舍股神",
    description: "用 100 元本金赚到 1,000,000 元",
    category: "hidden",
    hidden: true,
    icon: "🦍",
    condition: (s: GameState) =>
      s.investments.some(inv => inv.invested <= 100 && inv.currentValue >= 1000000),
  },
  {
    id: "graduation",
    name: "顺利毕业",
    description: "完成大学四年",
    category: "milestone",
    icon: "🎓",
    condition: (s: GameState) => s.player.age > 22,
  },
  {
    id: "reputation_star",
    name: "校园名人",
    description: "声望达到 500",
    category: "social",
    icon: "⭐",
    condition: (s: GameState) => s.player.reputation >= 500,
  },
];

export function checkAchievements(state: GameState): Achievement[] {
  const newlyUnlocked: Achievement[] = [];
  for (const achievement of ACHIEVEMENTS) {
    if (state.achievements.includes(achievement.id)) continue;
    try {
      if (achievement.condition(state)) {
        newlyUnlocked.push(achievement);
      }
    } catch {
      // ignore
    }
  }
  return newlyUnlocked;
}
