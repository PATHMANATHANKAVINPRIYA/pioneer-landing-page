import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const destinations = [
  {
    name: "Australia",
    slug: "australia",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=80",
    description:
      "Study in a vibrant, multicultural country known for top universities, innovation, and an outstanding student lifestyle.",
    tag: "Popular Destination",
  },
  {
    name: "United Kingdom",
    slug: "uk",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80",
    description:
      "Experience world-renowned education, rich history, and globally respected qualifications in the UK.",
    tag: "Global Recognition",
  },
  {
    name: "Canada",
    slug: "canada",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1600&q=80",
    description:
      "Choose Canada for high-quality education, welcoming communities, and a supportive environment for international students.",
    tag: "Student Friendly",
  },
];

const benefits = [
  {
    title: "Global Exposure",
    description:
      "Gain international experience, broaden your perspective, and build confidence in a global environment.",
    Icon: Globe2,
  },
  {
    title: "Quality Education",
    description:
      "Access respected institutions and programmes that support your academic and professional growth.",
    Icon: GraduationCap,
  },
  {
    title: "Career Opportunities",
    description:
      "Develop skills and qualifications that can open doors to international career pathways.",
    Icon: Compass,
  },
  {
    title: "Personal Growth",
    description:
      "Build independence, adaptability, and lifelong connections while studying in a new country.",
    Icon: Users,
  },
];

const supportSteps = [
  {
    title: "Counselling & Guidance",
    description:
      "Get help choosing the right destination and pathway based on your goals and interests.",
    Icon: BookOpen,
  },
  {
    title: "Application Support",
    description:
      "Receive guidance through the application process so you can move forward with confidence.",
    Icon: FileCheck2,
  },
  {
    title: "Visa & Documentation",
    description:
      "Understand the key requirements and prepare your documents with clear support.",
    Icon: Plane,
  },
  {
    title: "Pre-Departure Support",
    description:
      "Feel prepared for your next step with practical guidance before you begin your journey.",
    Icon: MapPin,
  },
];

export default function StudyAbroadPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-green-text">
              Study Abroad
            </Badge>
            <p className="home-kicker m-0 mb-3 mt-5">Your Global Journey Starts Here</p>
            <h1 className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
              Study Abroad with Pioneer
            </h1>
            <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Explore international education opportunities and take the next step toward your future.
              Discover pathways to Australia, the UK, and Canada with guidance from Pioneer International Campus.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/apply-now"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
              >
                Apply Now
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a
                href="#destinations"
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
              >
                Explore Destinations
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border bg-card shadow-sm">
            <Image
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1600&q=80"
              alt="International students studying together"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section id="destinations" className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="destinations-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">Destinations</p>
            <h2 id="destinations-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Choose your study destination
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Each destination offers a unique learning experience. Explore the country that fits your goals and start planning your journey.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {destinations.map((destination) => (
              <Card key={destination.slug} className="group flex h-full flex-col gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted">
                  <Image
                    src={destination.image}
                    alt={`${destination.name} study destination`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col p-6">
                  <Badge variant="secondary" className="w-fit bg-primary/10 text-pioneer-brand">
                    {destination.tag}
                  </Badge>
                  <h3 className="mt-4 mb-0 text-2xl font-bold text-pioneer-heading">{destination.name}</h3>
                  <p className="mb-0 mt-3 flex-1 text-sm leading-relaxed text-pioneer-text text-pretty">
                    {destination.description}
                  </p>
                  <Link
                    href={`/study-abroad/${destination.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline"
                  >
                    Explore {destination.name}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="why-study-abroad-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">Why Study Abroad</p>
            <h2 id="why-study-abroad-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              A world of opportunity awaits
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Studying abroad is more than education — it’s a chance to grow, explore, and build a future with global possibilities.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ title, description, Icon }) => (
              <Card key={title} className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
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

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="support-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="home-kicker m-0 mb-3">How We Support You</p>
            <h2 id="support-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Guidance at every step
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              From choosing a destination to preparing for your journey, Pioneer is here to support you with clear guidance and friendly assistance.
            </p>
            <div className="mt-8 rounded-2xl border border-pioneer-border bg-muted p-6">
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Need help getting started?</p>
              <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text">
                Talk to our team and find the right study abroad pathway for you.
              </p>
              <Link href="/#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                Contact Us
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {supportSteps.map(({ title, description, Icon }, index) => (
              <Card key={title} className="gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-success/15 text-green-text">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 mb-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">Start Your Journey</p>
            <h2 className="mt-3 mb-0 text-3xl font-bold leading-tight text-balance sm:text-4xl">
              Ready to study in Australia, the UK, or Canada?
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-primary-foreground/90 text-pretty">
              Take the first step today and let Pioneer help you plan your international education journey.
            </p>
          </div>
          <Link
            href="/apply-now"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-pioneer-brand no-underline transition-colors hover:bg-white/90"
          >
            Apply Now
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
