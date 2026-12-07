"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const THEME_CHANGE_EVENT = "pioneer-theme-change";

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });

function getStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  const stored = window.localStorage.getItem("theme");
  return stored === "dark" || stored === "light" ? stored : null;
}

function getThemeSnapshot(): Theme {
  const stored = getStoredTheme();
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeToTheme(onStoreChange: () => void) {
  const syncTheme = () => {
    const theme = getThemeSnapshot();
    document.documentElement.classList.toggle("dark", theme === "dark");
    onStoreChange();
  };
  const handleSystemThemeChange = () => {
    if (!getStoredTheme()) syncTheme();
  };
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("storage", syncTheme);
  window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
  mediaQuery.addEventListener("change", handleSystemThemeChange);
  document.documentElement.classList.toggle("dark", getThemeSnapshot() === "dark");

  return () => {
    window.removeEventListener("storage", syncTheme);
    window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    mediaQuery.removeEventListener("change", handleSystemThemeChange);
  };
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  const toggle = () => {
    const next = getThemeSnapshot() === "dark" ? "light" : "dark";
    window.localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}
