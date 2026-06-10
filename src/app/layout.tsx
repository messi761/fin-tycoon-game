import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/hooks/useGameState";
import { AudioProvider } from "@/hooks/useAudio";
import { GameShell } from "@/components/layout/GameShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "重生之金融大亨：大学篇",
  description: "人生模拟器 × 放置游戏 × 互动小说 — 重生回18岁，从大学开始成为金融大亨",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TooltipProvider>
          <GameProvider>
            <AudioProvider>
              <GameShell>{children}</GameShell>
            </AudioProvider>
          </GameProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
