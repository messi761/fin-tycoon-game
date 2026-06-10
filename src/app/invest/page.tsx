"use client";

import { useState } from "react";
import { useGame } from "@/hooks/useGameState";
import type { Investment } from "@/types";

const MARKET_STOCKS: { id: string; name: string; type: Investment["type"]; basePrice: number; volatility: number }[] = [
  { id: "maotai", name: "茅台股份", type: "stock", basePrice: 1800, volatility: 0.15 },
  { id: "tencent", name: "腾讯控股", type: "stock", basePrice: 380, volatility: 0.2 },
  { id: "bybit", name: "比特基金", type: "fund", basePrice: 120, volatility: 0.25 },
  { id: "gov_bond", name: "国债逆回购", type: "bond", basePrice: 100, volatility: 0.05 },
  { id: "eth", name: "以太坊", type: "crypto", basePrice: 3200, volatility: 0.4 },
];

// 用 ID 生成伪随机价格
function getCurrentPrice(basePrice: number, volatility: number, week: number, seed: string): number {
  const hash = seed.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const randomFactor = Math.sin(hash * week * 0.7) * volatility + Math.sin(hash * week * 0.3 + 1) * volatility * 0.5;
  const price = basePrice * (1 + randomFactor);
  return Math.max(1, Math.round(price));
}

