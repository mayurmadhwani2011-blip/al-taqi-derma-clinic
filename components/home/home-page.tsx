"use client";

import Image from "next/image";
import { motion, MotionConfig, useInView, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Check, Instagram, Mail, MapPin, Menu, MessageCircle, Moon, Phone, Sun } from "lucide-react";
import { Direction } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BookingForm } from "./booking-form";
import { clinic, copy, departments, doctors, faqs, type DoctorId, type Lang, type Treatment } from "./content";
import { FaceExplorer } from "./face-explorer";
import { OpenStatus } from "./open-status";
import { Reveal } from "./reveal";
import { VisitSteps } from "./visit-steps";

const wrap = "mx-auto w-full max-w-7xl px-5 md:px-8";
const heading = "text-4xl leading-[1.08] text-balance md:text-5xl";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.name.en,
    medicalSpecialty: ["Dermatology", "PlasticSurgery"],
    telephone: "+96522641061",
    email: clinic.email,
    availableLanguage: ["English", "Arabic"],
    address: { "@type": "PostalAddress", streetAddress: clinic.address.en, addressCountry: "KW" },
    geo: { "@type": "GeoCoordinates", latitude: 29.3245213, longitude: 48.0118032 },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.en.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

function TreatmentList({ items, lang, onPick }: { items: Treatment[]; lang: Lang; onPick: (id: string) => void }) {
  return (
    <ul className="divide-y divide-current/15">
      {items.map((item) => (
        <li key={item.id}>
          <a href="#booking" onClick={() => onPick(item.id)} className="group flex items-center justify-between gap-4 py-4">
            <span>
              <span className="block text-lg font-semibold underline-offset-4 group-hover:underline">{item.name[lang]}</span>
              <span className="block opacity-80">{item.text[lang]}</span>
            </span>
            <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [doctor, setDoctor] = useState<DoctorId>("nourah");
  const [treatment, setTreatment] = useState("any");
  const menuTarget = useRef<string | null>(null);
  const bookingRef = useRef<HTMLElement>(null);
  const bookingInView = useInView(bookingRef, { margin: "0px 0px -80px 0px" });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.24 });
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [skin, faceBody, surgery, hair] = departments;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    root.setAttribute("data-theme", theme);
  }, [lang, dir, theme]);

  function pickTreatment(id: string) {
    setTreatment(id);
    if (surgery.treatments.some((item) => item.id === id)) setDoctor("majed");
    if (skin.treatments.some((item) => item.id === id)) setDoctor("nourah");
  }

  // Closing the phone menu interrupts the link's own jump, so scroll once it has closed.
  function scrollToMenuTarget(event: Event) {
    const id = menuTarget.current;
    if (!id) return;
    event.preventDefault();
    menuTarget.current = null;
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
  }

  const nav = Object.entries(t.nav);
  const languageButton = (
    <Button variant="ghost" className="h-11 px-3" lang={lang === "en" ? "ar" : "en"} onClick={() => setLang(lang === "en" ? "ar" : "en")}>
      {t.language}
    </Button>
  );

  return (
    <Direction.Provider dir={dir}>
      <MotionConfig reducedMotion="user">
        <div className="home-v2 overflow-x-clip bg-background">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
          <a href="#main" className="skip-link">{t.skip}</a>

          <header className="sticky top-0 z-40 border-b border-border bg-background">
            <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-[#c4553b] rtl:origin-right" />
            <div className={`${wrap} flex h-18 items-center justify-between gap-4`}>
              <a href="#top" className="flex min-w-0 items-center gap-3 font-semibold">
                <Image src="/logo-mark.svg" alt="" width={40} height={40} className="shrink-0 rounded-md" priority />
                <span className="truncate">{clinic.name[lang]}</span>
              </a>
              <nav className="hidden items-center gap-8 lg:flex">
                {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="py-3 underline-offset-8 hover:underline">{label}</a>)}
              </nav>
              <div className="flex items-center gap-1">
                <div className="hidden items-center gap-1 sm:flex">
                  {languageButton}
                  <Button variant="ghost" size="icon" className="size-11" aria-label={t.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                    {theme === "light" ? <Moon /> : <Sun />}
                  </Button>
                </div>
                <Button asChild className="h-11 px-5">
                  <a href="#booking"><span className="md:hidden">{t.bookShort}</span><span className="hidden md:inline">{t.book}</span></a>
                </Button>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={t.menu}><Menu className="size-6" /></Button>
                  </SheetTrigger>
                  <SheetContent side={lang === "ar" ? "left" : "right"} aria-describedby={undefined} className={lang === "ar" ? "start-auto end-0" : ""} onCloseAutoFocus={scrollToMenuTarget}>
                    <SheetHeader><SheetTitle className="text-2xl">{t.menu}</SheetTitle></SheetHeader>
                    <nav className="grid px-4 text-xl">
                      {nav.map(([id, label]) => (
                        <SheetClose key={id} asChild><a href={`#${id}`} onClick={() => { menuTarget.current = id; }} className="border-b border-border py-4">{label}</a></SheetClose>
                      ))}
                    </nav>
                    <div className="flex items-center gap-1 px-1">
                      {languageButton}
                      <Button variant="ghost" size="icon" className="size-11" aria-label={t.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                        {theme === "light" ? <Moon /> : <Sun />}
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </header>

          <main id="main">
            {/* The portrait has a white background, so this band keeps its light ground in dark mode too. */}
            <section id="top" className="relative bg-[#f8dccf] text-[#1e1b17]">
              <div className={`${wrap} grid items-center gap-4 lg:grid-cols-[5fr_7fr]`}>
                <div className="pt-12 pb-4 lg:py-16">
                  <OpenStatus lang={lang} />
                  <h1 key={lang} aria-label={t.title} className="mt-4 text-5xl leading-[1.02] md:text-6xl xl:text-7xl">
                    {t.title.split(" ").map((word, i) => (
                      <motion.span key={i} aria-hidden="true" className="inline-block whitespace-pre" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                        {word}{" "}
                      </motion.span>
                    ))}
                  </h1>
                  <p className="mt-6 max-w-md text-lg text-[#4f3f37]">{t.intro}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild className="h-13 bg-[#80602b] px-7 text-base text-[#fffaf0] transition-transform hover:-translate-y-0.5 hover:bg-[#6d5123]"><a href="#booking">{t.book}</a></Button>
                    <Button asChild variant="link" className="h-13 px-4 text-base text-[#1e1b17] underline"><a href="#services">{t.seeServices}</a></Button>
                  </div>
                  <p className="mt-6 max-w-md font-medium text-[#a8432b]">{t.explore}</p>
                </div>
                <div className="pb-8 xl:pb-0"><FaceExplorer lang={lang} onPick={pickTreatment} /></div>
              </div>
            </section>

            {/* The strip moves left in both languages, so its track stays left-to-right. */}
            <div dir="ltr" className="bg-[#80602b] text-[#fffaf0]">
              <Marquee pauseOnHover className="py-4 [--duration:45s] [--gap:2.5rem]">
                {departments.flatMap((d) => d.treatments).map((item) => (
                  <span key={item.id} dir={dir} className="flex items-center gap-10 text-xl font-medium whitespace-nowrap">
                    {item.name[lang]}<span aria-hidden="true" className="size-2 rounded-full bg-[#f0b8a0]" />
                  </span>
                ))}
              </Marquee>
            </div>

            <section id="services" className={`${wrap} py-16 md:py-24`}>
              <h2 className={`${heading} max-w-2xl`}>{t.servicesTitle}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{t.servicesIntro}</p>

              {[skin, faceBody].map((department, i) => (
                <div key={department.id} id={department.id} className="mt-12 grid scroll-mt-8 items-center gap-8 md:mt-16 md:grid-cols-2 md:gap-14">
                  <Reveal from={(i === 0) === (dir === "ltr") ? "start" : "end"} className={i ? "md:order-2" : ""}>
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                      <Image src={department.image!.src} alt={department.image!.alt[lang]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <h3 className="mb-3 text-3xl">{department.name[lang]}</h3>
                    <TreatmentList items={department.treatments} lang={lang} onPick={pickTreatment} />
                  </Reveal>
                </div>
              ))}

              <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
                <div id="surgery" className="scroll-mt-8"><Reveal className="flex h-full flex-col justify-between gap-10 rounded-md bg-[#a8432b] p-6 text-[#fffaf0] md:p-10">
                  <h3 className="text-3xl">{surgery.name[lang]}</h3>
                  <TreatmentList items={surgery.treatments} lang={lang} onPick={pickTreatment} />
                </Reveal></div>
                <div id="hair" className="scroll-mt-8"><Reveal delay={0.12} className="group flex h-full flex-col overflow-hidden rounded-md bg-card">
                  <div className="relative min-h-56 flex-1 overflow-hidden">
                    <Image src={hair.image!.src} alt={hair.image!.alt[lang]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="px-6 pt-6 pb-2 md:px-10">
                    <h3 className="text-3xl">{hair.name[lang]}</h3>
                    <TreatmentList items={hair.treatments} lang={lang} onPick={pickTreatment} />
                  </div>
                </Reveal></div>
              </div>
            </section>

            <section id="doctors" className="bg-[#1a1714] py-16 text-[#f8f4ef] md:py-24">
              <div className={wrap}>
                <h2 className={`${heading} max-w-2xl`}>{t.doctorsTitle}</h2>
                <div className="mt-10 grid max-w-5xl gap-12 sm:grid-cols-2 sm:gap-6 md:gap-8">
                  {doctors.map((item, i) => (
                    <Reveal key={item.id} delay={i * 0.12} className="group flex flex-col">
                      {/* Cropped to the face: the emblem in the lower half of both photos would draw the eye first. */}
                      <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                        <div className="absolute inset-0 origin-[55%_0%] scale-[1.2]">
                          <Image src={item.image} alt={item.name[lang]} fill sizes="(min-width: 640px) 60vw, 120vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-103" />
                        </div>
                      </div>
                      <h3 className="mt-5 text-2xl md:text-3xl">{item.name[lang]}</h3>
                      <p className="mt-1 text-[#dfc490]">{item.role[lang]}</p>
                      <p className="mt-4 max-w-prose text-[#d9d0c5]">{item.bio[lang]}</p>
                      <ul className="mt-4 mb-6 grid gap-2">
                        {item.points[lang].map((point) => (
                          <li key={point} className="flex items-center gap-2"><Check size={18} aria-hidden="true" className="shrink-0 text-[#dfc490]" />{point}</li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center gap-3">
                        <Button asChild className="h-12 bg-[#dfc490] px-6 text-base text-[#1b1408] hover:bg-[#ecd6a9]">
                          <a href="#booking" onClick={() => setDoctor(item.id)}>{t.bookWith[item.id]}</a>
                        </Button>
                        <a href={`https://instagram.com/${item.instagram}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 px-2 underline-offset-4 hover:underline">
                          <Instagram size={18} aria-hidden="true" /><span dir="ltr">@{item.instagram}</span>
                        </a>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section id="about" className="bg-[#f8dccf] py-16 text-[#1e1b17] md:py-24">
              <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-14`}>
                <Reveal>
                  <h2 className={heading}>{t.aboutTitle}</h2>
                  <p className="mt-6 max-w-prose text-lg text-[#4f3f37]">{t.aboutText}</p>
                  <Button asChild className="mt-8 h-13 bg-[#80602b] px-7 text-base text-[#fffaf0] hover:bg-[#6d5123]"><a href="#booking">{t.book}</a></Button>
                </Reveal>
                <div>
                  <h3 className="text-3xl">{t.stepsTitle}</h3>
                  <VisitSteps steps={t.steps} />
                </div>
              </div>
            </section>

            <section id="booking" ref={bookingRef} className="bg-secondary py-16 md:py-24">
              <div className={wrap}>
                <BookingForm
                  lang={lang}
                  doctor={doctor}
                  onDoctorChange={setDoctor}
                  treatment={treatment}
                  onTreatmentChange={setTreatment}
                  intro={
                    <>
                      <h2 className={heading}>{t.bookingTitle}</h2>
                      <p className="mt-4 max-w-md text-lg text-muted-foreground">{t.bookingIntro}</p>
                      <a href={clinic.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-3 text-xl font-semibold underline-offset-4 hover:underline">
                        <Phone size={20} aria-hidden="true" />{t.call} <span dir="ltr">{clinic.phone}</span>
                      </a>
                    </>
                  }
                />
              </div>
            </section>

            <section className={`${wrap} grid gap-6 py-16 md:py-24 lg:grid-cols-[2fr_3fr] lg:gap-16`}>
              <h2 className={heading}>{t.faqTitle}</h2>
              <Accordion type="single" collapsible key={lang}>
                {faqs[lang].map((item, i) => (
                  <AccordionItem key={item.q} value={String(i)}>
                    <AccordionTrigger className="py-5 text-lg [&>svg]:size-5">{item.q}</AccordionTrigger>
                    <AccordionContent className="max-w-prose text-base text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </main>

          <footer id="contact" className="bg-[#1a1714] text-[#f8f4ef]">
            <div className={`${wrap} grid gap-10 py-16 md:grid-cols-2 md:gap-14`}>
              <div>
                <h2 className={heading}>{t.contactTitle}</h2>
                <ul className="mt-6 grid gap-1 text-lg">
                  <li className="flex min-h-11 items-center gap-3"><MapPin size={20} aria-hidden="true" className="shrink-0 text-[#dfc490]" />{clinic.address[lang]}</li>
                  <li><a href={clinic.phoneHref} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"><Phone size={20} aria-hidden="true" className="text-[#dfc490]" /><span dir="ltr">{clinic.phone}</span></a></li>
                  <li><a href={`mailto:${clinic.email}`} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"><Mail size={20} aria-hidden="true" className="shrink-0 text-[#dfc490]" /><span dir="ltr" className="break-all">{clinic.email}</span></a></li>
                </ul>
                <h3 className="mt-6 text-2xl">{t.hoursTitle}</h3>
                <p className="mt-2">{t.hours}</p>
                <p className="text-[#d9d0c5]">{t.closed}</p>
                <OpenStatus lang={lang} className="mt-2" />
                <Button asChild className="mt-6 h-12 bg-[#dfc490] px-6 text-base text-[#1b1408] hover:bg-[#ecd6a9]">
                  <a href={clinic.directions} target="_blank" rel="noreferrer">{t.directions}</a>
                </Button>
              </div>
              <iframe title={t.map} src={clinic.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-md border-0 md:h-full md:min-h-96" />
            </div>
            <div className={`${wrap} border-t border-white/15 py-6 pe-24 text-sm text-[#d9d0c5]`}>
              © {new Date().getFullYear()} {clinic.name[lang]}. {t.rights}
            </div>
          </footer>

          {/* Out of the way while the booking form is on screen; the form opens WhatsApp itself. */}
          {bookingInView ? null : (
            <Popover>
              <PopoverTrigger asChild>
                <button type="button" aria-label={t.whatsapp} className="fixed end-4 bottom-4 z-30 grid animate-in fade-in size-14 cursor-pointer place-items-center rounded-full bg-[#0b7a43] text-white shadow-lg outline-none hover:bg-[#096538] focus-visible:ring-4 focus-visible:ring-ring md:end-6 md:bottom-6">
                  <MessageCircle size={26} />
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" side="top" className="w-72 p-2">
                <p className="px-3 py-2 text-sm text-muted-foreground">{t.whatsappTitle}</p>
                {doctors.map((item) => (
                  <a key={item.id} href={`https://wa.me/${item.whatsapp}`} target="_blank" rel="noreferrer" className="block rounded-md px-3 py-3 hover:bg-accent">
                    <span className="block font-semibold">{item.name[lang].split(",")[0]}</span>
                    <span className="block text-sm text-muted-foreground">{item.role[lang]}</span>
                  </a>
                ))}
              </PopoverContent>
            </Popover>
          )}
        </div>
      </MotionConfig>
    </Direction.Provider>
  );
}
