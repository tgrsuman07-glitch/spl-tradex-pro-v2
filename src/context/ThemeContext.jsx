import React, { createContext, useContext, useEffect, useMemo } from "react";

const ThemeContext = createContext(null);
const FIXED_THEME = "dark";

export function ThemeProvider({ children }) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = FIXED_THEME;
    document.documentElement.style.colorScheme = FIXED_THEME;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", "#070B14");
  }, []);

  const value = useMemo(() => ({
    theme: FIXED_THEME,
    preference: FIXED_THEME,
    resolvedTheme: FIXED_THEME,
    isDark: true,
    setTheme: () => {},
    toggleTheme: () => {},
  }), []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
