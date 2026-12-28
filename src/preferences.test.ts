import { describe, expect, test } from "vite-plus/test";
import {
  computeNextThemeState,
  parseThemePreference,
  parseViewMode,
  resolveEffectiveTheme,
} from "./preferences.ts";

describe("parseViewMode", () => {
  test("returns list only for 'list'", () => {
    expect(parseViewMode("list")).toBe("list");
    expect(parseViewMode("grid")).toBe("grid");
    expect(parseViewMode(null)).toBe("grid");
    expect(parseViewMode("table")).toBe("grid");
  });
});

describe("parseThemePreference", () => {
  test("accepts only 'light' or 'dark'", () => {
    expect(parseThemePreference("light")).toBe("light");
    expect(parseThemePreference("dark")).toBe("dark");
    expect(parseThemePreference("system")).toBeNull();
    expect(parseThemePreference(null)).toBeNull();
  });
});

describe("resolveEffectiveTheme", () => {
  test("prefers stored override over system theme", () => {
    expect(resolveEffectiveTheme("dark", "light")).toBe("dark");
    expect(resolveEffectiveTheme("light", "dark")).toBe("light");
    expect(resolveEffectiveTheme(null, "dark")).toBe("dark");
    expect(resolveEffectiveTheme(null, "light")).toBe("light");
  });
});

describe("computeNextThemeState", () => {
  test("follows the two-state toggle cycle starting from light OS", () => {
    // 1. OS light, following system -> toggle stores "dark"
    const step1 = computeNextThemeState(null, "light");
    expect(step1).toEqual({
      nextStored: "dark",
      metaContent: "dark",
      effective: "dark",
    });

    // 2. OS switches to dark while "dark" is stored -> stays dark; toggling switches to light and clears storage
    const step2 = computeNextThemeState("dark", "dark");
    expect(step2).toEqual({
      nextStored: "light",
      metaContent: "light",
      effective: "light",
    });

    // 3. OS switches back to light while "dark" is still stored -> toggling returns to system ("light dark")
    const step3 = computeNextThemeState("dark", "light");
    expect(step3).toEqual({
      nextStored: null,
      metaContent: "light dark",
      effective: "light",
    });
  });

  test("follows the two-state toggle cycle starting from dark OS", () => {
    const step1 = computeNextThemeState(null, "dark");
    expect(step1).toEqual({
      nextStored: "light",
      metaContent: "light",
      effective: "light",
    });

    const step2 = computeNextThemeState("light", "dark");
    expect(step2).toEqual({
      nextStored: null,
      metaContent: "light dark",
      effective: "dark",
    });
  });
});
