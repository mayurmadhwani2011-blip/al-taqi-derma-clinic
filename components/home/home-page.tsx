"use client";

import Image from "next/image";
import { motion, MotionConfig, useInView, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Check, Instagram, Mail, MapPin, Menu, MessageCircle, Phone } from "lucide-react";
import { Direction } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BookingForm } from "./booking-form";
import { clinic, copy, departments, doctors, faqs, type DoctorId, type Lang } from "./content";
import { Hero } from "./hero";
import { OpenStatus } from "./open-status";
import { Reveal } from "./reveal";
import { ServicePanels } from "./service-panels";
import { VisitSteps } from "./visit-steps";

const wrap = "mx-auto w-full max-w-[90rem] px-5 md:px-12";
const heading = "text-5xl leading-[1.04] text-balance md:text-6xl";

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

export function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [scrolled, setScrolled] = useState(false);
  const [doctor, setDoctor] = useState<DoctorId>("nourah");
  const [treatment, setTreatment] = useState("any");
  const menuTarget = useRef<string | null>(null);
  const bookingRef = useRef<HTMLElement>(null);
  const bookingInView = useInView(bookingRef, { margin: "0px 0px -80px 0px" });
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.24 });
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [skin, , surgery] = departments;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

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

          <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled ? "border-border bg-background" : "border-transparent"}`}>
            <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary rtl:origin-right" />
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
                </div>
                <Button asChild className="h-11 rounded-none px-5">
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
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </header>

          <main id="main">
            <Hero lang={lang} />

            <section id="services" className="pt-14 md:pt-20">
              <Reveal className={`${wrap} pb-10 md:flex md:items-end md:justify-between md:gap-10`}>
                <h2 className={`${heading} max-w-2xl`}>{t.servicesTitle}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{t.servicesIntro}</p>
              </Reveal>
              <ServicePanels lang={lang} onPick={pickTreatment} />
            </section>

            <section id="doctors" className="py-20 md:py-28">
              <div className={`${wrap} grid gap-12 sm:grid-cols-2 sm:gap-6 md:gap-10 lg:grid-cols-3`}>
                <Reveal className="sm:col-span-2 lg:col-span-1"><h2 className={heading}>{t.doctorsTitle}</h2></Reveal>
                  {doctors.map((item, i) => (
                    <Reveal key={item.id} delay={i * 0.15} className="group flex flex-col">
                      <div className="relative aspect-[9/10] overflow-hidden">
                        <Image src={item.image} alt={item.name[lang]} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
                      </div>
                      <h3 className="mt-5 text-3xl">{item.name[lang]}</h3>
                      <p className="mt-1 text-primary">{item.role[lang]}</p>
                      <p className="mt-4 max-w-prose text-muted-foreground">{item.bio[lang]}</p>
                      <ul className="mt-4 mb-6 grid gap-2">
                        {item.points[lang].map((point) => (
                          <li key={point} className="flex items-center gap-2"><Check size={18} aria-hidden="true" className="shrink-0 text-primary" />{point}</li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center gap-3">
                        <Button asChild className="h-12 rounded-none px-6 text-base">
                          <a href="#booking" onClick={() => setDoctor(item.id)}>{t.bookWith[item.id]}</a>
                        </Button>
                        <a href={`https://instagram.com/${item.instagram}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 px-2 underline-offset-4 hover:underline">
                          <Instagram size={18} aria-hidden="true" /><span dir="ltr">@{item.instagram}</span>
                        </a>
                      </div>
                    </Reveal>
                  ))}
              </div>
            </section>

            <section id="about" className="border-t border-border py-20 md:py-28">
              <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-14`}>
                <Reveal>
                  <h2 className={heading}>{t.aboutTitle}</h2>
                  <p className="mt-6 max-w-prose text-lg text-muted-foreground">{t.aboutText}</p>
                  <Button asChild className="mt-8 h-14 rounded-none px-8 text-base"><a href="#booking">{t.book}</a></Button>
                </Reveal>
                <div>
                  <h3 className="text-3xl">{t.stepsTitle}</h3>
                  <VisitSteps steps={t.steps} />
                </div>
              </div>
            </section>

            <section id="booking" ref={bookingRef} className="bg-[#1d1710] py-16 md:py-24">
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

          <footer id="contact" className="border-t border-border">
            <div className={`${wrap} grid gap-10 py-16 md:grid-cols-2 md:gap-14`}>
              <div>
                <h2 className={heading}>{t.contactTitle}</h2>
                <ul className="mt-6 grid gap-1 text-lg">
                  <li className="flex min-h-11 items-center gap-3"><MapPin size={20} aria-hidden="true" className="shrink-0 text-primary" />{clinic.address[lang]}</li>
                  <li><a href={clinic.phoneHref} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"><Phone size={20} aria-hidden="true" className="text-primary" /><span dir="ltr">{clinic.phone}</span></a></li>
                  <li><a href={`mailto:${clinic.email}`} className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline"><Mail size={20} aria-hidden="true" className="shrink-0 text-primary" /><span dir="ltr" className="break-all">{clinic.email}</span></a></li>
                </ul>
                <h3 className="mt-6 text-2xl">{t.hoursTitle}</h3>
                <p className="mt-2">{t.hours}</p>
                <p className="text-muted-foreground">{t.closed}</p>
                <OpenStatus lang={lang} className="mt-2" />
                <Button asChild className="mt-6 h-12 rounded-none px-6 text-base">
                  <a href={clinic.directions} target="_blank" rel="noreferrer">{t.directions}</a>
                </Button>
              </div>
              <iframe title={t.map} src={clinic.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-md border-0 md:h-full md:min-h-96" />
            </div>
            <div className={`${wrap} border-t border-border py-6 pe-24 text-sm text-muted-foreground`}>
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
