import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const branches = [
  {
    name: "Kandy (Main Campus)",
    status: "Main Campus",
    description:
      "Our main campus in Kandy, offering a wide range of programmes and student support in a vibrant learning environment.",
    address: "333/1 William Gopallawa Mawatha, Kandy, Sri Lanka",
    phone: "+94 77 778 4784",
    phoneHref: "tel:+94777784784",
    href: "/#contact",
    cta: "Contact Kandy Campus",
    featured: true,
  },
  {
    name: "Hatton Branch",
    status: "Now Open",
    description:
      "Now open in Hatton. Build your skills and create your future with diploma programmes and physical classes.",
    address: "No. 86/14, Dunbar Road, Hatton",
    phone: "077 2020 504",
    phoneHref: "tel:+94772020504",
    href: "/branches/hatton",
    cta: "View Hatton Branch",
    featured: false,
  },
];

export default function BranchesPage() {
  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-4">Branch Network</p>
          <h1 className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            Our Branch Network
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Pioneer International Campus is growing. Visit our main campus in Kandy or our newly opened Hatton branch.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {branches.map((branch) => (
            <Card key={branch.name} className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="secondary" className={branch.featured ? "bg-primary/10 text-pioneer-brand" : "bg-success/15 text-green-text"}>
                    {branch.status}
                  </Badge>
                  {!branch.featured && <span className="text-sm font-medium text-green-text">Applications Now Open</span>}
                </div>

                <h2 className="mt-5 mb-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">{branch.name}</h2>
                <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">{branch.description}</p>

                <div className="mt-6 space-y-3 text-sm text-pioneer-text">
                  <p className="m-0 flex items-start gap-3">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="m-0 flex items-center gap-3">
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                    <a href={branch.phoneHref} className="text-pioneer-text no-underline hover:text-pioneer-brand">{branch.phone}</a>
                  </p>
                </div>

                <div className="mt-8">
                  <Link href={branch.href} className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                    {branch.cta}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
