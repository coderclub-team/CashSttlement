"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cssVariablesForTheme, ResolvedTheme, TOKENS } from "./tokens";
import { Appearance } from "react-native";

export type ThemePreference = "light" | "dark" | "system";

type ThemeContextValue = {
  preference: ThemePreference;
  setPreference: (p: ThemePreference) => void;
  resolved: ResolvedTheme;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemResolved(): ResolvedTheme {
  // Prefer web media query when available
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  // Fallback to React Native Appearance
  return Appearance.getColorScheme() === "dark" ? "dark" : "light";
}

export function ThemeProvider({
  children,
  initialPreference = "system",
}: {
  children: React.ReactNode;
  initialPreference?: ThemePreference;
}) {
  const [preference, setPreference] = useState<ThemePreference>(initialPreference);
  const [resolved, setResolved] = useState<ResolvedTheme>(
    preference === "system" ? getSystemResolved() : (preference as ResolvedTheme)
  );

  // Listen for system changes when preference === 'system'
  useEffect(() => {
    if (preference !== "system") {
      setResolved(preference as ResolvedTheme);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = (e: MediaQueryListEvent) => setResolved(e.matches ? "dark" : "light");
      // Modern API
      if (mq.addEventListener) mq.addEventListener("change", handler as any);
      else mq.addListener(handler as any);
      setResolved(mq.matches ? "dark" : "light");
      return () => {
        if (mq.removeEventListener) mq.removeEventListener("change", handler as any);
        else mq.removeListener(handler as any);
      };
    }

    // Native fallback
    const sub = Appearance.addChangeListener(() => setResolved(getSystemResolved()));
    return () => sub.remove();
  }, [preference]);

  // Apply CSS variables for web
  useEffect(() => {
    if (typeof document === "undefined") return;
    const vars = cssVariablesForTheme(resolved);
    const el = document.documentElement;
    // Set data-theme attribute for selectors
    el.setAttribute("data-theme", resolved);
    Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
  }, [resolved]);

  const value = useMemo(
    () => ({ preference, setPreference, resolved }),
    [preference, resolved]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
