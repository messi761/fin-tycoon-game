"use client";

import { useGame } from "@/hooks/useGameState";
import { getAvailableItems, type GameItem } from "@/lib/data/items";

const RARITY_COLORS: Record<string, string> = {
  common: "border-slate-400/30 bg-slate-400/5",
  rare: "border-blue-400/30 bg-blue-400/5",
  epic: "border-purple-400/30 bg-purple-400/5",
};

const RARITY_DOT: Record<string, string> = {
  common: "bg-slate-400",
  rare: "bg-blue-400",
  epic: "bg-purple-400",
};

function ItemCard({ item, owned, locked }: { item: GameItem; owned: boolean; locked: boolean }) {
  return (
    <div
      className={`bg-card rounded-xl border p-4 transition-all ${
        owned
          ? RARITY_COLORS[item.rarity]
          : locked
          ? "border-border opacity-40"
          : "border-border opacity-70 hover:border-primary/20"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className={`text-2xl ${locked ? "grayscale" : ""}`}>
          {locked ? "🔒" : item.icon}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`font-semibold text-sm truncate ${
              owned ? "text-foreground" : locked ? "text-muted-foreground" : "text-foreground"
            }`}>
              {locked ? "???" : item.name}
            </h3>
            {!locked && (
              <span className={`w-1.5 h-1.5 rounded-full ${RARITY_DOT[item.rarity]} flex-shrink-0`} />
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {locked
              ? item.flagRequired
                ? `需要完成特定事件后解锁`
                : `第${item.semesterMin}学期后可获取`
              : item.description}
          </p>

          {/* 效果标签 */}
          {!locked && (
            <div className="flex flex-wrap gap-1 mt-2">
              {item.effects.finance && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-400/10 text-emerald-400">
                  金融学 +{item.effects.finance}
                </span>
              )}
              {item.effects.python && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-400/10 text-sky-400">
                  Python +{item.effects.python}
                </span>
              )}
              {item.effects.excel && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400">
                  Excel +{item.effects.excel}
                </span>
              )}
              {item.effects.social && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-pink-400/10 text-pink-400">
                  社交 +{item.effects.social}
                </span>
              )}
              {item.effects.speech && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-400/10 text-violet-400">
                  演讲 +{item.effects.speech}
                </span>
              )}
              {item.effects.energy && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                  体力上限 +{item.effects.energy}
                </span>
              )}
              {item.effects.reputation && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400">
                  声望 +{item.effects.reputation}
                </span>
              )}
            </div>
          )}
        </div>

        {owned && (
          <span className="text-emerald-400 text-sm flex-shrink-0">✓ 已拥有</span>
        )}
        {locked && (
          <span className="text-muted-foreground text-xs flex-shrink-0">未解锁</span>
        )}
      </div>
    </div>
  );
}

export default function ItemsPage() {
  const { state } = useGame();

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const { owned, locked } = getAvailableItems(
    state.ownedItems || [],
    state.flags,
    state.player.semester
  );

  const notYetAvailable = locked.filter(
    item => !state.ownedItems?.includes(item.id)
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-2">装备</h1>
        <p className="text-xs text-muted-foreground mb-8">
          已拥有 {owned.length} 件 · 可获得 {locked.length} 件
        </p>

        {/* 已拥有 */}
        {owned.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              已拥有 ({owned.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {owned.map(item => (
                <ItemCard key={item.id} item={item} owned={true} locked={false} />
              ))}
            </div>
          </div>
        )}

        {/* 可获得 */}
        {locked.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              可获得 ({locked.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {locked.map(item => (
                <ItemCard key={item.id} item={item} owned={false} locked={false} />
              ))}
            </div>
          </div>
        )}

        {/* 未解锁 */}
        {notYetAvailable.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              未解锁 ({notYetAvailable.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notYetAvailable.map(item => (
                <ItemCard key={item.id} item={item} owned={false} locked={true} />
              ))}
            </div>
          </div>
        )}

        {owned.length === 0 && locked.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg mb-2">暂无装备</p>
            <p className="text-sm">随着游戏进程推进，你将获得各种有用的装备。</p>
          </div>
        )}
      </div>
    </div>
  );
}
