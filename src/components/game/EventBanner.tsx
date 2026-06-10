"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  icon: string;
  title: string;
  subtitle?: string;
  color?: "gold" | "emerald" | "blue" | "amber" | "pink";
  children?: ReactNode;
}

const COLOR_CLASSES = {
  gold: "border-primary/30 bg-primary/5",
  emerald: "border-emerald-400/30 bg-emerald-400/5",
  blue: "border-blue-400/30 bg-blue-400/5",
  amber: "border-amber-400/30 bg-amber-400/5",
  pink: "border-pink-400/30 bg-pink-400/5",
};

export function EventBanner({ icon, title, subtitle, color = "gold", children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`rounded-xl border p-5 text-center ${COLOR_CLASSES[color]}`}
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="text-3xl block mb-2"
      >
        {icon}
      </motion.span>
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="font-bold text-foreground text-lg"
      >
        {title}
      </motion.h3>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs text-muted-foreground mt-1"
        >
          {subtitle}
        </motion.p>
      )}
      {children && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}
