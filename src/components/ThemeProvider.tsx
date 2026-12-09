"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type ThemePreference = "light" | "dark" | "system";
type Theme = Exclude<ThemePreference, "system">;

const THEME_CHANGE_EVENT = "pioneer-theme-change";

const ThemeContext = createContext<{
  theme: Theme;
  preference: ThemePreference;
  setTheme: (preference: ThemePreference) => void;
}>({
  theme: "light",
  preference: "system",
  setTheme: () => {},
});

function getStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";

  try {
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    return "system";
  }

  return "system";
}

function getPreferenceSnapshot(): ThemePreference {
  return getStoredPreference();
}

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getThemeSnapshot(): Theme {
  const preference = getStoredPreference();
  return preference === "system" ? getSystemTheme() : preference;
}

let themeTransitionTimer: ReturnType<typeof setTimeout> | undefined;

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  // Freeze color/background transitions while the palette flips so navbar and
  // dropdown text never lags behind its background (which makes it invisible).
  root.classList.add("theme-switching");
  if (themeTransitionTimer) clearTimeout(themeTransitionTimer);
  themeTransitionTimer = setTimeout(() => {
    root.classList.remove("theme-switching");
    themeTransitionTimer = undefined;
  }, 250);

  root.classList.toggle("dark", theme === "dark");
}

function subscribeToPreference(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function subscribeToTheme(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const syncTheme = () => {
    applyTheme(getThemeSnapshot());
    onStoreChange();
  };
  const handleSystemThemeChange = () => {
    if (getStoredPreference() === "system") syncTheme();
  };
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("storage", syncTheme);
  window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
  mediaQuery.addEventListener("change", handleSystemThemeChange);
  syncTheme();

  return () => {
    window.removeEventListener("storage", syncTheme);
    window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    mediaQuery.removeEventListener("change", handleSystemThemeChange);
  };
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function getServerPreferenceSnapshot(): ThemePreference {
  return "system";
}

export function useTheme() {
  return useContext(ThemeContext);
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const preference = useSyncExternalStore(
    subscribeToPreference,
    getPreferenceSnapshot,
    getServerPreferenceSnapshot,
  );

  function setTheme(nextPreference: ThemePreference) {
    try {
      window.localStorage.setItem("theme", nextPreference);
    } catch {
      // Keep theme selection functional when browser storage is unavailable.
    }
    applyTheme(nextPreference === "system" ? getSystemTheme() : nextPreference);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <ThemeContext.Provider value={{ theme, preference, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
