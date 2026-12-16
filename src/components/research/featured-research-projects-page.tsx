"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, BrainCircuit, CloudSun, LockKeyhole } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Category = "Climate" | "Biomedical" | "Quantum";

const projects = [
  {
    title: "Project ATLAS: Advanced Climate Modeling",
    description:
      "Project ATLAS explores next-generation climate models to better understand and predict regional climate impacts.",
    details:
      "By combining data-driven analysis with environmental science, this project supports smarter planning, resilience, and sustainable decision-making for communities and regions.",
    lead: "Dr. Sarah Chen, Environmental Sciences",
    focus: "Climate & Sustainability",
    category: "Climate" as Category,
    Icon: CloudSun,
  },
  {
    title: "Neural Interface Initiative",
    description:
      "Connecting human potential with next-generation technology to develop smarter ways of restoring movement and independence.",
    details:
      "This initiative explores brain-computer interface research that can improve quality of life by creating more intuitive connections between people and assistive technologies.",
    lead: "Dr. Michael Park, Neuroscience",
    focus: "Biomedical Innovation",
    category: "Biomedical" as Category,
    Icon: BrainCircuit,
  },
  {
    title: "Quantum Cryptography Network",
    description:
      "Exploring quantum-powered communication to create a new generation of secure, resilient digital connections.",
    details:
      "The project focuses on future-ready security approaches that protect sensitive information and strengthen trust in digital communication systems.",
    lead: "Dr. Elena Vasquez, Physics",
    focus: "Quantum Computing",
    category: "Quantum" as Category,
    Icon: LockKeyhole,
  },
];

const filters: ("All Projects" | Category)[] = ["All Projects", "Climate", "Biomedical", "Quantum"];

export default function FeaturedResearchProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All Projects");

  // Stats are derived from the data so they never drift out of sync.
  const stats = useMemo(
    () => [
      { value: String(projects.length).padStart(2, "0"), label: "Featured Initiatives" },
      { value: String(new Set(projects.map((p) => p.lead)).size), label: "Research Leads" },
      { value: String(new Set(projects.map((p) => p.category)).size), label: "Focus Domains" },
    ],
    [],
  );

  const visibleProjects = useMemo(
    () => (activeFilter === "All Projects" ? projects : projects.filter((p) => p.category === activeFilter)),
    [activeFilter],
  );

  return (
    <main id="main-content">
      <style>{`
        .card-shift-bg {
          background-image: linear-gradient(
            120deg,
            color-mix(in oklab, var(--primary) 6%, transparent),
            color-mix(in oklab, var(--primary) 16%, transparent),
            color-mix(in oklab, var(--primary) 6%, transparent)
          );
          background-size: 200% 200%;
          animation: card-shift 8s ease-in-out infinite;
        }
        @keyframes card-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .card-shift-bg { animation: none; }
        }
      `}</style>

      {/* HERO */}
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="featured-projects-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Research & Innovation
              </Badge>
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Research in Action
              </Badge>
            </div>

            <h1
              id="featured-projects-heading"
              className="m-0 mt-5 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Featured Research Projects
            </h1>
            <p className="mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Discover the ideas, people, and projects shaping meaningful research at Pioneer.
            </p>

            <dl className="m-0 mt-8 grid max-w-xl grid-cols-3 gap-3">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-pioneer-border bg-background px-4 py-3 shadow-sm"
                >
                  <dt className="order-2 text-xs font-medium text-pioneer-text">{label}</dt>
                  <dd className="m-0 text-2xl font-bold text-pioneer-heading">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            {/* Replace with your own image in /public/images */}
            <Image
              src="/images/pages/featured-research-project.jpg"
              alt="Researchers collaborating around a table with laptops"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="projects-list-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Research in Action
              </Badge>
              <h2
                id="projects-list-heading"
                className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
              >
                Projects Creating Real-World Impact
              </h2>
              <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                From climate resilience to healthcare and digital security, these featured projects reflect how
                research can turn bold ideas into practical progress.
              </p>
            </div>

            <div role="group" aria-label="Filter projects by focus area" className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const isActive = filter === activeFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-pioneer-border bg-background text-pioneer-heading hover:bg-muted",
                    )}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6" aria-live="polite">
            {visibleProjects.map(({ title, description, details, lead, focus, Icon }) => {
              return (
                <Card key={title} className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
                  <CardContent className="p-0">
                    <div className="grid gap-0 lg:grid-cols-[280px_1fr]">
                      <div className="card-shift-bg flex min-h-32 items-center justify-center border-b border-pioneer-border p-6 lg:min-h-0 lg:border-b-0 lg:border-r">
                        <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-background/80 text-pioneer-brand shadow-sm">
                          <Icon aria-hidden="true" className="size-7" />
                        </span>
                        <span className="sr-only">{focus}</span>
                      </div>

                      <div className="p-6 sm:p-8">
                        <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance">
                          {title}
                        </h3>
                        <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                          {description}
                        </p>
                        <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text text-pretty">{details}</p>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-pioneer-heading">
                            <ArrowRight aria-hidden="true" className="size-4 text-pioneer-brand" />
                            Lead: {lead}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}