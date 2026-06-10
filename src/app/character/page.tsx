"use client";

import { useGame } from "@/hooks/useGameState";
import { getSkillsSummary } from "@/lib/engine/skillSystem";
import { TALENT_POOL } from "@/lib/data/talents";
import { ALL_NPCS, getRelationshipLevel } from "@/lib/data/npcs";
import { TITLES } from "@/lib/data/titles";

const RARITY_GRADIENT: Record<string, string> = {
  white: "from-slate-400 to-slate-500",
  blue: "from-sky-400 to-blue-500",
  purple: "from-violet-400 to-purple-500",
  gold: "from-amber-400 to-yellow-500",
};

const RARITY_BORDER: Record<string, string> = {
  white: "border-slate-400/30",
  blue: "border-sky-400/40",
  purple: "border-violet-400/40",
  gold: "border-amber-400/50",
};

export default function CharacterPage() {
  const { state } = useGame();
  const { player } = state;

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const talent = TALENT_POOL.find(t => t.id === player.selectedTalent);
  const skills = getSkillsSummary(state);
  const year = Math.ceil(player.semester / 2);
  const semLabel = player.semester % 2 === 1 ? "上" : "下";
  const totalSkillLevels = skills.reduce((sum, s) => sum + s.level, 0);

  const talentEffects = talent?.effects
    ? Object.entries(talent.effects).map(([key, val]) => {
        const v = val as number;
        const labels: Record<string, string> = {
          investment_boost: `投资收益 +${Math.round(v * 100)}%`,
          study_boost: `学习效率 +${Math.round(v * 100)}%`,
          social_boost: `社交经验 +${Math.round(v * 100)}%`,
          speech_boost: `演讲经验 +${Math.round(v * 100)}%`,
          python_boost: `Python 经验 +${Math.round(v * 100)}%`,
          excel_boost: `Excel 经验 +${Math.round(v * 100)}%`,
          all_skill_boost: `全技能经验 +${Math.round(v * 100)}%`,
          income_boost: `实习收入 +${Math.round(v * 100)}%`,
          energy_bonus: `每周额外恢复 ${val} 体力`,
          mood_decay_reduction: `心情下降速度减半`,
          luck_boost: `随机事件触发率 +${Math.round(v * 100)}%`,
          starting_money: `初始资金 +¥${v.toLocaleString()}`,
          energy_cost_reduction: `体力消耗 -${Math.round(v * 100)}%`,
          reputation_boost: `声望获取 +${Math.round(v * 100)}%`,
        };
        return { key, label: labels[key] || `${key}: ${v}` };
      })
    : [];

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-8">人物</h1>

        {/* 基本信息 */}
        <div className="bg-card rounded-xl border border-border p-6 mb-6">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl border-2 border-primary/30 shrink-0">
              👨‍💼
            </div>
            <div className="space-y-2 flex-1">
              <h2 className="text-xl font-bold">林晨</h2>
              <p className="text-sm text-muted-foreground">
                {player.age}岁 · 金融系 · 大{year}{semLabel}学期 · 第{player.week}周
              </p>
              {talent && (
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border ${RARITY_BORDER[talent.rarity]} bg-gradient-to-r ${RARITY_GRADIENT[talent.rarity]} bg-clip-text`}>
                  <span className="text-white text-xs font-medium">
                    🎯 {talent.name}
                  </span>
                  <span className="text-white/70 text-xs">
                    {talent.description}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 天赋效果明细 */}
          {talentEffects.length > 0 && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">天赋效果</p>
              <div className="flex flex-wrap gap-1.5">
                {talentEffects.map(eff => (
                  <span key={eff.key} className="px-2 py-0.5 rounded-md bg-primary/5 border border-primary/10 text-xs text-primary/80">
                    {eff.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 属性面板 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <AttrCard label="资产" value={`¥${player.money.toLocaleString()}`} icon="💰" color="text-emerald-400" />
          <AttrCard label="体力" value={`${player.energy}/100`} icon="⚡" color="text-sky-400" />
          <AttrCard label="心情" value={`${player.mood}/100`} icon="😊" color="text-pink-400" />
          <AttrCard label="声望" value={`${player.reputation}`} icon="⭐" color="text-violet-400" />
        </div>

        {/* 学期概览 */}
        <div className="bg-card rounded-xl border border-border p-5 mb-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">学期概览</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: "当前学期", value: `大${year}${semLabel}` },
              { label: "已过周数", value: `${player.semester > 1 ? ((player.semester - 1) * 20 + player.week).toString() : player.week.toString()}` },
              { label: "技能总等级", value: `${totalSkillLevels}` },
              { label: "成就进度", value: `${state.achievements.length}/12` },
            ].map(item => (
              <div key={item.label} className="text-center p-3 rounded-lg bg-muted/30">
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="text-lg font-bold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 人际关系 */}
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 mt-8">人际关系</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
          {ALL_NPCS.filter(npc => {
            const rel = state.npcRelationships?.[npc.id];
            return rel?.met;
          }).map(npc => {
            const rel = state.npcRelationships?.[npc.id];
            const level = getRelationshipLevel(rel?.favorability || 0);
            return (
              <div key={npc.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <span className="text-xl">{npc.avatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{npc.name}</span>
                    <span className="text-[10px] text-muted-foreground">{npc.occupation}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary/60 rounded-full transition-all"
                        style={{ width: `${rel?.favorability || 0}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{level}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {ALL_NPCS.every(npc => !state.npcRelationships?.[npc.id]?.met) && (
            <p className="text-xs text-muted-foreground col-span-full">你还没有结识任何人</p>
          )}
        </div>

        {/* 称号 */}
        {state.unlockedTitles?.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">已获得称号</h3>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {state.unlockedTitles.map(titleId => {
                const title = TITLES.find(t => t.id === titleId);
                if (!title) return null;
                return (
                  <span key={titleId} className="px-2 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary flex items-center gap-1">
                    <span>{title.icon}</span>
                    {title.name}
                  </span>
                );
              })}
            </div>
          </>
        )}

        {/* 世界动态 */}
        {state.worldEvents?.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">世界动态</h3>
            <div className="space-y-1.5 mb-6">
              {state.worldEvents.slice(-3).reverse().map(we => (
                <div key={we.id} className="text-xs text-muted-foreground p-2 rounded bg-muted/20">
                  <span className="text-primary/80 font-medium">{we.year}年：</span>
                  {we.title} — {we.description}
                </div>
              ))}
            </div>
          </>
        )}

        {/* 技能概览 */}
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">技能等级</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {skills.map(skill => (
            <div key={skill.key} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <span className="text-lg">{getSkillIcon(skill.key)}</span>
              <span className="text-sm flex-1">{skill.name}</span>
              <div className="text-right">
                <span className="text-sm font-bold text-primary font-mono">Lv{skill.level}</span>
                <div className="text-[10px] text-muted-foreground">{skill.xp} XP</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AttrCard({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className={`text-lg font-bold ${color}`}>{value}</div>
      </div>
    </div>
  );
}

function getSkillIcon(key: string): string {
  const icons: Record<string, string> = {
    finance: "📈",
    python: "🐍",
    excel: "📊",
    social: "🤝",
    speech: "🎤",
  };
  return icons[key] || "📖";
}
