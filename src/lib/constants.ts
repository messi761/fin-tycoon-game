import type { PlayerState, Skills, GameMeta } from "@/types";

export const GAME_VERSION = 1;
export const WEEKS_PER_SEMESTER = 20;
export const TOTAL_SEMESTERS = 8;
export const START_AGE = 18;
export const END_AGE = 22;

export const INITIAL_PLAYER: PlayerState = {
  name: "",
  age: START_AGE,
  semester: 1,
  week: 1,
  money: 5000,
  energy: 80,
  mood: 70,
  reputation: 0,
  selectedTalent: null,
  monthlyIncome: 2000,   // 父母每月生活费
  monthlyExpense: 1200,  // 每月饮食住宿等固定支出
};

export const INITIAL_SKILLS: Skills = {
  finance: 0,
  python: 0,
  excel: 0,
  social: 0,
  speech: 0,
};

export const INITIAL_META: GameMeta = {
  version: GAME_VERSION,
  createdAt: new Date().toISOString(),
  lastSaved: new Date().toISOString(),
  lastOnline: new Date().toISOString(),
};

export const SKILL_NAMES: Record<keyof Skills, string> = {
  finance: "金融学",
  python: "Python",
  excel: "Excel",
  social: "社交能力",
  speech: "演讲能力",
};

export const RARITY_COLORS: Record<string, { border: string; text: string; bg: string; label: string }> = {
  white: { border: "border-gray-400", text: "text-gray-300", bg: "bg-gray-400/10", label: "普通" },
  blue: { border: "border-blue-400", text: "text-blue-300", bg: "bg-blue-400/10", label: "稀有" },
  purple: { border: "border-purple-400", text: "text-purple-300", bg: "bg-purple-400/10", label: "史诗" },
  gold: { border: "border-yellow-500", text: "text-yellow-400", bg: "bg-yellow-500/10", label: "传说" },
};

export const ENERGY_COST_PER_STUDY = 15;
export const ENERGY_COST_PER_WORK = 20;
export const ENERGY_COST_PER_SOCIAL = 10;
export const ENERGY_RECOVER_PER_WEEK = 30;
export const MOOD_RECOVER_PER_WEEK = 10;
export const MOOD_BOOST_SOCIAL = 15;
export const BASE_STUDY_XP = 3;
export const BASE_WORK_INCOME = 200;
