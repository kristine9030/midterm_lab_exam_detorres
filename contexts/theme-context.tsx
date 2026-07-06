import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

export type AppColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textSecondary: string;
  placeholder: string;
  headerText: string;
};

const LIGHT_COLORS: AppColors = {
  background: '#F4F6F8',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F9FA',
  border: '#E1E5EA',
  text: '#12305C',
  textSecondary: '#8A96A3',
  placeholder: '#9AA6B0',
  headerText: '#33414D',
};

const DARK_COLORS: AppColors = {
  background: '#0B1220',
  surface: '#151E2E',
  surfaceAlt: '#111A29',
  border: '#26314A',
  text: '#F5F7FA',
  textSecondary: '#8FA0B5',
  placeholder: '#5C6C81',
  headerText: '#E7ECF2',
};

type ThemeContextValue = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: AppColors;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDarkMode,
      toggleDarkMode: () => setIsDarkMode((prev) => !prev),
      colors: isDarkMode ? DARK_COLORS : LIGHT_COLORS,
    }),
    [isDarkMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used within an AppThemeProvider');
  }
  return ctx;
}
