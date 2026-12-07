import { Mail, Phone } from "lucide-react";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      ["About", "about"],
      ["Academics", "academics"],
      ["Campus Life", "campus-life"],
      ["Admissions", "admissions"],
    ],
  },
  {
    title: "Research",
    links: [
      ["Research & Innovation", "research-and-innovation"],
      ["Research Centers", "research-centers"],
      ["Research Resources", "research-resources"],
      ["Research Focus Areas", "research-focus-areas"],
    ],
  },
  {
    title: "Community & Resources",
    links: [
      ["Campus Community", "community"],
      ["Stay Connected", "stay-connected"],
      ["Learning Management System (LMS)", "academics"],
      ["Community & Social Responsibility (CSR)", "community"],
    ],
  },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="mt-auto border-t border-pioneer-border bg-[var(--neutral-light)] text-pioneer-heading">
      <div className="mx-auto max-w-275 px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="flex flex-col items-start gap-3">
            <a
              href="#home"
              className="w-fit text-lg font-bold tracking-wide text-pioneer-heading no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
            >
              Pioneer International
            </a>
            <p className="m-0 max-w-64 text-sm leading-relaxed text-pioneer-text">
              We pioneer education, providing recognized qualifications worldwide.
            </p>
            <div className="mt-1 flex flex-col items-start gap-2">
              <a className="inline-flex items-center gap-2 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring" href="tel:+94777784784">
                <Phone aria-hidden="true" className="size-4 text-pioneer-brand" />
                +94 777 784 784
              </a>
              <a className="inline-flex items-center gap-2 text-sm text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring" href="mailto:info@pioneereducations.com">
                <Mail aria-hidden="true" className="size-4 text-pioneer-brand" />
                info@pioneereducations.com
              </a>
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
                      href={`#${id}`}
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
          <p className="m-0">© {year} Pioneer International. All rights reserved.</p>
          <a
            href="#home"
            className="w-fit text-pioneer-text no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
