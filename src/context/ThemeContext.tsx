import { createContext, useContext } from 'react';

export type SiteTheme = 'default' | 'halloween' | 'comic' | 'junglee' | 'space';

export const DEFAULT_THEME: SiteTheme = 'default';
export const THEME_STORAGE_KEY = 'site_theme';
export const LEGACY_HALLOWEEN_KEY = 'site_halloween_enabled';

export const VALID_THEMES: ReadonlySet<string> = new Set<SiteTheme>([
  'default',
  'halloween',
  'comic',
  'junglee',
  'space',
]);

/**
 * Resolves the initial theme from localStorage, falling back to Classic Theme ('default')
 * for first-time visitors or invalid/outdated stored values.
 */
export const resolveInitialTheme = (): SiteTheme => {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  let resolved: SiteTheme = DEFAULT_THEME;
  try {
    const rawTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (rawTheme !== null) {
      const normalized = rawTheme.trim().toLowerCase();
      if (VALID_THEMES.has(normalized)) {
        resolved = normalized as SiteTheme;
      } else {
        // Clear invalid/outdated keys so fallback stays consistent on future loads
        window.localStorage.removeItem(THEME_STORAGE_KEY);
        window.localStorage.removeItem(LEGACY_HALLOWEEN_KEY);
      }
    } else if (window.localStorage.getItem(LEGACY_HALLOWEEN_KEY) === 'true') {
      resolved = 'halloween';
    }
  } catch {
    resolved = DEFAULT_THEME;
  }

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolved);
  }
  return resolved;
};

export interface ThemeContextType {
  theme: SiteTheme;
  setTheme: (theme: SiteTheme) => void;
  cycleTheme: () => void;
  toggleHalloween: () => void;
  toggleComic: () => void;
  toggleJunglee: () => void;
  toggleSpace: () => void;
  isHalloween: boolean;
  isComic: boolean;
  isJunglee: boolean;
  isSpace: boolean;
  isDefault: boolean;
  prefersReducedMotion: boolean;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: DEFAULT_THEME,
  setTheme: () => undefined,
  cycleTheme: () => undefined,
  toggleHalloween: () => undefined,
  toggleComic: () => undefined,
  toggleJunglee: () => undefined,
  toggleSpace: () => undefined,
  isHalloween: false,
  isComic: false,
  isJunglee: false,
  isSpace: false,
  isDefault: true,
  prefersReducedMotion: false,
});

export const useTheme = () => useContext(ThemeContext);

/** Backward-compatible hook for components using useHalloween */
export const useHalloween = () => {
  const { isHalloween, toggleHalloween, prefersReducedMotion } = useTheme();
  return { isHalloween, toggleHalloween, prefersReducedMotion };
};

/** Dedicated hook for comic theme */
export const useComic = () => {
  const { isComic, toggleComic, prefersReducedMotion, theme, setTheme } =
    useTheme();
  return { isComic, toggleComic, prefersReducedMotion, theme, setTheme };
};

/** Dedicated hook for junglee theme */
export const useJunglee = () => {
  const { isJunglee, toggleJunglee, prefersReducedMotion, theme, setTheme } =
    useTheme();
  return { isJunglee, toggleJunglee, prefersReducedMotion, theme, setTheme };
};

/** Dedicated hook for space theme */
export const useSpace = () => {
  const { isSpace, toggleSpace, prefersReducedMotion, theme, setTheme } =
    useTheme();
  return { isSpace, toggleSpace, prefersReducedMotion, theme, setTheme };
};
