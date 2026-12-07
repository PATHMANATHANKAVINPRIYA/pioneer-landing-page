import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Leaf,
  Lightbulb,
  type LucideIcon,
  Megaphone,
  Palmtree,
  ShieldCheck,
  Shirt,
  Truck,
  Users,
} from "lucide-react";

type ResearchArea = {
  title: string;
  description: string;
  tone: "blue" | "green";
  Icon: LucideIcon;
};

const researchAreas: ResearchArea[] = [
  {
    title: "Human Resources & Leadership",
    description: "Exploring how leadership and people management influence employee performance and organisational success.",
    tone: "blue",
    Icon: Users,
  },
  {
    title: "Workplace Wellbeing & Productivity",
    description: "Examining how workplace conditions affect employee satisfaction, commitment, and productivity.",
    tone: "green",
    Icon: ShieldCheck,
  },
  {
    title: "Marketing & Consumer Behaviour",
    description: "Understanding the factors that shape purchasing decisions, brand perceptions, and customer engagement.",
    tone: "blue",
    Icon: Megaphone,
  },
  {
    title: "Customer Experience & Service Quality",
    description: "Investigating how service delivery and customer experience influence satisfaction, loyalty, and retention.",
    tone: "green",
    Icon: HeartHandshake,
  },
  {
    title: "Banking, Finance & Investment",
    description: "Studying financial performance, lending risks, and the decisions that influence financial wellbeing and business growth.",
    tone: "blue",
    Icon: Landmark,
  },
  {
    title: "Digital Transformation & Emerging Technologies",
    description: "Exploring how digital tools and emerging technologies change business operations and service delivery.",
    tone: "green",
    Icon: Cpu,
  },
  {
    title: "Apparel & Manufacturing Excellence",
    description: "Examining ways to improve production efficiency, product quality, and workforce performance.",
    tone: "blue",
    Icon: Shirt,
  },
  {
    title: "Supply Chain & Logistics Management",
    description: "Investigating how supply networks, inventory, and distribution practices affect operational performance.",
    tone: "green",
    Icon: Truck,
  },
  {
    title: "Entrepreneurship & Business Strategy",
    description: "Exploring the factors that support enterprise development, business resilience, and sustainable growth.",
    tone: "blue",
    Icon: Lightbulb,
  },
  {
    title: "Sustainability & Environmental Management",
    description: "Examining how organisations and communities respond to environmental challenges and sustainability requirements.",
    tone: "green",
    Icon: Leaf,
  },
  {
    title: "Tourism & Hospitality Management",
    description: "Studying how hospitality businesses strengthen customer relationships, manage employees, and contribute to communities.",
    tone: "blue",
    Icon: Palmtree,
  },
  {
    title: "Healthcare, Education & Public Services",
    description: "Exploring how management practices and digital systems can improve service quality across essential sectors.",
    tone: "green",
    Icon: Building2,
  },
];

const iconToneClass = {
  blue: "bg-primary/10 text-pioneer-brand",
  green: "bg-success/15 text-success",
} as const;

function ResearchHero() {
  return (
    <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="research-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start">
          <p className="home-kicker home-reveal m-0 mb-4">Research &amp; Innovation</p>
          <h1
            id="research-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Discovering Tomorrow&apos;s Solutions Today
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Research at Pioneer connects curiosity with real-world practice. Our learners and educators investigate the questions that shape organisations, industries, and communities across Sri Lanka and beyond.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
          <Image
            src="/images/research-team.png"
            alt="Researchers and students collaborating with laptops around a wooden table"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function ResearchAreasSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="research-areas-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
          <p className="home-kicker m-0">12 focus domains</p>
          <h2 id="research-areas-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Research Areas
          </h2>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
          {researchAreas.map(({ title, description, tone, Icon }) => (
            <li
              key={title}
              className="mv-reveal flex flex-col gap-4 rounded-2xl border border-pioneer-border bg-card p-5 text-card-foreground transition-colors hover:border-primary/40 motion-reduce:transition-none"
            >
              <span className={`flex size-10 items-center justify-center rounded-lg ${iconToneClass[tone]}`}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading text-balance">{title}</h3>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ResearchCta() {
  return (
    <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-8 sm:py-16" aria-labelledby="research-cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <GraduationCap aria-hidden="true" className="mb-3 size-6 opacity-80" />
          <h2 id="research-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
            Have a question worth exploring?
          </h2>
          <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
            Talk with our team about research opportunities, supervision, and how Pioneer can support your academic journey.
          </p>
        </div>
        <Link href="/#contact" className="home-primary-link group">
          Contact us
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  );
}

export default function ResearchPage() {
  return (
    <main>
      <ResearchHero />
      <ResearchAreasSection />
      <ResearchCta />
    </main>
  );
}
