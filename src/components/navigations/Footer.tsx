import { Mail, MapPin, Phone } from "lucide-react";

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
    title: "Learning & support",
    links: [
      ["Practical learning", "practical-learning"],
      ["Industry connections", "industry-connections"],
      ["Research & innovation", "/research-and-innovation"],
      ["Admissions", "admissions"],
    ],
  },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="mt-auto border-t border-pioneer-border bg-background text-pioneer-heading">
      <div className="mx-auto max-w-275 px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div className="flex flex-col items-start gap-3">
            <a
              href="/#home"
              className="w-fit text-lg font-bold tracking-wide text-pioneer-heading no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
            >
              Pioneer International Campus
            </a>
            <p className="m-0 max-w-64 text-sm leading-relaxed text-pioneer-text">
              Quality education, practical learning, and industry-focused pathways in Kandy, Sri Lanka.
            </p>
            <div className="mt-1 flex flex-col items-start gap-3">
              <a className="inline-flex items-center gap-2 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring" href="tel:+94777784784">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                +94 77 778 4784
              </a>
              <a className="inline-flex items-center gap-2 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring" href="mailto:info@pioneereducations.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                info@pioneereducations.com
              </a>
              <span className="inline-flex items-start gap-2 text-sm leading-relaxed text-pioneer-text">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                333/1 William Gopallawa Mawatha, Kandy, Sri Lanka
              </span>
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
              <h2 className="m-0 text-sm font-semibold uppercase tracking-wider text-pioneer-brand">
                {group.title}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {group.links.map(([label, id]) => (
                  <li key={label}>
                    <a
                      href={id.startsWith("/") ? id : `/#${id}`}
                      className="text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-pioneer-border pt-4 text-xs text-pioneer-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© {year} Pioneer International Campus. All rights reserved.</p>
          <a
            href="/#home"
            className="w-fit text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
