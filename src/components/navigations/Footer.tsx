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
    title: "Community",
    links: [
      ["Campus Community", "community"],
      ["Stay Connected", "stay-connected"],
      ["Innovation Hub", "pioneer-innovation-hub"],
    ],
  },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="mt-auto bg-pioneer-brand text-pioneer-foreground">
      <div className="mx-auto max-w-275 px-4 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="flex flex-col gap-3">
            <a
              href="#home"
              className="w-fit text-lg font-bold tracking-wide text-pioneer-foreground no-underline transition-colors hover:text-pioneer-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
            >
              Pioneer International
            </a>
            <p className="m-0 max-w-64 text-sm leading-relaxed text-pioneer-foreground/75">
              Discovering Tomorrow
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title} className="flex flex-col gap-4">
              <h2 className="m-0 text-sm font-semibold uppercase tracking-wider text-pioneer-accent">
                {group.title}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {group.links.map(([label, id]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-sm text-pioneer-foreground/80 no-underline transition-colors hover:text-pioneer-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-pioneer-foreground/15 pt-5 text-sm text-pioneer-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© {year} Pioneer International. All rights reserved.</p>
          <a
            href="#home"
            className="w-fit text-pioneer-foreground/80 no-underline transition-colors hover:text-pioneer-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
