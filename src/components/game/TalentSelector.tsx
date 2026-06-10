"use client";

import { useState } from "react";
import type { Talent } from "@/types";
import { RARITY_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TalentSelectorProps {
  talents: Talent[];
  onSelect: (talent: Talent) => void;
  destinyPoints?: number;
  rebirthCount?: number;
}

export function TalentSelector({ talents, onSelect, destinyPoints = 0, rebirthCount = 0 }: TalentSelectorProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    const talent = talents.find(t => t.id === selected);
    if (talent) {
      setTimeout(() => onSelect(talent), 500);
    }
  };

  return (
    <div className="flex h-full items-center justify-center">
      <div className="max-w-2xl px-8 space-y-6">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold text-primary">选择你的天赋</h2>
          <p className="text-muted-foreground text-sm">
            命运给了你一些特殊的能力。选择一个，它将伴随你度过这一生。
          </p>
          {rebirthCount > 0 && (
            <p className="text-xs text-primary/60">
              🔄 第{rebirthCount + 1}世 · 命运点数：{destinyPoints}
              {destinyPoints >= 50 && "（已解锁隐藏天赋池）"}
            </p>
          )}
        </div>

        {/* 天赋卡片 */}
        <div className="grid grid-cols-3 gap-4">
          {talents.map((talent) => {
            const rarity = RARITY_COLORS[talent.rarity];
            const isSelected = selected === talent.id;

            return (
              <button
                key={talent.id}
                onClick={() => !confirmed && setSelected(talent.id)}
                disabled={confirmed}
                className={cn(
                  "relative p-4 rounded-xl border-2 text-left transition-all duration-300",
                  rarity.border,
                  rarity.bg,
                  isSelected
                    ? "scale-105 shadow-lg shadow-primary/20 ring-2 ring-primary/50"
                    : "hover:scale-[1.02] opacity-80 hover:opacity-100",
                  confirmed && !isSelected && "opacity-30 scale-95"
                )}
              >
                {/* 稀有度标签 */}
                <span
                  className={cn(
                    "absolute top-2 right-2 text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                    rarity.text,
                    rarity.bg
                  )}
                >
                  {rarity.label}
                </span>

                {/* 天赋名 */}
                <h3 className={cn("text-base font-bold mb-2", rarity.text)}>
                  {talent.name}
                </h3>

                {/* 描述 */}
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {talent.description}
                </p>

                {/* 选中标记 */}
                {isSelected && (
                  <div className="absolute bottom-2 right-2 text-primary text-sm">
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* 确认按钮 */}
        <div className="text-center">
          <button
            onClick={handleConfirm}
            disabled={!selected || confirmed}
            className={cn(
              "py-3 px-10 rounded-lg font-semibold transition-all duration-300",
              selected && !confirmed
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            {confirmed ? "命运已定..." : "确认选择"}
          </button>
        </div>
      </div>
    </div>
  );
}
