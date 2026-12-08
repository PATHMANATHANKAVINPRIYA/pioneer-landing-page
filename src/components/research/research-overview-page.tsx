import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  Building2,
  CircleCheck,
  Dna,
  FlaskConical,
  Handshake,
  HeartPulse,
  Leaf,
  Lightbulb,
  Orbit,
  Rocket,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  { value: "$4.5B", label: "Annual Research Funding" },
  { value: "200+", label: "Research Centers & Institutes" },
  { value: "8,500+", label: "Research Publications/Year" },
  { value: "25", label: "Nobel Laureates" },
  { value: "1,200+", label: "Active Research Projects" },
  { value: "350+", label: "Patents & Innovations" },
];

const resources: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Research Centers", description: "200+ Innovation & Research Hubs supporting focused collaboration and discovery.", href: "/research/research-centers", Icon: Building2 },
  { title: "Publications", description: "Academic insights and discoveries that contribute to meaningful progress.", href: "/research/publications", Icon: BookOpen },
  { title: "Industry Partnerships", description: "Strategic industry collaborations that turn ideas into real-world impact.", href: "/research/industry-partnerships", Icon: Handshake },
  { title: "Funding Opportunities", description: "Research grants and fellowship programs that unlock new possibilities.", href: "/research/funding-opportunities", Icon: FlaskConical },
  { title: "Innovation Hub", description: "Entrepreneurship and startup development for bold, practical solutions.", href: "/research/innovation-hub", Icon: Rocket },
  { title: "Academic Excellence", description: "A culture of achievement that celebrates learning, research, and innovation.", href: "/research/publications", Icon: Lightbulb },
];

const frontiers: Array<{ title: string; description: string; funding: string; publications: string; Icon: LucideIcon }> = [
  { title: "Artificial Intelligence & Machine Learning", description: "Driving intelligent innovation through advanced AI research, machine learning, and human-centered technologies designed to solve real-world challenges.", funding: "$450M", publications: "800+", Icon: Brain },
  { title: "Climate & Sustainability", description: "Advancing sustainable solutions through climate research, environmental innovation, and technologies that support a resilient future.", funding: "$380M", publications: "650+", Icon: Leaf },
  { title: "Biomedical Sciences", description: "Transforming biomedical research into new possibilities across cancer biology, genetics, diagnostics, and personalized healthcare.", funding: "$520M", publications: "1,200+", Icon: Dna },
  { title: "Quantum Computing", description: "Pioneering quantum technologies to transform computing, solve complex challenges, and shape the future of digital innovation.", funding: "$280M", publications: "350+", Icon: Atom },
  { title: "Global Health", description: "Advancing global healthcare through innovative research, disease prevention, and solutions that improve health outcomes worldwide.", funding: "$340M", publications: "480+", Icon: HeartPulse },
  { title: "Space Exploration", description: "Contributing to NASA missions and advancing space science and technology.", funding: "$190M", publications: "280+", Icon: Orbit },
];

const projects = [
  { title: "Project ATLAS: Advanced Climate Modeling", description: "Developing next-generation climate models to better understand environmental change, predict regional impacts, and support smarter solutions for a sustainable future.", lead: "Dr. Sarah Chen, Environmental Sciences" },
  { title: "Neural Interface Initiative", description: "Developing advanced brain-computer interfaces that connect the human brain with technology to restore mobility and improve independence for people with paralysis.", lead: "Dr. Michael Park, Neuroscience" },
  { title: "Quantum Cryptography Network", description: "Developing next-generation quantum communication technologies to strengthen data security and enable highly secure information networks.", lead: "Dr. Elena Vasquez, Physics" },
];

const innovationStats = [
  { value: "250+", label: "Startups Launched" },
  { value: "1,200+", label: "Patents Filed" },
  { value: "300+", label: "Industry Partners" },
  { value: "$120M/year", label: "Licensing Revenue" },
];

const innovationFacts = [
  "250+ Startups launched through Pioneer research",
  "$750M+ Venture funding raised by alumni-led companies",
  "75+ Patents filed annually",
  "100+ Strategic partnerships with leading global companies",
];

// Alternate blue / green by position
const tone = (i: number) => (i % 2 === 0 ? "blue" : "green");
const CHIP = { blue: "bg-primary/10 text-primary", green: "bg-success/10 text-success" };
const TEXT = { blue: "text-primary", green: "text-success" };
const TOP = { blue: "border-t-primary", green: "border-t-success" };

function AccentBars() {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      <span className="h-1 w-10 rounded-full bg-primary" />
      <span className="h-1 w-10 rounded-full bg-success" />
    </div>
  );
}

function SectionHead({
  kicker,
  id,
  title,
  text,
}: {
  kicker: string;
  id: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Badge variant="secondary" className="bg-success/15 text-success">{kicker}</Badge>
      <h2
        id={id}
        className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {text && (
        <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">{text}</p>
      )}
    </div>
  );
}

