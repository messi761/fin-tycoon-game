"use client";

import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from "react";

// ============================================================
// 音效/BGM 架构预留
// 默认不加载任何音频文件，所有方法为安全 no-op。
// 要添加音频：将 .mp3/.ogg 放入 public/audio/ 目录，
// 然后在此文件顶部的 AUDIO_REGISTRY 中注册即可。
// ============================================================

// ---- 音频注册表 ----
// 在此注册所有音频资源。id 为调用时的标识符，src 为 public/ 下的路径。
interface AudioTrack {
  id: string;
  src: string;
  category: "bgm" | "sfx";
  volume?: number; // 0-1，默认 1
}

const AUDIO_REGISTRY: AudioTrack[] = [
  // 示例（取消注释并放入对应文件即可启用）:
  // { id: "main_theme", src: "/audio/bgm/main_theme.mp3", category: "bgm", volume: 0.5 },
  // { id: "week_advance", src: "/audio/sfx/click.mp3", category: "sfx", volume: 0.8 },
  // { id: "achievement", src: "/audio/sfx/achievement.mp3", category: "sfx", volume: 0.9 },
  // { id: "ending", src: "/audio/sfx/ending.mp3", category: "sfx", volume: 0.7 },
];

// ---- 类型 ----
interface AudioState {
  isMuted: boolean;
  masterVolume: number;   // 0-1
  bgmVolume: number;
  sfxVolume: number;
  currentBGM: string | null;
  isBGMPlaying: boolean;
}

interface AudioContextType extends AudioState {
  playBGM: (id: string) => void;
  stopBGM: () => void;
  playSFX: (id: string) => void;
  setMuted: (muted: boolean) => void;
  setMasterVolume: (v: number) => void;
  setBGMVolume: (v: number) => void;
  setSFXVolume: (v: number) => void;
  availableTracks: AudioTrack[];
}

const AudioCtx = createContext<AudioContextType | null>(null);

// ---- Provider ----
export function AudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [masterVolume, setMasterVolume] = useState(0.7);
  const [bgmVolume, setBGMVolume] = useState(0.5);
  const [sfxVolume, setSFXVolume] = useState(0.8);
  const [currentBGM, setCurrentBGM] = useState<string | null>(null);
  const [isBGMPlaying, setIsBGMPlaying] = useState(false);

  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const sfxPoolRef = useRef<Map<string, HTMLAudioElement>>(new Map());

  // 初始化音频池（仅在浏览器环境）
  useEffect(() => {
    if (typeof window === "undefined") return;

    for (const track of AUDIO_REGISTRY) {
      try {
        const audio = new Audio(track.src);
        audio.preload = "auto";
        audio.volume = (track.volume || 1) * (track.category === "bgm" ? bgmVolume : sfxVolume) * masterVolume;
        if (track.category === "bgm") {
          audio.loop = true;
        }
        sfxPoolRef.current.set(track.id, audio);
      } catch {
        // 音频文件不存在或浏览器不支持，静默失败
      }
    }

    return () => {
      const pool = sfxPoolRef.current;
      const allAudio = Array.from(pool.values());
      for (const audio of allAudio) {
        audio.pause();
        audio.src = "";
      }
      pool.clear();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 静音切换
  useEffect(() => {
    const effectiveVolume = isMuted ? 0 : 1;
    if (bgmRef.current) {
      bgmRef.current.volume = bgmVolume * masterVolume * effectiveVolume;
    }
    const allAudio = Array.from(sfxPoolRef.current.values());
    for (const audio of allAudio) {
      const track = AUDIO_REGISTRY.find(t => t.src === audio.src);
      const catVol = track?.category === "bgm" ? bgmVolume : sfxVolume;
      audio.volume = (track?.volume || 1) * catVol * masterVolume * effectiveVolume;
    }
  }, [isMuted, masterVolume, bgmVolume, sfxVolume]);

  const resolveAudio = useCallback((id: string): HTMLAudioElement | null => {
    const existing = sfxPoolRef.current.get(id);
    if (existing) return existing.cloneNode() as HTMLAudioElement;
    // 尝试从注册表加载
    const track = AUDIO_REGISTRY.find(t => t.id === id);
    if (!track) return null;
    try {
      const audio = new Audio(track.src);
      audio.volume = (track.volume || 1) * (track.category === "bgm" ? bgmVolume : sfxVolume) * masterVolume * (isMuted ? 0 : 1);
      if (track.category === "bgm") audio.loop = true;
      sfxPoolRef.current.set(id, audio);
      return audio.cloneNode() as HTMLAudioElement;
    } catch {
      return null;
    }
  }, [masterVolume, bgmVolume, sfxVolume, isMuted]);

  const playBGM = useCallback((id: string) => {
    if (isMuted) return;
    // 停止当前 BGM
    if (bgmRef.current) {
      bgmRef.current.pause();
      bgmRef.current.src = "";
    }
    const audio = resolveAudio(id);
    if (!audio) return;
    bgmRef.current = audio;
    audio.play().catch(() => {});
    setCurrentBGM(id);
    setIsBGMPlaying(true);
  }, [isMuted, resolveAudio]);

  const stopBGM = useCallback(() => {
    if (bgmRef.current) {
      bgmRef.current.pause();
      bgmRef.current.src = "";
      bgmRef.current = null;
    }
    setCurrentBGM(null);
    setIsBGMPlaying(false);
  }, []);

  const playSFX = useCallback((id: string) => {
    if (isMuted) return;
    const audio = resolveAudio(id);
    if (!audio) return;
    audio.play().catch(() => {});
  }, [isMuted, resolveAudio]);

  const setMuted = useCallback((muted: boolean) => setIsMuted(muted), []);

  return (
    <AudioCtx.Provider
      value={{
        isMuted, masterVolume, bgmVolume, sfxVolume, currentBGM, isBGMPlaying,
        playBGM, stopBGM, playSFX,
        setMuted, setMasterVolume, setBGMVolume, setSFXVolume,
        availableTracks: AUDIO_REGISTRY,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

// ---- Hooks ----
export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio 必须在 AudioProvider 内使用");
  return ctx;
}

// 便捷 hook：播放音效
export function useSFX() {
  const { playSFX } = useAudio();
  return playSFX;
}

// 便捷 hook：控制 BGM
export function useBGM() {
  const { playBGM, stopBGM, currentBGM, isBGMPlaying } = useAudio();
  return { playBGM, stopBGM, currentBGM, isBGMPlaying };
}
