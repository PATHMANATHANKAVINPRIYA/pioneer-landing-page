import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, BriefcaseBusiness, Calculator, CalendarDays, Code2, HeartPulse, Languages, Mic2, UserRound, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const clubs = [
  {
    name: "Business & Entrepreneurship Club",
    description: "Explore business ideas, leadership, and real-world projects connected to our business programmes.",
    Icon: BriefcaseBusiness,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Computing & Cyber Club",
    description: "Build tech skills through coding, cybersecurity practice, and hands-on computing activities.",
    Icon: Code2,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Accounting & Finance Club",
    description: "Develop practical finance knowledge, problem-solving, and career skills alongside accountancy studies.",
    Icon: Calculator,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Education & Leadership Club",
    description: "Support future educators through mentoring, presentations, and learning-focused community activities.",
    Icon: BookOpen,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Health & Wellbeing Club",
    description: "Promote wellbeing, awareness, and supportive campus initiatives connected to health studies.",
    Icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Languages & Communication Club",
    description: "Practice languages, build confidence, and connect through conversation, culture, and communication.",
    Icon: Languages,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Modeling & Personality Development Club",
    description: "Build confidence, presentation skills, and professional presence alongside modeling studies.",
    Icon: UserRound,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  },
];

const benefits = [
  { title: "Find your people", description: "Meet students who share your interests and build lasting friendships.", Icon: Users },
  { title: "Learn by doing", description: "Develop practical skills, confidence, and leadership outside the classroom.", Icon: BookOpen },
  { title: "Join events", description: "Take part in workshops, showcases, competitions, and community activities.", Icon: CalendarDays },
  { title: "Lead and grow", description: "Step into leadership roles and shape the student experience at Pioneer.", Icon: Mic2 },
];

const highlights = [
  { label: "Student-led clubs", value: "Active" },
  { label: "Events and activities", value: "Year-round" },
  { label: "Open to all students", value: "Inclusive" },
];

export default function StudentClubPage() {
  return (
    <main id="main-content">
      <section className="pioneer-hero home-hero" aria-labelledby="student-club-heading">
        <Image
          src="/images/student-club-hero.jpg"
          alt="Students enjoying time together on campus"
          fill
          priority
          sizes="100vw"
          className="home-hero-image"
        />
        <div className="home-hero-scrim" aria-hidden="true" />
        <div className="home-hero-content mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <p className="home-hero-eyebrow home-reveal m-0 mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] backdrop-blur-sm sm:text-xs">
            <span className="size-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
            Community
          </p>
          <h1
            id="student-club-heading"
            className="home-reveal home-reveal-delay-1 m-0 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            Student clubs where interests become community
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-6 max-w-2xl text-base leading-7 text-pretty text-white/90 sm:text-lg">
            Join a club, meet new people, and make campus life at Pioneer more connected, creative, and memorable.
          </p>
          <div className="home-reveal home-reveal-delay-3 mt-8 flex flex-wrap gap-3">
            <Link href="#clubs" className={cn(buttonVariants({ size: "lg" }), "min-w-40 no-underline")}>
              Explore clubs
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-w-40 border-white/35 bg-white/10 text-white no-underline hover:bg-white/15 hover:text-white"
              )}
            >
              Get involved
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background px-4 py-8 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border border-pioneer-border bg-card px-5 py-4">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.08em] text-pioneer-muted">{item.label}</p>
              <p className="m-0 mt-2 text-xl font-semibold text-pioneer-heading">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="clubs" className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="clubs-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">Student clubs</p>
            <h2 id="clubs-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Clubs connected to your programme
            </h2>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-7 text-pioneer-text">
              Explore student clubs linked to Pioneer&apos;s programme areas and build skills, confidence, and community beyond the classroom.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {clubs.map(({ name, description, Icon, image }) => (
              <Card key={name} className="group gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm transition-shadow duration-200 hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                <CardContent className="p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="m-0 mt-4 text-xl font-semibold leading-snug text-pioneer-heading">{name}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="benefits-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-pioneer-border bg-muted shadow-sm">
            <Image
              src="/images/student-club-activities.jpg"
              alt="Students collaborating during a campus activity"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">Why join</p>
            <h2 id="benefits-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              More than an activity. Part of your Pioneer experience.
            </h2>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-7 text-pioneer-text">
              Student clubs give you space to explore interests, build confidence, and connect with the wider Pioneer community.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map(({ title, description, Icon }) => (
                <div key={title} className="rounded-2xl border border-pioneer-border bg-card p-5">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-success/10 text-green-text">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="m-0 mt-4 text-base font-semibold text-pioneer-heading">{title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="student-club-cta">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border border-pioneer-border bg-card p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="bg-success/15 text-green-text">Get involved</Badge>
            <h2 id="student-club-cta" className="m-0 mt-4 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">
              Want to join a student club?
            </h2>
            <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text sm:text-base">
              Talk to our team to learn what clubs are active this semester and how you can take part.
            </p>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
            Contact us
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}