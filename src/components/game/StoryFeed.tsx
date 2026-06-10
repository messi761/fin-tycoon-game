"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/hooks/useGameState";
import { StorySegment } from "./StorySegment";
import { ChoiceCard } from "./ChoiceCard";
import { WeekAdvance } from "./WeekAdvance";
import { EventBanner } from "./EventBanner";
import { AnnualSummary } from "./AnnualSummary";
import { LifeMemorial } from "./LifeMemorial";
import { advanceWeek } from "@/lib/engine/gameLoop";
import { getSemesterEvents, applyEventEffects } from "@/lib/engine/scriptEngine";
import { UNIVERSITY_SCRIPT } from "@/lib/data/scripts/university";
import { getEnding, calculateLifeScore } from "@/lib/data/endings";
import type { TimelineEvent, ScriptChoice, ScriptEvent, GameState } from "@/types";

interface PendingChoice {
  event: ScriptEvent;
  timelineEvent: TimelineEvent;
}

export function StoryFeed() {
  const { state, updateState } = useGame();
  const [displayEvents, setDisplayEvents] = useState<TimelineEvent[]>([]);
  const [showWeekButton, setShowWeekButton] = useState(true);
  const [pendingChoice, setPendingChoice] = useState<PendingChoice | null>(null);
  const [showAnnualSummary, setShowAnnualSummary] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplayEvents([...state.timeline]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayEvents, pendingChoice]);

  const stage = UNIVERSITY_SCRIPT.stages.find(
    s => s.semester === state.player.semester
  );

  const handleWeekResult = useCallback((result: ReturnType<typeof advanceWeek>) => {
    setDisplayEvents(prev => [...prev, ...result.events]);
    const newSem = result.newState.player.semester;
    const yearEnded = result.semesterEnded && newSem % 2 === 0 && newSem < 8;
    if (yearEnded) {
      setShowAnnualSummary(true);
      setShowWeekButton(false);
    } else {
      setShowWeekButton(!result.gameEnded);
    }
  }, []);

  const handleAdvanceWeek = useCallback(() => {
    setShowWeekButton(false);

    if (stage) {
      const pendingEvents = getSemesterEvents(state, stage.events);
      if (pendingEvents.length > 0) {
        const event = pendingEvents[0];

        // 叙事事件：应用效果 → 标记已读 → 推进一周
        if (event.type === "narrative") {
          const timelineEvent: TimelineEvent = {
            id: event.id,
            age: state.player.age,
            semester: state.player.semester,
            week: state.player.week,
            title: stage.title,
            description: event.text,
            type: "milestone",
          };
          setDisplayEvents(prev => [...prev, timelineEvent]);

          updateState(prev => {
            let s = { ...prev };
            s.timeline = [...s.timeline, timelineEvent];
            s.viewedNarratives = [...s.viewedNarratives, event.id];
            if (event.effects) {
              s = applyEventEffects(s, event.effects as Record<string, number | boolean>);
            }
            const result = advanceWeek(s);
            handleWeekResult(result);
            return result.newState;
          });
          return;
        }

        // 选择事件 → 展示选项（选择后推进一周）
        if (event.type === "choice" && event.choices) {
          const timelineEvent: TimelineEvent = {
            id: event.id,
            age: state.player.age,
            semester: state.player.semester,
            week: state.player.week,
            title: stage.title,
            description: event.text,
            type: "milestone",
          };
          setDisplayEvents(prev => [...prev, timelineEvent]);
          setPendingChoice({ event, timelineEvent });
          return;
        }
      }
    }

    // 没有剧本事件 → 直接推进一周
    updateState(prev => {
      const result = advanceWeek(prev);
      handleWeekResult(result);
      return result.newState;
    });
  }, [state, stage, updateState, handleWeekResult]);

  const handleChoice = useCallback((choice: ScriptChoice, __unused?: number) => {
    void __unused;
    if (!pendingChoice) return;

    updateState(prev => {
      const s = applyEventEffects(prev, choice.effects);
      s.viewedNarratives = [...s.viewedNarratives, pendingChoice.event.id];

      if (choice.narrative) {
        const followEvent: TimelineEvent = {
          ...pendingChoice.timelineEvent,
          id: `${pendingChoice.event.id}_result`,
          description: choice.narrative,
        };
        s.timeline = [...s.timeline, followEvent];
        setDisplayEvents(prevEvents => [...prevEvents, followEvent]);
      }

      const result = advanceWeek(s);
      handleWeekResult(result);
      return result.newState;
    });

    setPendingChoice(null);
  }, [pendingChoice, updateState, handleWeekResult]);

  const handleAnnualSummaryContinue = useCallback(() => {
    setShowAnnualSummary(false);
    setShowWeekButton(true);
  }, []);

  const yearJustEnded = state.player.semester;
  const academicYear = Math.ceil(yearJustEnded / 2);
  const yearLabels = ["", "大一", "大二", "大三", "大四"];
  const yearLabel = yearLabels[academicYear] || "";

  const yearEvents = state.timeline.filter(
    e => e.semester > (academicYear - 1) * 2 && e.semester <= academicYear * 2
  );

  const lastIsChoice = pendingChoice !== null;

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {displayEvents.length === 0 && (
            <div className="text-center text-muted-foreground py-12">
              <p className="text-lg">你的人生即将开始...</p>
              <p className="text-sm mt-2">点击下方按钮，开启你的大学人生</p>
            </div>
          )}

          {displayEvents.map((event, i) => {
            const isLast = i === displayEvents.length - 1 && !lastIsChoice;
            const prevSem = i > 0 ? displayEvents[i - 1]?.semester : -1;
            const isMilestone = event.type === "milestone" || event.id.startsWith("ach_");
            const isSemesterStart = prevSem !== event.semester;

            return (
              <div key={`${event.id}_${i}`} className="space-y-3">
                {isSemesterStart && !isMilestone && (
                  <div className="text-center py-2">
                    <span className="text-xs text-primary/60 tracking-widest">
                      {stage?.title || `第${event.semester}学期`}
                    </span>
                  </div>
                )}

                {isMilestone ? (
                  <EventBanner
                    icon={event.id.startsWith("ach_") ? "🏆" : "📌"}
                    title={event.title}
                    subtitle={event.description}
                    color={event.id.startsWith("ach_") ? "amber" : "gold"}
                  />
                ) : (
                  <StorySegment
                    text={event.description}
                    isNew={isLast}
                    delay={100}
                  />
                )}
              </div>
            );
          })}

          {pendingChoice && (
            <ChoiceCard
              choices={pendingChoice.event.choices || []}
              onChoose={handleChoice}
            />
          )}
        </div>
      </div>

      {showAnnualSummary && (
        <div className="px-8 py-4 max-w-2xl mx-auto">
          <AnnualSummary
            state={state}
            year={academicYear}
            yearLabel={yearLabel}
            yearEvents={yearEvents}
            onContinue={handleAnnualSummaryContinue}
          />
        </div>
      )}

      {showWeekButton && !pendingChoice && !showAnnualSummary && state.gamePhase === "playing" && (
        <WeekAdvance
          onAdvance={handleAdvanceWeek}
          energy={state.player.energy}
        />
      )}

      {state.gamePhase === "ended" && (
        <EndingScreen state={state} />
      )}
    </div>
  );
}

