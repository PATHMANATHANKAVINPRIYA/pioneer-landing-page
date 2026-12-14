import { Eye, Globe2, GraduationCap, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    title: "Digital-First Education",
    description:
      "Embracing modern learning tools and digital approaches to make higher and professional education more accessible and future-ready.",
    Icon: Lightbulb,
  },
  {
    title: "National Priorities",
    description:
      "Aligning programmes and skills development with the needs of Sri Lanka’s evolving education and professional landscape.",
    Icon: GraduationCap,
  },
  {
    title: "Social Impact",
    description:
      "Empowering learners to contribute positively to their communities through knowledge, confidence, and practical skills.",
    Icon: Globe2,
  },
  {
    title: "Economic Development",
    description:
      "Preparing graduates who can support growth, innovation, and opportunity across industries and sectors.",
    Icon: Eye,
  },
];

export default function VisionPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="vision-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-4">About Pioneer</p>
          <h1
            id="vision-heading"
            className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Our Vision
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            A clear direction that guides how we learn, teach, and grow together at Pioneer International Campus.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="vision-statement-heading">
        <div className="mx-auto max-w-7xl">
          <Card className="gap-0 border-pioneer-border bg-primary py-0 text-primary-foreground shadow-sm">
            <CardContent className="p-6 sm:p-10">
              <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground">
                Vision Statement
              </Badge>
              <h2
                id="vision-statement-heading"
                className="mt-5 mb-0 max-w-4xl text-2xl font-bold leading-tight text-balance sm:text-4xl"
              >
                “Digitalize the Country’s Priorities in Higher/Professional Education, While Contributing Towards Social and Economic Development in The Country”
              </h2>
              <p className="mb-0 mt-5 max-w-3xl text-sm leading-relaxed text-primary-foreground/90 text-pretty sm:text-base">
                This vision reflects our commitment to making education more relevant, accessible, and impactful — preparing learners to thrive in a changing world while supporting national progress.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="vision-pillars-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">What Our Vision Means</p>
          <h2
            id="vision-pillars-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Guiding the Future We Build
          </h2>
          <p className="mb-0 mt-4 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty">
            Our vision shapes the way we design learning experiences, support students, and contribute to the wider community.
          </p>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ title, description, Icon }) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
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
