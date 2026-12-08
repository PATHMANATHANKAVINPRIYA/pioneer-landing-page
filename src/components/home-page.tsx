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
      <PathwaysSection />
      <LearningSection />
      <CampusSection />
      <AdmissionsSection />
      <ContactSection />
    </main>
  );
}
