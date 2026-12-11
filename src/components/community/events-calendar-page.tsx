"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  CalendarPlus,
  Clock,
  Mail,
  MapPin,
  Lightbulb,
  Phone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/* ---------- types ---------- */

type Category = "talk" | "gathering" | "milestone";

type CampusEvent = {
  id: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  endDate?: string; // "YYYY-MM-DD" for multi-day programmes
  time?: string; // "HH:MM" (24h). Leave out for all-day.
  location?: string;
  category: Category;
  description?: string;
};

/* ---------- data ---------- */

/**
 * ADD YOUR REAL PROGRAMMES HERE. Example (remove the comment markers):
 *
 * {
 *   id: "guest-lecture-2026-12-15",
 *   title: "Guest Lecture",
 *   date: "2026-12-15",
 *   time: "10:00",
 *   location: "Pioneer International Campus, Kandy",
 *   category: "talk",
 *   description: "Short description of the programme.",
 * },
 */
const events: CampusEvent[] = [];

const CATEGORY: Record<Category, { label: string; badge: string }> = {
  talk: { label: "Talks & Workshops", badge: "bg-primary/10 text-pioneer-brand" },
  gathering: { label: "Student & Staff Gatherings", badge: "bg-success/15 text-green-text" },
  milestone: { label: "Annual Milestones", badge: "bg-pioneer-to/10 text-pioneer-to" },
};

const eventTypes = [
  { title: "Campus Gatherings", description: "Events that bring students, staff, and the wider community together.", Icon: Users },
  { title: "Learning & Inspiration", description: "Talks, workshops, and experiences that spark ideas and growth.", Icon: Lightbulb },
  { title: "Moments to Remember", description: "Celebrations and milestones that make campus life meaningful.", Icon: CalendarDays },
  { title: "On Campus in Kandy", description: "Join experiences hosted at Pioneer International Campus.", Icon: MapPin },
];

const rhythm = [
  { title: "Talks & Workshops", description: "Weekly academic and industry sessions" },
  { title: "Student & Staff Gatherings", description: "Community meetups across every faculty" },
  { title: "Annual Milestones", description: "Celebrations hosted on campus in Kandy" },
];

// Pages that already exist on the site
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Pioneer Community", description: "Find your community across every faculty.", href: "/community", Icon: Users },
  { title: "Visit Campus", description: "Step inside Pioneer and experience the campus.", href: "/admissions/visit-campus", Icon: MapPin },
];

// Same details as the site header
const CONTACT_EMAIL = "info@pioneereducations.com";
const CONTACT_PHONE_DISPLAY = "+94 77 778 4784";
const CONTACT_PHONE_HREF = "tel:+94777784784";

/* ---------- date helpers ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const endKey = (e: CampusEvent) => e.endDate ?? e.date;
const occursOn = (e: CampusEvent, key: string) => key >= e.date && key <= endKey(e);

function datesOf(e: CampusEvent): Date[] {
  const out: Date[] = [];
  const cur = fromKey(e.date);
  const last = fromKey(endKey(e));
  for (let i = 0; i < 366 && cur <= last; i++) {
    out.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}

const byStart = (a: CampusEvent, b: CampusEvent) =>
  `${a.date} ${a.time ?? "00:00"}`.localeCompare(`${b.date} ${b.time ?? "00:00"}`);

function formatTime(time?: string) {
  if (!time) return "All day";
  const [h, m] = time.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true });
}

/* ---------- add to calendar (.ics) ---------- */

