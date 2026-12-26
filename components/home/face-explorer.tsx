"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { copy, departments, type Lang } from "./content";

/** Positions are percentages of the portrait, so they stay on the face at every screen size. */
const points = [
  { treatment: "fillers-botox", x: 44, y: 19, label: { en: "Forehead", ar: "الجبين" } },
  { treatment: "hydrafacial", x: 58, y: 50, label: { en: "Cheeks", ar: "الخدود" } },
  { treatment: "rhinoplasty", x: 42, y: 45, label: { en: "Nose", ar: "الأنف" } },
  { treatment: "skin-tightening", x: 50, y: 69, label: { en: "Jawline", ar: "خط الفك" } },
  { treatment: "hair-loss", x: 66, y: 9, label: { en: "Hair", ar: "الشعر" } },
  // The card sits on the right in English and on the left in Arabic, so this point uses the free shoulder.
  { treatment: "body-contouring", x: 15, xArabic: 74, y: 91, label: { en: "Body", ar: "الجسم" } },
];

const treatments = departments.flatMap((d) => d.treatments);

export function FaceExplorer({ lang, onPick }: { lang: Lang; onPick: (id: string) => void }) {
  const t = copy[lang];
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const point = points[active];
  const treatment = treatments.find((item) => item.id === point.treatment)!;

  // Show each point once, then rest on the last one. Any interaction ends the tour.
  useEffect(() => {
    if (!touring || reduceMotion || active === points.length - 1) return;
    const timer = window.setTimeout(() => setActive(active + 1), active === 0 ? 4000 : 2800);
    return () => window.clearTimeout(timer);
  }, [active, touring, reduceMotion]);

  function choose(index: number) {
    setTouring(false);
    setActive(index);
  }

  return (
    <div className="relative" onPointerEnter={() => setTouring(false)} onFocus={() => setTouring(false)}>
      <div className="relative aspect-[760/725] w-full">
        <motion.div
          aria-hidden="true"
          className="absolute top-[4%] left-[2%] aspect-square w-[92%] rounded-full bg-[#f0b8a0]"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <Image
          src="/services/skin-rejuvenation.jpg"
          alt={t.heroAlt}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 130vw"
          className="object-cover object-left mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,#000_16%)]"
        />
        {points.map((item, i) => (
          <motion.button
            key={item.treatment}
            type="button"
            aria-pressed={i === active}
            aria-label={`${item.label[lang]}: ${treatments.find((x) => x.id === item.treatment)!.name[lang]}`}
            onClick={() => choose(i)}
            style={{ left: `${lang === "ar" ? (item.xArabic ?? item.x) : item.x}%`, top: `${item.y}%` }}
            className="group absolute z-10 -mt-[22px] -ml-[22px] grid size-11 cursor-pointer place-items-center rounded-full outline-none"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7 + i * 0.1, type: "spring", stiffness: 260, damping: 18 }}
          >
            {i === active ? <span className="absolute size-9 rounded-full bg-white/60 motion-safe:animate-ping" aria-hidden="true" /> : null}
            <span className={`relative rounded-full border-[3px] border-white shadow-md transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-[#80602b] ${i === active ? "size-7 bg-[#80602b]" : "size-5 bg-[#c4553b] group-hover:size-7"}`} />
          </motion.button>
        ))}
      </div>

      <div className="relative z-20 mt-3 rounded-md bg-white p-5 text-[#1e1b17] shadow-xl xl:absolute xl:end-0 xl:bottom-6 xl:mt-0 xl:w-80">
        <div className="grid min-h-28">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={point.treatment + lang} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <p className="font-medium text-[#a8432b]">{point.label[lang]}</p>
              <p className="text-xl font-semibold">{treatment.name[lang]}</p>
              <p className="mt-1 text-[#4f473e]">{treatment.text[lang]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <a href="#booking" onClick={() => onPick(treatment.id)} className="group mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[#80602b] underline-offset-4 hover:underline">
          {t.bookThis}
          <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </a>
      </div>
    </div>
  );
}
