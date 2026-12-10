"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  Handshake,
  Mail,
  Network,
  Phone,
  Rocket,
  Loader2,
  Send,
  Users,
  type LucideIcon,
} from "lucide-react";
import { buttonVariants, Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, fieldA11y } from "@/components/ui/form-field";
import { toast } from "sonner";
import { focusFirstError, validateAndSubmit } from "@/lib/submit-form";
import { alumniSchema, type FieldErrors } from "@/lib/validations";
import { cn } from "@/lib/utils";

/* ---------- data ---------- */

const pillars = [
  { title: "Lifelong Connections", description: "Stay connected with fellow graduates and the Pioneer community long after your studies.", Icon: Users },
  { title: "Professional Network", description: "Build relationships that open doors to collaboration, mentorship, and opportunity.", Icon: Network },
  { title: "Shared Impact", description: "Celebrate the influence our alumni create across industries and communities.", Icon: Globe2 },
  { title: "Give Back", description: "Inspire the next generation by sharing experience, guidance, and support.", Icon: Handshake },
];

// Pages that already exist on the site
const related: Array<{ title: string; href: string; Icon: LucideIcon }> = [
  { title: "Pioneer Community", href: "/community", Icon: Users },
  { title: "Industry Partnerships", href: "/research/industry-partnerships", Icon: Building2 },
  { title: "Innovation Hub", href: "/research/innovation-hub", Icon: Rocket },
];

// Same details as the site header
const CONTACT_EMAIL = "info@pioneereducations.com";
const CONTACT_PHONE_DISPLAY = "+94 77 778 4784";
const CONTACT_PHONE_HREF = "tel:+94777784784";

const ACCENT = [
  { chip: "bg-primary text-primary-foreground", line: "group-hover:bg-primary", num: "text-primary/10" },
  { chip: "bg-success text-success-foreground", line: "group-hover:bg-success", num: "text-success/15" },
];

const EMPTY_ALUMNI = { name: "", email: "", programme: "", message: "" };

/* ---------- page ---------- */

