import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Globe2,
  GraduationCap,
  LifeBuoy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export type StudyAbroadCountry = {
  slug: "australia" | "uk" | "canada";
  name: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
};

const destinationMeta: Record<
  StudyAbroadCountry["slug"],
  { areas: string[]; experience: string; supportNote: string }
> = {
  australia: {
    areas: ["Business & Management", "Information Technology", "Health Sciences", "Engineering"],
    experience:
      "Australia offers a dynamic student experience with diverse cities, modern campuses, and a welcoming multicultural environment.",
    supportNote:
      "Pioneer can help you explore suitable pathways and understand the next steps for studying in Australia.",
  },
  uk: {
    areas: ["Business & Finance", "Computing & Data", "Education", "Health & Social Care"],
    experience:
      "The UK combines academic tradition with innovative teaching, giving students access to globally respected learning environments.",
    supportNote:
      "Pioneer can guide you as you explore UK study options and prepare for your application journey.",
  },
  canada: {
    areas: ["Business", "Technology", "Health & Community Services", "Engineering & Applied Sciences"],
    experience:
      "Canada is known for its quality education, inclusive communities, and supportive atmosphere for international students.",
    supportNote:
      "Pioneer can support you in identifying the right pathway and preparing for your study plans in Canada.",
  },
};

const otherDestinations = [
  { name: "Australia", href: "/study-abroad/australia" },
  { name: "UK", href: "/study-abroad/uk" },
  { name: "Canada", href: "/study-abroad/canada" },
];

const supportCards = [
  {
    title: "Course & Pathway Guidance",
    description: "Understand your options and choose a direction that matches your goals.",
    Icon: BookOpen,
  },
  {
    title: "Application Guidance",
    description: "Get support with the application process and required documentation.",
    Icon: GraduationCap,
  },
  {
    title: "Student Support",
    description: "Receive friendly guidance as you prepare for your international study journey.",
    Icon: LifeBuoy,
  },
];

export default function StudyAbroadCountryPage({ country }: { country: StudyAbroadCountry }) {
  const meta = destinationMeta[country.slug];

  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/study-abroad"
            className="inline-flex items-center gap-2 text-sm font-medium text-pioneer-brand no-underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Study Abroad
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Study Abroad Destination
              </Badge>
              <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
                {country.title}
              </h1>
              <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                {country.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apply-now"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
                >
                  Apply Now
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border bg-card shadow-sm">
              <Image
                src={country.image}
                alt={`${country.name} destination`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Why {country.name}</p>
            <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              A great destination for your next chapter
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              {meta.experience}
            </p>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              {meta.supportNote}
            </p>

            <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Key Highlights</p>
                <ul className="m-0 mt-4 space-y-3 p-0 list-none">
                  {country.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">Popular Study Areas</p>
            <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">
              Explore areas of study
            </h3>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Popular options for students planning to study in {country.name}. Our team can help you find the right pathway.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {meta.areas.map((area) => (
                <Card key={area} className="gap-0 border-pioneer-border py-0 shadow-sm">
                  <CardContent className="flex items-start gap-3 p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                      <Building2 aria-hidden="true" className="size-5" />
                    </span>
                    <p className="m-0 text-sm font-semibold leading-snug text-pioneer-heading">{area}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-pioneer-border bg-muted p-6">
              <div className="flex items-start gap-3">
                <Globe2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-pioneer-brand" />
                <div>
                  <p className="m-0 text-base font-semibold text-pioneer-heading">Plan your journey with Pioneer</p>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                    Get guidance on choosing a pathway, preparing documents, and taking the next step toward studying in {country.name}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="country-support-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Support from Pioneer</p>
          <h2 id="country-support-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            We’re here to help
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {supportCards.map(({ title, description, Icon }) => (
              <Card key={title} className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-success/15 text-green-text">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 mb-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 border-t border-pioneer-border pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="home-kicker m-0 mb-3">Explore Other Destinations</p>
              <h2 className="m-0 text-2xl font-bold text-pioneer-heading">Continue exploring</h2>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {otherDestinations
              .filter((item) => item.href !== `/study-abroad/${country.slug}`)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-pioneer-border bg-card px-4 py-2 text-sm font-medium text-pioneer-heading no-underline shadow-sm transition-colors hover:bg-muted"
                >
                  {item.name}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              ))}
            <Link
              href="/apply-now"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
            >
              Apply Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
