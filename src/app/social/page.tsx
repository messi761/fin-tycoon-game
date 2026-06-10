"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/hooks/useGameState";
import { ALL_NPCS, getRelationshipLevel, affectNPC, meetNPC } from "@/lib/data/npcs";
import type { NPC } from "@/types";

const INTERACTIONS: { label: string; cost: number; favor: number; xpSkill?: string; xpAmount?: number }[] = [
  { label: "一起吃饭", cost: 5, favor: 5 },
  { label: "聊聊天", cost: 3, favor: 3 },
  { label: "请教问题", cost: 8, favor: 8, xpSkill: "finance", xpAmount: 2 },
  { label: "帮忙做事", cost: 12, favor: 12 },
  { label: "送个小礼物", cost: 0, favor: 15 },
];

export default function SocialPage() {
  const { state, updateState } = useGame();
  const [interacting, setInteracting] = useState<string | null>(null);
  const [selectedNpc, setSelectedNpc] = useState<NPC | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleInteract = (npc: NPC, interaction: typeof INTERACTIONS[number]) => {
    if (state.player.energy < interaction.cost) {
      showFeedback("体力不足！");
      return;
    }
    if (interaction.label === "送个小礼物" && state.player.money < 200) {
      showFeedback("资金不足，买不了礼物！");
      return;
    }

    setInteracting(npc.id);

    setTimeout(() => {
      updateState(prev => {
        const next = { ...prev };

        // 消耗体力
        next.player = { ...next.player, energy: Math.max(0, next.player.energy - interaction.cost) };

        // 礼物消耗金钱
        if (interaction.label === "送个小礼物") {
          next.player = { ...next.player, money: next.player.money - 200 };
        }

        // 增加好感度
        next.npcRelationships = affectNPC(
          next.npcRelationships,
          npc.id,
          interaction.favor,
          `你们${interaction.label}了。`
        );

        // 经验获得
        if (interaction.xpSkill && interaction.xpAmount) {
          const key = interaction.xpSkill as keyof typeof next.skills;
          next.skills = { ...next.skills, [key]: next.skills[key] + (interaction.xpAmount || 0) };
        }

        // 社交经验
        next.skills = { ...next.skills, social: next.skills.social + 1 };

        // 添加时间线事件
        const rel = next.npcRelationships[npc.id];
        const level = getRelationshipLevel(rel?.favorability || 0);
        next.timeline = [...next.timeline, {
          id: `social_${Date.now()}`,
          age: next.player.age,
          semester: next.player.semester,
          week: next.player.week,
          title: `与${npc.name}互动`,
          description: `你们${interaction.label}了。好感度 +${interaction.favor}，当前关系：${level}`,
          type: "social",
        }];

        return next;
      });

      setInteracting(null);
      showFeedback(`与${npc.name}${interaction.label}，好感度 +${interaction.favor}`);
    }, 400);
  };

  const handleMeet = (npc: NPC) => {
    updateState(prev => {
      const next = { ...prev };
      next.npcRelationships = meetNPC(next.npcRelationships, npc.id);
      next.timeline = [...next.timeline, {
        id: `meet_${npc.id}`,
        age: next.player.age,
        semester: next.player.semester,
        week: next.player.week,
        title: `认识了${npc.name}`,
        description: `你在校园里认识了${npc.name}——${npc.bio}`,
        type: "social",
      }];
      return next;
    });
    showFeedback(`认识了${npc.name}！`);
  };

  const metNpcs = ALL_NPCS.filter(npc => state.npcRelationships?.[npc.id]?.met);
  const unmetNpcs = ALL_NPCS.filter(npc => !state.npcRelationships?.[npc.id]?.met);

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-primary">社交</h1>
          <span className="text-xs text-muted-foreground">
            ⚡ 体力: {state.player.energy} · 每次互动消耗体力
          </span>
        </div>

        {feedback && (
          <div className="mb-4 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary text-sm text-center">
            {feedback}
          </div>
        )}

        {/* 未结识的人 */}
        {unmetNpcs.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-muted-foreground mb-3">可以结识的人</h3>
            <div className="grid grid-cols-2 gap-2">
              {unmetNpcs.map(npc => {
                const semCondition = getNpcSemesterCondition(npc.id);
                const canMeet = !semCondition || state.player.semester >= semCondition;
                return (
                  <div key={npc.id} className={`bg-card rounded-xl border p-3 flex items-center gap-3 ${canMeet ? "border-border" : "border-border opacity-50"}`}>
                    <span className="text-2xl">{npc.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{npc.name}</p>
                      <p className="text-[10px] text-muted-foreground">{npc.occupation}</p>
                    </div>
                    <button
                      onClick={() => handleMeet(npc)}
                      disabled={!canMeet}
                      className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-xs hover:bg-primary/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                    >
                      {canMeet ? "结识" : `第${semCondition}学期`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 已结识的人 */}
        <h3 className="text-xs font-semibold text-muted-foreground mb-3">我的社交圈 ({metNpcs.length}人)</h3>
        <div className="space-y-4">
          {metNpcs.map(npc => {
            const rel = state.npcRelationships?.[npc.id];
            const favor = rel?.favorability || 0;
            const level = getRelationshipLevel(favor);
            const isSelected = selectedNpc?.id === npc.id;

            return (
              <motion.div
                key={npc.id}
                layout
                className={`bg-card rounded-xl border transition-colors ${isSelected ? "border-primary/30" : "border-border"}`}
              >
                {/* NPC 信息条 */}
                <button
                  onClick={() => setSelectedNpc(isSelected ? null : npc)}
                  className="w-full p-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{npc.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{npc.name}</h3>
                        <span className="text-[10px] text-muted-foreground">{npc.occupation}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{npc.bio}</p>
                      {/* 好感度条 */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-pink-400 to-primary rounded-full transition-all"
                            style={{ width: `${favor}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground min-w-[2rem]">{level}</span>
                        <span className="text-[10px] text-primary/60 font-mono">{favor}/100</span>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{isSelected ? "▲" : "▼"}</span>
                  </div>
                </button>

                {/* 互动面板 */}
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-4 pb-4 border-t border-border/50"
                  >
                    {/* 性格标签 */}
                    <div className="flex gap-1.5 mt-3 mb-3">
                      {npc.personality.map(trait => (
                        <span key={trait} className="px-2 py-0.5 rounded-md bg-muted/40 text-[10px] text-muted-foreground">
                          {trait}
                        </span>
                      ))}
                    </div>

                    {/* 回忆 */}
                    {rel?.memories && rel.memories.length > 0 && (
                      <div className="mb-3">
                        <p className="text-[10px] text-muted-foreground mb-1">共同回忆</p>
                        <div className="space-y-0.5 max-h-24 overflow-y-auto">
                          {rel.memories.slice(-5).reverse().map((m, i) => (
                            <p key={i} className="text-[10px] text-muted-foreground/70">
                              {new Date(m.time).toLocaleDateString("zh-CN")} · {m.text}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 互动按钮 */}
                    <div className="flex flex-wrap gap-1.5">
                      {INTERACTIONS.map(act => {
                        const canDo = act.cost === 0
                          ? state.player.money >= 200
                          : state.player.energy >= act.cost;

                        return (
                          <button
                            key={act.label}
                            onClick={() => handleInteract(npc, act)}
                            disabled={!canDo || interacting === npc.id}
                            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                              canDo
                                ? "bg-primary/10 text-primary hover:bg-primary/20 active:scale-95"
                                : "bg-muted text-muted-foreground cursor-not-allowed"
                            } ${interacting === npc.id ? "animate-pulse" : ""}`}
                          >
                            {act.label}
                            {act.cost > 0 && ` (-${act.cost})`}
                            {act.cost === 0 && " (-¥200)"}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}

          {metNpcs.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-8">你还没有结识任何人。在校园里多走走，认识一些新朋友吧。</p>
          )}
        </div>
      </div>
    </div>
  );
}

function getNpcSemesterCondition(npcId: string): number | null {
  const conditions: Record<string, number> = {
    "zhangwei": 2,
    "prof_wang": 3,
    "senior_liu": 5,
    "boss_zhang": 6,
    "roommate_wang": 3,
  };
  return conditions[npcId] || null;
}
