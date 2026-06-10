import type { GameState, TimelineEvent } from "@/types";
import { WEEKS_PER_SEMESTER, END_AGE } from "@/lib/constants";
import { checkAchievements } from "@/lib/data/achievements";
import { studySkill } from "./skillSystem";
import { triggerRandomEvent } from "./randomEvents";
import { ALL_ITEMS, getItemBonuses } from "@/lib/data/items";
import { getWorldEvent } from "@/lib/data/worldEvents";
import { checkTitles } from "@/lib/data/titles";
import { getEnding, calculateLifeScore } from "@/lib/data/endings";

// ---- 每周推进 ----
export interface WeekResult {
  newState: GameState;
  events: TimelineEvent[];
  newAchievements: string[];
  newTitles: string[];
  semesterEnded: boolean;
  gameEnded: boolean;
}

export function advanceWeek(state: GameState): WeekResult {
  let s = structuredClone(state);
  const triggeredEvents: TimelineEvent[] = [];
  let semesterEnded = false;
  let gameEnded = false;
  const previousAge = s.player.age;

  // 1. 推进时间
  s.player.week += 1;
  if (s.player.week > WEEKS_PER_SEMESTER) {
    s.player.week = 1;
    s.player.semester += 1;
    semesterEnded = true;

    // 学期推进 → 年龄 +0.5
    if (s.player.semester % 2 === 1) {
      s.player.age += 1;
    }
  }

  // 1.5 月度结算（每4周 = 1个月）
  const weekInSemester = s.player.week;
  const isNewMonth = (weekInSemester - 1) % 4 === 0;
  if (!s.huabei) {
    s.huabei = { creditLimit: 3000, availableCredit: 3000, usedCredit: 0, dueDate: 3, overdueWeeks: 0, interestRate: 0.05 };
  }
  if (!s.player.monthlyIncome) s.player.monthlyIncome = 2000;
  if (!s.player.monthlyExpense) s.player.monthlyExpense = 1200;
  const isHuabeiDue = s.huabei.usedCredit > 0 && (weekInSemester - s.huabei.dueDate) % 4 === 0;
  const talent = s.talents.find(t => t.id === s.player.selectedTalent);

  if (isNewMonth) {
    // 父母发生活费
    const incomeBoost = talent?.effects?.["income_boost"] || 0;
    const allowance = Math.floor(s.player.monthlyIncome * (1 + incomeBoost));
    s.player.money += allowance;
    triggeredEvents.push({
      id: `allowance_${s.player.semester}_${weekInSemester}`,
      age: s.player.age,
      semester: s.player.semester,
      week: weekInSemester,
      title: "💰 父母生活费",
      description: `父母转来了这个月的生活费 ¥${allowance.toLocaleString()}。`,
      type: "random",
    });

    // 自动扣除固定支出
    s.player.money -= s.player.monthlyExpense;
    triggeredEvents.push({
      id: `expense_${s.player.semester}_${weekInSemester}`,
      age: s.player.age,
      semester: s.player.semester,
      week: weekInSemester,
      title: "🧾 月度支出",
      description: `饮食、日用品、通讯费等固定支出 -¥${s.player.monthlyExpense.toLocaleString()}。`,
      type: "random",
    });
  }

  // 花呗还款日
  if (isHuabeiDue) {
    const repayAmount = s.huabei.usedCredit;
    if (s.player.money >= repayAmount) {
      s.player.money -= repayAmount;
      s.huabei.usedCredit = 0;
      s.huabei.availableCredit = s.huabei.creditLimit;
      s.huabei.overdueWeeks = 0;
      triggeredEvents.push({
        id: `huabei_repay_${s.player.semester}_${weekInSemester}`,
        age: s.player.age,
        semester: s.player.semester,
        week: weekInSemester,
        title: "💳 花呗还款",
        description: `自动还款 ¥${repayAmount.toLocaleString()}，花呗额度已恢复。`,
        type: "random",
      });
    } else {
      s.huabei.overdueWeeks += 1;
      const penalty = Math.floor(s.huabei.usedCredit * s.huabei.interestRate);
      s.huabei.usedCredit += penalty;
      s.huabei.availableCredit = Math.max(0, s.huabei.creditLimit - s.huabei.usedCredit);
      s.player.mood = Math.max(0, s.player.mood - 5);
      triggeredEvents.push({
        id: `huabei_overdue_${s.player.semester}_${weekInSemester}`,
        age: s.player.age,
        semester: s.player.semester,
        week: weekInSemester,
        title: "⚠️ 花呗逾期",
        description: `无法还款！逾期第${s.huabei.overdueWeeks}周，滞纳金 +¥${penalty}。信用受损，心情 -5。`,
        type: "random",
      });
    }
  }

  // 花呗每周提醒（仅非还款周且有用款时）
  if (s.huabei.usedCredit > 0 && !isHuabeiDue && weekInSemester % 2 === 0) {
    triggeredEvents.push({
      id: `huabei_note_${s.player.semester}_${weekInSemester}`,
      age: s.player.age,
      semester: s.player.semester,
      week: weekInSemester,
      title: "💳 花呗提醒",
      description: `当前花呗欠款 ¥${s.huabei.usedCredit.toLocaleString()}，还款日还有 ${(s.huabei.dueDate - (weekInSemester % 4) + 4) % 4 || 4} 周。`,
      type: "random",
    });
  }

  // 2. 体力/心情恢复（含装备加成）
  const itemBonuses = getItemBonuses(s.ownedItems || []);
  s.player.energy = Math.min(100, s.player.energy + 15 + itemBonuses.energyBonus);
  s.player.mood = Math.min(100, s.player.mood + 5);
  s.player.reputation += itemBonuses.reputationBonus;

  // 天赋加成
  const energyBonus = talent?.effects?.["energy_bonus"] || 0;
  s.player.energy = Math.min(100, s.player.energy + energyBonus);

  // 3. 被动学习收益 (模拟上课)
  const passiveStudyResult = studySkill(s, "finance", 2);
  s.skills[passiveStudyResult.skillKey] += passiveStudyResult.xpGained;

  // 3.5 随机事件
  const randomEvent = triggerRandomEvent(s);
  if (randomEvent) {
    s = randomEvent.state;
    triggeredEvents.push(randomEvent.event);
  }

  // 4. 投资增长 (应用世界事件修正)
  const currentWorldEvent = s.worldEvents.find(we => we.year === s.player.age);
  const worldModifier = currentWorldEvent?.effects?.investmentModifier || 1.0;
  for (const inv of s.investments) {
    const growthRate = (0.005 + Math.random() * 0.02) * worldModifier; // 每周 0.5%-2.5% * 世界系数
    const boost = talent?.effects?.["investment_boost"] || 0;
    inv.currentValue = Math.floor(inv.currentValue * (1 + growthRate * (1 + boost)));
  }

  // 5. 学期结束处理
  if (semesterEnded) {
    s.snapshots.push({
      id: `semester_${s.player.semester - 1}`,
      label: getSemesterLabel(s.player.semester - 1),
      age: s.player.age,
      semester: s.player.semester - 1,
      week: WEEKS_PER_SEMESTER,
      player: { ...s.player },
      skills: { ...s.skills },
      flags: { ...s.flags },
      createdAt: new Date().toISOString(),
    });

    // 世界事件：每年随机生成
    if (s.player.age > previousAge && !s.worldEvents.find(we => we.year === s.player.age)) {
      const worldEvent = getWorldEvent(s.player.age);
      s.worldEvents.push(worldEvent);
      triggeredEvents.push({
        id: `world_${worldEvent.id}_${s.player.age}`,
        age: s.player.age,
        semester: s.player.semester,
        week: s.player.week,
        title: `🌍 ${worldEvent.title}`,
        description: worldEvent.description,
        type: "milestone",
      });
    }

    // 检查游戏是否结束
    if (s.player.age > END_AGE) {
      gameEnded = true;
      s.gamePhase = "ended";

      const ending = getEnding(s);
      const score = calculateLifeScore(s);

      triggeredEvents.push({
        id: "graduation",
        age: s.player.age,
        semester: s.player.semester,
        week: s.player.week,
        title: `🎓 大学毕业 · 结局：${ending?.name || "普通人生"}`,
        description: `${ending?.summary || ""}\n\n人生评分：${score.total}/100`,
        type: "milestone",
      });
    }
  }

  // 6. 检查成就
  const newAchievements = checkAchievements(s);
  for (const ach of newAchievements) {
    s.achievements.push(ach.id);
    triggeredEvents.push({
      id: `ach_${ach.id}`,
      age: s.player.age,
      semester: s.player.semester,
      week: s.player.week,
      title: `🏆 解锁成就：${ach.name}`,
      description: ach.description,
      type: "milestone",
    });
  }

  // 7. 物品获取检查
  for (const item of ALL_ITEMS) {
    if (s.ownedItems.includes(item.id)) continue;
    if (item.semesterMin && s.player.semester < item.semesterMin) continue;
    if (item.flagRequired && !s.flags[item.flagRequired]) continue;
    s.ownedItems.push(item.id);
    triggeredEvents.push({
      id: `item_${item.id}`,
      age: s.player.age,
      semester: s.player.semester,
      week: s.player.week,
      title: `获得装备：${item.name}`,
      description: item.description,
      type: "milestone",
    });
  }

  // 8. 称号检查
  const newTitles = checkTitles(s);
  for (const titleId of newTitles) {
    s.unlockedTitles.push(titleId);
  }

  // 9. 添加周推进事件
  if (!semesterEnded) {
    const weekDesc = getWeekDescription(s, passiveStudyResult.xpGained);
    triggeredEvents.push({
      id: `week_${s.player.semester}_${s.player.week}`,
      age: s.player.age,
      semester: s.player.semester,
      week: s.player.week,
      title: `第${s.player.week}周`,
      description: weekDesc,
      type: "random",
    });
  }

  s.timeline.push(...triggeredEvents);
  s.meta.lastSaved = new Date().toISOString();

  return {
    newState: s,
    events: triggeredEvents,
    newAchievements: newAchievements.map(a => a.id),
    newTitles,
    semesterEnded,
    gameEnded,
  };
}

