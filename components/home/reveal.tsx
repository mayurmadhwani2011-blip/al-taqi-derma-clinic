"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Glides its content in the first time it is scrolled into view. */
export function Reveal({ children, className, delay = 0, from = "up" }: { children: ReactNode; className?: string; delay?: number; from?: "up" | "start" | "end" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: from === "up" ? 36 : 0, x: from === "start" ? -36 : from === "end" ? 36 : 0 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