function EndingScreen({ state }: { state: GameState }) {
  const ending = getEnding(state);
  const score = calculateLifeScore(state);

  const RATING_COLORS: Record<string, string> = {
    S: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    A: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
    B: "text-sky-400 bg-sky-400/10 border-sky-400/30",
    C: "text-slate-400 bg-slate-400/10 border-slate-400/30",
  };

  const rating = ending?.rating || "B";
  const ratingStyle = RATING_COLORS[rating] || RATING_COLORS.B;

  return (
    <div className="px-8 py-8 max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 150, delay: 0.1 }}
          className="text-6xl block"
        >
          🎓
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-primary mt-3"
        >
          大学篇 · 完结
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-muted-foreground mt-1"
        >
          恭喜你完成了大学四年的旅程
        </motion.p>
      </div>

      {/* 结局 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-card rounded-xl border border-primary/20 p-6 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 250 }}
          className={`inline-flex items-center justify-center w-16 h-16 rounded-full border-2 ${ratingStyle} mb-3`}
        >
          <span className={`text-2xl font-black ${RATING_COLORS[rating]?.split(" ")[0] || "text-sky-400"}`}>
            {rating}
          </span>
        </motion.div>
        <h3 className="text-lg font-bold text-primary mb-1">
          {ending?.name || "普通人生"}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          {ending?.summary || "你完成了大学四年。无论结果如何，这都是你独一无二的人生。"}
        </p>
      </motion.div>

      {/* 人生评分 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-xl border border-border p-5"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-4 text-center">人生评分</h3>
        <div className="text-center mb-4">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            className="text-5xl font-black text-primary"
          >
            {score.total}
          </motion.span>
          <span className="text-sm text-muted-foreground ml-1">/ 100</span>
        </div>
        <div className="space-y-2">
          <ScoreBar label="财富" value={score.wealth} color="text-emerald-400" />
          <ScoreBar label="幸福感" value={score.happiness} color="text-pink-400" />
          <ScoreBar label="健康" value={score.health} color="text-sky-400" />
          <ScoreBar label="人际关系" value={score.relationships} color="text-violet-400" />
          <ScoreBar label="社会影响力" value={score.influence} color="text-amber-400" />
        </div>
      </motion.div>

      {/* 人生纪念册 */}
      <LifeMemorial state={state} />

      {/* 重生按钮 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <button
          onClick={() => {
            if (confirm("重生将保留你的命运点数，开启新的人生。确定吗？")) {
              const destinyPoints = (state.destinyPoints || 0) + score.total;
              localStorage.setItem("fin-tycoon-destiny", String(destinyPoints));
              localStorage.setItem("fin-tycoon-rebirth", String((state.rebirthCount || 0) + 1));
              localStorage.removeItem("fin-tycoon-save");
              window.location.reload();
            }
          }}
          className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors"
        >
          🔄 重生 · 命运点数 +{score.total}
        </button>
        <p className="text-xs text-muted-foreground mt-2">
          命运点数可在下一世获得永久强化
        </p>
      </motion.div>
    </div>
  );
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted-foreground w-16">{label}</span>
      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color.replace("text-", "bg-")}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className={`text-xs font-mono font-bold ${color}`}>{value}</span>
    </div>
  );
}