// ---- 创建学期快照 ----
export function createSnapshot(state: GameState): GameState {
  const s = structuredClone(state);
  s.snapshots.push({
    id: `snap_${Date.now()}`,
    label: getSemesterLabel(s.player.semester) + ` · 第${s.player.week}周`,
    age: s.player.age,
    semester: s.player.semester,
    week: s.player.week,
    player: { ...s.player },
    skills: { ...s.skills },
    flags: { ...s.flags },
    createdAt: new Date().toISOString(),
  });
  return s;
}

// ---- 回溯 ----
export function rewindToSnapshot(state: GameState, snapshotId: string): GameState | null {
  const snapshot = state.snapshots.find(s => s.id === snapshotId);
  if (!snapshot) return null;

  return {
    ...state,
    player: { ...snapshot.player },
    skills: { ...snapshot.skills },
    flags: { ...snapshot.flags },
    timeline: state.timeline.filter(
      t => t.semester < snapshot.semester ||
        (t.semester === snapshot.semester && t.week <= snapshot.week)
    ),
    gamePhase: "playing",
  } as GameState;
}

function getSemesterLabel(semester: number): string {
  const year = Math.ceil(semester / 2);
  const half = semester % 2 === 1 ? "上" : "下";
  return `大${["一", "二", "三", "四"][year - 1]}·${half}学期`;
}

