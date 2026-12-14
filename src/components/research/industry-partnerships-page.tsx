import Image from "next/image";
import { BriefcaseBusiness, Globe2, Handshake, Landmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "100+", label: "Strategic partnerships" },
  { value: "300+", label: "Industry partners" },
];

const partnerships = [
  { title: "Real-World Collaboration", description: "Work with industry partners on projects that solve practical challenges.", Icon: Handshake, tone: "blue" },
  { title: "Career & Opportunity Pathways", description: "Connections that open doors to internships, mentorship, and professional growth.", Icon: BriefcaseBusiness, tone: "green" },
  { title: "Global Perspective", description: "Partnerships that bring international insight and standards into learning and research.", Icon: Globe2, tone: "blue" },
  { title: "Shared Impact", description: "Collaborations that create value for students, organizations, and communities.", Icon: Landmark, tone: "green" },
] as const;

const CHIP = {
  blue: "bg-primary/10 text-pioneer-brand",
  green: "bg-success/10 text-green-text",
};

export default function IndustryPartnershipsPage() {
  return (
    <main id="main-content">
      {/* Hero: text + stats on the left, photo on the right */}
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="partnerships-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Research &amp; Innovation
            </p>
            <h1
              id="partnerships-heading"
              className="m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Industry Partnerships
            </h1>
            <p className="mb-0 mt-5 max-w-lg text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Connecting education with industry to create ideas, opportunities, and impact beyond the classroom.
            </p>

            <dl className="m-0 mt-6 grid max-w-md grid-cols-2 gap-3">
              {stats.map(({ value, label }) => (
                <div key={label} className="rounded-xl border border-pioneer-border bg-card px-4 py-3 shadow-sm">
                  <dt className="text-2xl font-bold leading-none text-pioneer-brand">{value}</dt>
                  <dd className="m-0 mt-1.5 text-xs text-pioneer-text">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="/images/vision-mentoring.png"
              alt="Students and industry professionals collaborating at a table"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Collaborations */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="partnerships-impact-heading">
        <div className="mx-auto max-w-6xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">
            Strategic Industry Collaborations
          </Badge>
          <h2
            id="partnerships-impact-heading"
            className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Stronger Together With Industry
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Our partnerships connect students and researchers with real-world expertise, helping ideas grow into opportunities and measurable impact.
          </p>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {partnerships.map(({ title, description, Icon, tone }) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className={`inline-flex size-9 items-center justify-center rounded-lg ${CHIP[tone]}`}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}