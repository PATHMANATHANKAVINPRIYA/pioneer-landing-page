
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, ArrowUp } from "lucide-react";
import BackToTopButton from "@/components/navigations/back-to-top-button";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      ["About Pioneer", "/about"],
      ["Mission & Values", "/about/mission-and-values"],
      ["Our History & Heritage", "/about/history-and-heritage"],
      ["Rankings & Accreditations", "/about/rankings-and-accreditations"],
      ["Qualifications", "/qualifications"],
      ["Campus Life", "/campus-life"],
      ["Branch Network", "/contact#branches"],
    ],
  },
  {
    title: "Learning & Support",
    links: [
      ["How to Apply", "/admissions"],
      ["Apply Now", "/apply-now"],
      ["Study Abroad", "/study-abroad"],
      ["Language Studies", "/qualifications/language"],
      ["Research & Innovation", "/research"],
      ["Contact Us", "/contact"],
    ],
  },
] as const;

const CONTACTS = [
  { Icon: Phone, label: "+94 77 778 4784", href: "tel:+94777784784" },
  { Icon: Mail, label: "info@pioneereducations.com", href: "mailto:info@pioneereducations.com" },
] as const;

const OFFICES = [
  {
    country: "United Kingdom",
    companyNumber: "15300573",
    address: "27 Old Gloucester Street, London, WC1N 3AX, England",
  },
  {
    country: "Sri Lanka",
    companyNumber: "PV 0022LL24",
    address: "333/1 William Gopallawa Mawatha, Kandy, Sri Lanka",
  },
] as const;

export default function Footer() {
  const year = 2026;
  return (
    <footer className="mt-auto bg-background text-pioneer-heading">
      {/* Brand accent bar */}
      <div className="h-0.5 w-full bg-primary" aria-hidden="true">
        <div className="h-full w-32 bg-success sm:w-44" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand and Contact */}
          <div className="flex flex-col items-start">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash navigation to home section; Next Link causes flaky scroll/hash behavior here */}
            <a
              href="/#home"
              aria-label="Pioneer International Campus home"
              className="inline-flex w-fit items-center no-underline"
            >
              <Image
                src="/pioneer-logo-footer.png"
                alt="Pioneer International Campus"
                width={260}
                height={130}
                className="h-24 w-auto object-contain sm:h-28"
              />
            </a>

            <div className="mt-5 flex w-full max-w-sm flex-col gap-4">
              {OFFICES.map((office) => (
                <div key={office.country} className="text-xs leading-6 text-pioneer-text">
                  <p className="m-0 font-semibold text-pioneer-heading">{office.country}</p>
                  <p className="m-0">Company Number: {office.companyNumber}</p>
                  <p className="m-0">Registered address: {office.address}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {CONTACTS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="group flex w-fit items-center gap-3 text-sm text-pioneer-text no-underline transition-colors duration-200 hover:text-pioneer-brand"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-pioneer-brand ring-1 ring-inset ring-pioneer-brand/10 transition-transform duration-200 group-hover:-translate-y-0.5">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Explore and Learning Navigation */}
          {FOOTER_GROUPS.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="flex flex-col"
            >
              <h2 className="mb-1 text-sm font-bold uppercase tracking-wider text-pioneer-brand">
                {group.title}
              </h2>
              <span
                className="mb-4 h-1 w-8 rounded-full bg-primary"
                aria-hidden="true"
              />

              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {group.links.map(([label, id]) => (
                  <li key={label}>
                    <Link
                      href={id}
                      className="inline-block text-sm leading-6 text-pioneer-text no-underline transition-all duration-200 hover:translate-x-1 hover:text-pioneer-brand"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Get Started */}
          <div className="flex flex-col items-start">
            <h2 className="mb-1 text-sm font-bold uppercase tracking-wider text-pioneer-brand">
              Get Started
            </h2>
            <span
              className="mb-4 h-1 w-8 rounded-full bg-primary"
              aria-hidden="true"
            />

            <p className="mb-6 max-w-xs text-sm leading-7 text-pioneer-text">
              Take the next step towards your future with Pioneer International Campus.
            </p>

            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- hash navigation to home section; Next Link causes flaky scroll/hash behavior here */}
            <a
              href="/#admissions"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore Admissions
              <ArrowUp
                aria-hidden="true"
                className="size-4 -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-4 border-t border-pioneer-border pt-6 text-xs text-pioneer-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p className="m-0">
              © {year} Pioneer International Campus. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex gap-4">
              <Link href="/privacy-policy" className="text-pioneer-muted no-underline hover:text-pioneer-brand hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="text-pioneer-muted no-underline hover:text-pioneer-brand hover:underline">
                Terms &amp; Conditions
              </Link>
            </nav>
          </div>

          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
