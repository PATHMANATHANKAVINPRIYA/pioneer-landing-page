import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Eye,
  GraduationCap,
  Globe,
  HeartHandshake,
  Lightbulb,
  Quote,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

const coreValues: Array<{
  title: string;
  description: string;
  points: string[];
  Icon: LucideIcon;
}> = [
  {
    title: "Academic Excellence",
    description:
      "We pursue high standards in teaching, learning, and assessment so every qualification carries real meaning.",
    points: ["Quality, well-structured programmes", "Experienced educators", "Learning shaped around outcomes"],
    Icon: GraduationCap,
  },
  {
    title: "Innovation & Enterprise",
    description:
      "We encourage curiosity, creative problem solving, and the confidence to turn ideas into action.",
    points: ["Research and innovation", "Creative, critical thinking", "Practical, real-world projects"],
    Icon: Lightbulb,
  },
  {
    title: "Access & Inclusion",
    description:
      "We welcome learners from different backgrounds and support each of them to take the next step.",
    points: ["Guidance from first enquiry", "Clear pathways for every stage", "A campus where everyone belongs"],
    Icon: HeartHandshake,
  },
  {
    title: "Integrity & Accountability",
    description:
      "We act honestly, communicate clearly, and take responsibility for the experience we offer learners.",
    points: ["Transparent communication", "Ethical, responsible practice", "Commitment to our learners"],
    Icon: ShieldCheck,
  },
  {
    title: "Global Perspective",
    description:
      "We prepare learners to adapt, collaborate, and contribute in a world that keeps changing.",
    points: ["Modern learning methods", "Adaptable, future-ready skills", "Industry-focused outlook"],
    Icon: Globe,
  },
  {
    title: "Student Success & Community",
    description:
      "We build a supportive community where learners are encouraged to explore their potential and grow.",
    points: ["Supportive campus community", "Leadership opportunities", "Guidance beyond the classroom"],
    Icon: Users,
  },
];

const pursuits = [
  "Quality education that builds knowledge, skills, and confidence.",
  "Practical learning connected to real challenges.",
  "Industry connections that bring education closer to the professional world.",
  "A supportive community that helps every learner move forward.",
];

const attributes = [
  { title: "Critical thinking", description: "Question, analyse, and decide with clarity." },
  { title: "Creativity", description: "Explore new ideas and approaches with confidence." },
  { title: "Leadership", description: "Guide others and take responsibility for results." },
  { title: "Adaptability", description: "Stay ready for a world that keeps changing." },
];

const valuesInAction: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  {
    title: "Learn with purpose",
    description: "Study undergraduate, postgraduate, and professional pathways built around your goals.",
    href: "/#academics",
    Icon: BookOpen,
  },
  {
    title: "Put knowledge to work",
    description: "Practical learning, research, and industry connections make ideas useful.",
    href: "/#learning-approach",
    Icon: Compass,
  },
  {
    title: "Grow in community",
    description: "Find a supportive campus that encourages you to explore what is possible.",
    href: "/#campus-life",
    Icon: Users,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
      <p className="home-kicker m-0">{eyebrow}</p>
      <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="m-0 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function MissionHero() {
  return (
    <section className="pioneer-hero mv-hero" aria-labelledby="mission-heading">
      <Image
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
        alt="Students walking together across the Pioneer campus"
        fill
        priority
        sizes="100vw"
        className="home-hero-image"
      />
      <div className="home-hero-scrim" aria-hidden="true" />
      <div className="home-hero-content mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-10 sm:px-8 sm:py-24 lg:px-12">
        <p className="home-hero-eyebrow home-reveal m-0 mb-3 border-l-4 pl-3 text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm">
          About Pioneer International
        </p>
        <h1
          id="mission-heading"
          className="home-reveal home-reveal-delay-1 m-0 max-w-3xl text-4xl font-bold leading-[1.08] text-balance sm:text-6xl"
        >
          Mission &amp; Values
        </h1>
        <p className="home-reveal home-reveal-delay-2 mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pretty sm:mt-6 sm:text-xl">
          The principles that guide everything we do at Pioneer International Campus.
        </p>
      </div>
    </section>
  );
}

