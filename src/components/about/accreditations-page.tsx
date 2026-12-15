import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Check,
  Globe2,
  GraduationCap,
  Handshake,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const registeredCourses = [
  "Computer Applications Assistant",
  "Software Developer",
  "Computer Hardware Technician",
  "Human Resource Management",
];

const benchmarks: Array<{
  abbreviation: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}> = [
  {
    abbreviation: "WES",
    title: "WES Recognized",
    description:
      "Evaluates international qualifications to determine their equivalence in the United States and Canada.",
    Icon: BadgeCheck,
  },
  {
    abbreviation: "QS",
    title: "QS World University Rankings",
    description:
      "Compares universities worldwide using indicators such as academic reputation, research performance, and employment outcomes.",
    Icon: BarChart3,
  },
  {
    abbreviation: "IAU",
    title: "International Association of Universities",
    description:
      "A global membership organisation promoting collaboration, knowledge sharing, and development in higher education.",
    Icon: Globe2,
  },
];

const bodies: Array<{
  label: string;
  name: string;
  logo: string;
  logoClassName?: string;
  tone: "partner" | "awarding" | "registered";
}> = [
  {
    label: "University Partner",
    name: "City University Malaysia",
    logo: "/images/accreditations/city-university-malaysia.png",
    tone: "partner",
  },
  {
    label: "University Partner",
    name: "Daffodil International University, Bangladesh",
    logo: "/images/accreditations/daffodil-international-university.png",
    tone: "partner",
  },
  {
    label: "Awarding Body",
    name: "QUALIFI, UK",
    logo: "/images/accreditations/qualifi.png",
    logoClassName: "max-h-10",
    tone: "awarding",
  },
  {
    label: "Awarding Body",
    name: "UKCEA, UK",
    logo: "/images/accreditations/ukcka.png",
    tone: "awarding",
  },
  {
    label: "Awarding Body",
    name: "Pioneer Qualifications, UK",
    logo: "/images/accreditations/pioneer-qualifications.png",
    tone: "awarding",
  },
  {
    label: "TVEC Registered Institute",
    name: "Pioneer Education (Pvt) Ltd – P09/0319",
    logo: "/images/accreditations/pioneer-education.png",
    tone: "registered",
  },
];

const toneClass = {
  partner: "bg-primary/10 text-pioneer-brand",
  awarding: "bg-success/15 text-pioneer-heading",
  registered: "bg-muted text-pioneer-heading",
} as const;

