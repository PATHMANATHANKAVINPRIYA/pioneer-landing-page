"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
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

function normalize(item: NavItem | string): NavItem {
  return typeof item === "string" ? { title: item } : item;
}

function getId(item: NavItem) {
  return item.id || slug(item.title);
}

const TOP_LIST =
  "m-0 flex list-none flex-col gap-1 p-0 lg:flex-row lg:flex-wrap lg:items-center lg:justify-center lg:gap-1";
const DROPDOWN =
  "m-0 flex list-none flex-col gap-1 border-l border-border pl-3 lg:absolute lg:left-0 lg:top-full lg:hidden lg:min-w-60 lg:rounded-xl lg:border lg:bg-popover lg:p-2 lg:text-popover-foreground lg:shadow-xl lg:ring-1 lg:ring-border/70";

function NavItems({ items, depth = 0 }: { items: Array<NavItem | string>; depth?: number }) {
  const isTop = depth === 0;
  const position = depth === 1 ? "" : "lg:left-full lg:top-0";

  return (
    <ul
      className={isTop ? TOP_LIST : `${DROPDOWN} ${position}`.trim()}
      aria-label={isTop ? undefined : "Submenu"}
    >
      {items.map((raw) => {
        const item = normalize(raw);
        const id = getId(item);
        const hasChildren = Boolean(item.children?.length);

        return (
          <li key={id} className={hasChildren ? "group relative" : "relative"}>
            <a
              href={`#${id}`}
              className={
                isTop
                  ? "block rounded-lg px-3 py-2 text-sm font-medium text-foreground no-underline transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring lg:px-1 lg:text-pioneer-foreground lg:hover:bg-pioneer-foreground/10 lg:hover:text-pioneer-accent"
                  : "block rounded-lg px-3 py-2 text-sm text-foreground no-underline transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring lg:px-2"
              }
            >
              {item.title}
            </a>
            {hasChildren && (
              <NavItems items={item.children as Array<NavItem | string>} depth={depth + 1} />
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
    <header className="fixed inset-x-0 top-0 z-50 bg-pioneer-brand text-pioneer-foreground shadow-lg shadow-pioneer-brand/10">
      <div className="mx-auto flex max-w-275 flex-wrap items-center justify-between gap-3 px-4 py-3 lg:flex-nowrap lg:gap-5">
        <Link
          href="#home"
          className="order-1 max-w-36 text-sm font-bold leading-tight tracking-wide text-pioneer-foreground no-underline transition-colors hover:text-pioneer-accent sm:max-w-none sm:text-base"
          onClick={() => setOpen(false)}
        >
          Pioneer International
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${open ? "block" : "hidden"} order-3 max-h-[min(70vh,32rem)] w-full overflow-y-auto rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl lg:order-2 lg:block lg:max-h-none lg:w-auto lg:flex-1 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          onClick={() => setOpen(false)}
        >
          <NavItems items={NAV} />
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-1 sm:gap-2 lg:order-3">
          <a
            href="#admissions"
            className="hidden items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground no-underline transition-colors hover:bg-accent/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring focus-visible:ring-offset-2 focus-visible:ring-offset-pioneer-brand sm:inline-flex"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex size-10 items-center justify-center rounded-lg text-pioneer-foreground transition-colors hover:bg-pioneer-foreground/10 hover:text-pioneer-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
          >
            {theme === "dark" ? <Sun aria-hidden="true" className="size-5" /> : <Moon aria-hidden="true" className="size-5" />}
          </button>
          <button
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((current) => !current)}
            className="inline-flex size-10 items-center justify-center rounded-lg text-pioneer-foreground transition-colors hover:bg-pioneer-foreground/10 hover:text-pioneer-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
