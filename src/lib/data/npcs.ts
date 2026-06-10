import type { NPC, NPCRelationship } from "@/types";

export const ALL_NPCS: NPC[] = [
  {
    id: "chenhao",
    name: "陈浩",
    age: 18,
    personality: ["热情", "乐观", "冒险"],
    occupation: "金融系学生",
    avatar: "😎",
    bio: "广东人，自称'未来的基金经理'。性格开朗，喜欢研究股票，是你大学最好的朋友。",
  },
  {
    id: "liming",
    name: "李明",
    age: 18,
    personality: ["豪爽", "讲义气", "务实"],
    occupation: "会计系学生",
    avatar: "💪",
    bio: "东北人，寝室里的大哥。性格直爽，喜欢运动，对金融不太感兴趣但很支持你。",
  },
  {
    id: "zhangwei",
    name: "张伟",
    age: 19,
    personality: ["精明", "务实", "创业倾向"],
    occupation: "市场营销系学生",
    avatar: "🧐",
    bio: "江浙人，脑子活络。大二就开始在校园里做小生意，对商业有天然的敏感。",
  },
  {
    id: "prof_wang",
    name: "王教授",
    age: 45,
    personality: ["严谨", "惜才", "低调"],
    occupation: "金融系教授",
    avatar: "👨‍🏫",
    bio: "金融系资深教授，研究量化投资。对学生要求严格但真心为学生好。",
  },
  {
    id: "senior_liu",
    name: "刘学姐",
    age: 22,
    personality: ["干练", "热心", "事业型"],
    occupation: "高盛分析师",
    avatar: "👩‍💼",
    bio: "比你高两届的学姐，毕业后去了高盛。回校讲座时给了你很大启发。",
  },
  {
    id: "boss_zhang",
    name: "张总",
    age: 38,
    personality: ["敏锐", "严格", "惜才"],
    occupation: "私募基金经理",
    avatar: "👨‍💻",
    bio: "你实习时的老板，量化私募的合伙人。技术极客，对量化策略有独到见解。",
  },
  {
    id: "roommate_wang",
    name: "小王",
    age: 19,
    personality: ["内向", "勤奋", "学霸"],
    occupation: "计算机系学生",
    avatar: "🤓",
    bio: "隔壁宿舍的学霸，编程能力极强。后来成了你的量化研究搭档。",
  },
];

export const NPC_RELATIONSHIP_LEVELS = [
  { threshold: 0, label: "陌生" },
  { threshold: 20, label: "认识" },
  { threshold: 40, label: "朋友" },
  { threshold: 60, label: "好友" },
  { threshold: 80, label: "挚友" },
  { threshold: 95, label: "知己" },
];

export function getRelationshipLevel(favorability: number): string {
  for (let i = NPC_RELATIONSHIP_LEVELS.length - 1; i >= 0; i--) {
    if (favorability >= NPC_RELATIONSHIP_LEVELS[i].threshold) {
      return NPC_RELATIONSHIP_LEVELS[i].label;
    }
  }
  return "陌生";
}

export function createInitialRelationships(): Record<string, NPCRelationship> {
  const rels: Record<string, NPCRelationship> = {};
  for (const npc of ALL_NPCS) {
    rels[npc.id] = {
      npcId: npc.id,
      favorability: npc.id === "chenhao" ? 30 : npc.id === "liming" || npc.id === "zhangwei" ? 15 : 0,
      status: "active",
      memories: [],
      met: npc.id === "chenhao" || npc.id === "liming" || npc.id === "zhangwei",
    };
  }
  return rels;
}

export function meetNPC(
  relationships: Record<string, NPCRelationship>,
  npcId: string,
): Record<string, NPCRelationship> {
  const next = { ...relationships };
  if (next[npcId]) {
    next[npcId] = { ...next[npcId], met: true };
  } else {
    next[npcId] = { npcId, favorability: 0, status: "active", memories: [], met: true };
  }
  return next;
}

export function affectNPC(
  relationships: Record<string, NPCRelationship>,
  npcId: string,
  amount: number,
  memory?: string,
): Record<string, NPCRelationship> {
  const next = { ...relationships };
  const rel = next[npcId];
  if (!rel) return next;

  next[npcId] = {
    ...rel,
    favorability: Math.min(100, Math.max(0, rel.favorability + amount)),
    memories: memory
      ? [...rel.memories.slice(-19), { text: memory, time: new Date().toISOString() }]
      : rel.memories,
  };
  return next;
}