function AccreditationHero() {
  return (
    <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="accreditation-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start">
          <p className="home-kicker home-reveal m-0 mb-4">Quality &amp; recognition</p>
          <h1
            id="accreditation-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Rankings &amp; Accreditations
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Pioneer empowers students through globally connected education, practical learning, and flexible pathways — building the knowledge, skills, and confidence to succeed in a changing world.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
          <Image
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80"
            alt="Students studying together in a bright, multi-level university library"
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

function RegistrationSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-label="Registration and partnerships">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.15fr_1fr]">
        <Card className="mv-reveal gap-0 border-pioneer-border py-0 shadow-sm">
          <CardContent className="flex flex-col items-start gap-4 p-6 text-card-foreground sm:p-8">
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-pioneer-brand">
                TVEC Registration – P09/0319
              </span>
              <span className="text-xs font-medium text-pioneer-text">Valid until 23 April 2028</span>
            </div>
            <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
              National Vocational &amp; Technical Registration
            </h2>
            <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
              Pioneer Education (Pvt) Ltd is registered with the Tertiary and Vocational Education Commission (TVEC) of Sri Lanka under registration number P09/0319, valid until 23 April 2028. This registration covers four certificate courses.
            </p>
            <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
              Through these courses, Pioneer focuses on practical knowledge and workplace skills that support students&apos; professional development. Pioneer also offers a separate range of foreign qualifications through overseas awarding bodies, expanding opportunities for further study and career progression.
            </p>
            <div className="w-full border-t border-pioneer-border pt-5">
              <h3 className="m-0 mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-pioneer-text">
                Registered certificate courses
              </h3>
              <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
                {registeredCourses.map((course) => (
                  <li
                    key={course}
                    className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm text-pioneer-heading"
                  >
                    <Check aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <article className="mv-reveal flex flex-col items-start gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Landmark aria-hidden="true" className="size-3.5" />
            UGC Sri Lanka recognized
          </span>
          <h2 className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
            International University Partnerships
          </h2>
          <p className="m-0 text-sm leading-relaxed text-pretty sm:text-base">
            Pioneer offers programmes awarded by City University Malaysia and Daffodil International University, Bangladesh — universities recognised by the University Grants Commission (UGC) of Sri Lanka.
          </p>
          <p className="m-0 text-sm leading-relaxed text-pretty sm:text-base">
            Through these partnerships, Pioneer connects students with international higher education opportunities, combining practical learning with academic support to help them develop their knowledge, strengthen professional skills, and pursue their career goals.
          </p>
          <span className="mt-auto h-1 w-12 rounded-full bg-success" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}

function BenchmarksSection() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="benchmarks-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
          <p className="home-kicker m-0">International standing</p>
          <h2 id="benchmarks-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Global Recognition &amp; Benchmarks
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3 md:gap-5">
          {benchmarks.map(({ abbreviation, title, description, Icon }) => (
            <li key={abbreviation} className="mv-reveal home-pathway-card flex flex-col items-start p-5 sm:p-6">
              <div className="mb-5 flex w-full items-center justify-between">
                <span className="text-2xl font-bold tracking-wide text-pioneer-brand">{abbreviation}</span>
                <span className="home-icon-frame inline-flex size-10 items-center justify-center rounded-xl">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
              </div>
              <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AwardingBodiesSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="bodies-heading">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div className="mv-reveal flex flex-col items-start gap-4">
          <span className="home-icon-frame inline-flex size-11 items-center justify-center rounded-xl">
            <GraduationCap aria-hidden="true" className="size-5" />
          </span>
          <h2 id="bodies-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Accreditations &amp; Awarding Bodies
          </h2>
          <p className="m-0 text-base leading-relaxed text-pioneer-text text-pretty">
            Pioneer brings together local registration and international academic partnerships to create opportunities for further study and professional growth. Our programmes combine practical learning, dedicated student support, and qualifications awarded by partner universities and awarding bodies.
          </p>
        </div>

        <div className="mv-reveal overflow-hidden rounded-2xl border border-pioneer-border bg-card text-card-foreground">
          <ul className="m-0 list-none divide-y divide-pioneer-border p-0">
            {bodies.map(({ label, name, logo, logoClassName, tone }) => (
              <li key={name} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
                <div className="flex h-16 w-full shrink-0 items-center justify-center rounded-xl border border-pioneer-border bg-white p-2 sm:w-36">
                  <Image
                    src={logo}
                    alt={`${name} logo`}
                    width={180}
                    height={80}
                    className={`h-auto max-h-12 w-auto max-w-full object-contain ${logoClassName ?? ""}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className={`inline-block rounded-lg px-2.5 py-1 text-xs font-semibold leading-tight ${toneClass[tone]}`}>
                    {label}
                  </span>
                  <p className="m-0 mt-2 text-sm font-semibold leading-snug text-pioneer-heading sm:text-base">{name}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AccreditationCta() {
  return (
    <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16" aria-labelledby="accreditation-cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex max-w-2xl items-start gap-4">
          <Handshake aria-hidden="true" className="mt-1 hidden size-8 shrink-0 sm:block" />
          <div>
            <h2 id="accreditation-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
              Questions about recognition or pathways?
            </h2>
            <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
              Talk with our team about registration, partner universities, and the qualification that fits your goals.
            </p>
          </div>
        </div>
        <Link href="/#contact" className="home-primary-link group">
          Contact us
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  );
}

export default function AccreditationsPage() {
  return (
    <main id="main-content">
      <AccreditationHero />
      <RegistrationSection />
      <BenchmarksSection />
      <AwardingBodiesSection />
      <AccreditationCta />
    </main>
  );
}
