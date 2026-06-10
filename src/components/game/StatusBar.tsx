"use client";

import type { PlayerState } from "@/types";

interface StatusBarProps {
  player: PlayerState;
}

export function StatusBar({ player }: StatusBarProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-2 border-b border-border bg-sidebar/80 backdrop-blur-sm sticky top-0 z-10 shrink-0">
      <div className="text-sm font-bold text-primary tracking-wide mr-2">
        第{player.semester}学期 · 第{player.week}周
      </div>
      <div className="flex-1" />

      <Stat label="年龄" value={`${player.age}岁`} color="text-amber-400" />
      <Stat label="资产" value={`¥${player.money.toLocaleString()}`} color="text-emerald-400" />
      <BarStat label="体力" value={player.energy} max={100} color="text-sky-400" />
      <BarStat label="心情" value={player.mood} max={100} color="text-pink-400" />
      <Stat label="声望" value={`${player.reputation}`} color="text-violet-400" />
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className={color}>{value}</span>
    </div>
  );
}

function BarStat({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1">
        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${color.replace("text-", "bg-")}`}
            style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
          />
        </div>
        <span className={color}>{value}</span>
      </div>
    </div>
  );
}
