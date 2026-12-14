import Image from "next/image";
import { Droplets, HandHeart, School, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const focusAreas = [
  {
    title: "Community Support",
    description: "Projects that respond to real needs and create positive change in local communities.",
    Icon: HandHeart,
  },
  {
    title: "Education & Schools",
    description: "Supporting learning environments so students and schools can thrive.",
    Icon: School,
  },
  {
    title: "Student-Led Action",
    description: "Encouraging students to apply their skills through meaningful social responsibility initiatives.",
    Icon: Users,
  },
  {
    title: "Sustainable Impact",
    description: "Practical contributions that improve everyday life and support long-term wellbeing.",
    Icon: Droplets,
  },
];

export default function CsrPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">Corporate Social Responsibility</Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">
            Making a Difference Beyond the Classroom
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            At Pioneer International Campus, Corporate Social Responsibility (CSR) reflects our commitment to supporting communities, creating positive impact, and empowering students to contribute to society.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="csr-project-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="relative overflow-hidden rounded-3xl border border-pioneer-border bg-muted shadow-sm">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/csr.jpeg"
                alt="CSR project at K/Dunally Tamil Vidyalaya, Galaha"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">CSR Project</p>
            <h2 id="csr-project-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              K/Dunally Tamil Vidyalaya - Galaha
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              The existing water tank was reconstructed, and two new water tanks were added to K/Dunally Tamil Vidyalaya - Galaha, as part of a project undertaken by diploma students.
            </p>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              This initiative reflects Pioneer’s commitment to community wellbeing and practical student contribution, helping improve access to essential facilities for the school community.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-pioneer-brand">Community Project</Badge>
              <Badge variant="secondary" className="bg-success/15 text-green-text">Student-Led Initiative</Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="csr-focus-heading">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Our CSR Focus</p>
          <h2 id="csr-focus-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Responsibility in Action
          </h2>
          <p className="mb-0 mt-4 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty">
            Through community projects and student involvement, we aim to create meaningful impact where it matters most.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map(({ title, description, Icon }) => (
              <Card key={title} className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 mb-0 text-lg font-semibold leading-snug text-pioneer-heading">{title}</h3>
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
