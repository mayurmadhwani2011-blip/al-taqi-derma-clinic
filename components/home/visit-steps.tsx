"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ClipboardList, HeartHandshake, Sparkles, Stethoscope } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "./reveal";

const icons = [Stethoscope, ClipboardList, Sparkles, HeartHandshake];

/** The visit as a path whose line fills in while the visitor scrolls past it. */
export function VisitSteps({ steps }: { steps: string[][] }) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.8", "end 0.6"] });
  const filled = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <ol ref={list} className="relative mt-8 grid gap-8">
      <span aria-hidden="true" className="absolute start-[27px] top-7 bottom-10 w-0.5 bg-border" />
      <motion.span aria-hidden="true" style={{ scaleY: filled }} className="absolute start-[27px] top-7 bottom-10 w-0.5 origin-top bg-primary" />
      {steps.map(([title, text], i) => {
        const Icon = icons[i];
        return (
          <li key={title}>
            <Reveal delay={i * 0.1} className="relative flex items-start gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-primary bg-background text-primary"><Icon size={24} aria-hidden="true" /></span>
              <span className="pt-1">
                <span className="block text-xl font-semibold">{title}</span>
                <span className="block text-muted-foreground">{text}</span>
              </span>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
