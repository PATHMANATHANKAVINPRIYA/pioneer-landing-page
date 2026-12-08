
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUp } from "lucide-react";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      ["About", "about"],
      ["Mission & Values", "/mission-and-values"],
      ["Our History & Heritage", "/history-and-heritage"],
      ["Rankings & Accreditations", "/rankings-and-accreditations"],
      ["Programmes", "academics"],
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

export default function Footer() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-pioneer-border bg-background text-pioneer-heading">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Brand and Contact */}
          <div className="flex flex-col items-start">
            <a
              href="/#home"
              aria-label="Pioneer International Campus home"
              className="inline-flex w-fit items-center no-underline"
            >
              <Image
                src="/pioneer-logo.png"
                alt="Pioneer International Campus"
                width={240}
                height={80}
                priority
                className="h-16 w-auto object-contain object-left"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-pioneer-text">
              Quality education, practical learning, and industry-focused
              pathways in Kandy, Sri Lanka.
            </p>

            <div className="mt-6 flex flex-col gap-4">
              <a
                href="tel:+94777784784"
                className="flex items-center gap-3 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand"
              >
                <Phone className="size-4 shrink-0 text-pioneer-brand" />
                +94 77 778 4784
              </a>

              <a
                href="mailto:info@pioneereducations.com"
                className="flex items-center gap-3 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand"
              >
                <Mail className="size-4 shrink-0 text-pioneer-brand" />
                info@pioneereducations.com
              </a>

              <span className="flex items-start gap-3 text-sm leading-6 text-pioneer-text">
                <MapPin className="mt-1 size-4 shrink-0 text-pioneer-brand" />
                333/1 William Gopallawa Mawatha, Kandy, Sri Lanka
              </span>
            </div>
          </div>

          {/* Explore and Learning Navigation */}
          {FOOTER_GROUPS.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="flex flex-col"
            >
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-pioneer-brand">
                {group.title}
              </h2>

              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {group.links.map(([label, id]) => (
                  <li key={label}>
                    <a
                      href={id.startsWith("/") ? id : `/#${id}`}
                      className="text-sm leading-6 text-pioneer-text no-underline transition-colors duration-200 hover:text-pioneer-brand"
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
            <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-pioneer-brand">
              Get Started
            </h2>

            <p className="mb-5 text-sm leading-7 text-pioneer-text">
              Take the next step towards your future with Pioneer International Campus.
            </p>

            <a
              href="/#admissions"
              className="inline-flex items-center justify-center rounded-md bg-pioneer-brand px-5 py-3 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
            >
              Explore Admissions
            </a>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col gap-4 border-t border-pioneer-border pt-6 text-xs text-pioneer-muted sm:flex-row sm:items-center sm:justify-between">

          <p className="m-0">
            © {year} Pioneer International Campus. All rights reserved.
          </p>

          <a
            href="/#home"
            className="inline-flex w-fit items-center gap-2 text-pioneer-text no-underline transition-colors hover:text-pioneer-brand"
          >
            Back to top
            <ArrowUp className="size-3.5" />
          </a>

        </div>
      </div>
    </footer>
  );
}
