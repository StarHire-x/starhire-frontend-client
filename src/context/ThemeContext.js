"use client"

import React, { createContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
  normalizeThemeMode,
} from "./theme-utils";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(DEFAULT_THEME_MODE);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const savedMode = window.localStorage.getItem(THEME_STORAGE_KEY);
    const normalizedMode = normalizeThemeMode(savedMode, DEFAULT_THEME_MODE);
    setMode(normalizedMode);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const normalizedMode = normalizeThemeMode(mode, DEFAULT_THEME_MODE);
    window.localStorage.setItem(THEME_STORAGE_KEY, normalizedMode);
    document.documentElement.dataset.theme = normalizedMode;
  }, [mode]);

  const toggle = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggle,
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
