"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", icon: "📖", label: "故事", title: "人生故事" },
  { href: "/character", icon: "👤", label: "人物", title: "人物属性" },
  { href: "/learn", icon: "📚", label: "学习", title: "技能学习" },
  { href: "/social", icon: "💬", label: "社交", title: "人际社交" },
  { href: "/work", icon: "💼", label: "实习", title: "实习工作" },
  { href: "/invest", icon: "📈", label: "投资", title: "投资理财" },
  { href: "/items", icon: "🎒", label: "装备", title: "装备道具" },
  { href: "/achievements", icon: "🏆", label: "成就", title: "成就系统" },
  { href: "/timeline", icon: "⏳", label: "时间线", title: "人生时间线" },
  { href: "/settings", icon: "⚙️", label: "设置", title: "游戏设置" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-16 flex flex-col items-center py-4 border-r border-border bg-sidebar shrink-0">
      <div className="mb-6 text-xl">💰</div>
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.title}
              className={cn(
                "w-12 h-12 flex flex-col items-center justify-center rounded-lg transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground",
                isActive
                  ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px] shadow-primary/30"
                  : "text-muted-foreground"
              )}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              <span className="text-[10px] leading-tight mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="text-[10px] text-muted-foreground/40 mt-auto">v0.1</div>
    </aside>
  );
}
