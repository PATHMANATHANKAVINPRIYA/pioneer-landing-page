import Image from "next/image";
import { HeartHandshake, HeartPulse, ShieldCheck, Smile, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Highlight = {
  title: string;
  description: string;
  Icon: LucideIcon;
  tone: "blue" | "green";
};

const highlights: Highlight[] = [
  {
    title: "Accessible Support",
    description:
      "Find guidance and support when you need it, in an environment that values every student's wellbeing.",
    Icon: HeartHandshake,
    tone: "blue",
  },
  {
    title: "Healthy Balance",
    description:
      "Build habits and routines that help you stay balanced, focused, and ready to thrive in your studies.",
    Icon: HeartPulse,
    tone: "green",
  },
  {
    title: "Safe Environment",
    description:
      "Learn and grow in a campus setting that prioritizes safety, care, and a positive student experience.",
    Icon: ShieldCheck,
    tone: "blue",
  },
  {
    title: "Personal Growth",
    description:
      "Develop confidence and resilience through a supportive community that encourages your personal wellbeing.",
    Icon: Smile,
    tone: "green",
  },
];

const iconTone = {
  blue: "bg-primary/10 text-pioneer-brand group-hover:bg-primary group-hover:text-primary-foreground",
  green: "bg-success/15 text-green-text group-hover:bg-success group-hover:text-success-foreground",
} as const;

function WellnessHero() {
  return (
    <section
      className="bg-success/10 px-4 py-10 sm:px-8 sm:py-16"
      aria-labelledby="health-wellness-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.2fr] lg:gap-12">
        <div className="home-reveal group relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1600&q=80"
            alt="Two students talking in a quiet courtyard lounge surrounded by plants"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="flex flex-col items-start">
          <Badge variant="secondary" className="home-reveal home-reveal-delay-1 mb-4 gap-2 bg-background px-3 py-1 text-xs font-semibold text-green-text shadow-sm">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            Campus Life
          </Badge>
          <h1
            id="health-wellness-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Health &amp; Wellness
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-lg text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Supporting your well-being with accessible services that help you stay healthy, balanced, and ready
            to thrive.
          </p>
          <div className="home-reveal home-reveal-delay-2 mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
      </div>
    </section>
  );
}

function WellbeingSupport() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="wellbeing-heading">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <p className="home-kicker m-0 mb-3">Student Support &amp; Wellbeing</p>
          <h2
            id="wellbeing-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Here to Support You
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            Access a supportive environment focused on student wellbeing, personal development, and a positive
            learning experience at Pioneer International Campus.
          </p>
          <div className="mv-reveal mt-6 flex w-full items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
              <HeartHandshake aria-hidden="true" className="size-4" />
            </span>
            <p className="m-0 text-sm font-semibold leading-snug">
              Confidential guidance, wellness resources, and a caring campus community whenever you need support.
            </p>
          </div>
        </div>

        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {highlights.map(({ title, description, Icon, tone }) => (
            <li key={title} className="mv-reveal">
              <Card className="group gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <CardContent className="flex items-start gap-4 p-5">
                  <span
                    className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${iconTone[tone]}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HealthWellnessPage() {
  return (
    <main id="main-content">
      <WellnessHero />
      <WellbeingSupport />
    </main>
  );
}