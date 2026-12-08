import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpenCheck,
  Compass,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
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
      <Image
        src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1800&q=80"
        alt="University students collaborating in a campus study space"
        fill
        priority
        sizes="100vw"
        className="home-hero-image"
      />
      <div className="home-hero-scrim" aria-hidden="true" />
      <div className="home-hero-content mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-8 sm:px-8 sm:py-20 lg:px-12">
        <p className="home-hero-eyebrow home-reveal m-0 mb-3 border-l-4 pl-3 text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm">
          Pioneer International Campus <span aria-hidden="true">·</span> Kandy, Sri Lanka
        </p>
        <h1 className="home-reveal home-reveal-delay-1 m-0 max-w-3xl text-3xl font-bold leading-[1.08] text-balance sm:text-6xl">
          Learning that moves you forward.
        </h1>
        <p className="home-reveal home-reveal-delay-2 mb-0 mt-4 max-w-2xl text-sm leading-relaxed text-pretty sm:mt-6 sm:text-xl">
          Quality education and practical, industry-focused pathways for your future.
        </p>
        <div className="home-reveal home-reveal-delay-3 mt-5 flex w-full flex-wrap items-center gap-3 sm:mt-9 sm:w-auto">
          <a href="#academics" className="home-primary-link group">
            Explore study pathways
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </a>
          <a href="#contact" className="home-secondary-link">
            Talk to our team
          </a>
        </div>
        <a href="#about" className="home-scroll-link mt-10 hidden items-center gap-2 text-xs font-medium sm:inline-flex">
          Discover Pioneer
          <ArrowDownRight aria-hidden="true" className="size-4" />
        </a>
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
            <p className="mb-3 mt-0 text-xs font-semibold uppercase tracking-[0.16em] text-pioneer-accent">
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
              <span className="home-icon-frame mb-8 inline-flex size-11 items-center justify-center rounded-xl">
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
    <section id="admissions" className="home-section bg-muted px-4 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="home-kicker mb-3 mt-0">Take the next step</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Your goals deserve a clear path forward.
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text">
            Talk with our team about study pathways and the opportunities ahead.
          </p>
        </div>
        <a href="#contact" className="home-primary-link shrink-0">
          Contact Pioneer
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </a>
      </div>
    </section>
  );
}

const qualificationAreas = [
  { title: "Business", href: "/admissions/undergraduate-admissions" },
  { title: "Computing", href: "/admissions/undergraduate-admissions" },
  { title: "Accountancy", href: "/admissions/undergraduate-admissions" },
  { title: "Education", href: "/admissions/undergraduate-admissions" },
  { title: "Health", href: "/admissions/undergraduate-admissions" },
  { title: "Language", href: "/language-studies" },
  { title: "Modeling", href: "/admissions/undergraduate-admissions" },
];

function QualificationsSection() {
  return (
    <section className="home-section bg-background px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="qualifications-heading">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">UK Qualifications</p>
            <h2 id="qualifications-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              We&apos;re offering internationally recognized UK qualifications
            </h2>
          </div>
          <a href="/admissions" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
            More Details
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {qualificationAreas.map((area) => (
            <a
              key={area.title}
              href={area.href}
              className="group rounded-2xl border border-pioneer-border bg-card p-5 text-card-foreground no-underline shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none"
            >
              <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{area.title}</h3>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand">
                {area.title === "Modeling" ? "More Details" : "Read More"}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </a>
          ))}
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
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
            alt="Students receiving guidance and support"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="home-kicker m-0 mb-3">Career Guidance</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            We position our students at the forefront of their field by career guidance.
          </h2>
          <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
            We bring more than 5 years’ senior experience forging collaborations across government, private sector and international forums.
          </p>
          <a href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
            READ MORE
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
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
          <a href="/community/events-calendar" className="hidden items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline sm:inline-flex">
            SEE ALL EVENTS
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {[
            { day: "15", month: "Jan", title: "HND IN CYBER SECURITY", location: "ONLINE / PHYSICAL" },
            { day: "10", month: "Jan", title: "Diploma in Fashion Modeling", location: "PIONEER INTERNATIONAL CAMPUS - KANDY , SRI LANKA" },
          ].map((event) => (
            <article key={event.title} className="flex gap-5 rounded-2xl border border-pioneer-border bg-card p-5 shadow-sm">
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <span className="text-2xl font-bold leading-none">{event.day}</span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-wide">{event.month}</span>
              </div>
              <div>
                <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{event.title}</h3>
                <p className="m-0 mt-2 text-sm leading-relaxed text-pioneer-text">{event.location}</p>
              </div>
            </article>
          ))}
        </div>

        <a href="/community/events-calendar" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline sm:hidden">
          SEE ALL EVENTS
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const items = [
    { title: "Recognition", description: "Pioneer education is currently accredited in the UK to run Level 3,4, 5, 6 and 7 leading to both Bachelors Degree and Masters Degree Programme from top UK Universities." },
    { title: "Flexible delivery model", description: "Balance Work, Family & Study With Flexible Learning Options ---Blended Learning Option ---" },
    { title: "Low Tuition Fees", description: "Low Tuition Fees for local and International Students with easy payment method." },
    { title: "Interpersonal skills", description: "Forging relationships between multi-national corporations, governments and global NGOs begins with connections between students." },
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
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-pioneer-border bg-card p-5 shadow-sm">
              <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{item.title}</h3>
              <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">{item.description}</p>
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
            <MapPin aria-hidden="true" className="size-5 shrink-0" />
            <span>333/1 William Gopallawa Mawatha, Kandy, Sri Lanka</span>
          </a>
          <a className="home-contact-row" href="tel:+94777784784">
            <Phone aria-hidden="true" className="size-5 shrink-0" />
            <span>+94 77 778 4784</span>
          </a>
          <a className="home-contact-row" href="mailto:info@pioneereducations.com">
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            <span>info@pioneereducations.com</span>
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
      <CareerGuidanceSection />
      <WhyChooseUsSection />
      <EventsSection />
      <CampusSection />
      <AdmissionsSection />
      <PartnersMarquee />
      <ContactSection />
    </main>
  );
}
