"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "loanda-theme";

let activeTheme: Theme = "dark";
const listeners = new Set<() => void>();

function subscribeToTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getThemeSnapshot(): Theme {
  return activeTheme;
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function applyTheme(next: Theme) {
  activeTheme = next;

  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next === "dark" ? "#08080a" : "#f7f3ec");
    }
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial: Theme =
      attr === "light" || attr === "dark"
        ? attr
        : stored === "light"
          ? "light"
          : "dark";
    if (initial !== activeTheme) applyTheme(initial);
  }, []);

  const setTheme = useCallback((next: Theme) => applyTheme(next), []);
  const toggle = useCallback(
    () => applyTheme(activeTheme === "dark" ? "light" : "dark"),
    [],
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
