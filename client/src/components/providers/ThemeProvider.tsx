import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

type ThemeProviderContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeProviderContext = createContext<ThemeProviderContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme") as Theme;
      if (stored) return stored;
      
      // Check system preference if no stored theme
      const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      return systemPreference;
    }
    return "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Add no-transition class to prevent animations on page load
    root.classList.add("no-transition");
    
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "dark" ? "#1f2937" : "#ffffff");
    }
    
    localStorage.setItem("theme", theme);
    
    // Re-enable transitions after a brief delay
    setTimeout(() => {
      root.classList.remove("no-transition");
    }, 50);
  }, [theme]);

  // Listen for system theme changes and keyboard shortcuts
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem("theme");
      if (!stored) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    // Keyboard shortcut: Ctrl/Cmd + Shift + D to toggle dark mode
    const handleKeyboard = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        setTheme(theme === "dark" ? "light" : "dark");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    document.addEventListener("keydown", handleKeyboard);
    
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      document.removeEventListener("keydown", handleKeyboard);
    };
  }, [theme]);

  const value = {
    theme,
    setTheme,
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
