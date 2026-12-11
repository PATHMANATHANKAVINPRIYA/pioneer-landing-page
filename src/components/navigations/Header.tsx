"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useTheme, type ThemePreference } from "@/components/ThemeProvider";
import SiteSearch from "@/components/navigations/site-search";
import { getId, getHref, itemIsActive, matchesHref, NAV, normalize, type NavItem } from "@/lib/navigation";

const THEME_OPTIONS = [
  { value: "light", label: "Light Mode", Icon: Sun },
  { value: "dark", label: "Dark Mode", Icon: Moon },
  { value: "system", label: "System Default", Icon: Monitor },
] as const;

/** Never notifies: used only to detect that hydration has finished. */
const subscribeToNothing = () => () => {};

const TOP_LIST =
  "m-0 flex list-none flex-col gap-0.5 p-0 md:flex-row md:flex-nowrap md:items-center md:justify-center md:gap-0";
const SUBMENU_LIST =
  "nav-submenu m-0 ml-2 flex list-none flex-col gap-0.5 border-l border-border pl-3 md:ml-0";

function NavItems({
  items,
  depth = 0,
  id,
  open,
  pathname,
  onNavigate,
}: {
  items: Array<NavItem | string>;
  depth?: number;
  id?: string;
  open?: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  const isTop = depth === 0;

  return (
    <ul
      id={id}
      className={isTop ? TOP_LIST : SUBMENU_LIST}
      aria-label={isTop ? undefined : "Submenu"}
      data-submenu={isTop ? undefined : "true"}
      data-open={isTop ? undefined : open}
      data-depth={isTop ? undefined : depth}
    >
      {items.map((raw) => (
        <NavEntry
          key={getId(normalize(raw))}
          raw={raw}
          depth={depth}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  );
}

function NavEntry({
  raw,
  depth,
  pathname,
  onNavigate,
}: {
  raw: NavItem | string;
  depth: number;
  pathname: string;
  onNavigate: () => void;
}) {
  const item = normalize(raw);
  const hasChildren = Boolean(item.children?.length);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const submenuId = useId();
  const isTop = depth === 0;
  const active = isTop ? itemIsActive(item, pathname) : matchesHref(pathname, item.href);

  return (
    <li
      className={isTop ? "relative md:shrink-0" : "relative"}
      onPointerEnter={(event) => {
        if (
          hasChildren &&
          event.pointerType === "mouse" &&
          window.matchMedia("(min-width: 48rem)").matches
        ) {
          setSubmenuOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (
          hasChildren &&
          event.pointerType === "mouse" &&
          window.matchMedia("(min-width: 48rem)").matches
        ) {
          setSubmenuOpen(false);
        }
      }}
      onFocus={(event) => {
        if (
          hasChildren &&
          event.target instanceof Node &&
          event.currentTarget.contains(event.target) &&
          window.matchMedia("(min-width: 48rem)").matches
        ) {
          setSubmenuOpen(true);
        }
      }}
      onBlur={(event) => {
        if (!hasChildren) return;
        const nextTarget = event.relatedTarget;
        if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return;
        setSubmenuOpen(false);
      }}
    >
      <div
        className={`flex items-center ${isTop
            ? `rounded-xl transition-colors md:rounded-full ${active ? "bg-secondary" : "hover:bg-secondary md:focus-within:bg-secondary"
            }`
            : "gap-0.5"
          }`}
      >
        <Link
          href={getHref(item)}
          onClick={(event) => {
            const touchDesktop =
              window.matchMedia("(min-width: 48rem)").matches &&
              !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

            if (hasChildren && touchDesktop) {
              event.preventDefault();
              setSubmenuOpen((current) => !current);
              return;
            }

            setSubmenuOpen(false);
            onNavigate();
          }}
          aria-current={active ? "page" : undefined}
          className={[
            "flex min-h-10 flex-1 items-center whitespace-nowrap rounded-xl px-3 py-2 text-[15px] no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring focus-visible:ring-inset",
            isTop
              ? `font-medium md:min-h-8 md:flex-none md:justify-center md:gap-1 md:rounded-full md:px-1 md:py-1.5 md:text-[11px] lg:min-h-9 lg:px-2 lg:text-[12px] xl:min-h-9 xl:px-2 xl:text-[13px] ${active ? "text-pioneer-brand" : "text-foreground/80 hover:text-pioneer-brand"
              }`
              : `text-sm ${active
                ? "bg-secondary font-medium text-pioneer-brand"
                : "text-popover-foreground/80 hover:bg-secondary hover:text-pioneer-brand"
              }`,
          ].join(" ")}
        >
          {item.title}
          {hasChildren && (
            <ChevronDown
              aria-hidden="true"
              className={`hidden size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none md:block ${submenuOpen ? "rotate-180" : ""
                }`}
            />
          )}
        </Link>
        {hasChildren && (
          <button
            type="button"
            aria-label={`Toggle ${item.title} submenu`}
            aria-expanded={submenuOpen}
            aria-controls={submenuId}
            onClick={() => setSubmenuOpen((current) => !current)}
            className={[
              "inline-flex shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring focus-visible:ring-inset",
              isTop ? "mr-1.5 size-8 md:hidden" : "mr-1 size-8",
            ].join(" ")}
          >
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${submenuOpen ? "rotate-180" : ""
                }`}
            />
          </button>
        )}
      </div>
      {hasChildren && (
        <NavItems
          items={item.children as Array<NavItem | string>}
          depth={depth + 1}
          id={submenuId}
          open={submenuOpen}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      )}
    </li>
  );
}

const utilityLink =
  "inline-flex min-h-7 items-center gap-1.5 rounded-full px-2 text-[11px] font-medium leading-4 text-white/80 no-underline transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";
const utilityAction =
  "inline-flex min-h-7 items-center rounded-full px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white no-underline transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

function ThemeMenu() {
  const { preference, setTheme } = useTheme();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const mounted = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const selectedOption = (mounted ? THEME_OPTIONS.find((o) => o.value === preference) : undefined) ?? THEME_OPTIONS[2];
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
        className="flex size-8 cursor-pointer list-none items-center justify-center gap-1 rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 [&::-webkit-details-marker]:hidden sm:w-auto sm:px-2"
      >
        <CurrentIcon aria-hidden="true" className="size-4 shrink-0" />
        <span className="hidden text-[11px] font-medium sm:inline">
          {selectedOption.label.split(" ")[0]}
        </span>
        <ChevronDown aria-hidden="true" className="hidden size-3.5 transition-transform group-open:rotate-180 sm:block" />
      </summary>
      <div
        aria-label="Theme preference"
        className="absolute right-0 top-full z-[60] mt-2 hidden w-48 flex-col gap-1 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl group-open:flex"
      >
        {THEME_OPTIONS.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={mounted ? preference === value : false}
            onClick={() => chooseTheme(value)}
            className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mounted && preference === value ? "bg-muted font-medium text-pioneer-brand" : "text-popover-foreground"
              }`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
          </button>
        ))}
      </div>
    </details>
  );
}

const mobileContactLink =
  "flex items-center gap-3 rounded-xl bg-muted px-3 py-2.5 text-sm font-medium text-foreground no-underline transition-colors hover:bg-secondary hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <>
      {/* Mobile menu backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-neutral-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 text-foreground shadow-[0_18px_40px_-32px_color-mix(in_srgb,var(--brand-blue)_90%,transparent)] dark:shadow-none backdrop-blur-xl">
        {/* Top Utility Bar */}
        <div className="site-header-utility relative z-40 text-white">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-0.5 sm:gap-2">
              <span className="hidden items-center gap-1.5 pr-1 text-[11px] font-medium text-white/75 lg:inline-flex">
                <MapPin aria-hidden="true" className="size-3.5" />
                Kandy, Sri Lanka
              </span>

              <a className={utilityLink} href="tel:+94777784784">
                <Phone aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="hidden sm:inline">Hotline +94 77 778 4784</span>
                <span className="sm:hidden">Hotline</span>
              </a>

              <a
                className={`${utilityLink} max-md:hidden`}
                href="mailto:info@pioneereducations.com"
                aria-label="Email info@pioneereducations.com"
              >
                <Mail aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate">info@pioneereducations.com</span>
              </a>
            </div>

            <p className="m-0 hidden min-w-0 flex-1 truncate px-2 text-center text-[11px] font-medium text-white/85 md:block">
              &ldquo;We Pioneer Education Provides Recognized Qualifications
              Worldwide&rdquo;
            </p>

            <div className="flex shrink-0 items-center gap-0.5">
              <a
                className={utilityAction}
                href="https://lms.pioneereducations.com/login/index.php"
                target="_blank"
                rel="noopener noreferrer"
              >
                LMS
              </a>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />
              <a className={utilityAction} href="/csr">
                CSR
              </a>
              <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />
              <SiteSearch />
              <ThemeMenu />
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="relative z-10 mx-auto flex h-16 max-w-7xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 sm:h-[4.5rem] sm:px-6 md:h-auto md:gap-x-3 md:px-3 md:py-2 lg:gap-x-4 lg:px-4 lg:py-2 xl:h-[4.75rem] xl:flex-nowrap xl:gap-4 xl:px-6 xl:py-0">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Pioneer International Campus home"
            className="group order-1 flex shrink-0 items-center no-underline"
            onClick={() => setOpen(false)}
          >
            <span className="flex items-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-white dark:px-2 dark:py-1 dark:shadow-sm">
              <Image
                src="/pioneer-logo.png"
                alt="Pioneer International Campus"
                width={300}
                height={91}
                preload
                className="h-9 w-auto object-contain sm:h-10 md:h-8 lg:h-9 xl:h-11"
              />
            </span>
          </Link>

          {/* Navigation Links */}
          <nav
            id="primary-navigation"
            aria-label="Primary navigation"
            className={`${open ? "flex" : "hidden"
              } absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-7.25rem)] flex-col gap-2 overflow-y-auto overscroll-contain border-b border-border bg-background p-3 shadow-[0_28px_50px_-24px_rgba(17,24,39,0.45)] md:static md:order-3 md:flex md:max-h-none md:basis-full md:flex-row md:items-center md:justify-center md:gap-0 md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none xl:order-2 xl:flex-1 xl:basis-0`}
          >
            <NavItems items={NAV} pathname={pathname} onNavigate={() => setOpen(false)} />

            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3 md:hidden">
              <a className={mobileContactLink} href="tel:+94777784784">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                +94 77 778 4784
              </a>
              <a className={mobileContactLink} href="mailto:info@pioneereducations.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-pioneer-brand" />
                info@pioneereducations.com
              </a>
            </div>
          </nav>

          {/* Actions */}
          <div className="order-2 flex shrink-0 items-center gap-1.5 sm:gap-2 xl:order-3">
            <Link
              href="/apply-now"
              className="group inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground no-underline shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-10 sm:px-4 sm:text-sm md:px-3 md:text-xs lg:px-4 lg:text-sm"
              onClick={() => setOpen(false)}
            >
              Apply Now
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-4"
              />
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-controls="primary-navigation"
              aria-expanded={open}
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen((current) => !current)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-sm transition-colors hover:border-pioneer-brand/30 hover:bg-muted hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring md:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
