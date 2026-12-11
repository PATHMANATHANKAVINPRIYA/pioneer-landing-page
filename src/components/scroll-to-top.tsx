"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SCROLL_KEY = "pioneer:scroll-position";

type SavedScroll = { url: string; y: number };

function readSaved(): SavedScroll | null {
  try {
    const raw = sessionStorage.getItem(SCROLL_KEY);
    return raw ? (JSON.parse(raw) as SavedScroll) : null;
  } catch {
    return null;
  }
}

export default function ScrollToTop() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const isHistoryTraversal = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isHistoryTraversal.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Remember where the reader is so a reload can return there. Synchronous
  // throttling (instead of requestAnimationFrame) keeps this working when the
  // tab is in the background. This also covers pages reached with client-side
  // navigation, where no pagehide fires before the reload.
  useEffect(() => {
    let last = 0;

    const save = () => {
      try {
        sessionStorage.setItem(
          SCROLL_KEY,
          JSON.stringify({
            url: window.location.pathname + window.location.search,
            y: Math.round(window.scrollY),
          })
        );
      } catch {
        // Storage can be unavailable (private mode, quota); scrolling still works.
      }
    };

    const onScroll = () => {
      const now = performance.now();
      if (now - last < 250) return;
      last = now;
      save();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") save();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", save);
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", save);
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Streamed content changes the page height after load, so the browser often
  // restores the wrong offset on reload. Put the reader back once it fits.
  useEffect(() => {
    const [navigation] = performance.getEntriesByType(
      "navigation"
    ) as PerformanceNavigationTiming[];
    if (navigation?.type !== "reload" || window.location.hash) return;

    const saved = readSaved();
    const url = window.location.pathname + window.location.search;
    if (!saved || saved.url !== url || saved.y <= 0) return;

    let frames = 0;
    let raf = 0;
    const restore = () => {
      if (Math.abs(window.scrollY - saved.y) < 2) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max >= saved.y) {
        window.scrollTo({ top: saved.y, left: 0, behavior: "instant" });
        return;
      }
      if (++frames > 150) return;
      raf = requestAnimationFrame(restore);
    };
    raf = requestAnimationFrame(restore);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    // Do nothing on first render so a reload keeps the reader's position.
    if (previous.current === pathname) return;
    previous.current = pathname;

    // Let the browser restore scroll for back/forward navigation.
    if (isHistoryTraversal.current) {
      isHistoryTraversal.current = false;
      return;
    }

    // Anchor links are handled by the browser and Next.js.
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
