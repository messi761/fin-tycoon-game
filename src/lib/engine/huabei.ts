import type { GameState, TimelineEvent } from "@/types";

export interface BorrowResult {
  state: GameState;
  event: TimelineEvent;
  success: boolean;
}

// 从花呗借钱
export function borrowFromHuabei(state: GameState, amount: number): BorrowResult {
  const s = structuredClone(state);

  if (amount > s.huabei.availableCredit) {
    return {
      state: s,
      success: false,
      event: {
        id: `huabei_fail_${Date.now()}`,
        age: s.player.age,
        semester: s.player.semester,
        week: s.player.week,
        title: "花呗借款失败",
        description: `可用额度不足。当前可用额度 ¥${s.huabei.availableCredit.toLocaleString()}。`,
        type: "random",
      },
    };
  }

  s.huabei.usedCredit += amount;
  s.huabei.availableCredit -= amount;
  s.player.money += amount;

  const dueWeekActual = Math.ceil(s.player.week / 4) * 4 - (4 - s.huabei.dueDate);
  const weeksUntilDue = Math.max(1, dueWeekActual - s.player.week);

  return {
    state: s,
    success: true,
    event: {
      id: `huabei_borrow_${Date.now()}`,
      age: s.player.age,
      semester: s.player.semester,
      week: s.player.week,
      title: "💳 花呗借款",
      description: `从花呗借了 ¥${amount.toLocaleString()}。${weeksUntilDue} 周后还款。记得按时还款，避免逾期罚息！`,
      type: "random",
    },
  };
}

// 手动还款
export function repayHuabei(state: GameState, amount: number): BorrowResult {
  const s = structuredClone(state);

  if (amount <= 0) {
    return { state: s, success: false, event: makeHuaEvent(s, "还款金额无效", "请输入大于0的金额。") };
  }

  const actualRepay = Math.min(amount, s.player.money, s.huabei.usedCredit);
  s.player.money -= actualRepay;
  s.huabei.usedCredit -= actualRepay;
  s.huabei.availableCredit = s.huabei.creditLimit - s.huabei.usedCredit;

  if (s.huabei.usedCredit <= 0) {
    s.huabei.overdueWeeks = 0;
  }

  return {
    state: s,
    success: true,
    event: {
      id: `huabei_manual_repay_${Date.now()}`,
      age: s.player.age,
      semester: s.player.semester,
      week: s.player.week,
      title: "💳 花呗还款",
      description: `手动还款 ¥${actualRepay.toLocaleString()}。剩余欠款 ¥${s.huabei.usedCredit.toLocaleString()}。`,
      type: "random",
    },
  };
}

function makeHuaEvent(s: GameState, title: string, desc: string): TimelineEvent {
  return {
    id: `huabei_${Date.now()}`,
    age: s.player.age,
    semester: s.player.semester,
    week: s.player.week,
    title,
    description: desc,
    type: "random",
  };
}
