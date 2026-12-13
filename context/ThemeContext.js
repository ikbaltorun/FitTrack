import { createContext, useContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SystemUI from "expo-system-ui";

import { THEMES } from "../constants/theme";

const THEME_STORAGE_KEY = "fittrack_theme";

const ThemeContext = createContext({
  theme: "light",
  isDark: false,
  colors: THEMES.light,
  themeLoading: true,
  setTheme: async () => {},
  toggleTheme: async () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  const [themeLoading, setThemeLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadTheme() {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);

        if (active && (saved === "light" || saved === "dark")) {
          setThemeState(saved);
        }
      } catch (error) {
        console.log("Tema tercihi okunamadı:", error.message);
      } finally {
        if (active) {
          setThemeLoading(false);
        }
      }
    }

    loadTheme();

    return () => {
      active = false;
    };
  }, []);

  const colors = THEMES[theme] || THEMES.light;

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => {
      // Web veya desteklenmeyen ortamlarda sessizce yoksayılır.
    });
  }, [colors.background]);

  async function setTheme(nextTheme) {
    const validTheme = nextTheme === "dark" ? "dark" : "light";

    setThemeState(validTheme);

    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (error) {
      console.log("Tema tercihi kaydedilemedi:", error.message);
    }
  }

  async function toggleTheme() {
    await setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        colors,
        themeLoading,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
