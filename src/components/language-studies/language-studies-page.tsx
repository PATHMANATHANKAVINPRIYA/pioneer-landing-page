import Link from "next/link";
import { ArrowRight, BookOpen, Globe2, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const levels = ["DIPLOMA", "HND", "DEGREE"];

const courses = [
  {
    title: "DIPLOMA IN ENGLISH",
    description:
      "Build strong English communication skills for academic, professional, and everyday success.",
    Icon: BookOpen,
    level: "Diploma",
    href: "/language-studies/diploma-in-english",
  },
  {
    title: "IELTS",
    description:
      "Prepare for the IELTS exam with focused training to improve your confidence and performance.",
    Icon: GraduationCap,
    level: "Test Preparation",
    href: "/language-studies/ielts",
  },
  {
    title: "JAPAN - JFT",
    description:
      "Develop Japanese language skills and prepare for the JFT with practical, structured learning.",
    Icon: Globe2,
    level: "Language Programme",
    href: "/language-studies/japan-jft-ssw",
  },
];

export default function LanguageStudiesPage() {
  return (
    <main>
      <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground">
              Language Studies
            </Badge>
            <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
              More than just a place to get an education.
            </h1>
            <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
              Discover language programmes that open doors to global opportunities, confidence, and communication.
            </p>
          </div>

          <Card className="gap-0 border-primary-foreground/15 bg-primary-foreground/10 py-0 text-primary-foreground shadow-none">
            <CardContent className="p-6">
              <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">Find Courses</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {levels.map((level) => (
                  <span
                    key={level}
                    className="inline-flex rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-semibold tracking-wide"
                  >
                    {level}
                  </span>
                ))}
              </div>
              <p className="mb-0 mt-5 text-sm leading-relaxed text-primary-foreground/85 text-pretty">
                The Level 3 qualifications improve subject knowledge and study skills, and prepare learners for undergraduate courses at UK universities.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="language-courses-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Find Courses</p>
          <h2
            id="language-courses-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Language Programmes
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Choose a pathway that helps you build skills for study, work, and international opportunities.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {courses.map(({ title, description, Icon, level, href }) => (
              <Card key={title} className="gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <Badge variant="secondary" className="bg-success/15 text-success">
                      {level}
                    </Badge>
                  </div>

                  <h3 className="mt-6 mb-0 text-2xl font-bold leading-tight text-pioneer-heading">
                    {title}
                  </h3>
                  <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">
                    {description}
                  </p>

                  <Link href={href} className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-pioneer-brand no-underline">
                    <span>Learn more</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
