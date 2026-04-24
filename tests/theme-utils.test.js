import { describe, expect, it } from "vitest";
import {
  DEFAULT_THEME_MODE,
  normalizeThemeMode,
} from "../src/context/theme-utils";

describe("normalizeThemeMode", () => {
  it("returns dark when value is dark", () => {
    expect(normalizeThemeMode("dark")).toBe("dark");
  });

  it("returns light when value is light", () => {
    expect(normalizeThemeMode("light")).toBe("light");
  });

  it("returns fallback when value is invalid", () => {
    expect(normalizeThemeMode("invalid-value", "dark")).toBe("dark");
  });

  it("returns default fallback when value is null", () => {
    expect(normalizeThemeMode(null)).toBe(DEFAULT_THEME_MODE);
  });
});
