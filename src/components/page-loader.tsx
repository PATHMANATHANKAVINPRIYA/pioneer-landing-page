"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MIN_MS = 600; // long enough to avoid a flash
const MAX_MS = 2500; // never hold the page longer than this
const NAV_MS = 250; // brief transition after client-side navigation lands
const FADE_MS = 300; // keep in sync with .page-loader transition

type LoaderState = "visible" | "leaving" | "hidden";

/**
 * Brand splash for full document loads and client-side page navigations.
 * Full loads wait for readiness; route changes show a brief branded transition.
 */
export default function PageLoader() {
  const pathname = usePathname();
  const [state, setState] = useState<LoaderState>("visible");
  const previousPath = useRef(pathname);
  const navTimers = useRef<number[]>([]);

  const clearNavTimers = () => {
    for (const timer of navTimers.current) window.clearTimeout(timer);
    navTimers.current = [];
  };

  // Initial full page load.
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("page-loading");
      return;
    }

    root.classList.add("page-loading");

    let leaveTimer: number | undefined;
    let hideTimer: number | undefined;
    let done = false;

    const leave = () => {
      if (done) return;
      done = true;
      setState("leaving");
      hideTimer = window.setTimeout(() => {
        root.classList.remove("page-loading");
        setState("hidden");
      }, FADE_MS);
    };

    // performance.now() counts from navigation start, so slow loads
    // don't get an extra delay on top.
    const onLoad = () => {
      leaveTimer = window.setTimeout(leave, Math.max(0, MIN_MS - performance.now()));
    };

    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    const maxTimer = window.setTimeout(leave, MAX_MS);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(maxTimer);
      root.classList.remove("page-loading");
    };
  }, []);

  // Show immediately when an internal page link is clicked.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      clearNavTimers();
      document.documentElement.classList.add("page-loading");
      setState("visible");

      // Safety: if navigation doesn't happen (prevented / same-route edge case),
      // don't trap the page behind the loader.
      const safetyTimer = window.setTimeout(() => {
        setState("leaving");
        const hideTimer = window.setTimeout(() => {
          document.documentElement.classList.remove("page-loading");
          setState("hidden");
        }, FADE_MS);
        navTimers.current.push(hideTimer);
      }, MAX_MS);
      navTimers.current.push(safetyTimer);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Hide shortly after the new route lands.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    clearNavTimers();

    // If navigation was triggered by click we already showed it; if not
    // (e.g. router.push), show now.
    root.classList.add("page-loading");
    const showTimer = window.setTimeout(() => setState("visible"), 0);
    navTimers.current.push(showTimer);

    const leaveTimer = window.setTimeout(() => {
      setState("leaving");
      const hideTimer = window.setTimeout(() => {
        root.classList.remove("page-loading");
        setState("hidden");
      }, FADE_MS);
      navTimers.current.push(hideTimer);
    }, NAV_MS);
    navTimers.current.push(leaveTimer);
  }, [pathname]);

  if (state === "hidden") return null;

  return (
    <div
      id="page-loader"
      className="page-loader"
      data-leaving={state === "leaving"}
      role="status"
    >
      <div className="page-loader__inner">
        <div className="page-loader__mark" aria-hidden="true">
          {/* One progress line that travels around the logo */}
          <svg className="page-loader__ring">
            <defs>
              <linearGradient id="page-loader-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="20%" stopColor="var(--pioneer-brand)" />
                <stop offset="80%" stopColor="var(--success-green)" />
              </linearGradient>
            </defs>
            <rect className="page-loader__track" width="100%" height="100%" rx="24" />
            <rect
              className="page-loader__runner"
              width="100%"
              height="100%"
              rx="24"
              pathLength="100"
            />
          </svg>
          <span className="page-loader__logo-wrap">
            <Image
              src="/pioneer-logo.png"
              alt=""
              width={240}
              height={73}
              priority
              className="page-loader__logo"
            />
          </span>
        </div>
        <p className="page-loader__label">Pioneer International Campus</p>
      </div>
      <span className="sr-only">Loading Pioneer International Campus</span>
    </div>
  );
}
