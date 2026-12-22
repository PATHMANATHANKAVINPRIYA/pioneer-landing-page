import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  CalendarClock,
  CalendarDays,
  Compass,
  GraduationCap,
  Languages,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { qualificationAreas } from "@/lib/qualifications-data";
import HomeTestimonials from "@/components/home-testimonials";

/* ---------------- data ---------------- */

const visibleAreas = qualificationAreas.map((area) => ({
  ...area,
  href: area.href ?? `/qualifications/${area.slug}`,
  count: area.subjects.filter((subject) => !subject.hidden).length,
}));
const programmeCount = visibleAreas.reduce((total, area) => total + area.count, 0);

const stats = [
  { value: `${programmeCount}+`, label: "Programmes on offer" },
  { value: String(visibleAreas.length), label: "Subject areas" },
  { value: "2", label: "Campuses · Kandy & Hatton" },
  { value: "TVEC", label: "Registered · P09/0319" },
];

const reasons = [
  {
    title: "Recognised qualifications",
    description:
      "UK-awarded programmes from Level 3 to Level 7, with progression routes to bachelor's and master's degrees at partner universities.",
    Icon: BadgeCheck,
  },
  {
    title: "Flexible, blended learning",
    description: "Balance work, family and study with on-campus, online and blended options that fit around your life.",
    Icon: CalendarClock,
  },
  {
    title: "Affordable fees",
    description: "Competitive tuition for local and international students, with easy payment plans.",
    Icon: Wallet,
  },
  {
    title: "Career guidance",
    description: "Personal guidance from application to graduation, and connections across industry, government and international forums.",
    Icon: Compass,
  },
];

const pathways = [
  {
    title: "Undergraduate",
    description: "Diplomas, HNDs and bachelor's degrees that build a strong foundation for work or further study.",
    href: "/qualifications",
    Icon: BookOpenCheck,
  },
  {
    title: "Postgraduate",
    description: "Level 7 diplomas, MBAs and a DBA for professionals ready to lead.",
    href: "/qualifications/business",
    Icon: Lightbulb,
  },
  {
    title: "Languages & study abroad",
    description: "English, IELTS and Japanese language pathways, plus guidance for study overseas.",
    href: "/study-abroad",
    Icon: Languages,
  },
];

const intakes = [
  { day: "10", month: "Jan", title: "Diploma in Professional Modeling", location: "Pioneer International Campus, Kandy", href: "/qualifications/modeling" },
  { day: "15", month: "Jan", title: "HND in Cyber Security", location: "Online and on campus", href: "/qualifications/computing" },
];

const partnerLogos = [
  { src: "/Home-logos/qualifi_logo-1.jpg", alt: "Qualifi" },
  { src: "/Home-logos/mycampus_logo.jpg", alt: "MyCampus" },
  { src: "/Home-logos/salasar_logo.jpg", alt: "Salasar" },
  { src: "/Home-logos/Logo2-1.png", alt: "Lincoln University" },
];

/* ---------------- shared pieces ---------------- */

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  id?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="home-kicker m-0 mb-3 uppercase tracking-[0.14em]">{eyebrow}</p>
        <h2 id={id} className="m-0 text-3xl font-bold leading-tight tracking-tight text-pioneer-heading text-balance sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">{description}</p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex min-h-6 shrink-0 items-center gap-2 py-1 text-sm font-semibold text-pioneer-brand no-underline hover:underline"
        >
          {action.label}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      )}
    </div>
  );
}

/* ---------------- sections ---------------- */


function Hero() {
  return (
    <section id="home" className="pioneer-hero relative isolate overflow-hidden bg-brand-surface-strong text-white">

      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      >
        <source
          src="https://daffodilvarsity.edu.bd/hero.mp4"
          type="video/mp4"
        />
      </video>


      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,45,85,0.72)_0%,rgba(15,65,115,0.48)_45%,rgba(15,65,115,0.20)_100%)]"
      />


      {/* Mobile overlay for text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/20 lg:hidden"
      />

      {/* Subtle bottom fade */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-black/35 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-28 pt-16 sm:px-8 sm:pb-32 sm:pt-24 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:px-12 lg:pb-36 lg:pt-28">
        <div>
          <p className="home-reveal m-0 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Pioneer International Campus<span className="hidden sm:inline"> · Kandy</span>
          </p>

          <h1 className="home-reveal home-reveal-delay-1 mb-0 mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Learning that moves you <span className="text-success">forward.</span>
          </h1>

          <p className="home-reveal home-reveal-delay-2 mb-0 mt-6 max-w-xl text-base leading-relaxed text-white/85 text-pretty sm:text-lg">
            Internationally recognised UK qualifications, practical industry-focused teaching and a supportive campus community — from your first diploma to your master&apos;s degree.
          </p>

          <div className="home-reveal home-reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/qualifications"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-brand-navy no-underline shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface motion-reduce:transition-none"
            >
              Explore programmes
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>

            <Link
              href="/apply-now"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/5 px-6 text-sm font-semibold text-white no-underline backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Apply now
            </Link>
          </div>
        </div>

        <aside
          aria-label="Next intake"
          className="home-reveal home-reveal-delay-3 hidden rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/20 backdrop-blur-md lg:block"
        >
          <p className="m-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
            <CalendarDays aria-hidden="true" className="size-4 text-green-text" />
            Next intake
          </p>

          <p className="mb-0 mt-3 text-2xl font-bold leading-tight text-white">
            January 2027
          </p>

          <p className="mb-0 mt-2 text-sm leading-relaxed text-white/80">
            Applications are open for diploma, HND, degree and postgraduate programmes.
          </p>

          <ul className="m-0 mt-5 flex list-none flex-col gap-3 border-t border-white/15 p-0 pt-5 text-sm text-white/90">
            {["UK-recognised awarding bodies", "Personal admissions guidance", "Flexible payment plans"].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-green-text" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/admissions"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white no-underline hover:underline"
          >
            How to apply
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </aside>
      </div>
    </section>
  );
}


