"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";
import type { CSSProperties, PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { copy, type Lang } from "./content";
import { OpenStatus } from "./open-status";

const ease = [0.22, 1, 0.36, 1] as const;

/** A portrait lit by one warm light, which leans toward the visitor's pointer. */
export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 50, damping: 20 });
  const y = useSpring(0, { stiffness: 50, damping: 20 });
  const light = {
    "--light-x": useMotionTemplate`${x}%`,
    "--light-y": useMotionTemplate`${y}%`,
  } as unknown as CSSProperties;

  function moveLight(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width - 0.5;
    x.set((lang === "ar" ? -across : across) * 30);
    y.set(((event.clientY - box.top) / box.height - 0.5) * 40);
  }

  return (
    <section
      id="top"
      onPointerMove={moveLight}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      className="relative -mt-18 flex min-h-[52rem] scroll-mt-18 flex-col justify-end overflow-hidden lg:h-svh lg:max-h-[60rem] lg:min-h-[44rem]"
    >
      {/* Mirrored as one scene in Arabic, so the text always has the dark side. */}
      <motion.div style={light} className="hero-light absolute inset-0 isolate rtl:-scale-x-100">
        <div className="absolute top-0 left-1/2 aspect-[1000/725] h-[54%] -translate-x-[46%] mix-blend-multiply [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_2%,#000_26%),linear-gradient(to_top,transparent,#000_45%)] lg:[mask-image:linear-gradient(to_right,transparent_2%,#000_26%)] lg:left-[76%] lg:h-full">
          <Image src="/services/skin-rejuvenation.jpg" alt={t.heroAlt} fill priority sizes="(min-width: 1024px) 90vw, 180vw" className="object-cover" />
        </div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[68%] bg-linear-to-t from-background from-35% to-transparent lg:h-[45%] lg:from-0%" />
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.6, ease: "easeOut" }} />

      <div className="relative mx-auto w-full max-w-[90rem] px-5 pb-14 md:px-12 lg:pb-20">
        <OpenStatus lang={lang} />
        <h1 key={lang} aria-label={t.title} className="mt-4 max-w-[7em] text-[clamp(3.1rem,7.2vw,6.75rem)] leading-[1.02] rtl:text-[clamp(2.6rem,5.6vw,5rem)]">
          {t.title.split(" ").map((word, i) => (
            <motion.span key={i} aria-hidden="true" className="inline-block whitespace-pre" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.12, duration: 0.8, ease }}>
              {word}{" "}
            </motion.span>
          ))}
        </h1>
        <p className="mt-6 max-w-md text-lg text-[#e2d3bb]">{t.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button asChild className="h-14 rounded-none px-8 text-base"><a href="#booking">{t.book}</a></Button>
          <a href="#services" className="inline-flex min-h-11 items-center underline decoration-primary underline-offset-8 hover:text-primary">{t.seeServices}</a>
        </div>
      </div>
    </section>
  );
}
