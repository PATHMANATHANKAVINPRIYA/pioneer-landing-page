import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  CircleCheckBig,
  ClipboardList,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { OrganizationTone, StudentOrganization } from "@/lib/student-organizations";

const toneStyles = {
  blue: {
    pill: "bg-primary/10 text-pioneer-brand",
    icon: "bg-primary/10 text-pioneer-brand",
    bar: "bg-primary",
    soft: "border-primary/15 bg-primary/5",
    node: "border-primary/20 bg-card",
    nodeTop: "border-primary/30 bg-primary/[0.04]",
    line: "bg-primary/25",
    badge: "border-primary/20 bg-primary/8 text-pioneer-brand",
  },
  green: {
    pill: "bg-success/15 text-green-text",
    icon: "bg-success/15 text-green-text",
    bar: "bg-success",
    soft: "border-success/20 bg-success/5",
    node: "border-success/20 bg-card",
    nodeTop: "border-success/30 bg-success/[0.05]",
    line: "bg-success/30",
    badge: "border-success/25 bg-success/10 text-green-text",
  },
} as const;

function HierarchyNode({
  role,
  responsibility,
  styles,
  highlight = false,
}: {
  role: string;
  responsibility: string;
  styles: (typeof toneStyles)[OrganizationTone];
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative w-full rounded-2xl border p-4 shadow-sm ${highlight ? styles.nodeTop : styles.node}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full ${styles.icon}`}>
            <UserRound aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="m-0 text-sm font-semibold leading-snug text-pioneer-heading sm:text-base">{role}</p>
            <p className="m-0 mt-1 text-xs leading-relaxed text-pioneer-muted">{responsibility}</p>
          </div>
        </div>
        <span className={`inline-flex shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${styles.badge}`}>
          Open
        </span>
      </div>
    </div>
  );
}

function ConnectorDown({ styles }: { styles: (typeof toneStyles)[OrganizationTone] }) {
  return <div aria-hidden="true" className={`mx-auto h-6 w-px ${styles.line}`} />;
}

function LevelLabel({ label }: { label: string }) {
  return (
    <p className="m-0 mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-pioneer-muted">
      {label}
    </p>
  );
}

export default function OrganizationDetailPage({
  organization,
}: {
  organization: StudentOrganization;
}) {
  const styles = toneStyles[organization.tone];
  const Icon = organization.Icon;
  const byRole = (role: string) => organization.leadershipRoles.find((r) => r.role === role);
  const president = byRole("President");
  const executives = ["Vice President", "Secretary", "Assistant Secretary", "Treasurer"]
    .map(byRole)
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const support = ["Committee Members", "Coordinators", "General Members"]
    .map(byRole)
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <main>
      <section
        className="bg-brand-surface px-4 py-10 text-primary-foreground sm:px-8 sm:py-16"
        aria-labelledby="organization-heading"
      >
        <div className="mx-auto max-w-6xl">
          <Link
            href="/campus-life/student-organizations"
            className="inline-flex items-center gap-2 rounded-full text-sm font-medium text-primary-foreground/85 no-underline transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Student Organizations
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="home-reveal m-0 mb-4 inline-flex items-center gap-2 rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success-foreground opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-success-foreground" />
                </span>
                {organization.category}
              </p>
              <div className="home-reveal home-reveal-delay-1 flex items-start gap-4">
                <span className="mt-1 inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/12 text-primary-foreground ring-1 ring-primary-foreground/15">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h1
                    id="organization-heading"
                    className="m-0 text-4xl font-bold leading-[1.08] text-balance sm:text-5xl"
                  >
                    {organization.name}
                  </h1>
                  <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
                    {organization.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="home-reveal home-reveal-delay-2 grid gap-3 sm:grid-cols-2 lg:min-w-[20rem] lg:grid-cols-1">
              <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/8 p-4">
                <p className="m-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/75">
                  <CalendarRange aria-hidden="true" className="size-4" />
                  Leadership term
                </p>
                <p className="m-0 mt-2 text-sm font-semibold text-primary-foreground">
                  {organization.academicYear}
                </p>
              </div>
              <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/8 p-4">
                <p className="m-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/75">
                  <Users aria-hidden="true" className="size-4" />
                  Membership
                </p>
                <p className="m-0 mt-2 text-sm leading-relaxed text-primary-foreground/90">
                  {organization.whoCanJoin}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="org-overview-heading">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Organization overview</p>
            <h2 id="org-overview-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              What this community does
            </h2>
            <p className="mb-0 mt-4 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty">
              {organization.description}
            </p>

            <ul className="m-0 mt-6 grid list-none gap-3 p-0 sm:grid-cols-2">
              {organization.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-3 rounded-xl border border-pioneer-border bg-card p-4">
                  <CircleCheckBig aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                  <span className="text-sm leading-relaxed text-pioneer-text">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <span className={`inline-flex size-10 items-center justify-center rounded-full ${styles.icon}`}>
                  <ClipboardList aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="m-0 text-lg font-semibold text-pioneer-heading">Membership information</h3>
                  <p className="m-0 mt-1 text-sm text-pioneer-muted">How students join and participate</p>
                </div>
              </div>

              <dl className="m-0 mt-5 grid gap-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-muted">Who can join</dt>
                  <dd className="m-0 mt-1.5 text-sm leading-relaxed text-pioneer-text">{organization.whoCanJoin}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-muted">Meeting cadence</dt>
                  <dd className="m-0 mt-1.5 text-sm leading-relaxed text-pioneer-text">{organization.meetingCadence}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-muted">Leadership term</dt>
                  <dd className="m-0 mt-1.5 text-sm leading-relaxed text-pioneer-text">{organization.academicYear}</dd>
                </div>
              </dl>

              <ul className="m-0 mt-5 grid list-none gap-2 p-0">
                {organization.membershipNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2 text-sm leading-relaxed text-pioneer-text">
                    <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${styles.bar}`} aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="leadership-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="home-kicker m-0 mb-3">Leadership &amp; membership</p>
              <h2 id="leadership-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
                Organization leadership structure
              </h2>
              <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                Each Pioneer student organization follows a clear leadership structure. Role holders and membership records are appointed and maintained by authorized campus staff for the current academic year.
              </p>
            </div>
            <Badge variant="secondary" className={styles.pill}>
              {organization.academicYear}
            </Badge>
          </div>

          <div className="mt-10 rounded-3xl border border-pioneer-border bg-background/70 p-4 shadow-sm sm:p-6 lg:p-8">
            {/* Top: President */}
            {president ? (
              <div className="mx-auto max-w-md">
                <LevelLabel label="Executive lead" />
                <HierarchyNode
                  role={president.role}
                  responsibility={president.responsibility}
                  styles={styles}
                  highlight
                />
              </div>
            ) : null}

            {/* Executive team */}
            {executives.length > 0 ? (
              <>
                <ConnectorDown styles={styles} />
                <div className="mx-auto hidden h-px w-full max-w-4xl lg:block" aria-hidden="true">
                  <div className={`h-px w-full ${styles.line}`} />
                </div>
                <div className="mx-auto mt-0 max-w-5xl">
                  <div className="hidden justify-around lg:flex" aria-hidden="true">
                    {executives.map((role) => (
                      <div key={role.role} className={`h-6 w-px ${styles.line}`} />
                    ))}
                  </div>
                  <LevelLabel label="Executive team" />
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {executives.map((role) => (
                      <div key={role.role} className="flex flex-col items-center">
                        <div className={`mb-0 h-4 w-px lg:hidden ${styles.line}`} aria-hidden="true" />
                        <HierarchyNode role={role.role} responsibility={role.responsibility} styles={styles} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}

            {/* Support / members */}
            {support.length > 0 ? (
              <>
                <ConnectorDown styles={styles} />
                <div className="mx-auto hidden h-px w-full max-w-3xl lg:block" aria-hidden="true">
                  <div className={`h-px w-full ${styles.line}`} />
                </div>
                <div className="mx-auto max-w-5xl">
                  <div className="hidden justify-around lg:flex" aria-hidden="true">
                    {support.map((role) => (
                      <div key={role.role} className={`h-6 w-px ${styles.line}`} />
                    ))}
                  </div>
                  <LevelLabel label="Committee & membership" />
                  <div className="grid gap-4 md:grid-cols-3">
                    {support.map((role) => (
                      <div key={role.role} className="flex flex-col items-center">
                        <div className={`mb-0 h-4 w-px lg:hidden ${styles.line}`} aria-hidden="true" />
                        <HierarchyNode role={role.role} responsibility={role.responsibility} styles={styles} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}

            <p className="m-0 mt-6 text-center text-xs leading-relaxed text-pioneer-muted">
              Appointments and member records for every role are managed by authorized campus staff for the stated academic year.
            </p>
          </div>

          <Card className={`mt-8 gap-0 py-0 shadow-sm ${styles.soft}`}>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
              <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full ${styles.icon}`}>
                <ShieldCheck aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="m-0 text-base font-semibold text-pioneer-heading">Managed by authorized campus staff</h3>
                <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text">
                  Leadership assignments, membership updates, academic-year terms, and organization-specific permissions are handled by the Pioneer campus office through the internal management system. This page shows the official organization structure and public information for students.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16" aria-labelledby="org-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 id="org-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
              Interested in joining {organization.name}?
            </h2>
            <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
              Contact the Pioneer team for membership details, meeting times, and how to get involved this academic year.
            </p>
          </div>
          <Link href="/#contact" className="home-primary-link group">
            Contact us
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>
      </section>
    </main>
  );
}
