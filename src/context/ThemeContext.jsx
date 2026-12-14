
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const ThemeContext = createContext(null);

const STORAGE_KEY = "spl_tradex_pro_theme";

const VALID_THEMES = ["dark", "light", "system"];

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return VALID_THEMES.includes(saved)
      ? saved
      : "dark";
  } catch {
    return "dark";
  }
}

function getSystemTheme() {
  if (typeof window === "undefined") {
    return "dark";
  }

  try {
    return window.matchMedia?.(
      "(prefers-color-scheme: light)"
    ).matches
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(getSavedTheme);

  const [systemTheme, setSystemTheme] = useState(
    getSystemTheme
  );

  const resolvedTheme =
    preference === "system"
      ? systemTheme
      : preference;

  const isDark = resolvedTheme === "dark";

  const setTheme = useCallback((nextTheme) => {
    if (!VALID_THEMES.includes(nextTheme)) {
      return;
    }

    setPreference(nextTheme);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        nextTheme
      );
    } catch {
      // Current session theme still works.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  /* SYSTEM THEME LISTENER */

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: light)"
    );

    const handleChange = (event) => {
      setSystemTheme(
        event.matches ? "light" : "dark"
      );
    };

    setSystemTheme(
      mediaQuery.matches ? "light" : "dark"
    );

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener(
        "change",
        handleChange
      );

      return () => {
        mediaQuery.removeEventListener(
          "change",
          handleChange
        );
      };
    }

    // Older browser compatibility
    mediaQuery.addListener?.(handleChange);

    return () => {
      mediaQuery.removeListener?.(handleChange);
    };
  }, []);

  /* APPLY THEME TO WEBSITE AND MOBILE BROWSER */

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.dataset.theme =
      resolvedTheme;

    document.documentElement.style.colorScheme =
      resolvedTheme;

    const themeColor = isDark
      ? "#080D18"
      : "#F4F6FA";

    const themeMeta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        themeColor
      );
    }
  }, [resolvedTheme, isDark]);

  const value = useMemo(
    () => ({
      theme: resolvedTheme,
      preference,
      resolvedTheme,
      isDark,
      setTheme,
      toggleTheme,
    }),
    [
      resolvedTheme,
      preference,
      isDark,
      setTheme,
      toggleTheme,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}
