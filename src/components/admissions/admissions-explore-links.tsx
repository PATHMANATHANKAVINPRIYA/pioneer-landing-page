import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, Landmark, Users, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const items: Array<{ title: string; subtitle: string; href: string; Icon: LucideIcon }> = [
  {
    title: "Undergraduate",
    subtitle: "Diploma, HND & Degree Pathways",
    href: "/admissions/undergraduate-admissions",
    Icon: GraduationCap,
  },
  {
    title: "Graduate",
    subtitle: "Master’s, PGD & Doctorate Programmes",
    href: "/admissions/graduate-admissions",
    Icon: Landmark,
  },
  {
    title: "International Students",
    subtitle: "International Study Opportunities",
    href: "/admissions/international-students",
    Icon: Users,
  },
  {
    title: "Tuition & Costs",
    subtitle: "Understand Your Study Investment",
    href: "/admissions/tuition-costs",
    Icon: FileText,
  },
];

export default function AdmissionsExploreLinks() {
  return (
    <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="admissions-links-heading">
      <div className="mx-auto max-w-7xl">
        <p className="home-kicker m-0 mb-3">Explore Admissions</p>
        <h2 id="admissions-links-heading" className="m-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
          Find the Right Path for You
        </h2>
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
          {items.map(({ title, subtitle, href, Icon }) => (
            <li key={title}>
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <Link href={href} className="group flex h-full flex-col no-underline">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <p className="m-0 text-xs font-semibold uppercase tracking-wide text-pioneer-brand">{subtitle}</p>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-pioneer-brand">
                      Explore
                      <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </CardContent>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
