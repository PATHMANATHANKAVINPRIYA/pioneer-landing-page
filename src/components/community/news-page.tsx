"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Clock,
  MapPin,
  Newspaper,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CATEGORY,
  byStart,
  downloadICS,
  endKey,
  events,
  formatTime,
  fromKey,
  toKey,
  type CampusEvent,
} from "@/lib/events";

/* ---------- data ---------- */

const NEWSROOM = "Pioneer Newsroom · Kandy";
// Change to the real route of your Events Calendar page if it differs.
const EVENTS_HREF = "/community/events-calendar";

const stories: Array<{ id: string; title: string; description: string; Icon: LucideIcon }> = [
  { id: "campus-stories", title: "Campus Stories", description: "Updates and moments that capture life at Pioneer International Campus.", Icon: Newspaper },
  { id: "community-highlights", title: "Community Highlights", description: "The people, events, and milestones shaping our growing community.", Icon: Sparkles },
  { id: "latest-updates", title: "Latest Updates", description: "Stay informed about announcements and important campus news.", Icon: CalendarDays },
];

const filters = [{ id: "all", label: "All Updates" }, ...stories.map((s) => ({ id: s.id, label: s.title }))];

/* ---------- components ---------- */

function EventTile({ event }: { event: CampusEvent }) {
  const start = fromKey(event.date);
  const cat = CATEGORY[event.category];

  return (
    <li>
      <Card className="h-full gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
        <CardContent className="flex h-full flex-col gap-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div
              className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-pioneer-to text-white"
              aria-hidden="true"
            >
              <span className="text-lg font-bold leading-none">{start.getDate()}</span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider">
                {start.toLocaleDateString("en-GB", { month: "short" })}
              </span>
            </div>
            <Badge variant="secondary" className={cat.badge}>{cat.label}</Badge>
          </div>

          <div>
            <h3 className="m-0 text-xl font-bold leading-snug text-pioneer-heading">{event.title}</h3>
            <p className="m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-pioneer-text">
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
              <p className="mb-0 mt-3 line-clamp-3 text-sm leading-relaxed text-pioneer-text text-pretty">
                {event.description}
              </p>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-auto w-fit"
            onClick={() => downloadICS(event)}
          >
            <CalendarPlus aria-hidden="true" />
            Add to calendar
          </Button>
        </CardContent>
      </Card>
    </li>
  );
}

/* ---------- page ---------- */

export default function NewsPage() {
  const [filter, setFilter] = useState("all");
  const [today, setToday] = useState<Date | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- capture client date on mount to avoid SSR/client mismatch
  useEffect(() => { setToday(new Date()); }, []);

  const visible = useMemo(
    () => (filter === "all" ? stories : stories.filter((s) => s.id === filter)),
    [filter]
  );
  const featured = visible[0];
  const rest = visible.slice(1);

  const upcoming = useMemo(() => {
    if (!today) return [];
    const key = toKey(today);
    return events.filter((e: CampusEvent) => endKey(e) >= key).sort(byStart).slice(0, 3);
  }, [today]);

  const chipTone = (id: string) => (stories.findIndex((s) => s.id === id) % 2 === 0 ? "blue" : "green");

  const chip = (id: string) =>
    chipTone(id) === "blue" ? "bg-primary/10 text-pioneer-brand" : "bg-success/10 text-green-text";
  const badge = (id: string) =>
    chipTone(id) === "blue" ? "bg-success/15 text-green-text" : "bg-primary/10 text-pioneer-brand";

  return (
    <main>
      {/* Hero */}
      <section
        className="border-b border-pioneer-border bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="news-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Community
            </p>
            <h1
              id="news-heading"
              className="m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              News
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Stay connected with the latest stories, updates, and moments from the Pioneer community.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end" role="group" aria-label="Filter updates">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none",
                  filter === f.id
                    ? "border-pioneer-to bg-pioneer-to text-white"
                    : "border-pioneer-border bg-card text-pioneer-text hover:border-primary hover:text-pioneer-brand"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-label="News and updates">
        <div className="mx-auto flex max-w-6xl flex-col gap-4">
          {featured && (
            <Card className="gap-0 overflow-hidden rounded-2xl border-pioneer-border py-0 shadow-sm">
              <div className="grid md:grid-cols-[1.15fr_1fr]">
                <div className="relative aspect-[16/10] bg-muted md:aspect-auto md:min-h-72">
                  <Image
                    src="/images/pioneer-learning-hero.png"
                    alt="Students and staff talking around a table in a bright campus space"
                    fill
                    priority
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <CardContent className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn("inline-flex size-10 items-center justify-center rounded-lg", chip(featured.id))}>
                        <featured.Icon aria-hidden="true" className="size-5" />
                      </span>
                      <Badge variant="secondary" className={badge(featured.id)}>Update</Badge>
                    </div>
                    <h2 className="mb-0 mt-6 text-2xl font-bold leading-snug text-pioneer-heading sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mb-0 mt-3 max-w-sm text-base leading-relaxed text-pioneer-text text-pretty">
                      {featured.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-pioneer-border pt-4">
                    <span className="text-xs font-medium text-pioneer-heading">{NEWSROOM}</span>
                    <span className="h-1 w-6 rounded-full bg-primary" aria-hidden="true" />
                  </div>
                </CardContent>
              </div>
            </Card>
          )}

          {rest.length > 0 && (
            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
              {rest.map((s) => (
                <li key={s.id}>
                  <Card className="h-full gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className={cn("inline-flex size-10 items-center justify-center rounded-lg", chip(s.id))}>
                          <s.Icon aria-hidden="true" className="size-5" />
                        </span>
                        <Badge variant="secondary" className={badge(s.id)}>Update</Badge>
                      </div>
                      <h2 className="mb-0 mt-5 text-lg font-semibold leading-snug text-pioneer-heading">{s.title}</h2>
                      <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{s.description}</p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="news-events-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge variant="secondary" className="bg-success/15 text-green-text">Coming Up</Badge>
              <h2
                id="news-events-heading"
                className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
              >
                Upcoming Events
              </h2>
            </div>
            <Link
              href={EVENTS_HREF}
              className={cn(buttonVariants({ variant: "outline" }), "w-fit no-underline")}
            >
              View events calendar
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          {upcoming.length > 0 ? (
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((e: CampusEvent) => (
                <EventTile key={e.id} event={e} />
              ))}
            </ul>
          ) : (
            <Card className="mt-8 gap-0 rounded-2xl border-dashed border-pioneer-border bg-muted py-0 shadow-none">
              <CardContent className="flex flex-col items-start gap-1 p-6 sm:p-8">
                <span className="mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
                  <CalendarDays aria-hidden="true" className="size-5" />
                </span>
                <p className="m-0 text-base font-semibold text-pioneer-heading">No upcoming events yet</p>
                <p className="m-0 max-w-md text-sm leading-relaxed text-pioneer-text text-pretty">
                  Upcoming campus events will appear here as soon as they are added. You can also browse the full calendar.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </main>
  );
}