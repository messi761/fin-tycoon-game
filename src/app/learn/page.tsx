"use client";

import { useState } from "react";
import { useGame } from "@/hooks/useGameState";
import { getSkillsSummary, studySkill } from "@/lib/engine/skillSystem";
import { getSkillLevel } from "@/lib/engine/skillSystem";
import { Progress } from "@/components/ui/progress";
import type { Skills } from "@/types";

const STUDY_COST = 15;
const STUDY_BASE_XP = 4;

export default function LearnPage() {
  const { state, updateState } = useGame();
  const [studying, setStudying] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ skill: string; xp: number; levelUp: boolean } | null>(null);

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const skills = getSkillsSummary(state);

  const handleStudy = (skillKey: keyof Skills) => {
    if (state.player.energy < STUDY_COST) return;

    setStudying(skillKey);

    setTimeout(() => {
      updateState(prev => {
        const next = { ...prev };
        const result = studySkill(next, skillKey, STUDY_BASE_XP);
        next.skills[skillKey] += result.xpGained;
        next.player.energy = Math.max(0, next.player.energy - STUDY_COST);

        // 记录学习事件
        const skillName = skills.find(s => s.key === skillKey)?.name || skillKey;
        const level = getSkillLevel(next.skills[skillKey]);
        next.timeline.push({
          id: `study_${Date.now()}`,
          age: next.player.age,
          semester: next.player.semester,
          week: next.player.week,
          title: result.leveledUp ? `${skillName} 升级！Lv${level}` : `学习${skillName}`,
          description: result.leveledUp
            ? `${skillName} 提升到 Lv${level}！经验 +${result.xpGained}`
            : `${skillName} 经验 +${result.xpGained}`,
          type: "education",
        });

        return next;
      });

      const result = studySkill(state, skillKey, STUDY_BASE_XP);
      setFeedback({
        skill: skillKey,
        xp: result.xpGained,
        levelUp: result.leveledUp,
      });
      setStudying(null);

      setTimeout(() => setFeedback(null), 2000);
    }, 400);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-primary">学习</h1>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>⚡ 体力: {state.player.energy}</span>
            <span className="text-border">|</span>
            <span>每次学习消耗 {STUDY_COST} 体力</span>
          </div>
        </div>

        {/* 学习场景叙述 */}
        <div className="mb-6 p-4 rounded-xl bg-card border border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {getStudyNarrative(state.player.semester, skills.reduce((sum, s) => sum + s.level, 0))}
          </p>
        </div>

        <div className="space-y-4">
          {skills.map(skill => {
            const canStudy = state.player.energy >= STUDY_COST;
            const isStudying = studying === skill.key;
            const showFeedback = feedback?.skill === skill.key;

            return (
              <div
                key={skill.key}
                className="bg-card rounded-xl border border-border p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getSkillIcon(skill.key)}</span>
                    <div>
                      <h3 className="font-semibold">{skill.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        等级 {skill.level} · 累计经验 {skill.xp}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {showFeedback && (
                      <span className={`text-xs font-semibold ${feedback.levelUp ? "text-primary" : "text-emerald-400"}`}>
                        {feedback.levelUp ? "升级！" : `+${feedback.xp} XP`}
                      </span>
                    )}
                    <span className="text-xl font-bold text-primary/80">
                      Lv{skill.level}
                    </span>
                    <button
                      onClick={() => handleStudy(skill.key)}
                      disabled={!canStudy || isStudying}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                        canStudy
                          ? "bg-primary/20 text-primary hover:bg-primary/30 active:scale-95"
                          : "bg-muted text-muted-foreground cursor-not-allowed"
                      } ${isStudying ? "animate-pulse" : ""}`}
                    >
                      {isStudying ? "学习中..." : "学习"}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <Progress value={skill.progress * 100} className="h-2" />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>升级进度 {Math.floor(skill.progress * 100)}%</span>
                    <span>下级需 {skill.xpToNext} XP</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function getSkillIcon(key: string): string {
  const icons: Record<string, string> = {
    finance: "📈",
    python: "🐍",
    excel: "📊",
    social: "🤝",
    speech: "🎤",
  };
  return icons[key] || "📖";
}

function getStudyNarrative(semester: number, totalLvl: number): string {
  const year = Math.ceil(semester / 2);
  if (year === 1) return "初入大学，一切都还新鲜。你在图书馆里翻开金融学课本，虽然很多概念还看不懂，但你知道，这只是一个开始。";
  if (year === 2 && totalLvl < 20) return "课业逐渐加重。你开始习惯在图书馆度过下午，偶尔抬起头，窗外已是黄昏。你知道每一份努力都不会白费。";
  if (year === 2) return "你已经找到了自己的学习节奏。在同学眼中，你是个认真的人。在老师眼中，你的作业越来越有深度。";
  if (year === 3 && totalLvl < 30) return "大三了，你感到时间的紧迫。专业课难度陡增，但你已经不再是那个会轻易放弃的新生。";
  if (year === 3) return "你在专业课上已经游刃有余。有时你会在课堂上提出连老师都没想到的观点。同学们开始向你请教问题。";
  return "大四了，课堂已经不再是你生活的重心。但你知道，学无止境。真正的学习，才刚刚开始。";
}
