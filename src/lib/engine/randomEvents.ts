import type { GameState, TimelineEvent } from "@/types";
import { studySkill } from "./skillSystem";
import { affectNPC } from "@/lib/data/npcs";

interface RandomEventDef {
  id: string;
  title: string;
  description: string;
  minSemester?: number;
  maxSemester?: number;
  weight: number;
  type: TimelineEvent["type"];
  apply: (s: GameState) => { state: GameState; event: TimelineEvent };
}

const RANDOM_EVENTS: RandomEventDef[] = [
  {
    id: "found_money",
    title: "意外之财",
    description: "在图书馆捡到一张饭卡，里面还有 200 元余额。你思考了一下，选择充值到自己卡里。",
    weight: 8,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, money: s.player.money + 200 } };
      return {
        state: next,
        event: makeEvent(s, "意外之财", "在图书馆捡到一张饭卡，余额 200 元。意外之喜。"),
      };
    },
  },
  {
    id: "party_invite",
    title: "朋友聚会",
    description: "室友拉你去参加一个联谊聚会。你认识了几个新朋友，心情大好。",
    weight: 7,
    type: "social",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 20), reputation: s.player.reputation + 5 } };
      const xp = Math.floor(Math.random() * 3) + 1;
      next.skills = { ...s.skills, social: s.skills.social + xp };
      return {
        state: next,
        event: makeEvent(s, "朋友聚会", `联谊聚会认识新朋友。社交经验 +${xp}，心情 +20。`),
      };
    },
  },
  {
    id: "all_nighter",
    title: "通宵学习",
    description: "期末考试临近，你在图书馆通宵复习。虽然累，但感觉学到了不少。",
    weight: 6,
    minSemester: 2,
    type: "education",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, energy: Math.max(0, s.player.energy - 30), mood: Math.max(0, s.player.mood - 10) } };
      const result = studySkill(next, "finance", 5);
      next.skills[result.skillKey] += result.xpGained;
      return {
        state: next,
        event: makeEvent(s, "通宵学习", `通宵复习，体力 -30，金融学经验 +${result.xpGained}。`),
      };
    },
  },
  {
    id: "stock_tip",
    title: "小道消息",
    description: "金融协会的学长私下告诉你一个投资机会。要不要小赌一把？",
    weight: 5,
    minSemester: 3,
    type: "investment",
    apply: (s) => {
      const bonus = Math.floor(Math.random() * 500) + 200;
      const next = { ...s, player: { ...s.player, money: s.player.money + bonus } };
      return {
        state: next,
        event: makeEvent(s, "小道消息", `按照学长的小道消息短线操作，赚了 ¥${bonus}。`),
      };
    },
  },
  {
    id: "sick_day",
    title: "生病休息",
    description: "换季流感来袭，你不幸中招，只能在宿舍休息一周。",
    weight: 4,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, energy: Math.min(100, s.player.energy + 10), mood: Math.max(0, s.player.mood - 5) } };
      return {
        state: next,
        event: makeEvent(s, "生病休息", "感冒发烧，在宿舍躺了几天。体力恢复 +10，但心情略差。"),
      };
    },
  },
  {
    id: "club_activity",
    title: "社团活动",
    description: "社团组织了一次很有意思的活动，你积极参与其中。",
    weight: 6,
    type: "social",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, reputation: s.player.reputation + 10, mood: Math.min(100, s.player.mood + 10) } };
      const xp = Math.floor(Math.random() * 3) + 2;
      next.skills = { ...s.skills, speech: s.skills.speech + xp };
      return {
        state: next,
        event: makeEvent(s, "社团活动", `社团活动中表现积极。口才 +${xp}，声望 +10。`),
      };
    },
  },
  {
    id: "part_time_job",
    title: "兼职赚钱",
    description: "在校园论坛上看到一个家教兼职，你顺利应聘成功。",
    weight: 5,
    type: "career",
    apply: (s) => {
      const pay = Math.floor(Math.random() * 300) + 300;
      const next = { ...s, player: { ...s.player, money: s.player.money + pay, energy: Math.max(0, s.player.energy - 15) } };
      return {
        state: next,
        event: makeEvent(s, "兼职赚钱", `做家教赚了 ¥${pay}。虽然累但钱包鼓了。`),
      };
    },
  },
  {
    id: "python_crash",
    title: "编程顿悟",
    description: "写代码时突然理解了一个一直搞不懂的概念，豁然开朗。",
    weight: 4,
    type: "education",
    apply: (s) => {
      const result = studySkill(s, "python", 6);
      const next = { ...s };
      next.skills = { ...s.skills, python: s.skills.python + result.xpGained };
      return {
        state: next,
        event: makeEvent(s, "编程顿悟", `突然理解了难点，Python 经验 +${result.xpGained}。`),
      };
    },
  },
  {
    id: "professor_favor",
    title: "教授赏识",
    description: "课上你回答了一个高难度问题，教授对你刮目相看。",
    weight: 3,
    minSemester: 3,
    type: "education",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, reputation: s.player.reputation + 15 } };
      const r = studySkill(next, "finance", 4);
      next.skills[r.skillKey] += r.xpGained;
      return {
        state: next,
        event: makeEvent(s, "教授赏识", `课堂表现出色被教授记住。声望 +15，金融学经验 +${r.xpGained}。`),
      };
    },
  },
  {
    id: "market_crash",
    title: "市场波动",
    description: "市场出现剧烈波动，你的持仓受到了一些影响。",
    weight: 3,
    minSemester: 4,
    type: "investment",
    apply: (s) => {
      const next = { ...s, investments: s.investments.map(inv => ({ ...inv })) };
      const change = 0.85 + Math.random() * 0.3; // -15% to +15%
      for (const inv of next.investments) {
        inv.currentValue = Math.floor(inv.currentValue * change);
      }
      const isGain = change > 1;
      return {
        state: next,
        event: makeEvent(s, "市场波动", isGain
          ? `市场反弹，你的持仓上涨！`
          : `市场下挫，你的持仓缩水了。`),
      };
    },
  },
  // ---- NPC 相关事件 ----
  {
    id: "npc_campus_encounter",
    title: "校园邂逅",
    description: "在食堂排队时，碰巧遇到了认识的人。",
    weight: 6,
    type: "social",
    apply: (s) => {
      const metIds = Object.keys(s.npcRelationships).filter(id => s.npcRelationships[id]?.met);
      if (metIds.length === 0) {
        return { state: s, event: makeEvent(s, "校园漫步", "在校园里闲逛，看着来往的人群。一个人的时光也不错。") };
      }
      const npcId = metIds[Math.floor(Math.random() * metIds.length)];
      const npcName = npcId === "chenhao" ? "陈浩" : npcId === "zhangwei" ? "张伟" : npcId === "roommate_wang" ? "王磊" : npcId === "prof_wang" ? "王教授" : npcId === "senior_liu" ? "刘学长" : npcId === "boss_zhang" ? "张总" : "同学";
      const next = { ...s };
      next.npcRelationships = affectNPC(next.npcRelationships, npcId, 2, `在食堂偶遇了${npcName}，一起吃了顿饭。`);
      return {
        state: next,
        event: makeEvent(s, "校园邂逅", `在食堂遇到${npcName}，一起吃饭聊天。好感度 +2。`),
      };
    },
  },
  {
    id: "npc_study_group",
    title: "学习小组",
    description: "朋友拉你组队一起复习，互相督促效率更高。",
    weight: 5,
    minSemester: 3,
    type: "education",
    apply: (s) => {
      const next = { ...s };
      const result = studySkill(next, "finance", 4);
      next.skills[result.skillKey] += result.xpGained;
      const npcXp = Math.floor(Math.random() * 3) + 2;
      next.skills = { ...next.skills, social: next.skills.social + npcXp };
      const metIds = Object.keys(s.npcRelationships).filter(id => s.npcRelationships[id]?.met);
      if (metIds.length > 0) {
        const npcId = metIds[Math.floor(Math.random() * metIds.length)];
        next.npcRelationships = affectNPC(next.npcRelationships, npcId, 3, "一起在图书馆复习备考。");
      }
      return {
        state: next,
        event: makeEvent(s, "学习小组", `和朋友组队复习。金融学 +${result.xpGained}，社交 +${npcXp}。`),
      };
    },
  },
  {
    id: "campus_festival",
    title: "校园文化节",
    description: "一年一度的校园文化节，各种社团摆摊、表演热闹非凡。",
    weight: 4,
    type: "social",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 15), reputation: s.player.reputation + 8 } };
      const nxps = Math.floor(Math.random() * 3) + 2;
      next.skills = { ...next.skills, social: next.skills.social + nxps };
      return {
        state: next,
        event: makeEvent(s, "校园文化节", `文化节上玩得很开心。心情 +15，社交 +${nxps}。`),
      };
    },
  },
  {
    id: "rainy_library",
    title: "雨中图书馆",
    description: "下雨天在图书馆窗边看书，偶然翻到一本很有意思的投资书籍。",
    weight: 4,
    type: "education",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 5) } };
      const result = studySkill(next, "finance", 5);
      next.skills[result.skillKey] += result.xpGained;
      return {
        state: next,
        event: makeEvent(s, "雨中图书馆", `雨天在图书馆静心阅读投资经典。金融学 +${result.xpGained}。`),
      };
    },
  },
  {
    id: "startup_idea",
    title: "创业灵感",
    description: "和室友深夜聊天时，突然迸发出一个创业想法。",
    weight: 3,
    minSemester: 4,
    type: "career",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, reputation: s.player.reputation + 12, mood: Math.min(100, s.player.mood + 10) } };
      const xp = Math.floor(Math.random() * 3) + 2;
      next.skills = { ...next.skills, speech: next.skills.speech + xp };
      if (s.npcRelationships["chenhao"]?.met) {
        next.npcRelationships = affectNPC(next.npcRelationships, "chenhao", 5, "深夜聊创业想法，相谈甚欢。");
      }
      return {
        state: next,
        event: makeEvent(s, "创业灵感", `深夜聊出一个创业点子，激情满满。声望 +12，口才 +${xp}。`),
      };
    },
  },
  {
    id: "scholarship_notice",
    title: "奖学金公示",
    description: "学院公布了这学期的奖学金名单。",
    weight: 2,
    minSemester: 3,
    type: "milestone",
    apply: (s) => {
      const totalSkill = Object.values(s.skills).reduce((a, b) => a + b, 0);
      if (totalSkill > 60) {
        const bonus = Math.floor(Math.random() * 2000) + 3000;
        const next = { ...s, player: { ...s.player, money: s.player.money + bonus, reputation: s.player.reputation + 25 } };
        return {
          state: next,
          event: makeEvent(s, "获得奖学金", `凭借优异的表现获得了 ¥${bonus} 奖学金！声望 +25。`),
        };
      }
      const next = { ...s, player: { ...s.player, mood: Math.max(0, s.player.mood - 5) } };
      return {
        state: next,
        event: makeEvent(s, "奖学金公示", "奖学金名单上没有你的名字。下次要更努力才行。"),
      };
    },
  },
  {
    id: "career_fair",
    title: "校园招聘会",
    description: "学校的秋季招聘会开始了，各大企业来校招人。",
    weight: 3,
    minSemester: 5,
    type: "career",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, reputation: s.player.reputation + 10 } };
      const xp = Math.floor(Math.random() * 2) + 2;
      next.skills = { ...next.skills, speech: next.skills.speech + xp };
      if (s.npcRelationships["boss_zhang"]?.met) {
        next.npcRelationships = affectNPC(next.npcRelationships, "boss_zhang", 5, "在招聘会上又遇到了张总，聊了聊行业趋势。");
      }
      return {
        state: next,
        event: makeEvent(s, "校园招聘会", `逛了一圈招聘会，了解到行业最新需求。口才 +${xp}。`),
      };
    },
  },
  {
    id: "dorm_poker_night",
    title: "宿舍牌局",
    description: "室友们组织了一场扑克之夜，放松一下紧张的学业压力。",
    weight: 3,
    type: "social",
    apply: (s) => {
      const win = Math.random() > 0.5;
      const cashChange = win ? 100 : -50;
      const next = { ...s, player: { ...s.player, money: Math.max(0, s.player.money + cashChange), mood: Math.min(100, s.player.mood + 10) } };
      if (s.npcRelationships["roommate_wang"]?.met) {
        next.npcRelationships = affectNPC(next.npcRelationships, "roommate_wang", 3, "宿舍牌局上聊了很多。");
      }
      return {
        state: next,
        event: makeEvent(s, "宿舍牌局", win
          ? "牌运不错，小赢 ¥100。室友们的气氛很欢乐。"
          : "手气不太好，输了 ¥50。不过和室友们一起玩得很开心。"),
      };
    },
  },
  {
    id: "campus_rumor",
    title: "校园传闻",
    description: "听说某个学长创业获得了百万融资，整个学院都在讨论。",
    weight: 3,
    minSemester: 3,
    type: "random",
    apply: (s) => {
      const inspired = Math.random() > 0.4;
      const next = { ...s };
      if (inspired) {
        next.player = { ...s.player, mood: Math.min(100, s.player.mood + 10) };
        const r = studySkill(next, "finance", 3);
        next.skills[r.skillKey] += r.xpGained;
        return {
          state: next,
          event: makeEvent(s, "校园传闻", `听到学长创业成功的消息，大受鼓舞。金融学 +${r.xpGained}，心情 +10。`),
        };
      }
      return {
        state: next,
        event: makeEvent(s, "校园传闻", "听到了各种创业和求职的传闻，心里有些忐忑。还是要专注自己的路。"),
      };
    },
  },
  {
    id: "health_checkup",
    title: "健康体检",
    description: "学校组织了年度体检，你顺便检查了一下身体状况。",
    weight: 3,
    type: "random",
    apply: (s) => {
      const energyLow = s.player.energy < 40;
      const next = { ...s };
      if (energyLow) {
        next.player = { ...s.player, energy: Math.min(100, s.player.energy + 20), mood: Math.min(100, s.player.mood + 5) };
        return {
          state: next,
          event: makeEvent(s, "健康体检", "体检结果显示有些疲劳。你决定好好休息几天。体力 +20。"),
        };
      }
      next.player = { ...s.player, mood: Math.min(100, s.player.mood + 5) };
      return {
        state: next,
        event: makeEvent(s, "健康体检", "体检一切正常，身体健康就是最大的财富。"),
      };
    },
  },
  {
    id: "canteen_surprise",
    title: "食堂惊喜",
    description: "食堂今天居然有小龙虾！虽然贵了点，但一年只有几次。",
    weight: 5,
    type: "random",
    apply: (s) => {
      const buy = s.player.money > 500 ? Math.random() > 0.3 : Math.random() > 0.7;
      const next = { ...s };
      if (buy) {
        next.player = { ...s.player, money: s.player.money - 80, mood: Math.min(100, s.player.mood + 10) };
        return { state: next, event: makeEvent(s, "食堂惊喜", "花 ¥80 吃了顿小龙虾。虽然心疼钱包，但美食带来的幸福感无法替代。") };
      }
      return { state: next, event: makeEvent(s, "食堂惊喜", "看了看价格——算了，还是吃平时的套餐吧。省下的钱可以在别的地方发挥作用。") };
    },
  },
  {
    id: "broken_phone",
    title: "手机摔了",
    description: "从床上摔下来，手机屏幕碎了。修一下要 ¥500。",
    weight: 2,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, money: Math.max(0, s.player.money - 500), mood: Math.max(0, s.player.mood - 8) } };
      return { state: next, event: makeEvent(s, "手机摔了", "屏幕碎了，修手机花了 ¥500。这个月要省着点用了。心情 -8。") };
    },
  },
  {
    id: "taobao_sale",
    title: "双十一剁手",
    description: "双十一来了！购物车里的东西终于可以清一清了。",
    weight: 3,
    minSemester: 1,
    type: "random",
    apply: (s) => {
      const spend = Math.floor(Math.random() * 300) + 200;
      const next = { ...s, player: { ...s.player, money: Math.max(0, s.player.money - spend), mood: Math.min(100, s.player.mood + 8) } };
      return { state: next, event: makeEvent(s, "双十一剁手", `双十一忍不住买了些东西，花了 ¥${spend}。拆快递的时候最开心了。`) };
    },
  },
  {
    id: "late_night_chat",
    title: "寝室夜谈",
    description: "又到了熄灯后的卧谈会时间。今天的话题是：如果能回到过去，最想改变什么？",
    weight: 4,
    type: "social",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 10) } };
      next.skills = { ...next.skills, social: next.skills.social + 2 };
      if (s.npcRelationships["chenhao"]?.met) {
        next.npcRelationships = affectNPC(next.npcRelationships, "chenhao", 3, "夜谈时分享了各自的梦想和遗憾。");
      }
      return { state: next, event: makeEvent(s, "寝室夜谈", "你们聊了很久，每个人都说了平时不会说的话。黑暗是最好的面具。社交 +2，心情 +10。") };
    },
  },
  {
    id: "lost_wallet",
    title: "钱包丢了",
    description: "在图书馆自习时发现钱包不见了！还好后来在失物招领处找到了，但少了 ¥200 现金。",
    weight: 2,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, money: Math.max(0, s.player.money - 200), mood: Math.max(0, s.player.mood - 10) } };
      return { state: next, event: makeEvent(s, "钱包丢了", "丢了 ¥200，心疼。但至少证件都还在。以后要多注意随身物品。") };
    },
  },
  {
    id: "free_coffee",
    title: "免费咖啡",
    description: "学校旁边的瑞幸搞活动，下载APP送一杯免费咖啡。你正好有点困。",
    weight: 5,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, energy: Math.min(100, s.player.energy + 10), mood: Math.min(100, s.player.mood + 3) } };
      const r = studySkill(next, "finance", 2);
      next.skills[r.skillKey] += r.xpGained;
      return { state: next, event: makeEvent(s, "免费咖啡", "一杯免费拿铁下肚，精神了不少。趁着清醒多看了两页书。体力 +10。") };
    },
  },
  {
    id: "roommate_sick",
    title: "室友生病",
    description: "室友感冒发烧了，躺在床上起不来。其他人都在上课。",
    weight: 3,
    type: "social",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 5), reputation: s.player.reputation + 5 } };
      next.skills = { ...next.skills, social: next.skills.social + 2 };
      return { state: next, event: makeEvent(s, "室友生病", "你帮室友打了热水、买了药。虽然耽误了一些时间，但帮助别人的感觉很好。声望 +5。") };
    },
  },
  {
    id: "double_eleven_hustle",
    title: "校园跑腿",
    description: "快递站爆仓了。有同学出钱找人代取快递，一个包裹 ¥10。",
    weight: 3,
    type: "career",
    apply: (s) => {
      const jobs = Math.floor(Math.random() * 5) + 3;
      const earned = jobs * 10;
      const next = { ...s, player: { ...s.player, money: s.player.money + earned, energy: Math.max(0, s.player.energy - 8) } };
      return { state: next, event: makeEvent(s, "校园跑腿", `帮同学取了 ${jobs} 个快递，赚了 ¥${earned}。虽然累，但现金最实在。`) };
    },
  },
  {
    id: "essay_contest",
    title: "征文比赛",
    description: "学校举办'我与金融'主题征文比赛，一等奖 ¥500。",
    weight: 2,
    minSemester: 2,
    type: "education",
    apply: (s) => {
      const enter = s.player.energy > 30;
      const next = { ...s };
      if (enter) {
        const prize = Math.random() > 0.6 ? 500 : 0;
        next.player = { ...s.player, energy: s.player.energy - 10, money: s.player.money + prize, reputation: s.player.reputation + (prize > 0 ? 15 : 3) };
        next.skills = { ...next.skills, speech: next.skills.speech + 2, finance: next.skills.finance + 2 };
        return { state: next, event: makeEvent(s, "征文比赛", prize > 0 ? "你的文章拿了第一名！奖金 ¥500。文笔也是金融人的核心能力。" : "你投了稿但没获奖。不过写作过程中梳理了很多想法，也算收获。") };
      }
      return { state: next, event: makeEvent(s, "征文比赛", "看了看截止日期——算了，最近太忙了。") };
    },
  },
  {
    id: "summer_heat",
    title: "酷暑难耐",
    description: "气温飙到38度，宿舍没有空调。风扇吹出来的都是热风。",
    weight: 4,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, energy: Math.max(0, s.player.energy - 5), mood: Math.max(0, s.player.mood - 8) } };
      return { state: next, event: makeEvent(s, "酷暑难耐", "热到无法思考，在图书馆蹭了一天空调。夏天是对意志力的考验。体力 -5，心情 -8。") };
    },
  },
  {
    id: "winter_snow",
    title: "初雪",
    description: "今年的第一场雪。整个校园变成了白色，朋友圈都在发雪景。",
    weight: 3,
    type: "random",
    apply: (s) => {
      const next = { ...s, player: { ...s.player, mood: Math.min(100, s.player.mood + 12) } };
      return { state: next, event: makeEvent(s, "初雪", "你和室友们在操场打了场雪仗。像回到了小时候。心情 +12。") };
    },
  },
];

function makeEvent(s: GameState, title: string, desc: string): TimelineEvent {
  return {
    id: `random_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age: s.player.age,
    semester: s.player.semester,
    week: s.player.week,
    title,
    description: desc,
    type: "random",
  };
}

export function triggerRandomEvent(state: GameState): { state: GameState; event: TimelineEvent } | null {
  // 根据当前学期过滤可用事件
  const available = RANDOM_EVENTS.filter(e => {
    if (e.minSemester && state.player.semester < e.minSemester) return false;
    if (e.maxSemester && state.player.semester > e.maxSemester) return false;
    return true;
  });

  if (available.length === 0) return null;

  // 加权随机选择
  const totalWeight = available.reduce((sum, e) => sum + e.weight, 0);
  let roll = Math.random() * totalWeight;

  // 基础触发概率 35%
  if (Math.random() > 0.35) return null;

  for (const event of available) {
    roll -= event.weight;
    if (roll <= 0) {
      return event.apply(state);
    }
  }

  return null;
}
