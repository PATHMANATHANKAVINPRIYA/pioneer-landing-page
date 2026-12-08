import Link from "next/link";
import {
  AppWindow,
  ArrowLeft,
  BadgePercent,
  Brain,
  BriefcaseBusiness,
  Calculator,
  CalendarDays,
  Globe,
  Laptop,
  MapPin,
  MessagesSquare,
  PenTool,
  Phone,
  Presentation,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const branch = {
  name: "Hatton",
  phoneDisplay: "077 2020 504",
  phoneHref: "tel:+94772020504",
  address: "No. 86/14, Dunbar Road, Hatton",
  website: "www.pioneereducations.com",
  facebook: "Pioneer International Campus",
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;

const programmes: Array<{ title: string; Icon: LucideIcon }> = [
  { title: "Information Technology", Icon: Laptop },
  { title: "Psychology", Icon: Brain },
  { title: "English", Icon: MessagesSquare },
  { title: "Graphic Design", Icon: PenTool },
  { title: "Human Resource Management", Icon: Users },
  { title: "Computerized Accounting", Icon: Calculator },
  { title: "Business Management", Icon: BriefcaseBusiness },
  { title: "Web Design", Icon: AppWindow },
];

const highlights: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "4 Months", Icon: CalendarDays },
  { label: "Physical Classes", Icon: Presentation },
  { label: "Special Discounts Available", Icon: BadgePercent },
];

export default function HattonBranchPage() {
  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="hatton-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-4 mt-5">Branch Network</p>
          <Badge variant="secondary" className="bg-success/15 text-success">After O/L Intake · Applications Now Open</Badge>
          <h1 id="hatton-heading" className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            Pioneer International Campus, Hatton
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Build Your Skills. Create Your Future.
          </p>

          <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
            {highlights.map(({ label, Icon }) => (
              <li key={label}>
                <span className="inline-flex items-center gap-2 rounded-full border border-pioneer-border bg-card px-3 py-2 text-xs font-medium text-pioneer-heading shadow-sm">
                  <Icon aria-hidden="true" className="size-3.5 text-pioneer-brand" />
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={branch.phoneHref}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
            >
              <Phone aria-hidden="true" className="size-4" />
              Apply Now · {branch.phoneDisplay}
            </a>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
            >
              <MapPin aria-hidden="true" className="size-4" />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="hatton-programmes-heading">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-success">Diploma Programmes</Badge>
          <h2 id="hatton-programmes-heading" className="mt-4 mb-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Programmes at Hatton
          </h2>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map(({ title, Icon }) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                  <CardContent className="flex items-center gap-4 p-5">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="hatton-contact-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="hatton-contact-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Visit or contact the Hatton branch
          </h2>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            <li>
              <a href={branch.phoneHref} className="flex h-full items-center gap-4 rounded-xl border border-pioneer-border bg-card p-5 no-underline shadow-sm transition-shadow hover:shadow-md">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Phone aria-hidden="true" className="size-5" /></span>
                <span>
                  <span className="block text-xs font-medium text-pioneer-text">Apply now / call</span>
                  <span className="block text-base font-semibold text-pioneer-heading">{branch.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-4 rounded-xl border border-pioneer-border bg-card p-5 no-underline shadow-sm transition-shadow hover:shadow-md">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success"><MapPin aria-hidden="true" className="size-5" /></span>
                <span>
                  <span className="block text-xs font-medium text-pioneer-text">Address</span>
                  <span className="block text-base font-semibold text-pioneer-heading">{branch.address}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`https://${branch.website}`} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-4 rounded-xl border border-pioneer-border bg-card p-5 no-underline shadow-sm transition-shadow hover:shadow-md">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Globe aria-hidden="true" className="size-5" /></span>
                <span>
                  <span className="block text-xs font-medium text-pioneer-text">Website</span>
                  <span className="block text-base font-semibold text-pioneer-heading">{branch.website}</span>
                </span>
              </a>
            </li>
            <li>
              <div className="flex h-full items-center gap-4 rounded-xl border border-pioneer-border bg-card p-5 shadow-sm">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success"><Users aria-hidden="true" className="size-5" /></span>
                <span>
                  <span className="block text-xs font-medium text-pioneer-text">Facebook</span>
                  <span className="block text-base font-semibold text-pioneer-heading">{branch.facebook}</span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
