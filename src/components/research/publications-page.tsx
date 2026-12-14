import Image from "next/image";
import { BookOpen, FileText, Library, Microscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  { title: "Academic Insights", description: "Research articles and papers that share new knowledge across disciplines.", Icon: BookOpen, tone: "blue" },
  { title: "Student & Faculty Work", description: "Contributions from students and faculty that reflect curiosity, rigor, and real-world relevance.", Icon: FileText, tone: "green" },
  { title: "Applied Research", description: "Practical studies that connect classroom learning with industry and community needs.", Icon: Microscope, tone: "blue" },
  { title: "Knowledge for Impact", description: "Publications that support innovation, informed decisions, and meaningful progress.", Icon: Library, tone: "green" },
] as const;

const TONES = {
  blue: { border: "border-t-primary", chip: "bg-primary/10 text-pioneer-brand" },
  green: { border: "border-t-success", chip: "bg-success/10 text-green-text" },
};

export default function PublicationsPage() {
  return (
    <main id="main-content">
      {/* Hero: dark navy, text left, photo right */}
      <section
        className="bg-pioneer-to px-4 py-10 text-pioneer-foreground sm:px-8 sm:py-14"
        aria-labelledby="publications-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="m-0 mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-pioneer-heading">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Research &amp; Innovation
            </p>
            <h1
              id="publications-heading"
              className="m-0 text-4xl font-bold leading-[1.08] text-white text-balance sm:text-6xl"
            >
              Publications
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-white/90 text-pretty sm:text-lg">
              Discover research, insights, and academic work that contribute to new knowledge and meaningful progress.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-success" />
              <span className="h-1 w-5 rounded-full bg-white" />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/20 shadow-lg">
            <Image
              src="/images/accreditation-library.png"
              alt="Researchers reviewing papers and data around a table"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details: text left, 2x2 cards right */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="publications-highlights-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-green-text">
              Academic Insights &amp; Discoveries
            </Badge>
            <h2
              id="publications-highlights-heading"
              className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Knowledge That
              <br className="hidden sm:block" /> Moves Ideas Forward
            </h2>
            <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text text-pretty">
              At Pioneer International Campus, publications reflect our commitment to learning, inquiry, and impact. Explore the work that turns ideas into shared knowledge.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-primary" />
              <span className="h-1 w-10 rounded-full bg-success" />
            </div>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {highlights.map(({ title, description, Icon, tone }) => (
              <li key={title}>
                <Card
                  className={`h-full gap-0 overflow-hidden border-pioneer-border border-t-4 py-0 shadow-sm transition-shadow hover:shadow-md ${TONES[tone].border}`}
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className={`inline-flex size-9 items-center justify-center rounded-lg ${TONES[tone].chip}`}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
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