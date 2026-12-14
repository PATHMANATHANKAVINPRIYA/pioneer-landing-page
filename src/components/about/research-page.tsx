import Image from "next/image";
import {
  Building2,
  Cpu,
  Gauge,
  HeartPulse,
  Hotel,
  Leaf,
  Lightbulb,
  Megaphone,
  ShieldCheck,
  Shirt,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type ResearchArea = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const researchAreas: ResearchArea[] = [
  {
    title: "Human Resources & Leadership",
    description:
      "Exploring how leadership and people management influence employee performance and organisational success.",
    Icon: Users,
  },
  {
    title: "Workplace Wellbeing & Productivity",
    description:
      "Examining how workplace conditions affect employee satisfaction, commitment, and productivity.",
    Icon: ShieldCheck,
  },
  {
    title: "Marketing & Consumer Behaviour",
    description:
      "Understanding the factors that shape purchasing decisions, brand perceptions, and customer engagement.",
    Icon: Megaphone,
  },
  {
    title: "Customer Experience & Service Quality",
    description:
      "Investigating how service delivery and customer relationships influence satisfaction, loyalty, and retention.",
    Icon: Gauge,
  },
  {
    title: "Banking, Finance & Investment",
    description:
      "Studying financial performance, lending risks, and the decisions that influence financial wellbeing and business growth.",
    Icon: Building2,
  },
  {
    title: "Digital Transformation & Emerging Technologies",
    description:
      "Exploring how digital tools and emerging technologies change business operations and service delivery.",
    Icon: Cpu,
  },
  {
    title: "Apparel & Manufacturing Excellence",
    description:
      "Examining ways to improve production efficiency, product quality, and workforce performance.",
    Icon: Shirt,
  },
  {
    title: "Supply Chain & Logistics Management",
    description:
      "Investigating how supply networks, inventory, and distribution practices affect operational performance.",
    Icon: Truck,
  },
  {
    title: "Entrepreneurship & Business Strategy",
    description:
      "Exploring the factors that support enterprise development, business resilience, and sustainable growth.",
    Icon: Lightbulb,
  },
  {
    title: "Sustainability & Environmental Management",
    description:
      "Examining how organisations and communities respond to environmental challenges and sustainability requirements.",
    Icon: Leaf,
  },
  {
    title: "Tourism & Hospitality Management",
    description:
      "Studying how hospitality businesses strengthen customer relationships, manage employees, and contribute to communities.",
    Icon: Hotel,
  },
  {
    title: "Healthcare, Education & Public Services",
    description:
      "Exploring how management practices and digital systems can improve service quality across essential sectors.",
    Icon: HeartPulse,
  },
];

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
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
          <Image
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=80"
            alt="Two researchers working at a long wooden desk beside large windows overlooking greenery"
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
    <section className="bg-muted px-4 pb-12 pt-4 sm:px-8 sm:pb-20" aria-labelledby="research-areas-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10">
          <p className="m-0 inline-flex items-center rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-green-text">
            12 Focus Domains
          </p>
          <h2
            id="research-areas-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Research Areas
          </h2>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {researchAreas.map(({ title, description, Icon }) => (
            <li key={title} className="mv-reveal">
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <CardContent className="flex h-full flex-col gap-3 p-5">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading text-balance">
                    {title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ResearchPage() {
  return (
    <main id="main-content">
      <ResearchHero />
      <ResearchAreasSection />
    </main>
  );
}