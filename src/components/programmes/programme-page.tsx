import type { ReactNode } from "react";

type ProgrammePageProps = {
  title: string;
  description: string;
  hero?: ReactNode;
  children?: ReactNode;
};

export function ProgrammePage({
  title,
  description,
  hero,
  children,
}: ProgrammePageProps) {
  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-muted px-6 py-10 sm:px-10 sm:py-12">
            <div className="max-w-4xl">
              <p className="m-0 text-sm font-medium text-muted-foreground">
                Programmes
              </p>
              <h1 className="mb-0 mt-3 text-3xl font-bold leading-tight text-balance text-pioneer-heading sm:text-5xl">
                {title}
              </h1>
              <p className="mb-0 mt-5 max-w-3xl text-base leading-7 text-pioneer-text text-pretty sm:text-lg">
                {description}
              </p>
            </div>
          </div>

          {hero ? (
            <div className="border-b border-border bg-background px-6 py-6 sm:px-10">
              {hero}
            </div>
          ) : null}

          {children ? (
            <div className="bg-background px-6 py-8 sm:px-10 sm:py-10">
              {children}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}