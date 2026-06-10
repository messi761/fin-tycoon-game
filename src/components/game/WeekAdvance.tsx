"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface WeekAdvanceProps {
  onAdvance: () => void;
  disabled?: boolean;
  energy: number;
}

export function WeekAdvance({ onAdvance, disabled = false, energy }: WeekAdvanceProps) {
  const [animating, setAnimating] = useState(false);

  const handleClick = () => {
    if (disabled || animating) return;
    setAnimating(true);
    onAdvance();
    setTimeout(() => setAnimating(false), 600);
  };

  const canAdvance = energy >= 10 && !disabled;

  return (
    <div className="flex justify-center py-6">
      <button
        onClick={handleClick}
        disabled={!canAdvance || animating}
        className={cn(
          "px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-300",
          "border border-primary/30",
          canAdvance
            ? "bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/50 active:scale-95"
            : "bg-muted/30 text-muted-foreground border-border cursor-not-allowed",
          animating && "scale-95 opacity-80"
        )}
      >
        {animating ? "时间流逝中..." : "度过一周 →"}
      </button>
      {energy < 10 && (
        <p className="text-xs text-muted-foreground/60 mt-2 text-center">
          体力不足，无法推进时间
        </p>
      )}
    </div>
  );
}
