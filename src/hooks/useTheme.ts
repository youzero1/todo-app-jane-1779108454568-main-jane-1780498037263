import { useState, useEffect } from 'react';
import { ThemeId } from '@/types';
import { THEMES, DEFAULT_THEME_ID } from '@/themes';

const STORAGE_KEY = 'todo-app-theme';

function loadThemeId(): ThemeId {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw && THEMES.find((t) => t.id === raw)) return raw as ThemeId;
  } catch {
    // ignore
  }
  return DEFAULT_THEME_ID;
}

export function useTheme() {
  const [themeId, setThemeId] = useState<ThemeId>(loadThemeId);

  useEffect(() => {
    const theme = THEMES.find((t) => t.id === themeId);
    if (!theme) return;
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    localStorage.setItem(STORAGE_KEY, themeId);
  }, [themeId]);

  return { themeId, setThemeId, themes: THEMES };
}
