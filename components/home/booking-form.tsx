"use client";

import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { ar as arLocale, enUS } from "react-day-picker/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { copy, departments, doctors, type DoctorId, type Lang } from "./content";

const ANY = "any";
const FRIDAY = 5;
const field = "h-12 w-full bg-card text-base data-[size=default]:h-12";

export function BookingForm({
  intro,
  lang,
  doctor,
  onDoctorChange,
  treatment,
  onTreatmentChange,
}: {
  intro: ReactNode;
  lang: Lang;
  doctor: DoctorId;
  onDoctorChange: (id: DoctorId) => void;
  treatment: string;
  onTreatmentChange: (id: string) => void;
}) {
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState<Date>();
  const [dateOpen, setDateOpen] = useState(false);
  const [time, setTime] = useState(ANY);
  const [note, setNote] = useState("");
  const [blockedUrl, setBlockedUrl] = useState("");

  const locale = lang === "ar" ? "ar-KW" : "en-GB";
  const dateText = date?.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const chosen = doctors.find((item) => item.id === doctor)!;
  const chosenTreatment = departments.flatMap((d) => d.treatments).find((item) => item.id === treatment);
  const message = [
    t.message,
    `${t.doctor}: ${chosen.name[lang]}`,
    `${t.name}: ${name.trim() || "…"}`,
    `${t.phone}: ${phone.trim() || "…"}`,
    chosenTreatment && `${t.treatment}: ${chosenTreatment.name[lang]}`,
    dateText && `${t.date}: ${dateText}`,
    time !== ANY && `${t.time}: ${t.times[Number(time)]}`,
    note.trim(),
  ].filter(Boolean).join("\n");

  function submit(event: FormEvent) {
    event.preventDefault();
    const url = `https://wa.me/${chosen.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    setBlockedUrl(opened ? "" : url);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        {intro}
        <div className="mt-8 hidden rounded-md bg-[#0f5c3a] p-5 text-white lg:block">
          <p className="text-sm">{t.preview}</p>
          <p className="mt-3 rounded-md rounded-ss-none bg-[#e2f7d8] p-4 break-words whitespace-pre-line text-[#14261c]">{message}</p>
        </div>
      </div>
    <form onSubmit={submit} className="grid content-start gap-5 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">{t.doctor}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {doctors.map((item) => (
            <label
              key={item.id}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-input bg-card p-3 has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="doctor"
                value={item.id}
                checked={doctor === item.id}
                onChange={() => onDoctorChange(item.id)}
                className="sr-only"
              />
              <Image src={item.image} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover object-[60%_8%]" />
              <span className="min-w-0">
                <span className="block font-semibold">{item.name[lang].split(",")[0]}</span>
                <span className="block text-sm text-muted-foreground">{item.role[lang]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="booking-name">{t.name}</Label>
        <Input id="booking-name" required autoComplete="name" pattern=".*\S.*" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-phone">{t.phone}</Label>
        <Input id="booking-phone" required type="tel" autoComplete="tel" dir="ltr" pattern="[+0-9\s\(\)\-]{8,20}" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${field} rtl:text-right`} />
      </div>

      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="booking-treatment">{t.treatment}</Label>
        <Select value={treatment} onValueChange={onTreatmentChange}>
          <SelectTrigger id="booking-treatment" className={field}><SelectValue /></SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value={ANY} className="min-h-10">{t.treatmentAny}</SelectItem>
            {departments.flatMap((d) => d.treatments).map((item) => (
              <SelectItem key={item.id} value={item.id} className="min-h-10">{item.name[lang]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="booking-date">{t.date}</Label>
        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <Button id="booking-date" type="button" variant="outline" className={`${field} justify-between border-input font-normal`}>
              <span className={`truncate ${date ? "" : "text-muted-foreground"}`}>{dateText ?? t.datePick}</span>
              <CalendarDays className="text-muted-foreground" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(value) => {
                setDate(value);
                setDateOpen(false);
              }}
              dir={dir}
              locale={lang === "ar" ? arLocale : enUS}
              formatters={{ formatWeekdayName: (day) => day.toLocaleDateString(locale, { weekday: "narrow" }) }}
              disabled={[{ before: new Date() }, { dayOfWeek: [FRIDAY] }]}
              className="[--cell-size:--spacing(10)]"
            />
          </PopoverContent>
        </Popover>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-time">{t.time}</Label>
        <Select value={time} onValueChange={setTime}>
          <SelectTrigger id="booking-time" className={field}><SelectValue /></SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value={ANY} className="min-h-10">{t.timeAny}</SelectItem>
            {t.times.map((item, i) => <SelectItem key={item} value={String(i)} className="min-h-10">{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="booking-note">{t.note}</Label>
        <Textarea id="booking-note" rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} className="bg-card text-base" />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" className="h-13 w-full text-base">{t.submit}</Button>
        <p role="status" className="mt-3 text-sm">
          {blockedUrl ? <a href={blockedUrl} className="font-medium text-primary underline underline-offset-4">{t.blocked}</a> : null}
        </p>
      </div>
    </form>
    </div>
  );
}
