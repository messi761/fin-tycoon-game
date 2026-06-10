"use client";

import { useState } from "react";
import { useGame } from "@/hooks/useGameState";
import { getSkillLevel } from "@/lib/engine/skillSystem";

const INTERNSHIPS = [
  {
    id: "bank_intern",
    name: "投行暑期实习",
    company: "中信证券",
    icon: "🏦",
    reqFinance: 5,
    reqSocial: 3,
    salary: 3000,
    weeks: 4,
    xpGain: { finance: 8, social: 3 },
    repGain: 30,
    description: "在投行部门协助分析师整理数据、撰写报告。高压但收获巨大。",
  },
  {
    id: "fund_intern",
    name: "基金研究助理",
    company: "易方达基金",
    icon: "📊",
    reqFinance: 8,
    reqPython: 2,
    salary: 2500,
    weeks: 4,
    xpGain: { finance: 6, python: 5 },
    repGain: 25,
    description: "协助基金经理进行行业研究和数据分析。需要一定的编程基础。",
  },
  {
    id: "fintech_intern",
    name: "金融科技实习生",
    company: "蚂蚁集团",
    icon: "💻",
    reqPython: 5,
    reqFinance: 3,
    salary: 4000,
    weeks: 4,
    xpGain: { python: 10, finance: 3 },
    repGain: 35,
    description: "参与金融科技产品的研发和测试。高薪，技术氛围浓厚。",
  },
  {
    id: "consulting_intern",
    name: "咨询顾问助理",
    company: "麦肯锡",
    icon: "💼",
    reqSocial: 6,
    reqSpeech: 4,
    salary: 3500,
    weeks: 4,
    xpGain: { social: 5, speech: 5, finance: 3 },
    repGain: 40,
    description: "参与客户项目，制作 PPT，参与汇报。对沟通能力要求很高。",
  },
  {
    id: "startup_intern",
    name: "创业公司实习",
    company: "某金融科技创业公司",
    icon: "🚀",
    reqFinance: 2,
    salary: 1500,
    weeks: 2,
    xpGain: { finance: 4, python: 4, social: 2 },
    repGain: 15,
    description: "小团队，什么都要做。虽然薪水不高，但成长速度飞快。",
  },
];