const icsEscape = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
const icsDate = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const icsDateTime = (d: Date) => `${icsDate(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

function downloadICS(e: CampusEvent) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pioneer International//Events//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@pioneereducations.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
  ];

  if (e.time) {
    const [h, m] = e.time.split(":").map(Number);
    const start = fromKey(e.date);
    start.setHours(h, m);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    lines.push(`DTSTART:${icsDateTime(start)}`, `DTEND:${icsDateTime(end)}`);
  } else {
    const end = fromKey(endKey(e));
    end.setDate(end.getDate() + 1);
    lines.push(`DTSTART;VALUE=DATE:${icsDate(fromKey(e.date))}`, `DTEND;VALUE=DATE:${icsDate(end)}`);
  }

  lines.push(`SUMMARY:${icsEscape(e.title)}`);
  if (e.location) lines.push(`LOCATION:${icsEscape(e.location)}`);
  if (e.description) lines.push(`DESCRIPTION:${icsEscape(e.description)}`);
  lines.push("END:VEVENT", "END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- small components ---------- */

function EventCard({ event }: { event: CampusEvent }) {
  const start = fromKey(event.date);
  const cat = CATEGORY[event.category];

  return (
    <li>
      <Card className="gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm">
        <CardContent className="flex gap-4 p-4">
          <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-pioneer-to text-white" aria-hidden="true">
            <span className="text-lg font-bold leading-none">{start.getDate()}</span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider">
              {start.toLocaleDateString("en-GB", { month: "short" })}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <Badge variant="secondary" className={cn("mb-1.5", cat.badge)}>{cat.label}</Badge>
            <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{event.title}</h3>
            <p className="m-0 mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-pioneer-text">
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5" />
                {formatTime(event.time)}
              </span>
              {event.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {event.location}
                </span>
              )}
            </p>
            {event.description && (
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{event.description}</p>
            )}
            <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => downloadICS(event)}>
              <CalendarPlus aria-hidden="true" />
              Add to calendar
            </Button>
          </div>
        </CardContent>
      </Card>
    </li>
  );
}

function ContactButtons({ subject }: { subject: string }) {
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <a
        href={CONTACT_PHONE_HREF}
        className={cn(buttonVariants({ size: "sm" }), "bg-pioneer-to text-white no-underline hover:bg-pioneer-accent")}
      >
        <Phone aria-hidden="true" />
        {CONTACT_PHONE_DISPLAY}
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "no-underline")}
      >
        <Mail aria-hidden="true" />
        Email the team
      </a>
    </div>
  );
}

/* ---------- page ---------- */

export default function EventsCalendarPage() {
  const [today, setToday] = useState<Date | undefined>(undefined);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [month, setMonth] = useState<Date | undefined>(undefined);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- initialize calendar to the user's current date on mount
  useEffect(() => { const now = new Date(); setToday(now); setDate(now); setMonth(now); }, []);
  const [category, setCategory] = useState<"all" | Category>("all");

  const filtered = useMemo(
    () => events.filter((e) => category === "all" || e.category === category),
    [category]
  );
  const eventDates = useMemo(() => filtered.flatMap(datesOf), [filtered]);

  const selectedKey = date ? toKey(date) : null;
  const selectedLabel = date
    ? date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : null;
  const isToday = date && today ? toKey(date) === toKey(today) : false;

  const dayEvents = useMemo(
    () => (selectedKey ? filtered.filter((e) => occursOn(e, selectedKey)).sort(byStart) : []),
    [filtered, selectedKey]
  );

  const upcoming = useMemo(() => {
    if (!today) return [];
    const key = toKey(today);
    return filtered.filter((e) => endKey(e) >= key).sort(byStart).slice(0, 5);
  }, [filtered, today]);

  return (
    <main>
      {/* Hero */}
      <section
        className="border-b-[3px] border-primary/80 bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="events-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Community
            </p>
            <h1
              id="events-heading"
              className="m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Events Calendar
            </h1>
            <p className="mb-0 mt-5 max-w-lg text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Discover inspiring events, meaningful connections, and experiences that bring the Pioneer community together.
            </p>

            <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
              <li>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pioneer-border bg-card px-3 py-1.5 text-xs font-medium text-pioneer-heading shadow-sm">
                  <CalendarDays aria-hidden="true" className="size-3.5 text-pioneer-brand" />
                  1,200+ Annual Events
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pioneer-border bg-card px-3 py-1.5 text-xs font-medium text-pioneer-heading shadow-sm">
                  <MapPin aria-hidden="true" className="size-3.5 text-green-text" />
                  Kandy Campus
                </span>
              </li>
            </ul>
          </div>

          <Card className="gap-0 overflow-hidden rounded-2xl border-pioneer-border py-0 shadow-md">
            <div className="flex items-center justify-between bg-pioneer-to px-5 py-3 text-white">
              <p className="m-0 text-sm font-semibold">Campus Event Rhythm</p>
              <CalendarDays aria-hidden="true" className="size-4" />
            </div>
            <CardContent className="p-0">
              <ul className="m-0 list-none p-0">
                {rhythm.map((item, i) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 border-t border-pioneer-border px-5 py-3.5 first:border-t-0"
                  >
                    <span
                      className={cn("mt-1.5 size-2 shrink-0 rounded-full", i % 2 === 0 ? "bg-primary" : "bg-success")}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="m-0 text-sm font-semibold text-pioneer-heading">{item.title}</p>
                      <p className="m-0 mt-0.5 text-xs text-pioneer-text">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Event types */}
      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-label="Types of events">
        <ul className="mx-auto m-0 grid max-w-6xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
          {eventTypes.map(({ title, description, Icon }, i) => (
            <li key={title}>
              <Card className="h-full gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <CardContent className="flex items-start gap-4 p-6">
                  <span
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white",
                      i % 2 === 0 ? "bg-pioneer-to" : "bg-success"
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="m-0 text-xl font-bold leading-snug text-pioneer-heading">{title}</h2>
                    <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* Schedule: calendar + selected day */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="events-plan-heading">
        <div className="mx-auto max-w-6xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">Plan Your Month</Badge>
          <h2
            id="events-plan-heading"
            className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            What’s on campus
          </h2>
          <p className="mb-0 mt-3 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty">
            Pick a day to see the programmes happening at Pioneer International Campus.
          </p>

          {/* Category filters (shown once programmes exist) */}
          {events.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter programmes by type">
              {(["all", "talk", "gathering", "milestone"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none",
                    category === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-pioneer-border bg-card text-pioneer-text hover:border-primary hover:text-pioneer-brand"
                  )}
                >
                  {c === "all" ? "All programmes" : CATEGORY[c].label}
                </button>
              ))}
            </div>
          )}

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
            {/* Calendar */}
            <div className="mx-auto w-fit">
              <div className="rounded-2xl border border-pioneer-border bg-card p-3 shadow-lg">
                <Suspense>
                  <Calendar
                    mode="single"
                    today={today}
                    selected={date}
                    onSelect={(d) => d && setDate(d)}
                    month={month}
                    onMonthChange={setMonth}
                    modifiers={{ hasEvent: eventDates }}
                    modifiersClassNames={{
                      hasEvent:
                        "relative after:absolute after:bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-success",
                    }}
                  />
                </Suspense>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <span className="inline-flex items-center gap-2 text-xs text-pioneer-text">
                  <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                  Programme scheduled
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const now = new Date();
                    setDate(now);
                    setMonth(now);
                  }}
                >
                  <CalendarCheck2 aria-hidden="true" />
                  Today
                </Button>
              </div>
            </div>

            {/* Selected day */}
            <div aria-live="polite">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-green-text">
                {isToday ? "Today" : "Selected date"}
              </p>
              <h3 className="mb-0 mt-1 text-2xl font-bold text-pioneer-heading">
                {selectedLabel ?? "Select a date"}
              </h3>

              {selectedKey && dayEvents.length > 0 ? (
                <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
                  {dayEvents.map((e) => (
                    <EventCard key={e.id} event={e} />
                  ))}
                </ul>
              ) : (
                selectedKey && (
                  <Card className="mt-5 gap-0 rounded-2xl border-dashed border-pioneer-border bg-muted py-0 shadow-none">
                    <CardContent className="p-6">
                      <p className="m-0 text-base font-semibold text-pioneer-heading">
                        {isToday ? "No programmes scheduled for today" : "No programmes scheduled for this date"}
                      </p>
                      <p className="mb-0 mt-1.5 max-w-md text-sm leading-relaxed text-pioneer-text text-pretty">
                        Nothing has been added for this day yet. Get in touch with our team to ask what’s happening on campus.
                      </p>
                      <ContactButtons subject={`Events on ${selectedLabel}`} />
                    </CardContent>
                  </Card>
                )
              )}

              {/* Upcoming */}
              <div className="mt-10">
                <h3 className="m-0 text-xl font-bold text-pioneer-heading">Upcoming programmes</h3>
                {upcoming.length > 0 ? (
                  <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
                    {upcoming.map((e) => (
                      <EventCard key={e.id} event={e} />
                    ))}
                  </ul>
                ) : (
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                    No upcoming programmes have been added yet. Check back soon, or contact our team.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="events-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="events-related-heading" className="m-0 text-2xl font-bold text-pioneer-heading sm:text-3xl">
            Keep exploring
          </h2>
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {related.map(({ title, description, href, Icon }, i) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-pioneer-border bg-card p-4 no-underline shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <span
                    className={cn(
                      "inline-flex size-10 shrink-0 items-center justify-center rounded-lg",
                      i % 2 === 0 ? "bg-primary/10 text-pioneer-brand" : "bg-success/10 text-green-text"
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-pioneer-heading">{title}</span>
                    <span className="mt-0.5 block text-xs text-pioneer-text">{description}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-pioneer-text transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