export default function AlumniNetworkPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY_ALUMNI);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function update(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSent(false);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await validateAndSubmit(alumniSchema, values, "/api/alumni", "Could not send your update. Please try again.");
    setIsSubmitting(false);

    if (!result.ok) {
      setErrors(result.fieldErrors);
      focusFirstError(formRef.current, result.fieldErrors, "alumni-");
      toast.error(result.message);
      return;
    }

    setErrors({});
    setValues(EMPTY_ALUMNI);
    setSent(true);
    toast.success("Thanks! Your update has been sent to the alumni team.");
  }

  return (
    <main>
      {/* Full-bleed hero */}
      <section className="relative isolate overflow-hidden bg-pioneer-to text-white" aria-labelledby="alumni-heading">
        <Image src="/images/mission-campus.png" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pioneer-to via-pioneer-to/80 to-pioneer-to/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-pioneer-to/60 to-transparent" />

        <div className="mx-auto max-w-6xl px-4 pb-36 pt-16 sm:px-8 sm:pb-44 sm:pt-24">
          <p className="m-0 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            <span className="h-px w-10 bg-success" aria-hidden="true" />
            Alumni Network
          </p>

          <h1
            id="alumni-heading"
            className="mb-0 mt-5 max-w-3xl text-5xl font-bold leading-[1.02] text-white text-balance sm:text-7xl"
          >
            One Pioneer journey, a{" "}
            <span className="relative inline-block">
              <span className="relative z-10">lifetime</span>
              <span
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-sm bg-success/80 sm:bottom-2 sm:h-4"
                aria-hidden="true"
              />
            </span>{" "}
            of connections.
          </h1>

          <p className="mb-0 mt-6 max-w-xl text-lg leading-relaxed text-white/90 text-pretty">
            A lifetime of connections, influence, and opportunity starts with the Pioneer community.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/community" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "no-underline")}>
              <Users aria-hidden="true" />
              Explore the Community
            </Link>
            <a
              href="#stay-in-touch"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white no-underline hover:bg-white/10 hover:text-white"
              )}
            >
              Share an Update
            </a>
          </div>
        </div>
      </section>

      {/* Overlapping numbered cards */}
      <section className="relative z-10 -mt-24 px-4 sm:-mt-28 sm:px-8" aria-label="Alumni network pillars">
        <ul className="mx-auto m-0 grid max-w-6xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, description, Icon }, i) => {
            const a = ACCENT[i % 2];
            return (
              <li key={title}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-pioneer-border bg-card p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <span
                    className={cn(
                      "pointer-events-none absolute right-4 top-2 select-none text-6xl font-bold leading-none",
                      a.num
                    )}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("relative inline-flex size-11 items-center justify-center rounded-xl", a.chip)}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h2 className="mb-0 mt-5 text-xl font-bold leading-snug text-pioneer-heading">{title}</h2>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-1 bg-transparent transition-colors motion-reduce:transition-none",
                      a.line
                    )}
                    aria-hidden="true"
                  />
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Stay in touch: contact + form */}
      <section
        id="stay-in-touch"
        className="scroll-mt-20 px-4 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24"
        aria-labelledby="alumni-touch-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            <p className="m-0 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-success">
              <span className="h-px w-10 bg-success" aria-hidden="true" />
              Stay in touch
            </p>
            <h2
              id="alumni-touch-heading"
              className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Be part of the Pioneer story
            </h2>
            <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text text-pretty">
              Stay connected with fellow graduates and the Pioneer community, and share your experience, guidance, and support with the next generation.
            </p>

            <ul className="m-0 mt-7 flex list-none flex-col gap-3 p-0">
              <li>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="group flex items-center gap-4 rounded-2xl border border-pioneer-border bg-card p-4 no-underline shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-pioneer-text">Hotline</span>
                    <span className="block text-sm font-semibold text-pioneer-heading">{CONTACT_PHONE_DISPLAY}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-center gap-4 rounded-2xl border border-pioneer-border bg-card p-4 no-underline shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-pioneer-text">Email</span>
                    <span className="block truncate text-sm font-semibold text-pioneer-heading">{CONTACT_EMAIL}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-pioneer-border bg-card p-6 shadow-lg sm:p-8"
            aria-labelledby="alumni-form-heading"
          >
            <h3 id="alumni-form-heading" className="m-0 text-2xl font-bold text-pioneer-heading">
              Share an alumni update
            </h3>
            <p className="mb-0 mt-1.5 text-sm text-pioneer-text">
              Tell us how you’re doing and how you’d like to stay involved.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField id="alumni-name" label="Full name" required error={errors.name}>
                <Input {...fieldA11y("alumni-name", errors.name)} name="name" autoComplete="name" className="h-10 bg-background" value={values.name} onChange={update} />
              </FormField>
              <FormField id="alumni-email" label="Email" required error={errors.email}>
                <Input {...fieldA11y("alumni-email", errors.email)} name="email" type="email" autoComplete="email" className="h-10 bg-background" value={values.email} onChange={update} />
              </FormField>
              <FormField id="alumni-programme" label="Programme & graduation year" optional error={errors.programme} className="sm:col-span-2">
                <Input {...fieldA11y("alumni-programme", errors.programme)} name="programme" placeholder="e.g. HND in Business Management, 2024" className="h-10 bg-background" value={values.programme} onChange={update} />
              </FormField>
              <FormField id="alumni-message" label="Message" required error={errors.message} className="sm:col-span-2">
                <Textarea {...fieldA11y("alumni-message", errors.message)} name="message" rows={5} className="min-h-32 bg-background" value={values.message} onChange={update} />
              </FormField>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg" className="h-11" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
                {isSubmitting ? "Sending…" : "Send update"}
              </Button>
              {sent && (
                <p className="m-0 inline-flex items-center gap-1.5 text-sm text-success" role="status">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  Update sent — thank you!
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Keep exploring */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-14 sm:px-8 sm:py-16" aria-labelledby="alumni-related-heading">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="alumni-related-heading" className="m-0 text-2xl font-bold text-pioneer-heading sm:text-3xl">
            Keep exploring Pioneer
          </h2>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {related.map(({ title, href, Icon }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group inline-flex items-center gap-2 rounded-full border border-pioneer-border bg-card px-4 py-2.5 text-sm font-medium text-pioneer-heading no-underline shadow-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <Icon aria-hidden="true" className="size-4 text-primary" />
                  {title}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}