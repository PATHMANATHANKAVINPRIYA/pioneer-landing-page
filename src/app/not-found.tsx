import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, House } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Pioneer International Campus",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="order-2 flex flex-col items-start lg:order-1">
            <p className="home-kicker m-0 mb-3">Error 404</p>
            <h1 className="m-0 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-pioneer-heading text-balance sm:text-5xl">
              This page couldn&apos;t be found.
            </h1>
            <p className="mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text sm:text-lg">
              The page you&apos;re looking for may have been moved, renamed, or
              doesn&apos;t exist. Let&apos;s get you back on track.
            </p>

            <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <Link href="/" className="home-primary-link group">
                <House aria-hidden="true" className="size-4" />
                Go to homepage
              </Link>
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-pioneer-border bg-card px-5 text-sm font-semibold text-pioneer-heading no-underline transition-colors hover:border-pioneer-brand/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                Contact us
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-pioneer-border pt-6 text-sm text-pioneer-muted">
              <span className="font-medium text-pioneer-heading">
                Helpful links:
              </span>
              <Link
                href="/qualifications"
                className="text-pioneer-brand underline-offset-4 hover:underline"
              >
                Programmes
              </Link>
              <Link
                href="/admissions"
                className="text-pioneer-brand underline-offset-4 hover:underline"
              >
                Admissions
              </Link>
              <Link
                href="/about"
                className="text-pioneer-brand underline-offset-4 hover:underline"
              >
                About Pioneer
              </Link>
            </div>
          </div>

          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-pioneer-border bg-card p-6 shadow-sm sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-pioneer-brand/5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-success/10"
              />
              <div className="relative flex flex-col items-center gap-5 text-center">
                <span
                  aria-hidden="true"
                  data-code="404"
                  className="error-code m-0 text-7xl font-bold leading-none tracking-tight text-pioneer-brand/10 sm:text-8xl"
                />
                <Image
                  src="/pioneer-logo-student.png"
                  alt="Pioneer International Campus"
                  width={420}
                  height={420}
                  priority
                  className="h-auto w-full max-w-[320px] object-contain"
                />
                <p className="m-0 max-w-xs text-sm leading-relaxed text-pioneer-muted">
                  Pioneer International Campus &mdash; Kandy, Sri Lanka
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
