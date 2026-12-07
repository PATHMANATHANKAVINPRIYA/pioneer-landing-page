"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Mail,
  Menu,
  Monitor,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useTheme, type ThemePreference } from "@/components/ThemeProvider";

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

const THEME_OPTIONS = [
  { value: "light", label: "Light Mode", Icon: Sun },
  { value: "dark", label: "Dark Mode", Icon: Moon },
  { value: "system", label: "System Default", Icon: Monitor },
] as const;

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
  "m-0 flex list-none flex-col gap-1 p-0 xl:flex-row xl:flex-nowrap xl:items-center xl:justify-center xl:gap-0";
const DROPDOWN =
  "m-0 flex list-none flex-col gap-1 border-l border-border pl-3 xl:absolute xl:left-0 xl:top-full xl:hidden xl:min-w-60 xl:rounded-xl xl:border xl:bg-popover xl:p-2 xl:text-popover-foreground xl:shadow-xl xl:ring-1 xl:ring-border/70";

function NavItems({ items, depth = 0 }: { items: Array<NavItem | string>; depth?: number }) {
  const isTop = depth === 0;
  const position = depth === 1 ? "" : "xl:left-full xl:top-0";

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
          <li key={id} className={hasChildren ? "group relative xl:shrink-0" : "relative xl:shrink-0"}>
            <a
              href={`#${id}`}
              className={
                isTop
                  ? "block rounded-lg px-3 py-2 text-sm font-normal text-foreground no-underline transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring xl:px-1 xl:whitespace-nowrap"
                  : "block rounded-lg px-3 py-2 text-sm text-foreground no-underline transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring xl:px-2"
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

const utilityLink =
  "inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md px-1 text-[11px] font-medium leading-4 text-muted-foreground no-underline transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ThemeMenu() {
  const { preference, setTheme } = useTheme();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const selectedOption = THEME_OPTIONS.find((option) => option.value === preference) ?? THEME_OPTIONS[2];
  const CurrentIcon = selectedOption.Icon;

  useEffect(() => {
    function closeWhenOutside(event: MouseEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        if (menuRef.current) menuRef.current.open = false;
      }
    }

    document.addEventListener("mousedown", closeWhenOutside);
    return () => document.removeEventListener("mousedown", closeWhenOutside);
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && menuRef.current?.open) {
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    }
  }

  function chooseTheme(value: ThemePreference) {
    setTheme(value);
    if (menuRef.current) menuRef.current.open = false;
  }

  return (
    <details ref={menuRef} className="group relative" onKeyDown={handleKeyDown}>
      <summary
        aria-label={`Theme preference: ${selectedOption.label}. Choose theme`}
        className="flex size-9 cursor-pointer list-none items-center justify-center gap-1 rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden sm:w-auto sm:px-2"
      >
        <CurrentIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />
        <span className="hidden text-xs font-medium sm:inline">Theme</span>
        <ChevronDown aria-hidden="true" className="hidden size-3.5 sm:block" />
      </summary>
      <div
        aria-label="Theme preference"
        className="absolute right-0 top-full z-50 mt-2 hidden w-48 flex-col gap-1 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl group-open:flex"
      >
        {THEME_OPTIONS.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={preference === value}
            onClick={() => chooseTheme(value)}
            className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${preference === value ? "bg-muted font-medium text-primary" : "text-foreground"}`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
          </button>
        ))}
      </div>
    </details>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 text-foreground shadow-sm backdrop-blur">
      <div className="border-b border-border bg-muted/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-2 px-3 py-1 sm:gap-x-3 sm:px-4">
          <a className={utilityLink} href="tel:+94777784784">
            <Phone aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
            <span>Hotline +94 777 784 784</span>
          </a>
          <a
            className={utilityLink}
            href="mailto:info@pioneereducations.com"
            aria-label="Email info@pioneereducations.com"
          >
            <Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
            <span>info@pioneereducations.com</span>
          </a>
          <div className="flex items-center gap-1">
            <a
              className="inline-flex min-h-7 items-center rounded-md px-1 text-xs font-semibold text-primary no-underline transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="#academics"
            >
              LMS
            </a>
            <a
              className="inline-flex min-h-7 items-center rounded-md px-1 text-xs font-semibold text-primary no-underline transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="#community"
            >
              CSR
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-1 px-3 py-2 sm:gap-2 sm:px-4 xl:flex-nowrap xl:gap-4">
        <Link
          href="#home"
          className="order-1 max-w-24 text-xs font-semibold leading-tight tracking-wide text-pioneer-heading no-underline transition-colors hover:text-primary sm:max-w-none sm:text-base"
          onClick={() => setOpen(false)}
        >
          Pioneer International
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${open ? "block" : "hidden"} order-3 max-h-[min(65vh,30rem)] w-full overflow-y-auto rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl xl:order-2 xl:block xl:max-h-none xl:w-auto xl:flex-1 xl:overflow-visible xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
          onClick={() => setOpen(false)}
        >
          <NavItems items={NAV} />
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-1 xl:order-3 xl:gap-2">
          <a
            href="#admissions"
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-primary px-2 text-xs font-semibold text-primary-foreground no-underline transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-3 sm:text-sm"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </a>
          <ThemeMenu />
          <button
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((current) => !current)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:hidden"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
