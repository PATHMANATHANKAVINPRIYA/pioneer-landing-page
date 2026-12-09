import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  HeartPulse,
  Languages,
  Monitor,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { programmeAreas } from "@/components/programmes/programmes-data";

const areaImageById = new Map(programmeAreas.map((area) => [area.slug, area.image]));

type Area = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  subjects: string[];
  href: string;
  cta: string;
};

const areas: Area[] = [
  {
    id: "business",
    title: "Business",
    description:
      "Build practical business knowledge and leadership skills for modern workplaces and entrepreneurship.",
    Icon: BriefcaseBusiness,
    subjects: ["Business Management"],
    href: "/admissions/undergraduate-admissions",
    cta: "Explore Business",
  },
  {
    id: "computing",
    title: "Computing",
    description:
      "Develop in-demand digital and technical skills for the fast-growing technology sector.",
    Icon: Monitor,
    subjects: [
      "BSc (Hons) in Management Information Technology",
      "Certificate in Information Communication Technology",
      "Level 3 Diploma in Information Communication Technology",
      "Diploma In Graphic Designing",
      "MCSA 70-740",
      "Web Development",
      "Certificate in Web Development",
      "Level 4/5 Cyber Security",
      "Level 4/5 Information Technology",
      "Level 4/5 Networking",
    ],
    href: "/programmes/computing",
    cta: "Explore Computing",
  },
  {
    id: "accountancy",
    title: "Accountancy",
    description:
      "Gain a strong foundation in accounting practices, finance, and business decision-making.",
    Icon: Calculator,
    subjects: [
      "Computerized Accounting",
      "Financial Accounting",
      "Bookkeeping",
      "Business Finance",
      "Payroll & Tax Basics",
    ],
    href: "/admissions/undergraduate-admissions",
    cta: "Explore Accountancy",
  },
  {
    id: "education",
    title: "Education",
    description:
      "Prepare for a meaningful career in teaching, training, and educational support.",
    Icon: GraduationCap,
    subjects: [
      "Early Childhood Education",
      "Teaching & Learning Methods",
      "Classroom Management",
      "Educational Psychology",
      "Child Development",
    ],
    href: "/admissions/undergraduate-admissions",
    cta: "Explore Education",
  },
  {
    id: "health",
    title: "Health",
    description:
      "Learn essential knowledge and skills for health, wellbeing, and care-related pathways.",
    Icon: HeartPulse,
    subjects: [
      "Health & Social Care",
      "Public Health Basics",
      "Wellbeing & Support",
      "Healthcare Administration",
      "First Aid & Safety Awareness",
    ],
    href: "/admissions/undergraduate-admissions",
    cta: "Explore Health",
  },
  {
    id: "language",
    title: "Language",
    description:
      "Improve communication skills and open doors to global study and career opportunities.",
    Icon: Languages,
    subjects: [
      "Diploma in English",
      "IELTS Preparation",
      "Japanese Language (JFT / SSW Pathway)",
      "Spoken English",
      "Academic English",
    ],
    href: "/language-studies",
    cta: "Explore Language",
  },
  {
    id: "modeling",
    title: "Modeling",
    description:
      "Build confidence, professionalism, and practical skills for the fashion and modeling industry.",
    Icon: Sparkles,
    subjects: [
      "Fashion Modeling",
      "Runway & Presentation",
      "Personal Grooming",
      "Confidence & Communication",
      "Portfolio Development",
    ],
    href: "/admissions/undergraduate-admissions",
    cta: "Explore Modeling",
  },
];

const highlights = [
  "Internationally recognized UK pathways",
  "Practical, career-focused learning",
  "Flexible study options",
  "Supportive student guidance",
];

export default function QualificationsPage() {
  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-success">Qualifications</Badge>
          <p className="home-kicker m-0 mb-3 mt-5">UK Qualifications</p>
          <h1 className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            Find the right qualification for your future
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            We offer internationally recognized UK qualification pathways across key subject areas. Explore each area and discover subjects that match your goals.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-pioneer-border bg-card px-4 py-3 shadow-sm">
                <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-success" />
                <span className="text-sm font-medium text-pioneer-heading">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="subject-areas-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">Subject Areas</p>
            <h2 id="subject-areas-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Explore subjects by area
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Choose an area to see related subjects and pathways available at Pioneer International Campus.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {areas.map(({ id, title, description, Icon, subjects }) => {
              const image = areaImageById.get(id);
              return (
                <Link key={id} id={id} href={`/programmes/${id}`} className="group block h-full no-underline">
                  <Card className="h-full gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm transition-shadow group-hover:shadow-md motion-reduce:transition-none">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                      {image && (
                        <Image
                          src={image}
                          alt={`${title} qualifications at Pioneer International Campus`}
                          fill
                          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                        />
                      )}
                    </div>
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
                          <Icon aria-hidden="true" className="size-6" />
                        </span>
                        <Badge variant="secondary" className="bg-success/15 text-success">
                          {subjects.length} Subjects
                        </Badge>
                      </div>

                      <h3 className="mt-5 mb-0 text-2xl font-bold text-pioneer-heading group-hover:text-pioneer-brand">{title}</h3>
                      <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>

                      <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-pioneer-brand">
                        View Qualification
                        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-pioneer-border bg-card p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="home-kicker m-0 mb-3">Need Guidance?</p>
            <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">
              Not sure which qualification to choose?
            </h2>
            <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
              Our team can help you choose the right subject area and pathway based on your goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/apply-now" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80">
              Apply Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
