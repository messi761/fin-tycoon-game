"use client";

import { useGame, useHasSave } from "@/hooks/useGameState";
import { NewGameIntro } from "@/components/game/NewGameIntro";
import { TalentSelector } from "@/components/game/TalentSelector";
import { StoryFeed } from "@/components/game/StoryFeed";
import type { Talent } from "@/types";

export default function Home() {
  const { state, updateState, startNewGame } = useGame();
  const hasSave = useHasSave();

  // 选择天赋后进入游戏
  const handleTalentSelect = (talent: Talent) => {
    updateState((prev) => {
      const next = { ...prev };
      next.player.selectedTalent = talent.id;
      next.gamePhase = "playing";

      // 应用天赋初始效果
      const effects = talent.effects;
      if (effects["starting_money"]) {
        next.player.money += effects["starting_money"];
      }

      // 添加第一个叙事事件
      next.timeline.push({
        id: "game_start",
        age: next.player.age,
        semester: 1,
        week: 1,
        title: "重生",
        description: `你获得了天赋「${talent.name}」。新的大学人生，正式开始。`,
        type: "milestone",
      });

      return next;
    });
  };

  // 继续游戏
  const handleContinue = () => {
    updateState((prev) => {
      const next = { ...prev };
      next.gamePhase = "playing";
      return next;
    });
  };

  // intro 阶段
  if (state.gamePhase === "intro") {
    return (
      <NewGameIntro
        onStart={(name) => startNewGame(name)}
        hasSave={hasSave}
        onContinue={handleContinue}
        rebirthCount={state.rebirthCount}
        destinyPoints={state.destinyPoints}
      />
    );
  }

  // 天赋选择阶段
  if (state.gamePhase === "talent_select") {
    return (
      <TalentSelector
        talents={state.talents}
        onSelect={handleTalentSelect}
        destinyPoints={state.destinyPoints}
        rebirthCount={state.rebirthCount}
      />
    );
  }

  // 游戏进行中
  return <StoryFeed />;
}