function StatsBar() {
  return (
    <section aria-label="Pioneer at a glance" className="home-flush relative z-10 -mt-16 px-4 sm:-mt-20 sm:px-8">
      <dl className="mx-auto m-0 grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-pioneer-border bg-card shadow-xl shadow-brand-navy/5 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-1 p-5 sm:p-7 ${index % 2 === 1 ? "border-l border-pioneer-border" : ""} ${index >= 2 ? "border-t border-pioneer-border lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="order-2 m-0 text-xs font-medium leading-snug text-pioneer-muted sm:text-sm">{stat.label}</dt>
            <dd className="order-1 m-0 text-2xl font-bold tracking-tight text-pioneer-brand sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SubjectAreas() {
  return (
    <section className="bg-background px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="areas-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="areas-heading"
          eyebrow="Programmes"
          title="Find the right qualification for your future"
          description="Choose a subject area to see every diploma, HND, degree and postgraduate pathway available at Pioneer."
          action={{ label: "View all qualifications", href: "/qualifications" }}
        />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAreas.slice(0, 6).map(({ slug, title, description, href, count, Icon }) => (<li key={slug}>
            <Link
              href={href}
              className="group flex h-full flex-col rounded-2xl border border-pioneer-border bg-card p-6 no-underline transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-brand-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-secondary text-pioneer-brand ring-1 ring-inset ring-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-pioneer-muted">
                  {count} {count === 1 ? "programme" : "programmes"}
                </span>
              </div>
              <h3 className="mb-0 mt-6 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-0 mt-2 line-clamp-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-pioneer-brand">
                View programmes
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </Link>
          </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-muted px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-pioneer-border shadow-xl shadow-brand-navy/10">
            <Image
              src="/images/education-next-step.jpg"
              alt="Students learning together at Pioneer International Campus"
              width={1408}
              height={768}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl border border-pioneer-border bg-card p-4 shadow-lg sm:left-auto sm:right-8 sm:w-80">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-green-text">
              <GraduationCap aria-hidden="true" className="size-5" />
            </span>
            <p className="m-0 text-sm font-medium leading-snug text-pioneer-heading">
              Personal guidance from application to graduation.
            </p>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <p className="home-kicker m-0 mb-3 uppercase tracking-[0.14em]">About Pioneer</p>
          <h2 className="m-0 text-3xl font-bold leading-tight tracking-tight text-pioneer-heading text-balance sm:text-4xl">
            Education for the next step — and beyond.
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-pioneer-text">
            <p className="m-0">
              Pioneer International Campus is a forward-thinking higher education institution in Kandy. From undergraduate to postgraduate and professional pathways, we give learners the knowledge, skills, guidance and confidence to reach their academic and career goals.
            </p>
            <p className="m-0">
              Modern teaching, experienced educators, research, industry connections and a supportive community come together so that every learner builds more than a qualification.
            </p>
          </div>
          <ul className="m-0 mt-7 grid list-none grid-cols-2 gap-3 p-0">
            {["Critical thinking", "Creativity", "Leadership", "Adaptability"].map((value) => (
              <li key={value} className="flex items-center gap-2.5 rounded-xl border border-pioneer-border bg-card px-4 py-3 text-sm font-medium text-pioneer-heading">
                <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-green-text" />
                {value}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="home-primary-link group mt-8 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold no-underline transition-transform motion-reduce:transition-none"
          >
            More about Pioneer
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyPioneer() {
  return (
    <section className="bg-background px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="why-heading"
          eyebrow="Why Pioneer"
          title="Built around your goals"
          description="A reputed institute offering on- and off-campus study in management, IT, psychology, languages and more, in partnership with UK awarding bodies."
        />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ title, description, Icon }) => (
            <li key={title} className="flex flex-col rounded-2xl border border-pioneer-border bg-card p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-secondary text-pioneer-brand ring-1 ring-inset ring-primary/10">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mb-0 mt-5 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pathways() {
  return (
    <section id="academics" className="bg-muted px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="pathways-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="pathways-heading"
          eyebrow="Your next chapter"
          title="A pathway for every stage"
          description="Whether you are leaving school, changing careers or ready to lead, there is a route that moves you forward."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {pathways.map(({ title, description, href, Icon }, index) => (
            <Link
              key={title}
              href={href}
              className="group relative flex min-h-60 flex-col overflow-hidden rounded-2xl border border-pioneer-border bg-card p-7 no-underline transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden="true"
                data-index={String(index + 1).padStart(2, "0")}
                className="pathway-index absolute right-6 top-5 text-6xl font-bold leading-none text-pioneer-brand/[0.07]"
              />
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mb-0 mt-6 text-xl font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-pioneer-brand">
                Learn more
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intakes() {
  return (
    <section className="bg-background px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="intakes-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="intakes-heading"
          eyebrow="Upcoming intakes"
          title="What's starting soon"
          action={{ label: "Events calendar", href: "/community/events-calendar" }}
        />
        <ul className="m-0 grid list-none gap-4 p-0 lg:grid-cols-2">
          {intakes.map((intake) => (
            <li key={intake.title}>
              <Link
                href={intake.href}
                className="group flex items-center gap-5 rounded-2xl border border-pioneer-border bg-card p-5 no-underline transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6"
              >
                <div className="flex size-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-surface text-white">
                  <span className="text-2xl font-bold leading-none">{intake.day}</span>
                  <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/80">{intake.month}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{intake.title}</h3>
                  <p className="m-0 mt-1.5 flex items-start gap-1.5 text-sm text-pioneer-text">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                    {intake.location}
                  </p>
                </div>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-pioneer-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


function Partners() {
  const repeatedLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <section
      className="border-y border-pioneer-border bg-muted px-4 py-12 sm:px-8"
      aria-label="Academic partners and awarding bodies"
    >
      <div className="mx-auto max-w-7xl">
        <p className="m-0 mb-8 text-center text-sm font-medium text-pioneer-muted">
          In partnership with recognised awarding bodies and universities
        </p>

        <div className="home-logo-marquee">
          <div className="home-logo-marquee-track">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="home-logo-marquee-group"
                aria-hidden={group === 1}
              >
                {repeatedLogos.map((logo, index) => (
                  <div className="home-logo-marquee-item" key={`${logo.src}-${index}`}>
                    <Image
                      src={logo.src}
                      alt={group === 0 ? logo.alt : ""}
                      width={180}
                      height={90}
                      className="h-auto max-h-14 w-auto max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


function CallToAction() {
  return (
    <section id="admissions" className="home-flush px-4 py-20 sm:px-8 sm:py-24">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-surface px-6 py-14 text-white sm:px-12 sm:py-16">
        <Image src="/images/home-cta-bg.jpg" alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-surface via-brand-surface/90 to-brand-surface/40" />
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="m-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Take the next step
            </p>
            <h2 className="mb-0 mt-3 text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
              Your goals deserve a clear path forward.
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-white/85">
              Talk to our admissions team about the right programme for you, or start your application today.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Link
              href="/apply-now"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-brand-navy no-underline shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface motion-reduce:transition-none"
            >
              Apply now
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/35 px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contact admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    {
      label: "Visit us",
      value: "333/1 William Gopallawa Mawatha, Kandy, Sri Lanka",
      href: "https://maps.google.com/?q=333%2F1+William+Gopallawa+Mawatha%2C+Kandy%2C+Sri+Lanka",
      Icon: MapPin,
      external: true,
    },
    { label: "Call us", value: "+94 77 778 4784", href: "tel:+94777784784", Icon: Phone },
    { label: "Email us", value: "info@pioneereducations.com", href: "mailto:info@pioneereducations.com", Icon: Mail },
  ];

  return (
    <section id="contact" className="bg-muted px-4 py-20 sm:px-8 sm:py-24" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div>
          <p className="home-kicker m-0 mb-3 uppercase tracking-[0.14em]">We&apos;re here to help</p>
          <h2 id="contact-heading" className="m-0 text-3xl font-bold leading-tight tracking-tight text-pioneer-heading text-balance sm:text-4xl">
            Start a conversation.
          </h2>
          <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text">
            Reach out to Pioneer International Campus in Kandy. We&apos;d be glad to help you explore what comes next.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline hover:underline">
            Send us a message
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <address className="not-italic">
          <ul className="m-0 grid list-none gap-3 p-0">
            {rows.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-pioneer-border bg-card p-4 no-underline transition-colors hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-pioneer-brand">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-muted">{label}</span>
                    <span className="break-words text-sm font-medium text-pioneer-heading sm:text-base">{value}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-pioneer-muted transition-colors group-hover:text-pioneer-brand" />
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <StatsBar />
      <SubjectAreas />
      <About />
      <WhyPioneer />
      <Pathways />
      <Intakes />
      <Partners />
      <HomeTestimonials />
      <CallToAction />
      <Contact />
    </main>
  );
}
