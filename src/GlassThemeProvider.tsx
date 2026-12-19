import React, { createContext, useContext, useMemo } from 'react';
import type { GlassThemeProviderProps, GlassThemeValue } from './types';

const DEFAULT_THEME: GlassThemeValue = {
  appearance: 'light',
  surfaceStyle: 'liquid',
  direction: 'ltr',
  isRtl: false,
};

const GlassThemeContext = createContext<GlassThemeValue>(DEFAULT_THEME);

/**
 * Provides unified Light/Dark, Liquid/Frosted, and LTR/RTL state to every
 * `GlassSurface` in your component tree.
 */
export function GlassThemeProvider({
  appearance = 'light',
  surfaceStyle = 'liquid',
  direction = 'ltr',
  children,
}: GlassThemeProviderProps) {
  const value = useMemo<GlassThemeValue>(
    () => ({
      appearance,
      surfaceStyle,
      direction,
      isRtl: direction === 'rtl',
    }),
    [appearance, surfaceStyle, direction],
  );

  return (
    <GlassThemeContext.Provider value={value}>
      {children}
    </GlassThemeContext.Provider>
  );
}

/**
 * Access the current `GlassThemeProvider` configuration.
 */
export function useGlassTheme(): GlassThemeValue {
  return useContext(GlassThemeContext);
}
