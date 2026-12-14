"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Quote, Star } from "lucide-react";
import testimonialsData from "@/data/testimonials.json";

type Review = {
  name: string;
  programme?: string;
  rating?: number;
  date?: string;
  quote: string;
  photo?: string;
  profileUrl?: string;
};

type TestimonialsData = {
  heading: string;
  description: string;
  googleReviewsUrl: string;
  reviews: Review[];
};

const data = testimonialsData as TestimonialsData;

function getInitials(name: string) {
  const parts = name
    .replace(/\[|\]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  if (parts.length === 0) return "S";
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("");
}

function formatDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < rating;
        return (
          <Star
            key={index}
            aria-hidden="true"
            className={`size-4 ${filled ? "fill-[#F4B400] text-[#F4B400]" : "fill-transparent text-pioneer-border"}`}
          />
        );
      })}
    </div>
  );
}

export default function HomeTestimonials() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const dragState = useRef({ startX: 0, startScroll: 0, pointerId: -1 });

  const setPausedState = (value: boolean) => {
    pausedRef.current = value;
  };

  // Continuous right-to-left auto-scroll with seamless loop.
  useEffect(() => {
    const viewport = viewportRef.current;
    const setEl = setRef.current;
    if (!viewport || !setEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;
    const speed = 42; // px per second

    const tick = (time: number) => {
      if (!last) last = time;
      const delta = time - last;
      last = time;

      const loopWidth = setEl.offsetWidth;
      if (loopWidth > 0 && !pausedRef.current && !draggingRef.current) {
        viewport.scrollLeft += (speed * delta) / 1000;
        if (viewport.scrollLeft >= loopWidth) {
          viewport.scrollLeft -= loopWidth;
        }
      } else if (loopWidth > 0 && viewport.scrollLeft >= loopWidth) {
        viewport.scrollLeft -= loopWidth;
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    draggingRef.current = true;
    movedRef.current = false;
    setPausedState(true);
    dragState.current = {
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      pointerId: event.pointerId,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || !draggingRef.current) return;
    if (dragState.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - dragState.current.startX;
    if (!movedRef.current && Math.abs(dx) > 6) {
      movedRef.current = true;
      if (!viewport.hasPointerCapture(event.pointerId)) {
        viewport.setPointerCapture(event.pointerId);
      }
    }
    if (!movedRef.current) return;
    viewport.scrollLeft = dragState.current.startScroll - dx;

    const loopWidth = setRef.current?.offsetWidth ?? 0;
    if (loopWidth > 0) {
      if (viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
      if (viewport.scrollLeft < 0) viewport.scrollLeft += loopWidth;
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || !draggingRef.current) return;
    draggingRef.current = false;
    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
    // Keep paused only while hovered/focused; on touch release resume.
    if (event.pointerType !== "mouse") setPausedState(false);
  };

  if (data.reviews.length === 0) return null;

  const items = [...data.reviews, ...data.reviews];

  return (
    <section className="bg-background px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="home-kicker m-0 mb-3 uppercase tracking-[0.14em]">Student experiences</p>
          <h2
            id="testimonials-heading"
            className="m-0 text-3xl font-bold leading-tight tracking-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            {data.heading}
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            {data.description}
          </p>
        </div>

        <div
          className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]"
          onMouseEnter={() => setPausedState(true)}
          onMouseLeave={() => {
            setPausedState(false);
            draggingRef.current = false;
          }}
          onFocusCapture={() => setPausedState(true)}
          onBlurCapture={(event) => {
            const next = event.relatedTarget as Node | null;
            if (!event.currentTarget.contains(next)) setPausedState(false);
          }}
        >
          <div
            ref={viewportRef}
            className="overflow-x-auto cursor-grab touch-pan-y select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden active:cursor-grabbing"
            aria-label="Student testimonials"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div className="flex w-max gap-4 py-2">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  ref={copy === 0 ? setRef : undefined}
                  className="flex gap-4"
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {data.reviews.map((review, index) => {
                    const dateLabel = formatDate(review.date);
                    const card = (
                      <article className="flex h-full w-[min(22rem,calc(100vw-3rem))] flex-col rounded-2xl border border-pioneer-border bg-card p-6 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-lg sm:w-[24rem]">
                        <div className="flex items-start justify-between gap-4">
                          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-success/12 text-green-text">
                            <Quote aria-hidden="true" className="size-5" />
                          </span>
                          {typeof review.rating === "number" ? <Stars rating={review.rating} /> : null}
                        </div>

                        <blockquote className="m-0 mt-5 flex-1">
                          <p className="m-0 line-clamp-5 whitespace-pre-line text-sm leading-relaxed text-pioneer-text text-pretty sm:text-[15px]">
                            {review.quote}
                          </p>
                        </blockquote>

                        <div className="mt-6 flex items-center gap-3 border-t border-pioneer-border pt-5">
                          {review.photo ? (
                            <Image
                              src={review.photo}
                              alt={copy === 0 ? review.name : ""}
                              width={44}
                              height={44}
                              className="size-11 shrink-0 rounded-full object-cover ring-1 ring-pioneer-border"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-pioneer-brand ring-1 ring-inset ring-primary/10"
                            >
                              {getInitials(review.name)}
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="m-0 truncate text-sm font-semibold text-pioneer-heading">{review.name}</p>
                            {review.programme ? (
                              <p className="m-0 mt-0.5 truncate text-xs text-pioneer-muted">{review.programme}</p>
                            ) : null}
                          </div>
                          {dateLabel ? <p className="m-0 shrink-0 text-xs text-pioneer-muted">{dateLabel}</p> : null}
                        </div>

                        {review.profileUrl ? (
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pioneer-brand">
                            Read full review
                            <ChevronRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                          </span>
                        ) : null}
                      </article>
                    );

                    return (
                      <div key={`${copy}-${review.name}-${index}`} className="shrink-0">
                        {review.profileUrl && copy === 0 ? (
                          <a
                            href={review.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block h-full rounded-2xl no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={`Read full review by ${review.name} on Google`}
                            onClick={(e) => {
                              if (movedRef.current) {
                                e.preventDefault();
                                movedRef.current = false;
                              }
                            }}
                            onDragStart={(e) => e.preventDefault()}
                            draggable={false}
                          >
                            {card}
                          </a>
                        ) : (
                          <div className="group h-full">{card}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-start sm:justify-end">
          <a
            href={data.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline hover:underline"
          >
            Read Our Google Reviews
            <ChevronRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </div>
      </div>
    </section>
  );
}
