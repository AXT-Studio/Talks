export type ViewMode = "grid" | "list";
export type ThemePreference = "light" | "dark";
export type ColorSchemeMeta = "light" | "dark" | "light dark";

export const VIEW_STORAGE_KEY = "axt-talks-view";
export const THEME_STORAGE_KEY = "axt-talks-theme";

export function parseViewMode(value: string | null): ViewMode {
  return value === "list" ? "list" : "grid";
}

export function parseThemePreference(value: string | null): ThemePreference | null {
  return value === "light" || value === "dark" ? value : null;
}

export function resolveEffectiveTheme(
  stored: ThemePreference | null,
  system: ThemePreference,
): ThemePreference {
  return stored ?? system;
}

export interface NextThemeState {
  readonly nextStored: ThemePreference | null;
  readonly metaContent: ColorSchemeMeta;
  readonly effective: ThemePreference;
}

/**
 * Two-state theme toggle backed by a three-state data model (`null` = system,
 * `"light"`, `"dark"`). When toggling lands on the current system scheme,
 * clear storage so the page resumes following OS preference changes.
 */
export function computeNextThemeState(
  stored: ThemePreference | null,
  system: ThemePreference,
): NextThemeState {
  const current = resolveEffectiveTheme(stored, system);
  const target: ThemePreference = current === "dark" ? "light" : "dark";
  if (target === system) {
    return {
      nextStored: null,
      metaContent: "light dark",
      effective: target,
    };
  }
  return {
    nextStored: target,
    metaContent: target,
    effective: target,
  };
}
