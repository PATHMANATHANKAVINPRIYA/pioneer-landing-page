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
            <section className="pioneer-hero px-4 py-12 text-pioneer-ink" id="home" key={id}>
              <div className="mx-auto max-w-275">
                <h1 className="m-0 mb-2 text-3xl font-bold text-pioneer-heading">Pioneer International</h1>
                <p className="m-0 text-pioneer-text">Discovering Tomorrow</p>
              </div>
            </section>
          );
        }
        return (
          <section id={id} key={id} className="mx-auto max-w-275 px-4 py-8">
            <h2 className="mt-0 text-pioneer-heading">{x.title}</h2>
            <p className="text-pioneer-text">Content coming soon.</p>
          </section>
        );
      })}
    </main>
  );
}
