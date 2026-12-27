"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { departments, type Lang } from "./content";

/** Four pictures side by side (stacked on phones). The open one widens and lists its treatments. */
export function ServicePanels({ lang, onPick }: { lang: Lang; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-1 lg:h-[36rem] lg:flex-row">
      {departments.map((department, i) => {
        const active = i === open;
        return (
          <section
            key={department.id}
            aria-labelledby={`${department.id}-title`}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(i); }}
            className={`relative flex min-w-0 basis-0 flex-col justify-end overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:basis-auto ${active ? "min-h-[34rem] lg:grow-[2.6]" : "min-h-40 lg:grow"}`}
          >
            <Image src={department.image.src} alt={department.image.alt[lang]} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover sepia-[.45] ${active ? "object-top max-lg:max-h-72" : ""}`} />
            <div aria-hidden="true" className={`absolute inset-0 bg-background transition-opacity duration-700 ${active ? "opacity-20" : "opacity-50"}`} />
            <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent ${active ? "h-full from-50% via-background/85 via-65% lg:bg-linear-to-r lg:from-background/95 lg:from-20% lg:via-background/80 lg:via-65% rtl:lg:bg-linear-to-l" : "h-4/5 from-15%"}`} />
            <div className="relative p-5 md:px-12 lg:p-7">
              <h3 id={`${department.id}-title`} className="max-w-[20rem] text-3xl xl:text-4xl">
                <button type="button" aria-expanded={active} onClick={() => setOpen(i)} className="min-h-11 cursor-pointer text-start outline-none after:absolute after:inset-0 focus-visible:underline">
                  {department.name[lang]}
                </button>
              </h3>
              {active ? (
                <ul className="relative mt-3 animate-in divide-y divide-white/20 duration-700 fade-in slide-in-from-bottom-4 lg:w-[25rem]">
                  {department.treatments.map((item) => (
                    <li key={item.id}>
                      <a href="#booking" onClick={() => onPick(item.id)} className="group flex items-center justify-between gap-4 py-3">
                        <span>
                          <span className="block text-lg font-semibold group-hover:text-primary">{item.name[lang]}</span>
                          <span className="block text-[#e2d3bb]">{item.text[lang]}</span>
                        </span>
                        <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-primary transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}
