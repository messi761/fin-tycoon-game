"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { OfflineResult } from "@/lib/engine/offline";
import { SKILL_NAMES } from "@/lib/constants";
import type { Skills } from "@/types";

interface Props {
  result: OfflineResult;
  onApply: () => void;
  onDismiss: () => void;
}

const SKILL_EMOJI: Record<string, string> = {
  finance: "📈",
  python: "🐍",
  excel: "📊",
  social: "💬",
  speech: "🎤",
};

export function OfflineModal({ result, onApply, onDismiss }: Props) {
  const [phase, setPhase] = useState<"intro" | "details" | "ready">("intro");
  const { weeksPassed, summary, newAchievements } = result;

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("details"), 1200);
    const t2 = setTimeout(() => setPhase("ready"), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const skillEntries = Object.entries(summary.skillGains) as [keyof Skills, number][];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          className="bg-card border border-primary/20 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl overflow-hidden"
        >
          {/* 标题区 */}
          <motion.div
            animate={phase === "intro" ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.8, repeat: phase === "intro" ? Infinity : 0 }}
            className="text-center mb-6"
          >
            <motion.span
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-5xl block mb-3"
            >
              ⏳
            </motion.span>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-primary"
            >
              你回来了
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-muted-foreground mt-1"
            >
              你离开了
              <span className="text-primary font-bold mx-1">{weeksPassed}</span>
              周
              {weeksPassed > 4 && (
                <span className="text-xs">（最多计算4周）</span>
              )}
            </motion.p>
          </motion.div>

          {/* 详情区 */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={phase !== "intro" ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3 mb-6"
          >
            {/* 金钱 */}
            {summary.moneyGained !== 0 && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={phase !== "intro" ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 bg-emerald-400/5 rounded-xl px-4 py-3 border border-emerald-400/10"
              >
                <span className="text-lg">💰</span>
                <div>
                  <p className="text-xs text-muted-foreground">资产变化</p>
                  <p className={`text-sm font-bold ${summary.moneyGained >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {summary.moneyGained >= 0 ? "+" : ""}¥{summary.moneyGained.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            )}

            {/* 技能 */}
            {skillEntries.length > 0 && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={phase !== "intro" ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
                className="bg-primary/5 rounded-xl px-4 py-3 border border-primary/10"
              >
                <p className="text-xs text-muted-foreground mb-2">技能提升</p>
                <div className="flex flex-wrap gap-2">
                  {skillEntries.map(([key, value]) => (
                    <span
                      key={key}
                      className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-xs"
                    >
                      {SKILL_EMOJI[key]} {SKILL_NAMES[key]} +{value}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 声望 */}
            {summary.reputationGained > 0 && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={phase !== "intro" ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.25 }}
                className="flex items-center gap-3 bg-amber-400/5 rounded-xl px-4 py-3 border border-amber-400/10"
              >
                <span className="text-lg">⭐</span>
                <div>
                  <p className="text-xs text-muted-foreground">声望</p>
                  <p className="text-sm font-bold text-amber-400">+{summary.reputationGained}</p>
                </div>
              </motion.div>
            )}

            {/* 成就 */}
            {newAchievements.length > 0 && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={phase !== "intro" ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 bg-yellow-400/5 rounded-xl px-4 py-3 border border-yellow-400/10"
              >
                <span className="text-lg">🏆</span>
                <div>
                  <p className="text-xs text-muted-foreground">解锁成就</p>
                  <p className="text-sm font-bold text-yellow-400">{newAchievements.length} 个</p>
                </div>
              </motion.div>
            )}

            {/* 精彩瞬间 */}
            {summary.highlights.length > 0 && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={phase !== "intro" ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.35 }}
                className="bg-muted/30 rounded-xl px-4 py-3"
              >
                <p className="text-xs text-muted-foreground mb-2">精彩瞬间</p>
                <div className="space-y-1">
                  {summary.highlights.map((h, i) => (
                    <p key={i} className="text-xs text-muted-foreground">· {h}</p>
                  ))}
                </div>
              </motion.div>
            )}

            {summary.moneyGained === 0 && skillEntries.length === 0 && (
              <p className="text-xs text-muted-foreground text-center py-2">
                这段时间风平浪静，一切照旧。
              </p>
            )}
          </motion.div>

          {/* 按钮区 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={phase === "ready" ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            className="flex gap-3"
          >
            <button
              onClick={onApply}
              className="flex-1 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors active:scale-[0.98]"
            >
              领取离线收益
            </button>
            <button
              onClick={onDismiss}
              className="px-4 py-3 rounded-xl border border-border text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              放弃
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