function MissionVisionCards() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-label="Mission and vision">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        <article className="mv-reveal flex flex-col items-start gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/15">
            <Target aria-hidden="true" className="size-5" />
          </span>
          <h2 className="m-0 text-2xl font-bold">Our Mission</h2>
          <p className="m-0 text-base leading-relaxed text-pretty sm:text-lg">
            To bring learners quality education, practical learning, and industry-focused pathways that build the knowledge, skills, and confidence they need to reach their academic and career goals.
          </p>
        </article>
        <article className="mv-reveal flex flex-col items-start gap-4 rounded-2xl bg-success p-6 text-success-foreground sm:p-8">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-black/10">
            <Eye aria-hidden="true" className="size-5" />
          </span>
          <h2 className="m-0 text-2xl font-bold">Our Vision</h2>
          <p className="m-0 text-base leading-relaxed text-pretty sm:text-lg">
            To be a forward-thinking institution where every learner is encouraged to explore their potential, discover new possibilities, and build a future with purpose.
          </p>
        </article>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="vision-heading">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="mv-reveal flex flex-col items-start">
          <p className="home-kicker mb-3 mt-0">Where we are headed</p>
          <h2 id="vision-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Education that builds more than qualifications.
          </h2>
          <p className="mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty">
            We believe education should develop critical thinking, creativity, leadership, and the ability to adapt to a changing world. Our approach goes beyond the classroom, combining modern learning methods, experienced educators, research, innovation, and a supportive campus community.
          </p>
          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
              alt="A lecturer mentoring students around a table in a bright seminar room"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mv-reveal rounded-2xl border border-pioneer-border bg-card p-6 sm:p-8">
          <h3 className="m-0 text-xl font-semibold text-pioneer-heading">How we pursue our vision</h3>
          <ul className="mb-0 mt-6 flex list-none flex-col gap-4 p-0">
            {pursuits.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text sm:text-base">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CoreValuesSection() {
  return (
    <section id="core-values" className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="core-values-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
          <p className="home-kicker m-0">What we stand for</p>
          <h2 id="core-values-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Our Core Values
          </h2>
          <p className="m-0 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            These values shape how we teach, support learners, and work together as a campus.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {coreValues.map(({ title, description, points, Icon }) => (
            <li key={title} className="mv-reveal home-pathway-card flex flex-col items-start p-5 sm:p-6">
              <span className="home-icon-frame mb-5 inline-flex size-11 items-center justify-center rounded-xl">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-pioneer-text">{description}</p>
              <ul className="m-0 flex list-none flex-col gap-2 border-t border-pioneer-border p-0 pt-4">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-pioneer-text">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AttributesSection() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="attributes-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
          <p className="home-kicker m-0">The Pioneer graduate</p>
          <h2 id="attributes-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Qualities we help every learner build.
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-0 border-t border-pioneer-border p-0 sm:grid-cols-2 lg:grid-cols-4">
          {attributes.map(({ title, description }, index) => (
            <li
              key={title}
              className={`mv-reveal py-6 sm:px-6 ${index % 2 === 0 ? "sm:pl-0" : ""} ${index > 0 ? "lg:border-l lg:border-pioneer-border" : ""} ${index === 2 ? "lg:pl-6" : ""}`}
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="home-learning-dot" aria-hidden="true" />
                <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              </div>
              <p className="m-0 text-sm leading-relaxed text-pioneer-text">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ValuesInActionSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="action-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Values in action"
          title="See what our values look like in practice."
          description="Explore the parts of Pioneer where our mission turns into everyday learning."
        />
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3 md:gap-5">
          {valuesInAction.map(({ title, description, href, Icon }) => (
            <li key={title} className="mv-reveal">
              <Link
                href={href}
                className="group flex h-full flex-col items-start gap-3 rounded-2xl border border-pioneer-border bg-card p-5 text-card-foreground no-underline transition hover:-translate-y-1 hover:border-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:p-6"
              >
                <Icon aria-hidden="true" className="size-6 text-pioneer-brand" />
                <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
                <span className="text-sm leading-relaxed text-pioneer-text">{description}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-pioneer-brand">
                  Learn more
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

function QuoteBanner() {
  return (
    <section className="bg-primary px-4 py-14 text-primary-foreground sm:px-8 sm:py-20" aria-label="Our promise">
      <figure className="mv-reveal mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-success text-success-foreground">
          <Quote aria-hidden="true" className="size-5" />
        </span>
        <blockquote className="m-0 text-xl font-semibold leading-snug text-balance sm:text-3xl">
          Our mission is not just to educate minds, but to ignite passions, foster leadership, and empower individuals to make meaningful contributions to society.
        </blockquote>
        <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/80">
          Pioneer International Campus
        </figcaption>
      </figure>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="mission-cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="home-kicker mb-3 mt-0">Be part of Pioneer</p>
          <h2 id="mission-cta-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Build a future with purpose.
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text">
            Talk with our team about study pathways and how Pioneer can support your next step.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/#admissions" className="home-primary-link group">
            Apply now
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
          <Link href="/#contact" className="home-secondary-link mv-outline-link">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function MissionValuesPage() {
  return (
    <main>
      <MissionHero />
      <MissionVisionCards />
      <VisionSection />
      <CoreValuesSection />
      <AttributesSection />
      <ValuesInActionSection />
      <QuoteBanner />
      <ClosingCta />
    </main>
  );
}
