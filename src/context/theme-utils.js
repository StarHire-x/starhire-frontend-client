export const DEFAULT_THEME_MODE = "light";
export const THEME_STORAGE_KEY = "starhire-theme-mode";

export const normalizeThemeMode = (value, fallback = DEFAULT_THEME_MODE) => {
  if (value === "dark" || value === "light") {
    return value;
  }

  return fallback;
};
