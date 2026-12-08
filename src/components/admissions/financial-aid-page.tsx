import Image from "next/image";
import { BadgePercent, HandCoins, HeartHandshake, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  { title: "Scholarship Opportunities", description: "Explore support options designed to reward potential and make education more accessible.", Icon: BadgePercent },
  { title: "Flexible Payment Options", description: "Plan your studies with fee structures and payment choices that fit your needs.", Icon: Wallet },
  { title: "Student Support", description: "Get guidance on available financial support and how to apply.", Icon: HeartHandshake },
  { title: "Accessible Education", description: "We aim to help more learners pursue quality education with confidence.", Icon: HandCoins },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];

export default function FinancialAidPage() {
  return (
    <main>
      {/* Hero: navy, text left, photo right */}
      <section
        className="bg-pioneer-to px-4 py-10 text-pioneer-foreground sm:px-8 sm:py-14"
        aria-labelledby="financial-aid-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="m-0 mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-pioneer-heading">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="financial-aid-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-white text-balance sm:text-6xl"
            >
              Financial Aid
              <br className="hidden sm:block" /> &amp; Scholarships
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-white/90 text-pretty sm:text-lg">
              Explore financial support and scholarship opportunities designed to make quality education more accessible.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-success" />
              <span className="h-1 w-5 rounded-full bg-white" />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/20 shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80"
              alt="Students collaborating around a table in a bright campus space"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Support: text left, stacked cards right */}
      <section
        className="bg-gradient-to-br from-background via-background to-secondary px-4 py-12 sm:px-8 sm:py-20"
        aria-labelledby="financial-support-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-success">
              Flexible Fees &amp; Support Options
            </Badge>
            <h2
              id="financial-support-heading"
              className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Support That Helps
              <br className="hidden sm:block" /> You Move Forward
            </h2>
            <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text text-pretty">
              Explore available fee structures, payment options, special offers, and financial support opportunities to help you plan your education.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-primary" />
              <span className="h-1 w-10 rounded-full bg-success" />
            </div>
          </div>

          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {highlights.map(({ title, description, Icon }, i) => (
              <li key={title}>
                <Card className="gap-0 border-pioneer-border bg-card/90 py-0 shadow-sm backdrop-blur transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <CardContent className="flex items-start gap-4 p-5">
                    <span
                      className={cn(
                        "inline-flex size-10 shrink-0 items-center justify-center rounded-lg",
                        CHIP[i % 2]
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                      <p className="m-0 mt-1 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}