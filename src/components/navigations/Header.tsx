"use client";

import Link from "next/link";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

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

const TOP_LIST =
  "m-0 flex list-none flex-col gap-1 p-0 md:flex-row md:flex-wrap md:items-center md:gap-x-4";
const DROPDOWN =
  "m-0 list-none p-0 pl-4 md:absolute md:left-0 md:top-full md:z-50 md:hidden md:min-w-55 md:bg-sky-400 md:p-2 md:group-hover:block md:group-focus-within:block";

function NavItems({ items, depth = 0 }: { items: Array<NavItem | string>; depth?: number }) {
  const isTop = depth === 0;
  const position = depth === 1 ? "" : "md:left-full md:top-0";

  return (
    <ul className={isTop ? TOP_LIST : `${DROPDOWN} ${position}`.trim()}>
      {items.map((raw) => {
        const x = normalize(raw);
        const id = getId(x);
        const hasChildren = Array.isArray(x.children) && x.children.length > 0;

        return (
          <li key={id} className={hasChildren ? "group relative" : "relative"}>
            <a
              href={`#${id}`}
              className="block px-2 py-1.5 text-slate-900 no-underline hover:underline"
            >
              {x.title}
            </a>
            {hasChildren && (
              <NavItems items={x.children as Array<NavItem | string>} depth={depth + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-sky-400 text-slate-900">
      <div className="mx-auto flex max-w-275 flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link
          href="#home"
          className="font-bold text-slate-900 no-underline hover:underline"
          onClick={() => setOpen(false)}
        >
          Pioneer International
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="#admissions"
            className="rounded bg-sky-600 px-3 py-1.5 text-sm font-medium text-white no-underline hover:underline"
          >
            Apply Now
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="bg-transparent p-2 text-slate-900 hover:underline"
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button
            id="burger"
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
            className="flex cursor-pointer flex-col gap-1 bg-transparent p-2 md:hidden"
          >
            <span className="block h-0.5 w-5 bg-slate-900" />
            <span className="block h-0.5 w-5 bg-slate-900" />
            <span className="block h-0.5 w-5 bg-slate-900" />
          </button>
        </div>

        <nav
          id="nav"
          className={open ? "block w-full md:block md:w-auto" : "hidden md:block md:w-auto"}
          onClick={() => setOpen(false)}
        >
          <NavItems items={NAV} depth={0} />
        </nav>
      </div>
    </header>
  );
}
