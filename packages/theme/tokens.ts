import { COLORS } from "./colors";

export type ResolvedTheme = "light" | "dark";

export const TOKENS = {
  colors: {
    brandYellow: COLORS.brandYellow,
    brandMaroon: COLORS.brandMaroon,
    brandRed: COLORS.brandRed,
    brandTeal: COLORS.brandTeal,
    brandCream: COLORS.brandCream,
    black: COLORS.black,
    table: COLORS.table,
  },
  semantic: {
    background: {
      light: COLORS.brandCream,
      dark: "#0a0908",
    },
    surface: {
      light: "#FFFFFF",
      dark: "#111111",
    },
    text: {
      light: "#1a1a1a",
      dark: "#FFFFFF",
    },
    primary: {
      light: COLORS.brandYellow,
      dark: COLORS.brandYellow,
    },
    accent: COLORS.brandTeal,
    success: COLORS.table.SETTLED,
    warning: COLORS.table.OCCUPIED,
    error: COLORS.brandRed,
  },
};

/**
 * Return CSS variable declarations for the given resolved theme.
 */
export function cssVariablesForTheme(theme: ResolvedTheme): Record<string, string> {
  return {
    "--color-background": TOKENS.semantic.background[theme],
    "--color-surface": TOKENS.semantic.surface[theme],
    "--color-text": TOKENS.semantic.text[theme],
    "--color-primary": TOKENS.semantic.primary[theme],
    "--color-accent": TOKENS.semantic.accent,
    "--color-success": TOKENS.semantic.success,
    "--color-warning": TOKENS.semantic.warning,
    "--color-error": TOKENS.semantic.error,
    "--brand-yellow": TOKENS.colors.brandYellow,
    "--brand-maroon": TOKENS.colors.brandMaroon,
    "--brand-red": TOKENS.colors.brandRed,
    "--brand-teal": TOKENS.colors.brandTeal,
    "--brand-cream": TOKENS.colors.brandCream,
    "--black": TOKENS.colors.black,
  };
}