export default function InvestPage() {
  const { state, updateState } = useGame();
  const [tradeAmounts, setTradeAmounts] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  if (state.gamePhase !== "playing") {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>游戏尚未开始</p>
      </div>
    );
  }

  const showMsg = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 2000);
  };

  const currentWeek = state.player.week + state.player.semester * 20;

  const totalInvested = state.investments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalValue = state.investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturn = totalValue - totalInvested;
  const returnRate = totalInvested > 0 ? ((totalReturn / totalInvested) * 100).toFixed(1) : "0.0";

  const handleBuy = (stock: typeof MARKET_STOCKS[number]) => {
    const amountStr = tradeAmounts[stock.id] || "1";
    const shares = parseInt(amountStr, 10);
    if (isNaN(shares) || shares <= 0) return;

    const price = getCurrentPrice(stock.basePrice, stock.volatility, currentWeek, stock.id);
    const cost = price * shares;

    if (cost > state.player.money) {
      showMsg("资金不足！");
      return;
    }

    updateState(prev => {
      const next = { ...prev };
      next.player.money -= cost;

      const existing = next.investments.find(inv => inv.id === stock.id);
      if (existing) {
        existing.invested += cost;
        existing.currentValue += cost;
      } else {
        next.investments.push({
          id: stock.id,
          type: stock.type,
          name: stock.name,
          invested: cost,
          currentValue: cost,
          buyWeek: prev.player.week,
          buyYear: prev.player.semester,
        });
      }

      next.timeline.push({
        id: `buy_${Date.now()}`,
        age: next.player.age,
        semester: next.player.semester,
        week: next.player.week,
        title: `买入 ${stock.name}`,
        description: `以 ¥${price.toLocaleString()}/股 买入 ${shares} 股，共 ¥${cost.toLocaleString()}`,
        type: "investment",
      });

      return next;
    });

    showMsg(`买入 ${shares} 股 ${stock.name}`);
    setTradeAmounts(prev => ({ ...prev, [stock.id]: "" }));
  };

  const handleSell = (existing: Investment) => {
    updateState(prev => {
      const next = { ...prev };
      const idx = next.investments.findIndex(inv => inv.id === existing.id);
      if (idx < 0) return prev;

      const inv = next.investments[idx];
      next.player.money += inv.currentValue;

      next.timeline.push({
        id: `sell_${Date.now()}`,
        age: next.player.age,
        semester: next.player.semester,
        week: next.player.week,
        title: `卖出 ${inv.name}`,
        description: `卖出全部持仓，获得 ¥${inv.currentValue.toLocaleString()}`,
        type: "investment",
      });

      next.investments.splice(idx, 1);
      return next;
    });

    showMsg(`已卖出 ${existing.name}`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-primary">投资</h1>
          <span className="text-xs text-muted-foreground">
            💰 可用资金: ¥{state.player.money.toLocaleString()}
          </span>
        </div>

        {/* 市场氛围叙述 */}
        <div className="mb-6 p-4 rounded-xl bg-card border border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {getMarketNarrative(currentWeek, totalReturn)}
          </p>
        </div>

        {message && (
          <div className="mb-4 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary text-sm text-center">
            {message}
          </div>
        )}

        {/* 投资概览 */}
        {state.investments.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="text-xs text-muted-foreground mb-1">总投资</div>
              <div className="text-lg font-bold text-foreground">
                ¥{totalInvested.toLocaleString()}
              </div>
            </div>
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="text-xs text-muted-foreground mb-1">当前市值</div>
              <div className="text-lg font-bold text-emerald-400">
                ¥{totalValue.toLocaleString()}
              </div>
            </div>
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="text-xs text-muted-foreground mb-1">收益率</div>
              <div className={`text-lg font-bold ${totalReturn >= 0 ? "text-emerald-400" : "text-destructive"}`}>
                {totalReturn >= 0 ? "+" : ""}{returnRate}%
              </div>
            </div>
          </div>
        )}

        {/* 市场行情 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">市场行情</h3>
          <div className="space-y-2">
            {MARKET_STOCKS.map(stock => {
              const price = getCurrentPrice(stock.basePrice, stock.volatility, currentWeek, stock.id);
              const priceChange = price - stock.basePrice;
              const changePct = ((priceChange / stock.basePrice) * 100).toFixed(1);
              const existing = state.investments.find(inv => inv.id === stock.id);

              return (
                <div key={stock.id} className="bg-card rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm">{stock.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {stock.type === "stock" ? "股票" : stock.type === "fund" ? "基金" : stock.type === "bond" ? "债券" : "加密货币"}
                        {existing && ` · 持仓 ¥${existing.currentValue.toLocaleString()}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-bold text-foreground">
                          ¥{price.toLocaleString()}
                        </div>
                        <div className={`text-xs ${priceChange >= 0 ? "text-emerald-400" : "text-destructive"}`}>
                          {priceChange >= 0 ? "+" : ""}{changePct}%
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min="1"
                          placeholder="股数"
                          value={tradeAmounts[stock.id] || ""}
                          onChange={e => setTradeAmounts(prev => ({ ...prev, [stock.id]: e.target.value }))}
                          className="w-16 px-2 py-1.5 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50"
                        />
                        <button
                          onClick={() => handleBuy(stock)}
                          disabled={state.player.money < price}
                          className="px-3 py-1.5 rounded-lg bg-emerald-400/10 text-emerald-400 text-xs hover:bg-emerald-400/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          买入
                        </button>
                        {existing && (
                          <button
                            onClick={() => handleSell(existing)}
                            className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs hover:bg-destructive/20 transition-colors"
                          >
                            卖出
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 持仓列表 */}
        {state.investments.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">持仓明细</h3>
            <div className="space-y-2">
              {state.investments.map(inv => {
                const ret = inv.currentValue - inv.invested;
                const pct = inv.invested > 0 ? ((ret / inv.invested) * 100).toFixed(1) : "0.0";
                return (
                  <div key={inv.id} className="bg-card rounded-lg border border-border p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">{inv.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {inv.type === "stock" ? "股票" : inv.type === "fund" ? "基金" : inv.type === "bond" ? "债券" : "加密货币"}
                          {" · "}成本 ¥{inv.invested.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-foreground">
                          ¥{inv.currentValue.toLocaleString()}
                        </div>
                        <div className={`text-xs ${ret >= 0 ? "text-emerald-400" : "text-destructive"}`}>
                          {ret >= 0 ? "+" : ""}¥{ret.toLocaleString()} ({ret >= 0 ? "+" : ""}{pct}%)
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getMarketNarrative(week: number, totalReturn: number): string {
  const sentiments = week % 4;
  const bull = [
    "市场情绪乐观，上证指数连续上涨。宿舍里大家都在讨论该买什么，连平时不关心的室友都开始研究 K 线图了。",
    "利好消息不断，朋友圈里已经有人晒出投资收益截图。你感受到了一丝 FOMO 的焦虑。",
  ];
  const neutral = [
    "市场不温不火，成交量低迷。你打开交易软件看了看，又默默关上了。有时候不操作就是最好的操作。",
    "大盘横盘整理。你泡了杯茶，翻开投资经典著作，重温巴菲特的价值投资理念。",
  ];
  const bear = [
    "市场震荡下行，恐慌情绪蔓延。论坛里一片哀嚎。但你知道，危机中往往蕴藏着最大的机遇。",
    "外围市场大跌拖累了 A 股，你的一些持仓出现了浮亏。不过你相信，只要持有的是优质资产，时间会站在你这边。",
  ];

  const pools = sentiments === 0 ? bull : sentiments === 2 ? bear : neutral;
  const base = pools[week % pools.length];

  if (totalReturn > 5000) return base + " 不过你的投资组合表现不错，超越了大多数同学。";
  if (totalReturn < -2000) return base + " 你的账户出现了不小的浮亏，但只要不割肉就只是数字。";
  return base;
}
