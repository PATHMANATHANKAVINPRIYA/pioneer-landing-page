import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type LegalPageProps = {
  kicker: string;
  title: string;
  intro: ReactNode;
  lastUpdated: string;
  notice?: ReactNode;
  sections: LegalSection[];
};

/** Shared layout for policy pages: hero, table of contents, numbered sections. */
export default function LegalPage({ kicker, title, intro, lastUpdated, notice, sections }: LegalPageProps) {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">{kicker}</Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-pioneer-heading text-balance sm:text-6xl">
            {title}
          </h1>
          <div className="mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg [&_a]:text-pioneer-brand [&_a]:underline [&_a]:underline-offset-2">{intro}</div>
          <p className="mb-0 mt-4 text-sm text-pioneer-muted">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-wider text-pioneer-muted">On this page</p>
            <ol className="m-0 list-none space-y-2 p-0 text-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-pioneer-text no-underline hover:text-pioneer-brand hover:underline">
                    {index + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 max-w-3xl">
            {notice ? (
              <div role="note" className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
                {notice}
              </div>
            ) : null}

            {sections.map((section, index) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-[7.25rem] border-b border-pioneer-border py-7 first:pt-0 last:border-b-0">
                <h2 id={`${section.id}-heading`} className="m-0 text-xl font-semibold text-pioneer-heading sm:text-2xl">
                  {index + 1}. {section.heading}
                </h2>
                <div className="mt-3 text-[0.95rem] leading-relaxed text-pioneer-text [&_a]:text-pioneer-brand [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_p]:m-0 [&_strong]:text-pioneer-heading [&_ul]:m-0 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&>*+*]:mt-3!">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
