"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "paper" | "obsidian";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "paper",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("paper");

  useEffect(() => {
    const stored = window.localStorage.getItem("ayo-portfolio-theme");
    if (stored === "obsidian" || stored === "paper") {
      setThemeState(stored);
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      document.documentElement.setAttribute("data-theme", "paper");
    }
  }, []);

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("ayo-portfolio-theme", next);
  };

  const toggleTheme = () => {
    setTheme(theme === "paper" ? "obsidian" : "paper");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
