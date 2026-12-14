import Image from "next/image";
import { Handshake, BadgePercent, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const partnerships = [
  {
    title: "Lions International District 306C1",
    description:
      "Establishing a corporate collaboration with Lions International District 306C1, we aim to provide an extensive array of programs, offering exclusive discounts tailored for LIONs and their families.",
    image: "/partnership/lions-ads-web-min-1024x1024.jpg",
    alt: "Pioneer International Campus corporate partnership with Lions International District 306C1",
  },
  {
    title: "LBR Partnership",
    description:
      "Establishing a corporate collaboration with Lanka Business Ring to present an extensive array of programs, providing exclusive discounts tailored for LBR members and their families.",
    image: "/partnership/LBR-min-1024x1024.jpg",
    alt: "Pioneer International Campus corporate partnership with Lanka Business Ring",
  },
];

const benefits = [
  {
    title: "Exclusive Discounts",
    description: "Special programme benefits tailored for partner members and their families.",
    Icon: BadgePercent,
  },
  {
    title: "Collaborative Opportunities",
    description: "Meaningful partnerships that create value for communities and organizations.",
    Icon: Handshake,
  },
  {
    title: "Wider Access to Education",
    description: "Making quality education opportunities more accessible through trusted partnerships.",
    Icon: Users,
  },
];

export default function CorporatePartnershipsPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">
            Corporate Partnerships
          </Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">
            Stronger Together Through Partnerships
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Pioneer International Campus collaborates with organizations to expand opportunities, provide value, and support communities through meaningful partnerships.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="partnerships-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Our Partners</p>
          <h2 id="partnerships-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Corporate Collaborations
          </h2>

          <div className="mt-8 grid gap-8">
            {partnerships.map((item, index) => (
              <Card key={item.title} className="overflow-hidden gap-0 border-pioneer-border py-0 shadow-sm">
                <div className={`grid gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="relative min-h-[280px] bg-muted sm:min-h-[360px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="flex flex-col justify-center p-6 sm:p-8">
                    <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Corporate Partnership</p>
                    <h3 className="mt-3 mb-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                      {item.description}
                    </p>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="partnership-benefits-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Why It Matters</p>
          <h2 id="partnership-benefits-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Creating value through collaboration
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {benefits.map(({ title, description, Icon }) => (
              <Card key={title} className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 mb-0 text-lg font-semibold text-pioneer-heading">{title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
