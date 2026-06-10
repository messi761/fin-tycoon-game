"use client";

import { useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { useGame } from "@/hooks/useGameState";
import type { TimelineEvent } from "@/types";

const TYPE_ICONS: Record<TimelineEvent["type"], string> = {
  education: "📚",
  career: "💼",
  social: "🤝",
  investment: "📈",
  milestone: "🏆",
  random: "📝",
};

const TYPE_COLORS: Record<TimelineEvent["type"], string> = {
  education: "border-blue-400/30 bg-blue-400/5",
  career: "border-amber-400/30 bg-amber-400/5",
  social: "border-pink-400/30 bg-pink-400/5",
  investment: "border-emerald-400/30 bg-emerald-400/5",
  milestone: "border-primary/30 bg-primary/5",
  random: "border-border bg-card",
};

const TYPE_LABELS: Record<TimelineEvent["type"], string> = {
  education: "学业",
  career: "职业",
  social: "社交",
  investment: "投资",
  milestone: "里程碑",
  random: "日常",
};

function TimelineNode({ event, isLast, isKeyDecision }: { event: TimelineEvent; isLast: boolean; isKeyDecision: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex gap-4"
    >
      {/* 时间线连接线 */}
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
          isKeyDecision
            ? "border-primary bg-primary shadow-[0_0_8px_var(--primary)]"
            : event.type === "milestone"
            ? "border-primary/60 bg-primary/20"
            : "border-muted-foreground/40 bg-card"
        }`} />
        {!isLast && (
          <div className="w-px flex-1 bg-border/50 my-1" />
        )}
      </div>

      {/* 事件卡片 */}
      <div className={`flex-1 pb-5 ${isLast ? "pb-0" : ""}`}>
        <div className={`rounded-lg border p-3 ${TYPE_COLORS[event.type]} ${isKeyDecision ? "ring-1 ring-primary/20" : ""}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm">{TYPE_ICONS[event.type]}</span>
            <span className="text-[10px] text-muted-foreground">
              第{event.semester}学期 · {event.age}岁
              {isKeyDecision && (
                <span className="ml-1.5 px-1 py-0.5 rounded bg-primary/10 text-primary text-[9px]">关键抉择</span>
              )}
            </span>
          </div>
          <h3 className="font-semibold text-sm text-foreground">{event.title}</h3>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
            {event.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TimelinePage() {
  const { state } = useGame();

  const events = [...state.timeline].reverse();

  // 关键抉择节点
  const keyDecisions = useMemo(() => {
    const keywords = ["选择", "决定", "抉择", "加入", "接受", "拒绝", "申请", "尝试"];
    return new Set(
      events
        .filter(e =>
          keywords.some(kw => e.title.includes(kw)) ||
          keywords.some(kw => e.description.includes(kw))
        )
        .map(e => e.id)
    );
  }, [events]);

  // 统计
  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of events) {
      counts[e.type] = (counts[e.type] || 0) + 1;
    }
    return counts;
  }, [events]);

  if (state.gamePhase !== "playing" && state.gamePhase !== "ended") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p className="text-lg mb-2">暂无事件</p>
          <p className="text-sm">你的人生故事还未开始书写</p>
        </div>
      </div>
    );
  }

  // 按学期分组
  const grouped: Record<number, TimelineEvent[]> = {};
  for (const e of events) {
    if (!grouped[e.semester]) grouped[e.semester] = [];
    grouped[e.semester].push(e);
  }

  const semesterLabels: Record<number, string> = {
    1: "大一·上", 2: "大一·下",
    3: "大二·上", 4: "大二·下",
    5: "大三·上", 6: "大三·下",
    7: "大四·上", 8: "大四·下",
  };

  const semesterIcons: Record<number, string> = {
    1: "🌱", 2: "🌱",
    3: "🌿", 4: "🌿",
    5: "🌳", 6: "🌳",
    7: "🎓", 8: "🎓",
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-primary mb-2">人生时间线</h1>
        <p className="text-xs text-muted-foreground mb-6">
          共 {events.length} 个事件 · {keyDecisions.size} 个关键抉择
        </p>

        {/* 统计概览 */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex flex-wrap gap-2">
            {(Object.entries(TYPE_LABELS) as [TimelineEvent["type"], string][]).map(([type, label]) => {
              const count = stats[type] || 0;
              if (count === 0) return null;
              return (
                <div key={type} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs ${TYPE_COLORS[type]}`}>
                  <span>{TYPE_ICONS[type]}</span>
                  <span>{label}</span>
                  <span className="font-bold text-foreground">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 时间线 */}
        <div className="max-w-2xl mx-auto">
          {Object.entries(grouped)
            .sort(([a], [b]) => Number(b) - Number(a))
            .map(([semStr, semesterEvents]) => {
              const sem = Number(semStr);
              return (
                <div key={sem} className="mb-10">
                  {/* 学期标题 */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-5 pb-3 border-b border-border/50"
                  >
                    <span className="text-xl">{semesterIcons[sem]}</span>
                    <h3 className="text-base font-bold text-primary/80 tracking-wide">
                      {semesterLabels[sem] || `第${sem}学期`}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {semesterEvents.length} 个事件
                    </span>
                    <div className="flex-1" />
                    <span className="text-[10px] text-muted-foreground">
                      {semesterEvents.filter(e => keyDecisions.has(e.id)).length} 个抉择
                    </span>
                  </motion.div>

                  <div className="pl-2">
                    {semesterEvents.map((event, i) => (
                      <TimelineNode
                        key={event.id}
                        event={event}
                        isLast={i === semesterEvents.length - 1}
                        isKeyDecision={keyDecisions.has(event.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
