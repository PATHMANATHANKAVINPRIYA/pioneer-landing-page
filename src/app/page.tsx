type NavItem = {
  title: string;
  id?: string;
  children?: Array<NavItem | string>;
};

const NAV: Array<NavItem | string> = [
  { title: "Home", id: "home" },
  {
    title: "About",
    children: [
      "About Pioneer International",
      "Mission & Values",
      "Rankings & Recognition",
      "Virtual Campus Tour",
      "Vision",
      "Our History & Heritage",
      "Discovering Tomorrow",
    ],
  },
  { title: "Academics" },
  { title: "Campus Life" },
  { title: "Admissions" },
  {
    title: "Research",
    children: [
      "Research & Innovation",
      "Research Centers",
      "Research Resources",
      {
        title: "Research Focus Areas",
        children: [
          "Artificial Intelligence",
          "Climate & Sustainability",
          "Biomedical Sciences",
          "Quantum Computing",
          "Global Health",
          "Space Exploration",
        ],
      },
      "Featured Research Projects",
      "Pioneer Innovation Hub",
      "Join Our Research Community",
    ],
  },
  { title: "Community" },
  { title: "Stay Connected" },
];

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalize(x: NavItem | string): NavItem {
  return typeof x === "string" ? { title: x } : x;
}

function getId(x: NavItem) {
  return x.id || slug(x.title);
}

function flatten(list: Array<NavItem | string>, out: NavItem[] = []): NavItem[] {
  list.forEach((raw) => {
    const x = normalize(raw);
    out.push(x);
    if (x.children) flatten(x.children, out);
  });
  return out;
}

export default function Home() {
  const sections = flatten(NAV);

  return (
    <main>
      {sections.map((x) => {
        const id = getId(x);
        if (id === "home") {
          return (
            <section className="pioneer-hero px-4 py-9 text-pioneer-ink sm:py-20" id="home" key={id}>
              <div className="mx-auto flex max-w-275 flex-col items-start gap-4 px-1 sm:gap-6">
                <p className="m-0 rounded-full border border-white/35 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white sm:text-sm">
                  PIONEER INTERNATIONAL · GLOBAL EDUCATION
                </p>
                <div className="max-w-3xl">
                  <h1 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-5xl">
                    Education that opens doors worldwide.
                  </h1>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-pioneer-text sm:mt-4 sm:text-lg">
                    We pioneer education, providing recognized qualifications worldwide.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row">
                  <a
                    href="#academics"
                    className="pioneer-gradient-button inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold no-underline transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                  >
                    Open LMS
                  </a>
                  <a
                    href="#community"
                    className="pioneer-image-button inline-flex min-h-11 items-center justify-center rounded-xl border border-white/70 px-5 py-2.5 text-sm font-semibold no-underline transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Explore CSR
                  </a>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section id={id} key={id} className="mx-auto max-w-275 px-4 py-8 sm:py-10">
            <h2 className="mt-0 text-pioneer-heading">{x.title}</h2>
            <p className="text-pioneer-text">Content coming soon.</p>
          </section>
        );
      })}
    </main>
  );
}
