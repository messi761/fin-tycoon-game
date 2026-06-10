"use client";

import { motion } from "framer-motion";
import type { GameState, TimelineEvent } from "@/types";
import { getSkillsSummary } from "@/lib/engine/skillSystem";
import { ALL_NPCS, getRelationshipLevel } from "@/lib/data/npcs";
import { TALENT_POOL } from "@/lib/data/talents";

interface Props {
  state: GameState;
  year: number;
  yearLabel: string;
  yearEvents: TimelineEvent[];
  onContinue: () => void;
}

const YEAR_EMOJI: Record<number, string> = { 1: "🌱", 2: "🌿", 3: "🌳", 4: "🎓" };
const YEAR_THEME: Record<number, string> = {
  1: "border-emerald-400/30 bg-emerald-400/5",
  2: "border-sky-400/30 bg-sky-400/5",
  3: "border-violet-400/30 bg-violet-400/5",
  4: "border-amber-400/30 bg-amber-400/5",
};

export function AnnualSummary({ state, year, yearLabel, yearEvents, onContinue }: Props) {
  const skills = getSkillsSummary(state);
  const milestones = yearEvents.filter(e => e.type === "milestone");
  const achievements = yearEvents.filter(e => e.id.startsWith("ach_"));
  const worldEvt = state.worldEvents.find(we => we.year === state.player.age);

  const talent = TALENT_POOL.find(t => t.id === state.player.selectedTalent);
  const relationships = ALL_NPCS
    .filter(npc => state.npcRelationships?.[npc.id]?.met)
    .map(npc => ({
      ...npc,
      rel: state.npcRelationships?.[npc.id],
      level: getRelationshipLevel(state.npcRelationships?.[npc.id]?.favorability || 0),
    }))
    .sort((a, b) => (b.rel?.favorability || 0) - (a.rel?.favorability || 0))
    .slice(0, 4);

  const totalSkillLvl = skills.reduce((sum, s) => sum + s.level, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-6 ${YEAR_THEME[year]} space-y-4`}
    >
      {/* 标题 */}
      <div className="text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          className="text-4xl block mb-2"
        >
          {YEAR_EMOJI[year]}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl font-bold text-foreground"
        >
          {yearLabel} · 年度总结
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground mt-1"
        >
          {state.player.age}岁 · 第{state.player.week}周
        </motion.p>
      </div>

      {/* 核心数据 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-4 gap-3"
      >
        <StatBadge label="资产" value={`¥${state.player.money.toLocaleString()}`} color="text-emerald-400" />
        <StatBadge label="体力" value={`${state.player.energy}`} color="text-sky-400" />
        <StatBadge label="心情" value={`${state.player.mood}`} color="text-pink-400" />
        <StatBadge label="声望" value={`${state.player.reputation}`} color="text-violet-400" />
      </motion.div>

      {/* 天赋 */}
      {talent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <span className="text-xs text-muted-foreground">天赋 · {talent.name}</span>
        </motion.div>
      )}

      {/* 技能 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="space-y-1.5"
      >
        <p className="text-xs text-muted-foreground">技能 · 总等级 {totalSkillLvl}</p>
        <div className="flex flex-wrap gap-1.5">
          {skills.map(sk => (
            <span key={sk.key} className="px-2 py-0.5 rounded-md bg-muted/40 text-xs">
              {sk.name} Lv{sk.level}
            </span>
          ))}
        </div>
      </motion.div>

      {/* 人际关系 */}
      {relationships.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-1.5"
        >
          <p className="text-xs text-muted-foreground">重要的人</p>
          <div className="flex flex-wrap gap-1.5">
            {relationships.map(r => (
              <span key={r.id} className="px-2 py-0.5 rounded-md bg-muted/40 text-xs flex items-center gap-1">
                <span>{r.avatar}</span>
                {r.name}
                <span className="text-muted-foreground">{r.level}</span>
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* 年度大事 */}
      {milestones.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="space-y-1.5"
        >
          <p className="text-xs text-muted-foreground">年度大事</p>
          <div className="space-y-1">
            {milestones.slice(-5).map((e, i) => (
              <p key={i} className="text-xs text-muted-foreground px-2 py-1 rounded bg-muted/20">
                {e.title.length > 35 ? e.title.slice(0, 35) + "..." : e.title}
              </p>
            ))}
          </div>
        </motion.div>
      )}

      {/* 成就 */}
      {achievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="space-y-1.5"
        >
          <p className="text-xs text-muted-foreground">新成就</p>
          <div className="flex flex-wrap gap-1.5">
            {achievements.map((a, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-amber-400/10 border border-amber-400/20 text-xs text-amber-400">
                🏆 {a.title.replace("🏆 解锁成就：", "")}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* 世界动态 */}
      {worldEvt && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="text-center p-3 rounded-lg bg-muted/20"
        >
          <span className="text-xs text-muted-foreground">🌍 世界动态：{worldEvt.title}</span>
          <p className="text-xs text-muted-foreground/70 mt-0.5">{worldEvt.description}</p>
        </motion.div>
      )}

      {/* 继续按钮 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center"
      >
        <button
          onClick={onContinue}
          className="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          继续下一年
        </button>
      </motion.div>
    </motion.div>
  );
}

function StatBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="text-center p-2 rounded-lg bg-muted/30">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className={`text-sm font-bold ${color}`}>{value}</p>
    </div>
  );
}
