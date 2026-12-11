"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  loadCourseEntries,
  POPULAR_SEARCHES,
  QUICK_LINK_HREFS,
  SITE_SEARCH_ENTRIES,
  searchEntries,
  type SearchEntry,
} from "@/lib/site-search";

const QUICK_LINKS = QUICK_LINK_HREFS.flatMap((href) =>
  SITE_SEARCH_ENTRIES.filter((entry) => entry.href === href),
);

const emptySubscribe = () => () => {};

export default function SiteSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [courseEntries, setCourseEntries] = useState<SearchEntry[]>([]);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isMac = useSyncExternalStore(
    emptySubscribe,
    () => /Mac|iPhone|iPad/i.test(navigator.platform),
    () => false,
  );
  const shortcutLabel = isMac ? "⌘K" : "Ctrl K";

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Open from anywhere with Ctrl/Cmd + K.
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  // Lock background scrolling while open and restore focus to the trigger on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      inputRef.current?.focus();
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasOpen.current) {
      wasOpen.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  // Course data is large, so it loads only when the search dialog first opens.
  useEffect(() => {
    if (!open || courseEntries.length > 0) return;

    let cancelled = false;
    loadCourseEntries()
      .then((entries) => {
        if (!cancelled) setCourseEntries(entries);
      })
      .catch(() => {
        // The static page index still works if course data fails to load.
      });

    return () => {
      cancelled = true;
    };
  }, [open, courseEntries.length]);

  const entries = useMemo(() => [...SITE_SEARCH_ENTRIES, ...courseEntries], [courseEntries]);
  const results = useMemo(() => searchEntries(query, entries), [query, entries]);
  const trimmedQuery = query.trim();

  function openSearch() {
    setQuery("");
    setActive(0);
    setOpen(true);
  }

  function chooseTerm(term: string) {
    setQuery(term);
    setActive(0);
  }

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>('[data-search-active="true"]');
    node?.scrollIntoView({ block: "nearest" });
  }, [active, open, results]);

  function close() {
    setOpen(false);
  }

  function go(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function handlePanelKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
      return;
    }

    if (event.key === "Tab") {
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.target !== inputRef.current) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (results.length ? (current + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      go(results[active].href);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => openSearch()}
        aria-label={`Search the site (${shortcutLabel})`}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex min-h-7 items-center gap-1.5 rounded-full px-2 text-[11px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <Search aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden items-center rounded border border-white/25 px-1 py-0.5 text-[9px] font-semibold leading-none text-white/60 xl:inline-flex">
          {shortcutLabel}
        </kbd>
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-neutral-950/55 p-3 pt-[10vh] backdrop-blur-sm sm:p-6 sm:pt-[14vh]"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Search Pioneer International Campus"
              onKeyDown={handlePanelKeyDown}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="search"
                  inputMode="search"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  placeholder="Search programmes, admissions, campus life…"
                  aria-label="Search the site"
                  aria-controls="site-search-results"
                  className="h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>

              <div className="max-h-[min(58vh,25rem)] overflow-y-auto overscroll-contain">
                {!trimmedQuery ? (
                  <div className="p-3">
                    <p className="px-1 pb-2 text-[11px] font-semibold text-muted-foreground">
                      Popular searches
                    </p>
                    <div className="flex flex-wrap gap-1.5 px-1">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => chooseTerm(term)}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-pioneer-brand/40 hover:bg-secondary hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                        >
                          {term}
                        </button>
                      ))}
                    </div>

                    <p className="mt-4 border-t border-border px-1 pb-2 pt-3 text-[11px] font-semibold text-muted-foreground">
                      Quick links
                    </p>
                    <div className="grid gap-0.5 sm:grid-cols-2">
                      {QUICK_LINKS.map((entry) => (
                        <Link
                          key={entry.href}
                          href={entry.href}
                          onClick={close}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-popover-foreground no-underline transition-colors hover:bg-muted hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                        >
                          <span className="truncate">{entry.title}</span>
                          <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : results.length > 0 ? (
                  <div id="site-search-results" ref={listRef} className="flex flex-col gap-0.5 p-1.5">
                    {results.map((entry, index) => {
                      const isActive = index === active;
                      return (
                        <Link
                          key={entry.href}
                          href={entry.href}
                          data-search-active={isActive}
                          onMouseEnter={() => setActive(index)}
                          onClick={close}
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring",
                            isActive
                              ? "bg-secondary text-pioneer-brand"
                              : "text-popover-foreground hover:bg-muted",
                          )}
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">{entry.title}</span>
                            <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                              {entry.description ?? entry.section}
                            </span>
                          </span>
                          <span className="hidden shrink-0 text-[11px] font-medium text-muted-foreground sm:inline">
                            {entry.section}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-5 py-10 text-center">
                    <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <Search aria-hidden="true" className="size-4" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      No results for “{trimmedQuery}”
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Try a programme name, a page like “Admissions”, or one of these:
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {["Business", "MBA", "Contact"].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => chooseTerm(term)}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-pioneer-brand/40 hover:bg-secondary hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pioneer-ring"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden items-center justify-between gap-3 border-t border-border bg-muted/50 px-4 py-2.5 text-[11px] text-muted-foreground sm:flex">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-sans text-[10px] font-semibold text-foreground">
                      ↑
                    </kbd>
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-sans text-[10px] font-semibold text-foreground">
                      ↓
                    </kbd>
                    <span>navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-sans text-[10px] font-semibold text-foreground">
                      ↵
                    </kbd>
                    <span>open</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-sans text-[10px] font-semibold text-foreground">
                      esc
                    </kbd>
                    <span>close</span>
                  </span>
                </span>
                <span className="shrink-0">Pioneer site search</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
