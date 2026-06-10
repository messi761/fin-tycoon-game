"use client";

import { motion } from "framer-motion";
import type { GameState } from "@/types";
import { TALENT_POOL } from "@/lib/data/talents";
import { ALL_NPCS, getRelationshipLevel } from "@/lib/data/npcs";
import { TITLES } from "@/lib/data/titles";

interface Props {
  state: GameState;
}

const PHASE_EMOJIS: Record<string, string> = {
  education: "📚",
  career: "💼",
  social: "🤝",
  investment: "💰",
  milestone: "📌",
  random: "✨",
};

const PHASE_COLORS: Record<string, string> = {
  education: "border-blue-400/20 bg-blue-400/5",
  career: "border-emerald-400/20 bg-emerald-400/5",
  social: "border-pink-400/20 bg-pink-400/5",
  investment: "border-amber-400/20 bg-amber-400/5",
  milestone: "border-primary/20 bg-primary/5",
  random: "border-violet-400/20 bg-violet-400/5",
};

export function LifeMemorial({ state }: Props) {
  const talent = TALENT_POOL.find(t => t.id === state.player.selectedTalent);
  const milestones = state.timeline.filter(
    e => e.type === "milestone" || e.id.startsWith("ach_")
  );

  const relationships = ALL_NPCS
    .filter(npc => state.npcRelationships?.[npc.id]?.met)
    .map(npc => ({
      ...npc,
      rel: state.npcRelationships?.[npc.id],
      level: getRelationshipLevel(state.npcRelationships?.[npc.id]?.favorability || 0),
    }))
    .sort((a, b) => (b.rel?.favorability || 0) - (a.rel?.favorability || 0));

  const unlockedTitles = state.unlockedTitles
    ?.map(id => TITLES.find(t => t.id === id))
    .filter(Boolean) || [];

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
  const semesterLabels = ["大一·上", "大一·下", "大二·上", "大二·下", "大三·上", "大三·下", "大四·上", "大四·下"];

  return (
    <div className="space-y-5">
      {/* 天赋回忆 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-xl border border-primary/20 p-5 text-center"
      >
        <span className="text-2xl block mb-2">🎯</span>
        <p className="text-xs text-muted-foreground">命运赐予的天赋</p>
        <p className="text-lg font-bold text-primary">
          {talent?.name || "无"}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {talent?.description || "平凡也是一种天赋"}
        </p>
      </motion.div>

      {/* 人生相册 — 按学期分组 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-xl border border-border p-5"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-4 text-center">
          📷 人生相册
        </h3>
        <div className="space-y-4">
          {semesters.map((sem, si) => {
            const semEvents = milestones.filter(e => e.semester === sem);
            if (semEvents.length === 0) return null;

            return (
              <motion.div
                key={sem}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + si * 0.1 }}
                className="relative pl-6 border-l-2 border-primary/20"
              >
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-primary/40" />
                <p className="text-[10px] text-primary/60 tracking-widest mb-2">
                  {semesterLabels[si]}
                </p>
                <div className="space-y-1.5">
                  {semEvents.slice(0, 3).map((e, i) => (
                    <div
                      key={i}
                      className={`rounded-lg border px-3 py-2 ${PHASE_COLORS[e.type]}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{PHASE_EMOJIS[e.type]}</span>
                        <p className="text-xs truncate flex-1">
                          {e.title.length > 40 ? e.title.slice(0, 40) + "..." : e.title}
                        </p>
                      </div>
                      {e.description && (
                        <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">
                          {e.description.length > 60
                            ? e.description.slice(0, 60) + "..."
                            : e.description}
                        </p>
                      )}
                    </div>
                  ))}
                  {semEvents.length > 3 && (
                    <p className="text-[10px] text-muted-foreground text-center">
                      ...以及另外 {semEvents.length - 3} 件事
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* 你认识的人 */}
      {relationships.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 text-center">
            👥 你生命中的人
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {relationships.slice(0, 6).map(r => (
              <div key={r.id} className="flex items-center gap-2 p-2 rounded-lg bg-muted/20">
                <span className="text-lg">{r.avatar}</span>
                <div className="min-w-0">
                  <p className="text-xs font-medium truncate">{r.name}</p>
                  <p className="text-[10px] text-muted-foreground">{r.level}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 称号墙 */}
      {unlockedTitles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 text-center">
            🏅 荣誉称号
          </h3>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {unlockedTitles.map(title => (
              title && (
                <span key={title.id} className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary flex items-center gap-1">
                  <span>{title.icon}</span>
                  {title.name}
                </span>
              )
            ))}
          </div>
        </motion.div>
      )}

      {/* 世界在你身边 */}
      {state.worldEvents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-xl border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 text-center">
            🌍 世界在你身边
          </h3>
          <div className="space-y-2">
            {state.worldEvents.map(we => (
              <div key={we.id} className="p-2 rounded-lg bg-muted/20">
                <p className="text-xs font-medium">{we.year}年 · {we.title}</p>
                <p className="text-[10px] text-muted-foreground">{we.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