export default function ResearchOverviewPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="research-overview-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Research &amp; Innovation
            </p>
            <h1
              id="research-overview-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Research Overview
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Explore ideas, challenge possibilities, and create knowledge that shapes a better future.
            </p>
            <div className="mt-6"><AccentBars /></div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/research/research-centers"
                className={cn(buttonVariants({ size: "lg" }), "no-underline")}
              >
                Research Centers
              </Link>
              <Link
                href="/research/funding-opportunities"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "no-underline")}
              >
                Funding Opportunities
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="/images/research-overview-hero.jpg"
              alt="Researchers collaborating around a table with laptops"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Impact + stats */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="innovation-tomorrow-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-success">
              Where Innovation Meets Tomorrow
            </Badge>
            <h2
              id="innovation-tomorrow-heading"
              className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Turning Knowledge Into Meaningful Impact
            </h2>
            <p className="mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty">
              At Pioneer International Campus, we turn knowledge into meaningful impact. Through practical learning,
              industry-focused education, and real-world projects, our students and faculty explore new ideas across
              computing, business, healthcare, and emerging fields preparing solutions for the challenges of tomorrow.
            </p>
            <div className="mt-6"><AccentBars /></div>
          </div>

          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3">
            {stats.map((item, i) => (
              <li key={item.label}>
                <Card className="h-full gap-0 border-pioneer-border bg-muted py-0 shadow-sm">
                  <CardContent className="flex flex-col gap-1 p-4">
                    <p className={cn("m-0 font-serif text-2xl font-bold leading-tight", TEXT[tone(i)])}>
                      {item.value}
                    </p>
                    <p className="m-0 text-xs leading-snug text-pioneer-text">{item.label}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Resources */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="resources-heading">
        <div className="mx-auto max-w-6xl">
          <SectionHead kicker="Research & Innovation" id="resources-heading" title="Resources That Power Innovation" />
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map(({ title, description, href, Icon }, i) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <Link href={href} className="group flex h-full flex-col no-underline">
                    <CardContent className="flex h-full flex-col gap-3 p-5">
                      <span className={cn("inline-flex size-10 items-center justify-center rounded-lg", CHIP[tone(i)])}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                      <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary">
                        Explore
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                        />
                      </span>
                    </CardContent>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Frontiers */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="frontiers-heading">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            kicker="Research & Innovation Frontiers"
            id="frontiers-heading"
            title="Exploring Ideas That Shape the Future"
            text="Our research brings diverse disciplines together to explore bold ideas, address real world challenges, and create innovative solutions that shape a better future."
          />
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
            {frontiers.map(({ title, description, funding, publications, Icon }, i) => (
              <li key={title}>
                <Card
                  className={cn(
                    "h-full gap-0 overflow-hidden border-t-4 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none",
                    TOP[tone(i)]
                  )}
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className={cn("inline-flex size-10 items-center justify-center rounded-lg", CHIP[tone(i)])}>
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">Funding: {funding}</Badge>
                      <Badge variant="secondary" className="bg-success/15 text-success">Publications: {publications}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="projects-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHead kicker="Featured Research Projects" id="projects-heading" title="Research in Action" />
            <Link href="/research/featured-research-projects" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
              View all projects
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <Badge variant="secondary" className="w-fit bg-success/15 text-success">Featured Project</Badge>
                    <h3 className="m-0 font-serif text-xl font-bold leading-snug text-pioneer-heading">{project.title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{project.description}</p>
                    <p className="m-0 mt-auto flex items-center gap-2 border-t border-pioneer-border pt-4 text-xs font-medium text-primary">
                      <UserRound aria-hidden="true" className="size-4 shrink-0" />
                      Lead: {project.lead}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Innovation Hub */}
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-20" aria-labelledby="innovation-hub-heading">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
              Pioneer Innovation Hub
            </p>
            <h2
              id="innovation-hub-heading"
              className="mb-0 mt-3 font-serif text-3xl font-bold leading-tight text-white text-balance sm:text-4xl"
            >
              From Research to Real-World Impact
            </h2>
            <p className="mb-0 mt-4 max-w-xl text-base leading-relaxed text-white/90 text-pretty">
              Our Innovation Hub turns groundbreaking research into real-world impact by empowering students and faculty to launch startups, commercialize technologies, and build meaningful industry partnerships.
            </p>
            <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 text-sm text-white/90">
              {innovationFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-300" />
                  {fact}
                </li>
              ))}
            </ul>
            <Link
              href="/research/innovation-hub"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-7 no-underline")}
            >
              Visit the Innovation Hub
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="m-0 text-xs font-semibold uppercase tracking-wide text-white">By The Numbers</p>
              <span className="h-1 w-8 rounded-full bg-success" aria-hidden="true" />
            </div>
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
              {innovationStats.map((item) => (
                <li key={item.label} className="rounded-xl border border-white/15 bg-white/10 p-4">
                  <p className="m-0 font-serif text-2xl font-bold leading-tight text-white">{item.value}</p>
                  <p className="m-0 mt-1 text-xs text-white/80">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}