export default function WorkPage() {
  const { state, updateState } = useGame();
  const [applying, setApplying] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pendingInternId, setPendingInternId] = useState<string | null>(null);

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const hadInternship = state.flags["had_internship"];
  const gotInternship = state.flags["gotInternship"];

  const showMsg = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 2500);
  };

  const handleApply = (intern: typeof INTERNSHIPS[number]) => {
    // Check skill requirements
    const financeLv = getSkillLevel(state.skills.finance);
    const socialLv = getSkillLevel(state.skills.social);
    const pythonLv = getSkillLevel(state.skills.python);
    const speechLv = getSkillLevel(state.skills.speech);

    if (intern.reqFinance && financeLv < intern.reqFinance) {
      showMsg(`金融学 Lv${intern.reqFinance} 以上才能申请`);
      return;
    }
    if (intern.reqSocial && socialLv < intern.reqSocial) {
      showMsg(`社交能力 Lv${intern.reqSocial} 以上才能申请`);
      return;
    }
    if (intern.reqPython && pythonLv < intern.reqPython) {
      showMsg(`Python Lv${intern.reqPython} 以上才能申请`);
      return;
    }
    if (intern.reqSpeech && speechLv < intern.reqSpeech) {
      showMsg(`演讲能力 Lv${intern.reqSpeech} 以上才能申请`);
      return;
    }

    setApplying(intern.id);

    // Simulate application processing
    setTimeout(() => {
      updateState(prev => {
        const next = { ...prev };
        next.flags["gotInternship"] = true;
        next.timeline.push({
          id: `intern_apply_${Date.now()}`,
          age: next.player.age,
          semester: next.player.semester,
          week: next.player.week,
          title: `获得实习 Offer：${intern.name}`,
          description: `${intern.company} 的 ${intern.name} 向你发了 Offer！点击"开始实习"来确认入职。`,
          type: "career",
        });
        return next;
      });
      setApplying(null);
      setPendingInternId(intern.id);
      showMsg(`获得 ${intern.company} 的 Offer！`);
    }, 800);
  };

  const handleStartInternship = (intern: typeof INTERNSHIPS[number]) => {
    updateState(prev => {
      const next = { ...prev };
      next.flags["had_internship"] = true;
      next.flags["gotInternship"] = false;

      // Apply internship rewards
      next.player.money += intern.salary;
      if (intern.xpGain.finance) next.skills.finance += intern.xpGain.finance;
      if (intern.xpGain.python) next.skills.python += intern.xpGain.python;
      if (intern.xpGain.social) next.skills.social += intern.xpGain.social;
      if (intern.xpGain.speech) next.skills.speech += intern.xpGain.speech;
      next.player.reputation += intern.repGain;
      next.player.energy = Math.max(0, next.player.energy - 20);

      next.timeline.push({
        id: `intern_done_${Date.now()}`,
        age: next.player.age,
        semester: next.player.semester,
        week: next.player.week,
        title: `完成实习：${intern.name}`,
        description: `在 ${intern.company} 的 ${intern.weeks} 周实习结束。获得了 ¥${intern.salary.toLocaleString()} 薪资和宝贵经验。`,
        type: "career",
      });

      return next;
    });
    showMsg(`实习完成！获得 ¥${intern.salary.toLocaleString()} 和经验`);
  };

  const skills = {
    finance: getSkillLevel(state.skills.finance),
    social: getSkillLevel(state.skills.social),
    python: getSkillLevel(state.skills.python),
    speech: getSkillLevel(state.skills.speech),
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-4">实习</h1>

        {/* 职业叙事 */}
        <div className="mb-6 p-4 rounded-xl bg-card border border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {getCareerNarrative(state.player.semester, hadInternship || false)}
          </p>
        </div>

        {message && (
          <div className="mb-4 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary text-sm text-center animate-in fade-in">
            {message}
          </div>
        )}

        {/* 实习状态 */}
        <div className="space-y-4 mb-8">
          {hadInternship ? (
            <div className="bg-card rounded-xl border border-primary/20 p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">💼</span>
                <div>
                  <h3 className="font-semibold">实习经历</h3>
                  <p className="text-xs text-muted-foreground">
                    你已经有过了宝贵的实习经历
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                在金融机构的实习让你积累了实战经验。你学会了如何使用 Bloomberg 终端，
                理解了真实的交易流程，也结识了行业内的前辈。
              </p>
            </div>
          ) : gotInternship ? (
            <div className="bg-card rounded-xl border border-primary/20 p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">📋</span>
                <div>
                  <h3 className="font-semibold">已获得实习 Offer</h3>
                  <p className="text-xs text-muted-foreground">
                    你拿到了实习机会，准备开始吧！
                  </p>
                </div>
              </div>
              {pendingInternId && (
                <button
                  onClick={() => {
                    const intern = INTERNSHIPS.find(i => i.id === pendingInternId);
                    if (intern) handleStartInternship(intern);
                    setPendingInternId(null);
                  }}
                  className="mt-3 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors active:scale-95"
                >
                  开始实习 →
                </button>
              )}
            </div>
          ) : (
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🔍</span>
                <div>
                  <h3 className="font-semibold">寻找实习机会</h3>
                  <p className="text-xs text-muted-foreground">
                    提升技能以满足实习要求，然后申请心仪的岗位。
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 实习机会列表 */}
        {!hadInternship && !gotInternship && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              可申请实习 ({INTERNSHIPS.length})
            </h3>
            <div className="space-y-3">
              {INTERNSHIPS.map(intern => {
                const met =
                  (!intern.reqFinance || skills.finance >= intern.reqFinance) &&
                  (!intern.reqSocial || skills.social >= intern.reqSocial) &&
                  (!intern.reqPython || skills.python >= intern.reqPython) &&
                  (!intern.reqSpeech || skills.speech >= intern.reqSpeech);

                return (
                  <div
                    key={intern.id}
                    className={`bg-card rounded-xl border p-5 transition-colors ${
                      met ? "border-border hover:border-primary/20" : "border-border opacity-60"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{intern.icon}</span>
                        <div>
                          <h4 className="font-semibold text-sm">
                            {intern.name}
                            <span className="text-xs text-muted-foreground ml-2">
                              @{intern.company}
                            </span>
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1 max-w-md">
                            {intern.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {intern.reqFinance && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${skills.finance >= intern.reqFinance ? "bg-emerald-400/10 text-emerald-400" : "bg-destructive/10 text-destructive"}`}>
                                金融学 Lv{intern.reqFinance}+
                              </span>
                            )}
                            {intern.reqSocial && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${skills.social >= intern.reqSocial ? "bg-emerald-400/10 text-emerald-400" : "bg-destructive/10 text-destructive"}`}>
                                社交 Lv{intern.reqSocial}+
                              </span>
                            )}
                            {intern.reqPython && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${skills.python >= intern.reqPython ? "bg-emerald-400/10 text-emerald-400" : "bg-destructive/10 text-destructive"}`}>
                                Python Lv{intern.reqPython}+
                              </span>
                            )}
                            {intern.reqSpeech && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${skills.speech >= intern.reqSpeech ? "bg-emerald-400/10 text-emerald-400" : "bg-destructive/10 text-destructive"}`}>
                                演讲 Lv{intern.reqSpeech}+
                              </span>
                            )}
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                              ¥{intern.salary.toLocaleString()} · {intern.weeks}周
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleApply(intern)}
                        disabled={!met || applying === intern.id}
                        className={`px-4 py-2 rounded-lg text-xs font-medium transition-all shrink-0 ${
                          met
                            ? "bg-primary/20 text-primary hover:bg-primary/30 active:scale-95"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        } ${applying === intern.id ? "animate-pulse" : ""}`}
                      >
                        {applying === intern.id ? "申请中..." : met ? "申请" : "不满足"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getCareerNarrative(semester: number, hadInternship: boolean): string {
  const year = Math.ceil(semester / 2);
  if (hadInternship) {
    return "你已经完成了一段实习，这让你对真实的金融行业有了切身的感受。Excel 里的数字不再只是作业，它们背后是真实的企业和资金流。你知道，这只是职业生涯的起点。";
  }
  if (year === 1) {
    return "你刚刚踏入大学，实习似乎还很遥远。但你知道，金融行业看重的是经验。从现在开始积累，总不会错。";
  }
  if (year === 2) {
    return "大二了，你开始关注学校就业公众号里的实习推送。投行、基金、咨询……每一个方向都意味着完全不同的人生轨迹。你需要做出选择。";
  }
  if (year >= 3) {
    return "时间紧迫。你周围的同学已经开始投递简历、参加面试。校园招聘季的硝烟弥漫在每一个角落。你整理了一下自己的技能，准备迎接挑战。";
  }
  return "你在寻找一个能够真正施展才华的舞台。";
}
