"use client";

import { useState } from "react";
import { useGame } from "@/hooks/useGameState";
import { ACHIEVEMENTS } from "@/lib/data/achievements";
import type { AchievementCategory } from "@/types";

const CATEGORIES: { key: AchievementCategory | "all"; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "milestone", label: "里程碑" },
  { key: "money", label: "财富" },
  { key: "skill", label: "技能" },
  { key: "career", label: "职业" },
  { key: "social", label: "社交" },
  { key: "hidden", label: "隐藏" },
];

export default function AchievementsPage() {
  const { state } = useGame();
  const [filter, setFilter] = useState<AchievementCategory | "all">("all");

  const filtered = ACHIEVEMENTS.filter(a => {
    if (filter === "all") return true;
    return a.category === filter;
  });

  const unlockedCount = ACHIEVEMENTS.filter(a =>
    state.achievements.includes(a.id)
  ).length;

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-2">成就</h1>
        <p className="text-xs text-muted-foreground mb-6">
          已解锁 {unlockedCount} / {ACHIEVEMENTS.length}
        </p>

        {/* 分类筛选 */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors ${
                filter === cat.key
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 成就网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(ach => {
            const unlocked = state.achievements.includes(ach.id);
            const isHidden = ach.hidden && !unlocked;

            return (
              <div
                key={ach.id}
                className={`bg-card rounded-xl border p-4 transition-all ${
                  unlocked
                    ? "border-primary/20"
                    : isHidden
                    ? "border-border opacity-60"
                    : "border-border opacity-70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-2xl ${isHidden ? "grayscale" : ""}`}>
                    {isHidden ? "❓" : ach.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className={`font-semibold text-sm truncate ${
                      unlocked ? "text-primary" : "text-muted-foreground"
                    }`}>
                      {isHidden ? "???" : ach.name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {isHidden ? "隐藏成就 — 达成后显示" : ach.description}
                    </p>
                  </div>
                  {unlocked && (
                    <span className="ml-auto text-emerald-400 text-lg flex-shrink-0">✓</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
