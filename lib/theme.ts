import { Appearance } from "react-native";
import { useEffect, useState } from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const BRAND_COLORS = {
  orange: "#FF8C42",
  cream: "#FFF7E6",
  dark: "#1A1A1A",
  success: "#4CAF50",
  warning: "#FF9500",
  info: "#2196F3",
  error: "#F44336",
  white: "#FFFFFF",
} as const;

/**
 * Get the current system color scheme (light or dark)
 * Returns the system's appearance preference
 */
export function getSystemTheme(): ResolvedTheme {
  const scheme = Appearance.getColorScheme();
  return scheme === "dark" ? "dark" : "light";
}

/**
 * Resolve a theme preference to an actual theme
 * If preference is "system", returns the current system theme
 * Otherwise, returns the preference directly
 */
export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === "system") {
    return getSystemTheme();
  }
  return preference;
}

/**
 * Hook to listen for system theme changes
 * Returns the current resolved theme and updates when system appearance changes
 */
export function useSystemTheme(): ResolvedTheme {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(getSystemTheme());

  useEffect(() => {
    // Set initial theme
    setResolvedTheme(getSystemTheme());

    // Listen for system appearance changes
    const subscription = Appearance.addChangeListener(() => {
      setResolvedTheme(getSystemTheme());
    });

    return () => subscription.remove();
  }, []);

  return resolvedTheme;
}
