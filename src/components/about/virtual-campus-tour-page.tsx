import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, MapPin, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    title: "Learning Spaces",
    description: "Explore classrooms and study areas designed to support focused, practical learning.",
    Icon: GraduationCap,
  },
  {
    title: "Campus Environment",
    description: "Get a feel for the welcoming atmosphere and student-friendly spaces at Pioneer.",
    Icon: Building2,
  },
  {
    title: "Kandy Location",
    description: "See where Pioneer International Campus is located and what makes our setting special.",
    Icon: MapPin,
  },
];

export default function VirtualCampusTourPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="virtual-tour-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-4">About Pioneer</p>
          <h1
            id="virtual-tour-heading"
            className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Virtual Campus Tour
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Step inside Pioneer International Campus from wherever you are and explore the spaces where learning comes to life.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="tour-experience-heading">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <Card className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
            <div className="relative aspect-video w-full bg-primary/10">
              <Image
                src="/images/mission-campus.png"
                alt="Pioneer campus building and learning environment"
                fill
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                <div className="inline-flex items-center gap-3 rounded-full bg-background/95 px-5 py-3 text-pioneer-heading shadow-sm">
                  <PlayCircle aria-hidden="true" className="size-6 text-pioneer-brand" />
                  <span className="text-sm font-semibold">Virtual Tour Experience</span>
                </div>
              </div>
            </div>
            <CardContent className="p-6">
              <Badge variant="secondary" className="bg-success/15 text-green-text">Explore Pioneer</Badge>
              <h2 id="tour-experience-heading" className="mt-4 mb-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
                Experience Campus Life, Anywhere
              </h2>
              <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
                Take a closer look at Pioneer International Campus and discover the environment that supports your learning, growth, and future goals.
              </p>
            </CardContent>
          </Card>

          <div>
            <p className="home-kicker m-0 mb-3">What You’ll Discover</p>
            <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              A Campus Built for Your Journey
            </h2>
            <ul className="m-0 mt-6 flex list-none flex-col gap-4 p-0">
              {highlights.map(({ title, description, Icon }) => (
                <li key={title}>
                  <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
                    <CardContent className="flex items-start gap-4 p-5">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
                        <Icon aria-hidden="true" className="size-4" />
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
            <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
              Contact us for a campus visit
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
