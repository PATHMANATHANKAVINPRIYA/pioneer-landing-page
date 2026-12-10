import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarClock,
  Compass,
  GraduationCap,
  HeartPulse,
  Languages,
  Lightbulb,
  Mail,
  MapPin,
  Monitor,
  Phone,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

const pathways = [
  {
    title: "Undergraduate studies",
    description: "Build a strong academic foundation and take your first steps toward a future with purpose.",
    Icon: BookOpenCheck,
  },
  {
    title: "Postgraduate studies",
    description: "Take your knowledge further through a pathway shaped around your academic and career goals.",
    Icon: Lightbulb,
  },
  {
    title: "Professional pathways",
    description: "Develop practical skills and confidence for the next stage of your professional journey.",
    Icon: Compass,
  },
];

const learningPillars = [
  {
    id: "practical-learning",
    title: "Practical learning",
    description: "Connect what you learn to real challenges and build the confidence to put your knowledge into practice.",
  },
  {
    id: "industry-connections",
    title: "Industry connections",
    description: "Bring education closer to the professional world through industry-focused learning and connections.",
  },
  {
    id: "research-and-innovation",
    title: "Research & innovation",
    description: "Explore ideas, develop critical thinking and creativity, and stay ready to adapt as the world changes.",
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
        <p className="m-0 max-w-2xl text-base leading-relaxed text-pioneer-text sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function HomeHero() {
  return (
    <section id="home" className="pioneer-hero home-hero">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="home-hero-image absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src="https://daffodilvarsity.edu.bd/hero.mp4" type="video/mp4" />
      </video>
      <div className="home-hero-scrim" aria-hidden="true" />
      <div className="home-hero-content mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <p className="home-hero-eyebrow home-reveal m-0 mb-4 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm sm:text-xs">
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Pioneer International Campus
          </span>
          <span className="hidden items-center gap-2 whitespace-nowrap text-white/70 sm:inline-flex">
            <span aria-hidden="true">·</span> Kandy, Sri Lanka
          </span>
        </p>
        <h1 className="home-reveal home-reveal-delay-1 m-0 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Learning that moves you forward.
        </h1>
        <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pretty text-white/85 sm:mt-6 sm:text-lg">
          Quality education and practical, industry-focused pathways for your future.
        </p>
        <div className="home-reveal home-reveal-delay-3 mt-7 flex w-full flex-wrap items-center gap-3 sm:mt-9 sm:w-auto">
          <a href="#academics" className="home-primary-link group">
            Explore study pathways
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </a>
          <a href="#contact" className="home-secondary-link">
            Talk to our team
          </a>
        </div>

        <div className="home-reveal home-reveal-delay-3 mt-10 grid w-full max-w-3xl grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {[
            { Icon: GraduationCap, label: "UK-recognised qualifications" },
            { Icon: Users, label: "Supportive campus community" },
            { Icon: Building2, label: "Industry-focused learning" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 text-sm text-white/90">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <Icon aria-hidden="true" className="size-4 text-success" />
              </span>
              <span className="font-medium leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <div>
          <p id="about-pioneer-international" className="home-kicker mb-3 mt-0">
            A campus built around possibility
          </p>
          <h2 className="mb-6 mt-0 max-w-3xl text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Education for the next step—and beyond.
          </h2>
          <div className="flex max-w-3xl flex-col gap-4 text-base leading-relaxed text-pioneer-text">
            <p className="m-0">
              Pioneer International Campus is a forward-thinking higher education institution committed to creating meaningful opportunities for students through quality education, practical learning, and industry-focused programmes. From undergraduate studies to postgraduate and professional pathways, we provide learners with the knowledge, skills, guidance, and confidence they need to move towards their academic and career goals.
            </p>
            <p className="m-0">
              Our approach goes beyond the classroom, combining modern learning methods, experienced educators, research, innovation, industry connections, and a supportive campus community. We believe education should not only build qualifications, but also develop critical thinking, creativity, leadership, and the ability to adapt to a changing world.
            </p>
            <p className="m-0">
              At Pioneer, every learner is encouraged to explore their potential, discover new possibilities, and build a future with purpose.
            </p>
          </div>
        </div>
        <aside className="home-values-panel flex flex-col justify-between gap-8 p-6 sm:p-8">
          <div>
            <p className="mb-3 mt-0 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
              The Pioneer approach
            </p>
            <h3 id="mission-and-values" className="m-0 text-2xl font-semibold leading-tight text-balance sm:text-3xl">
              More than a qualification.
            </h3>
            <p className="mb-0 mt-4 text-sm leading-relaxed sm:text-base">
              An education should help you think clearly, act with confidence, and see new possibilities.
            </p>
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-3 border-t border-white/20 pt-5 p-0 text-sm font-medium sm:text-base">
            <li>Critical thinking</li>
            <li>Creativity</li>
            <li>Leadership</li>
            <li>Adaptability</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

function PathwaysSection() {
  return (
    <section id="academics" className="home-section bg-muted px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Your next chapter"
          title="Find a pathway that moves you forward."
          description="Explore study options designed to support your academic interests and professional ambitions."
        />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {pathways.map(({ title, description, Icon }) => (
            <article key={title} className="home-pathway-card flex min-h-56 flex-col items-start p-5 sm:p-6">
              <span className="home-icon-frame mb-8 inline-flex size-11 items-center justify-center rounded-xl ring-1 ring-inset ring-pioneer-brand/10">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mb-2 mt-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="m-0 text-sm leading-relaxed text-pioneer-text">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningSection() {
  return (
    <section id="learning-approach" className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Learning beyond the classroom"
          title="Knowledge grows when you put it to work."
          description="Modern learning methods, experienced educators, research, innovation, and industry connections come together to make learning meaningful."
        />
        <div className="grid gap-0 border-t border-pioneer-border md:grid-cols-3">
          {learningPillars.map(({ id, title, description }, index) => (
            <article
              key={id}
              id={id}
              className={`home-learning-item py-6 md:px-6 ${index === 0 ? "md:pl-0" : "md:border-l md:border-pioneer-border"}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="home-learning-dot" aria-hidden="true" />
                <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              </div>
              <p className="m-0 text-sm leading-relaxed text-pioneer-text">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampusSection() {
  return (
    <section id="campus-life" className="home-campus-section px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <p className="home-kicker mb-3 mt-0">A community that moves with you</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-balance sm:text-4xl">
            Find your place. Discover what&apos;s possible.
          </h2>
        </div>
        <div className="flex flex-col gap-5">
          <p className="m-0 max-w-2xl text-base leading-relaxed sm:text-lg">
            Learning is stronger when you are supported. Join a campus community that encourages you to explore your potential, share ideas, and take on new challenges.
          </p>
          <a href="#contact" className="home-campus-link">
            Get to know Pioneer
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function AdmissionsSection() {
  return (
    <section id="admissions" className="home-cta-section home-section px-4 py-14 sm:px-8 sm:py-16">
      <Image
        src="/images/home-cta-bg.jpg"
        alt="Students collaborating at Pioneer International Campus"
        fill
        sizes="100vw"
        className="home-cta-image"
      />
      <div className="home-cta-scrim" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl text-white">
          <p className="mb-3 mt-0 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Take the next step
          </p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-balance sm:text-4xl">
            Your goals deserve a clear path forward.
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-white/85">
            Talk with our team about study pathways and the opportunities ahead.
          </p>
        </div>
        <Link href="/apply-now" className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-pioneer-to no-underline shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 motion-reduce:transition-none">
          Apply Now
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  );
}

const qualificationAreas = [
  { title: "Business", href: "/qualifications#business", Icon: BriefcaseBusiness },
  { title: "Computing", href: "/qualifications#computing", Icon: Monitor },
  { title: "Accountancy", href: "/qualifications#accountancy", Icon: Calculator },
  { title: "Education", href: "/qualifications#education", Icon: GraduationCap },
  { title: "Health", href: "/qualifications#health", Icon: HeartPulse },
  { title: "Language", href: "/qualifications#language", Icon: Languages },
  { title: "Modeling", href: "/qualifications#modeling", Icon: UserRound },
];

function QualificationsSection() {
  return (
    <section className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="qualifications-heading">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">UK qualifications</p>
            <h2 id="qualifications-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Internationally recognised UK qualifications
            </h2>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-7 text-pioneer-text">
              Choose a subject area and see the pathways available at Pioneer.
            </p>
          </div>
          <Link href="/qualifications" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline transition-colors hover:text-primary">
            View all qualifications
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {qualificationAreas.map((area, index) => {
            const Icon = area.Icon;
            return (
              <Link
                key={area.title}
                href={area.href}
                className="group flex flex-col rounded-2xl border border-pioneer-border bg-card p-6 no-underline shadow-sm transition-[border-color,box-shadow,background-color] duration-200 hover:border-primary/25 hover:bg-secondary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand ring-1 ring-inset ring-primary/10">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-xs font-medium tabular-nums text-pioneer-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="m-0 mt-8 text-xl font-semibold leading-snug text-pioneer-heading">
                  {area.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-pioneer-muted transition-colors duration-200 group-hover:text-pioneer-brand">
                  <span>View programmes</span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CareerGuidanceSection() {
  return (
    <section className="home-section bg-muted px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative overflow-hidden rounded-3xl border border-pioneer-border bg-card shadow-sm">
          <Image
            src="/images/vision-mentoring.png"
            alt="Career guidance at Pioneer International Campus"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-primary px-5 py-4 text-primary-foreground">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <GraduationCap aria-hidden="true" className="size-5 text-success" />
            </span>
            <p className="m-0 text-sm font-medium leading-snug">
              Personal guidance from application to graduation.
            </p>
          </div>
        </div>
        <div>
          <p className="home-kicker m-0 mb-3">Career Guidance</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            We position our students at the forefront of their field by career guidance.
          </h2>
          <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
            We bring more than 5 years’ senior experience forging collaborations across government, private sector and international forums.
          </p>
          <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline transition-colors hover:text-pioneer-brand/80">
            READ MORE
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function EventsSection() {
  return (
    <section className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="events-heading">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="home-kicker m-0 mb-3">Upcoming Events</p>
            <h2 id="events-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              What&apos;s happening at Pioneer
            </h2>
          </div>
          <Link href="/community/events-calendar" className="hidden items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline transition-colors hover:text-pioneer-brand/80 sm:inline-flex">
            SEE ALL EVENTS
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {[
            { day: "15", month: "Jan", title: "HND IN CYBER SECURITY", location: "ONLINE / PHYSICAL" },
            { day: "10", month: "Jan", title: "Diploma in Professional Modeling", location: "PIONEER INTERNATIONAL CAMPUS - KANDY , SRI LANKA" },
          ].map((event) => (
            <article
              key={event.title}
              className="group flex gap-4 rounded-2xl border border-pioneer-border bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-pioneer-brand/40 hover:shadow-md motion-reduce:transition-none sm:gap-5 sm:p-5"
            >
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground ring-1 ring-inset ring-white/10 sm:h-20 sm:w-20">
                <span className="text-2xl font-bold leading-none">{event.day}</span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground/80">{event.month}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center">
                <h3 className="m-0 text-lg font-semibold uppercase leading-snug text-pioneer-heading break-words">{event.title}</h3>
                <p className="m-0 mt-2 flex items-start gap-2 text-sm leading-relaxed text-pioneer-text break-words">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                  {event.location}
                </p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 self-center text-pioneer-brand opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
              />
            </article>
          ))}
        </div>

        <Link href="/community/events-calendar" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline sm:hidden">
          SEE ALL EVENTS
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const items = [
    {
      title: "Recognition",
      description: "Pioneer education is currently accredited in the UK to run Level 3,4, 5, 6 and 7 leading to both Bachelors Degree and Masters Degree Programme from top UK Universities.",
      Icon: BadgeCheck,
    },
    {
      title: "Flexible delivery model",
      description: "Balance Work, Family & Study With Flexible Learning Options ---Blended Learning Option ---",
      Icon: CalendarClock,
    },
    {
      title: "Low Tuition Fees",
      description: "Low Tuition Fees for local and International Students with easy payment method.",
      Icon: Wallet,
    },
    {
      title: "Interpersonal skills",
      description: "Forging relationships between multi-national corporations, governments and global NGOs begins with connections between students.",
      Icon: Users,
    },
  ];

  return (
    <section className="home-section bg-muted px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="why-choose-heading">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="home-kicker m-0 mb-3">Working Together</p>
          <h2 id="why-choose-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
            Working together, a professor and two students do world-class research in the lab, in the field, and even over breakfast.
          </p>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            The reputed higher education institute; offering on and off-campus education in Management, Leisure, Psychology, Languages and Information Technology, in partnership with UK awarding bodies.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-pioneer-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-pioneer-brand/40 hover:shadow-md motion-reduce:transition-none"
            >
              <span className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-secondary text-pioneer-brand ring-1 ring-inset ring-pioneer-brand/10">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
              <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const partnerLogos = [
  { src: "/Home-logos/qualifi_logo-1.jpg", alt: "Qualifi" },
  { src: "/Home-logos/mycampus_logo.jpg", alt: "MyCampus" },
  { src: "/Home-logos/salasar_logo.jpg", alt: "Salasar" },
  { src: "/Home-logos/Logo2-1.png", alt: "Partner logo" },
  { src: "/Home-logos/pioneer_logo.jpg", alt: "Pioneer" },
];

function PartnersMarquee() {
  const logos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="bg-background px-4 py-10 sm:px-8 sm:py-14 border-t border-pioneer-border" aria-label="Partners and recognitions">
      <div className="mx-auto max-w-7xl">
        <p className="home-kicker m-0 mb-6 text-center">Working Together</p>
        <div className="home-logo-marquee overflow-hidden">
          <div className="home-logo-marquee-track flex w-max items-center gap-10 sm:gap-14">
            {logos.map((logo, index) => (
              <div key={`${logo.src}-${index}`} className="flex h-16 w-28 shrink-0 items-center justify-center sm:h-20 sm:w-36">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={180}
                  height={90}
                  className="h-auto max-h-16 w-auto max-w-full object-contain sm:max-h-20"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="home-kicker mb-3 mt-0">We&apos;re here to help</p>
          <h2 id="stay-connected" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Start a conversation.
          </h2>
          <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text">
            Reach out to Pioneer International Campus in Kandy. We&apos;d be glad to help you explore what comes next.
          </p>
        </div>
        <address className="home-contact-panel not-italic">
          <a className="home-contact-row" href="https://maps.google.com/?q=333%2F1+William+Gopallawa+Mawatha%2C+Kandy%2C+Sri+Lanka" target="_blank" rel="noreferrer">
            <span className="home-contact-icon">
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-text/60">Visit us</span>
              <span>333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</span>
            </span>
          </a>
          <a className="home-contact-row" href="tel:+94777784784">
            <span className="home-contact-icon">
              <Phone aria-hidden="true" className="size-5 shrink-0" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-text/60">Call us</span>
              <span>+94 77 778 4784</span>
            </span>
          </a>
          <a className="home-contact-row" href="mailto:info@pioneereducations.com">
            <span className="home-contact-icon">
              <Mail aria-hidden="true" className="size-5 shrink-0" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-text/60">Email us</span>
              <span>info@pioneereducations.com</span>
            </span>
          </a>
        </address>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <AboutSection />
      <QualificationsSection />
      <PathwaysSection />
      <LearningSection />
      <CampusSection />
      <CareerGuidanceSection />
      <WhyChooseUsSection />
      <EventsSection />
      <AdmissionsSection />
      <PartnersMarquee />
      <ContactSection />
    </main>
  );
}