function getWeekDescription(state: GameState, xpGained: number): string {
  const week = state.player.week;
  const mood = state.player.mood;
  const money = state.player.money;

  const studyNotes = xpGained > 0 ? `课堂上学到了一些金融知识。` : "";

  const earlySemester = [
    "新学期新气象，你整理好课本开始了第一周的学习。",
    "开学典礼上校长的讲话你基本没听进去，只想着这一学期要怎么过。",
    "新学期的课表排得还算合理，你给自己制定了学习计划。",
    "和室友们分享假期见闻，宿舍里笑声不断。",
  ];

  const midSemester = [
    "这周课业不重，你在图书馆翻了翻感兴趣的课外书。",
    `金融学课上老师讲了一个经典案例，你觉得很有意思。${studyNotes}`,
    "食堂、教室、图书馆，三点一线的生活平静而充实。",
    "和同学在食堂吃着饭聊着未来，时间不知不觉就过去了。",
    "这周状态不错，学习效率挺高。",
    "偶尔的倦怠是难免的，但你很快调整了过来。",
    "在操场上跑了几圈，感觉整个人都精神了。",
  ];

  const lateSemester = [
    "期末临近，图书馆的座位越来越难抢了。",
    "大家都在准备期末考试，宿舍的灯熄得越来越晚。",
    "复习资料堆了一桌，你埋头于各种公式和概念中。",
    "考试周前的最后冲刺，你几乎住在了图书馆。",
  ];

  const socialMoments = [
    "和室友们打了一晚上游戏，难得的放松。",
    "路过社团招新摊位，几个热情的学长学姐招呼你过去看看。",
    "在咖啡厅偶遇了一个聊得来的同学，交换了微信。",
    "朋友生日，你们在宿舍简单庆祝了一下。",
  ];

  const reflectionMoments = [
    "晚上躺在床上，你想着毕业后的生活会是什么样子。",
    "看着窗外的落叶，时光就这样一周一周地流逝。",
    "翻看手机的记账本，你对自己的财务状况还算满意。",
    "这周过得很充实，你在日记本上写了几句话。",
  ];

  const moneyMoments = money > 50000
    ? ["查看投资账户，数字的跳动让你心跳加速。"]
    : ["算了算这个月的生活费，勉强够用。省着点花吧。"];

  const moodMoments = mood > 80
    ? ["心情很好，感觉一切都在往好的方向发展。"]
    : mood < 30
    ? ["心情有些低落，你需要给自己找点乐子了。"]
    : [];

  // 混合来源
  const pool: string[] = [];
  if (week <= 4) pool.push(...earlySemester);
  else if (week >= 16) pool.push(...lateSemester);
  else pool.push(...midSemester);

  if (Math.random() < 0.25) pool.push(...socialMoments);
  if (Math.random() < 0.2) pool.push(...reflectionMoments);
  if (Math.random() < 0.3) pool.push(...moneyMoments);
  if (moodMoments.length > 0) pool.push(...moodMoments);

  return pool[Math.floor(Math.random() * pool.length)] || `第${week}周，继续着大学生活。`;
}
