// ============================================================
// 核心类型定义 — 重生之金融大亨：大学篇
// ============================================================

// ---- 玩家属性 ----
export interface PlayerState {
  name: string;
  age: number;
  semester: number;
  week: number;
  money: number;
  energy: number;
  mood: number;
  reputation: number;
  selectedTalent: string | null;
  monthlyIncome: number;    // 每月父母生活费
  monthlyExpense: number;   // 每月固定支出（饮食住宿等）
}

// ---- 花呗 ----
export interface HuabeiAccount {
  creditLimit: number;      // 总信用额度
  availableCredit: number;  // 可用额度
  usedCredit: number;       // 已用额度
  dueDate: number;          // 还款日（每月第几周，1-4）
  overdueWeeks: number;     // 逾期周数
  interestRate: number;     // 逾期利率
}

// ---- 技能 ----
export interface Skills {
  finance: number;
  python: number;
  excel: number;
  social: number;
  speech: number;
}

// ---- 天赋 ----
export type TalentRarity = "white" | "blue" | "purple" | "gold";

export interface Talent {
  id: string;
  name: string;
  description: string;
  rarity: TalentRarity;
  effects: Partial<Record<string, number>>;
  hidden?: boolean;
}

// ---- 投资 ----
export interface Investment {
  id: string;
  type: "stock" | "fund" | "bond" | "crypto";
  name: string;
  invested: number;
  currentValue: number;
  buyWeek: number;
  buyYear: number;
}

// ---- 时间线事件 ----
export interface TimelineEvent {
  id: string;
  age: number;
  semester: number;
  week: number;
  title: string;
  description: string;
  type: "education" | "career" | "social" | "investment" | "milestone" | "random";
  effects?: Partial<PlayerState & Skills>;
}

// ---- 成就 ----
export type AchievementCategory = "money" | "skill" | "career" | "social" | "hidden" | "milestone";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  hidden?: boolean;
  icon: string;
  condition: (state: GameState) => boolean;
}

// ---- 剧本事件 ----
export type ScriptEventType = "narrative" | "choice" | "random" | "milestone";

export interface ScriptChoice {
  text: string;
  effects: Record<string, number | boolean>;
  condition?: Record<string, number | boolean>;
  narrative?: string;
}

export interface ScriptEvent {
  id: string;
  type: ScriptEventType;
  text: string;
  choices?: ScriptChoice[];
  condition?: Record<string, number | boolean>;
  effects?: Record<string, number | boolean>;
  repeatable?: boolean;
}

export interface ScriptStage {
  semester: number;
  title: string;
  events: ScriptEvent[];
}

export interface Script {
  chapter: string;
  ageRange: [number, number];
  stages: ScriptStage[];
}

// ---- 游戏存档 / 快照 ----
export interface GameSnapshot {
  id: string;
  label: string;
  age: number;
  semester: number;
  week: number;
  player: PlayerState;
  skills: Skills;
  flags: Record<string, boolean>;
  createdAt: string;
}

// ---- 游戏元数据 ----
export interface GameMeta {
  version: number;
  createdAt: string;
  lastSaved: string;
  lastOnline: string;
}

// ---- NPC 与关系 ----
export interface NPC {
  id: string;
  name: string;
  age: number;
  personality: string[];
  occupation: string;
  avatar: string;
  bio: string;
}

export interface NPCMemory {
  text: string;
  time: string;
}

export interface NPCRelationship {
  npcId: string;
  favorability: number; // 0-100
  status: "active" | "estranged" | "moved_away";
  memories: NPCMemory[];
  met: boolean;
}

// ---- 世界事件 ----
export type WorldEventCategory = "economy" | "technology" | "policy" | "social" | "crisis";

export interface WorldEvent {
  id: string;
  year: number;
  category: WorldEventCategory;
  title: string;
  description: string;
  effects: {
    investmentModifier?: number;   // 投资收益率系数
    jobDifficulty?: number;        // 就业难度系数
    opportunityBonus?: number;     // 额外机会系数
    moodEffect?: number;           // 心情影响
  };
}

// ---- 称号 ----
export interface Title {
  id: string;
  name: string;
  description: string;
  category: "skill" | "wealth" | "career" | "social" | "hidden" | "ending";
  icon: string;
  condition: (state: GameState) => boolean;
}

// ---- 结局 ----
export interface GameEnding {
  id: string;
  name: string;
  description: string;
  summary: string;
  rating: string;
  condition: (state: GameState) => boolean;
}

// ---- 完整游戏状态 ----
export interface GameState {
  meta: GameMeta;
  player: PlayerState;
  skills: Skills;
  talents: Talent[];
  flags: Record<string, boolean>;
  timeline: TimelineEvent[];
  achievements: string[];
  snapshots: GameSnapshot[];
  investments: Investment[];
  currentEventIndex: Record<number, number>;
  viewedNarratives: string[];
  ownedItems: string[];
  npcRelationships: Record<string, NPCRelationship>;
  worldEvents: WorldEvent[];
  unlockedTitles: string[];
  destinyPoints: number;
  rebirthCount: number;
  huabei: HuabeiAccount;
  gamePhase: "intro" | "talent_select" | "playing" | "ended";
}
