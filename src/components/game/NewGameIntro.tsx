"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface NewGameIntroProps {
  onStart: (name: string) => void;
  hasSave: boolean;
  onContinue: () => void;
  rebirthCount?: number;
  destinyPoints?: number;
}

const INTRO_LINES = [
  "你死了。",
  "在一个普通的周二下午，一场普通的车祸。",
  "你的一生在眼前闪过——",
  "普通的高中，普通的大学，普通的工作。",
  "一事无成。",
  "但在意识消散的最后一刻，你听到一个声音：",
  "'再给你一次机会。'",
  "你睁开眼。",
  "眼前是陌生又熟悉的大学宿舍天花板。",
  "手机屏幕显示：2024年9月4日。",
  "你……重生了。",
];

const REBIRTH_INTRO = [
  "你又一次睁开了眼睛。",
  "又一次看到了大学宿舍的天花板。",
  "你已经经历了一世。",
  "那一世，有遗憾，有收获，有未竟的梦想。",
  "命运给了你第二次机会。",
  "带着上一世的经验与智慧。",
  "你回到了起点。",
  "这一次，你要走得更远。",
  "手机屏幕显示：2024年9月4日。",
  "新的轮回，开始了。",
];

export function NewGameIntro({ onStart, hasSave, onContinue, rebirthCount = 0, destinyPoints = 0 }: NewGameIntroProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [playerName, setPlayerName] = useState("林晨");

  const lines = rebirthCount > 0 ? REBIRTH_INTRO : INTRO_LINES;

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, visibleLines === 0 ? 1800 : 1400);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowButtons(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, lines.length]);

  return (
    <div className="flex h-full items-center justify-center relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-400/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-lg px-8 space-y-8 relative z-10">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-primary tracking-widest mb-4">
            重生之金融大亨
          </h1>
          <p className="text-xl text-muted-foreground tracking-wider">大学篇</p>
          {rebirthCount > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-primary/60 mt-3"
            >
              🔄 第{rebirthCount + 1}世 · 命运点数：{destinyPoints}
            </motion.p>
          )}
        </motion.div>

        {/* 开场叙事 */}
        <div className="space-y-4 min-h-[280px]">
          {lines.map((line, i) => {
            const isKeyLine = i === 0 || i === 5 || (rebirthCount > 0 && i === 6) || i === lines.length - 1;
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={i < visibleLines ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`text-lg leading-relaxed ${
                  i < visibleLines ? "" : "pointer-events-none"
                } ${
                  isKeyLine
                    ? "text-primary text-xl font-semibold"
                    : "text-foreground"
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </div>

        {/* 按钮 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={showButtons ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3 pt-4"
        >
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">你的名字</label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              maxLength={8}
              placeholder="输入你的名字"
              className="w-full px-4 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm text-center placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors"
            />
          </div>
          <button
            onClick={() => onStart(playerName.trim() || "林晨")}
            className="w-full py-3 px-6 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors"
          >
            {rebirthCount > 0 ? "开启新的人生" : "开始新人生"}
          </button>
          {hasSave && (
            <button
              onClick={onContinue}
              className="w-full py-3 px-6 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
            >
              继续上次的人生
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
