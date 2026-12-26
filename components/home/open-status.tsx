"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "./content";

const OPENS = 9;
const CLOSES = 21;
const THURSDAY = 4;
const FRIDAY = 5;

const text = {
  en: {
    open: "Open now until 9:00 PM",
    today: "Closed now, opens today at 9:00 AM",
    tomorrow: "Closed now, opens tomorrow at 9:00 AM",
    saturday: "Closed now, opens Saturday at 9:00 AM",
  },
  ar: {
    open: "مفتوح الآن حتى 9:00 مساء",
    today: "مغلق الآن، يفتح اليوم 9:00 صباحا",
    tomorrow: "مغلق الآن، يفتح غدا 9:00 صباحا",
    saturday: "مغلق الآن، يفتح السبت 9:00 صباحا",
  },
};

type State = keyof (typeof text)["en"];

/** Kuwait is UTC+3 all year, so the visitor's own time zone does not matter. */
export function clinicState(now: number): State {
  const kuwait = new Date(now + 3 * 60 * 60 * 1000);
  const day = kuwait.getUTCDay();
  const hour = kuwait.getUTCHours();
  if (day === FRIDAY) return "tomorrow";
  if (hour < OPENS) return "today";
  if (hour < CLOSES) return "open";
  return day === THURSDAY ? "saturday" : "tomorrow";
}

const subscribe = (update: () => void) => {
  const timer = window.setInterval(update, 30_000);
  return () => window.clearInterval(timer);
};

export function OpenStatus({ lang, className = "" }: { lang: Lang; className?: string }) {
  const state = useSyncExternalStore(subscribe, () => clinicState(Date.now()), () => null);
  return (
    <p className={`flex min-h-6 items-center gap-2 font-medium ${className}`}>
      {state ? (
        <>
          <span aria-hidden="true" className={`size-2.5 rounded-full ${state === "open" ? "bg-[#1f9d57]" : "bg-[#c4553b]"}`} />
          {text[lang][state]}
        </>
      ) : null}
    </p>
  );
}
