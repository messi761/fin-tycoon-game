"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ScriptChoice } from "@/types";

interface ChoiceCardProps {
  choices: ScriptChoice[];
  onChoose: (choice: ScriptChoice, index: number) => void;
}

export function ChoiceCard({ choices, onChoose }: ChoiceCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [resolved, setResolved] = useState(false);

  const handleSelect = (choice: ScriptChoice, index: number) => {
    if (resolved) return;
    setSelectedIndex(index);
    setResolved(true);
    setTimeout(() => onChoose(choice, index), 400);
  };

  return (
    <div className="my-4 space-y-2 animate-fade-in-up">
      <div className="text-xs text-muted-foreground mb-1">做出你的选择：</div>
      {choices.map((choice, i) => (
        <button
          key={i}
          onClick={() => handleSelect(choice, i)}
          disabled={resolved}
          className={cn(
            "w-full text-left p-3 rounded-lg border transition-all duration-300",
            "hover:border-primary/40 hover:bg-primary/5",
            resolved && i !== selectedIndex && "opacity-30",
            selectedIndex === i
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-muted-foreground"
          )}
        >
          <span className="text-sm">{choice.text}</span>
          {selectedIndex === i && (
            <span className="float-right text-primary text-xs mt-0.5">✓ 已选择</span>
          )}
        </button>
      ))}
    </div>
  );
}
