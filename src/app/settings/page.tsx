"use client";

import { useState, useCallback } from "react";
import { useGame } from "@/hooks/useGameState";
import { deleteSave } from "@/lib/storage";
import { rewindToSnapshot, createSnapshot } from "@/lib/engine/gameLoop";
import { getSkillsSummary } from "@/lib/engine/skillSystem";
import { getEnding, calculateLifeScore } from "@/lib/data/endings";
import { TALENT_POOL } from "@/lib/data/talents";
import { ALL_NPCS, getRelationshipLevel } from "@/lib/data/npcs";
import { TITLES } from "@/lib/data/titles";

export default function SettingsPage() {
  const { resetGame, state, updateState } = useGame();
  const [rewinding, setRewinding] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showShareCard, setShowShareCard] = useState(false);

  const handleRewind = (snapshotId: string) => {
    if (!confirm("确定要回到这个快照吗？快照之后的进度将丢失。")) return;
    setRewinding(snapshotId);
    setTimeout(() => {
      updateState(prev => {
        const restored = rewindToSnapshot(prev, snapshotId);
        return restored || prev;
      });
      setRewinding(null);
      window.location.reload();
    }, 300);
  };

  const handleCreateSnapshot = () => {
    updateState(prev => createSnapshot(prev));
  };

  const generateBiography = useCallback(() => {
    const ending = getEnding(state);
    const score = calculateLifeScore(state);
    const skills = getSkillsSummary(state);
    const talent = TALENT_POOL.find(t => t.id === state.player.selectedTalent);

    const lines: string[] = [
      "═══════════════════════════════",
      "  重生之金融大亨：大学篇 · 人生传记",
      "═══════════════════════════════",
      "",
      `【结局】${ending?.name || "普通人生"}  ${ending?.rating || "B"}级`,
      `【人生评分】${score.total}/100`,
      "",
      "── 评分明细 ──",
      `  财富：${score.wealth}/100`,
      `  幸福感：${score.happiness}/100`,
      `  健康：${score.health}/100`,
      `  人际关系：${score.relationships}/100`,
      `  社会影响力：${score.influence}/100`,
      "",
      "── 天赋 ──",
      `  ${talent?.name || "无"} · ${talent?.description || ""}`,
      "",
      "── 技能 ──",
      ...skills.map(s => `  ${s.name} Lv${s.level} (${s.xp} XP)`),
      "",
      "── 人际关系 ──",
      ...ALL_NPCS
        .filter(npc => state.npcRelationships?.[npc.id]?.met)
        .map(npc => {
          const rel = state.npcRelationships?.[npc.id];
          const lvl = getRelationshipLevel(rel?.favorability || 0);
          return `  ${npc.avatar} ${npc.name} · ${lvl} (${rel?.favorability || 0}/100)`;
        }),
      "",
      "── 称号 ──",
      ...(state.unlockedTitles?.length > 0
        ? state.unlockedTitles.map(id => {
            const t = TITLES.find(ti => ti.id === id);
            return t ? `  ${t.icon} ${t.name} · ${t.description}` : "";
          }).filter(s => s !== "")
        : ["  暂无称号"]),
      "",
      "── 人生大事记 ──",
      ...state.timeline
        .filter(e => e.type === "milestone")
        .map(e => `  ${e.age}岁 · ${e.title}`),
      "",
      `资产：¥${state.player.money.toLocaleString()}`,
      `声望：${state.player.reputation}`,
      `成就：${state.achievements.length}/12`,
      "",
      "═══════════════════════════════",
      "  感谢你经历的这段人生。",
      "  重生之金融大亨：大学篇",
      "═══════════════════════════════",
    ];

    return lines.join("\n");
  }, [state]);

  const handleCopyBiography = async () => {
    const text = generateBiography();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportFile = () => {
    const text = generateBiography();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `人生传记_${state.player.age}岁.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const snapshots = [...state.snapshots].reverse();
  const hasGameData = state.gamePhase === "playing" || state.gamePhase === "ended";

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-8">设置</h1>

        <div className="space-y-4 max-w-md">

          {/* 分享与导出 */}
          {hasGameData && (
            <div className="bg-card rounded-xl border border-border p-5">
              <h3 className="font-semibold mb-2">分享与导出</h3>
              <p className="text-xs text-muted-foreground mb-4">
                将你的人生故事分享给朋友，或导出为文本文件留作纪念。
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                <button
                  onClick={handleCopyBiography}
                  className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm hover:bg-primary/30 transition-colors"
                >
                  {copied ? "✓ 已复制" : "📋 复制人生传记"}
                </button>
                <button
                  onClick={handleExportFile}
                  className="px-4 py-2 rounded-lg border border-border text-muted-foreground text-sm hover:text-foreground transition-colors"
                >
                  📄 导出文本文件
                </button>
                <button
                  onClick={() => setShowShareCard(!showShareCard)}
                  className="px-4 py-2 rounded-lg border border-border text-muted-foreground text-sm hover:text-foreground transition-colors"
                >
                  🖼️ 分享卡片
                </button>
              </div>
            </div>
          )}

          {/* 分享卡片预览 */}
          {showShareCard && hasGameData && (
            <ShareCard state={state} />
          )}

          {/* 游戏数据 */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold mb-2">游戏数据</h3>
            <p className="text-xs text-muted-foreground mb-4">
              所有数据保存在浏览器本地存储中。清除浏览器数据会导致存档丢失。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (confirm("确定要重新开始吗？当前进度将丢失。")) {
                    resetGame();
                    window.location.reload();
                  }
                }}
                className="px-4 py-2 rounded-lg bg-destructive/20 text-destructive text-sm hover:bg-destructive/30 transition-colors"
              >
                重新开始
              </button>
              <button
                onClick={() => {
                  if (confirm("确定要删除所有存档数据吗？此操作不可撤销。")) {
                    deleteSave();
                    window.location.reload();
                  }
                }}
                className="px-4 py-2 rounded-lg border border-border text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                删除存档
              </button>
            </div>
          </div>

          {/* 当前进度 */}
          {state.gamePhase === "playing" && (
            <div className="bg-card rounded-xl border border-border p-5">
              <h3 className="font-semibold mb-2">当前进度</h3>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>阶段: 游戏中</p>
                <p>学期: 第{state.player.semester}学期</p>
                <p>资产: ¥{state.player.money.toLocaleString()}</p>
                <p>已解锁成就: {state.achievements.length}个</p>
                <p>时间线事件: {state.timeline.length}条</p>
              </div>
            </div>
          )}

          {/* 快照管理 */}
          {state.snapshots.length > 0 && (
            <div className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">存档快照</h3>
                <button
                  onClick={handleCreateSnapshot}
                  className="px-3 py-1 rounded-lg bg-primary/20 text-primary text-xs hover:bg-primary/30 transition-colors"
                >
                  + 新建快照
                </button>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                每个学期结束时自动保存快照。你也可以手动创建快照，以便随时回溯。
              </p>
              <div className="space-y-2">
                {snapshots.map(snap => (
                  <div
                    key={snap.id}
                    className="flex items-center justify-between bg-background rounded-lg p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{snap.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {snap.age}岁 · ¥{snap.player.money.toLocaleString()} ·{" "}
                        {new Date(snap.createdAt).toLocaleDateString("zh-CN")}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRewind(snap.id)}
                      disabled={rewinding === snap.id}
                      className="px-3 py-1 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:border-destructive/30 hover:bg-destructive/10 transition-colors disabled:opacity-50"
                    >
                      {rewinding === snap.id ? "回溯中..." : "回溯"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ShareCard({ state }: { state: import("@/types").GameState }) {
  const ending = getEnding(state);
  const score = calculateLifeScore(state);
  const talent = TALENT_POOL.find(t => t.id === state.player.selectedTalent);

  return (
    <div className="bg-card rounded-xl border border-primary/20 p-5 space-y-3">
      <div className="text-center">
        <p className="text-2xl font-bold text-primary">重生之金融大亨</p>
        <p className="text-xs text-muted-foreground">大学篇</p>
      </div>

      <div className="text-center py-2">
        <p className="text-3xl font-black text-primary">{ending?.rating || "B"}</p>
        <p className="text-lg font-bold">{ending?.name || "普通人生"}</p>
        <p className="text-sm text-muted-foreground">人生评分 {score.total}/100</p>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <p className="text-muted-foreground">资产</p>
          <p className="font-bold text-emerald-400">¥{state.player.money.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-muted-foreground">天赋</p>
          <p className="font-bold text-primary">{talent?.name || "无"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">成就</p>
          <p className="font-bold text-amber-400">{state.achievements.length}/12</p>
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground text-center">
        在「重生之金融大亨：大学篇」中体验你的人生故事
      </p>
    </div>
  );
}
