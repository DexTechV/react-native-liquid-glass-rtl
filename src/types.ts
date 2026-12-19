import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type GlassAppearance = 'light' | 'dark';
export type GlassSurfaceStyle = 'liquid' | 'frosted';
export type GlassTone = 'regular' | 'clear' | 'dark';
export type LayoutDirection = 'ltr' | 'rtl';

export interface GlassThemeValue {
  appearance: GlassAppearance;
  surfaceStyle: GlassSurfaceStyle;
  direction: LayoutDirection;
  isRtl: boolean;
}

export interface GlassThemeProviderProps {
  appearance?: GlassAppearance;
  surfaceStyle?: GlassSurfaceStyle;
  direction?: LayoutDirection;
  children: ReactNode;
}

export interface GlassSurfaceProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  borderRadius?: number;
  /** Blur strength for Android / Web fallbacks (1–100). Defaults to 42. */
  intensity?: number;
  /** Visual density preset. `regular` is balanced for readable UI copy. */
  tone?: GlassTone;
  /** Override theme appearance for a single surface (e.g. light badge on dark art). */
  appearance?: GlassAppearance;
  /** Override theme surface style (`liquid` vs `frosted`) for a single surface. */
  surfaceStyle?: GlassSurfaceStyle;
  /** Subtle outer elevation shadow (rendered via boxShadow on Web to avoid corner boxes). */
  elevated?: boolean;
  /** Enable iOS 26 interactive Liquid Glass press response when available. */
  isInteractive?: boolean;
}
