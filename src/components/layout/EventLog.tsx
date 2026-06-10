"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import type { TimelineEvent } from "@/types";

interface EventLogProps {
  events: TimelineEvent[];
}

export function EventLog({ events }: EventLogProps) {
  if (events.length === 0) {
    return (
      <aside className="w-72 border-l border-border bg-sidebar shrink-0 flex flex-col">
        <div className="px-4 py-3 border-b border-border">
          <h2 className="text-sm font-semibold text-muted-foreground">事件日志</h2>
        </div>
        <div className="flex-1 flex items-center justify-center text-muted-foreground/40 text-sm">
          暂无事件
        </div>
      </aside>
    );
  }

  const recentEvents = [...events].reverse().slice(0, 20);

  return (
    <aside className="w-72 border-l border-border bg-sidebar shrink-0 flex flex-col">
      <div className="px-4 py-3 border-b border-border">
        <h2 className="text-sm font-semibold text-muted-foreground">事件日志</h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {recentEvents.map((event) => (
            <div
              key={event.id}
              className="text-xs p-2 rounded bg-muted/50 border border-border/50 animate-fade-in-up"
            >
              <div className="text-[10px] text-muted-foreground mb-0.5">
                第{event.semester}学期 · 第{event.week}周
              </div>
              <div className="font-medium text-foreground/90">{event.title}</div>
              <div className="text-muted-foreground/70 mt-0.5">{event.description}</div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
