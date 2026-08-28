import { Appearance } from "react-native";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const BRAND_COLORS = {
  yellow: "#FFD900",
  maroon: "#6E0F12",
  red: "#A62B18",
  teal: "#064B57",
  cream: "#FFF7E6",
  black: "#171313",
  white: "#FFFFFF",
} as const;

export function getSystemTheme(): ResolvedTheme {
  const scheme = Appearance.getColorScheme();
  return scheme === "dark" ? "dark" : "light";
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === "system") {
    return getSystemTheme();
  }
  return preference;
}
