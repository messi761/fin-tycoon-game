"use client";

import { useEffect, useState } from "react";

interface StorySegmentProps {
  text: string;
  delay?: number;
  isNew?: boolean;
}

export function StorySegment({ text, delay = 0, isNew = false }: StorySegmentProps) {
  const [visible, setVisible] = useState(!isNew);

  useEffect(() => {
    if (isNew) {
      const timer = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(timer);
    }
  }, [isNew, delay]);

  return (
    <p
      className={`text-base leading-relaxed text-foreground/90 transition-all duration-700 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      }`}
    >
      {text}
    </p>
  );
}
