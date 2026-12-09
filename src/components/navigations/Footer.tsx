
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, ArrowUp } from "lucide-react";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      ["About", "about"],
      ["Mission & Values", "/mission-and-values"],
      ["Our History & Heritage", "/history-and-heritage"],
      ["Rankings & Accreditations", "/rankings-and-accreditations"],
      ["Qualifications", "/qualifications"],
      ["Learning approach", "learning-approach"],
      ["Campus life", "campus-life"],
    ],
  },
  {
    title: "Learning & Support",
    links: [
      ["Practical learning", "practical-learning"],
      ["Industry connections", "industry-connections"],
      ["Research & innovation", "research-and-innovation"],
      ["Admissions", "admissions"],
    ],
  },
];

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
            <Link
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
            </Link>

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
                    <a
                      href={id.startsWith("/") ? id : `/#${id}`}
                      className="inline-block text-sm leading-6 text-pioneer-text no-underline transition-all duration-200 hover:translate-x-1 hover:text-pioneer-brand"
                    >
                      {label}
                    </a>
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

            <Link
              href="/#admissions"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore Admissions
              <ArrowUp
                aria-hidden="true"
                className="size-4 -rotate-45 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-4 border-t border-pioneer-border pt-6 text-xs text-pioneer-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">
            © {year} Pioneer International Campus. All rights reserved.
          </p>

          <Link
            href="/#home"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-pioneer-border bg-card px-4 py-2 text-xs font-semibold text-pioneer-heading no-underline shadow-sm transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
