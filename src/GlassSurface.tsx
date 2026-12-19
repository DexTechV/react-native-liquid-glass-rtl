import React, { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  Platform,
  StyleSheet,
  View,
  type ComponentType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useGlassTheme } from './GlassThemeProvider';
import type { GlassSurfaceProps } from './types';

// Optional native module bindings so the package remains zero-crash whether or not
// `expo-glass-effect` or `expo-blur` are installed in the consumer's app.
declare const require: ((id: string) => any) | undefined;

let NativeGlassView: ComponentType<any> | null = null;
let nativeIsLiquidGlassAvailable: (() => boolean) | null = null;
let NativeBlurView: ComponentType<any> | null = null;

try {
  if (typeof require === 'function') {
    const mod = require('expo-glass-effect');
    NativeGlassView = mod.GlassView ?? null;
    nativeIsLiquidGlassAvailable =
      typeof mod.isLiquidGlassAvailable === 'function' ? mod.isLiquidGlassAvailable : null;
  }
} catch {
  // Optional peer dependency not installed.
}

try {
  if (typeof require === 'function') {
    const mod = require('expo-blur');
    NativeBlurView = mod.BlurView ?? null;
  }
} catch {
  // Optional peer dependency not installed.
}

/**
 * Cross-platform Liquid Glass & Frosted Glass surface:
 * - iOS 26+ (with `expo-glass-effect`): renders native Apple `UIGlassEffect`
 * - Android & older iOS (with `expo-blur`): renders calibrated `BlurView`
 * - Web: renders GPU-safe CSS `backdrop-filter` with zero rectangular shadow artifacts
 * - Accessibility: automatically switches to opaque high-contrast fill when
 *   "Reduce Transparency" is enabled on the user's device.
 */
export function GlassSurface({
  children,
  style,
  contentStyle,
  borderRadius = 24,
  intensity = 42,
  tone = 'regular',
  appearance: appearanceOverride,
  surfaceStyle: surfaceStyleOverride,
  elevated = true,
  isInteractive = false,
}: GlassSurfaceProps) {
  const theme = useGlassTheme();
  const [reduceTransparency, setReduceTransparency] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;
    AccessibilityInfo.isReduceTransparencyEnabled?.()
      .then((enabled: boolean) => {
        if (active) setReduceTransparency(!!enabled);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const appearance = appearanceOverride ?? theme.appearance;
  const surfaceStyle = surfaceStyleOverride ?? theme.surfaceStyle;
  const isDark = tone === 'dark' || appearance === 'dark';
  const isLiquid = surfaceStyle === 'liquid';

  const canUseNativeGlass =
    Platform.OS === 'ios' &&
    isLiquid &&
    !reduceTransparency &&
    NativeGlassView !== null &&
    nativeIsLiquidGlassAvailable !== null &&
    nativeIsLiquidGlassAvailable();

  let backgroundColor: string;
  if (reduceTransparency) {
    backgroundColor = isDark ? '#141416' : '#FFFFFF';
  } else if (isLiquid) {
    if (isDark) {
      backgroundColor = tone === 'clear' ? 'rgba(20, 20, 24, 0.34)' : 'rgba(22, 22, 26, 0.56)';
    } else {
      backgroundColor = tone === 'clear' ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.68)';
    }
  } else {
    if (isDark) {
      backgroundColor = 'rgba(24, 24, 28, 0.90)';
    } else {
      backgroundColor = tone === 'clear' ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.92)';
    }
  }

  const borderTopColor = isLiquid
    ? isDark
      ? 'rgba(255, 255, 255, 0.22)'
      : 'rgba(255, 255, 255, 0.88)'
    : isDark
      ? 'rgba(255, 255, 255, 0.12)'
      : 'rgba(0, 0, 0, 0.07)';

  const borderSideColor = isLiquid
    ? isDark
      ? 'rgba(255, 255, 255, 0.12)'
      : 'rgba(0, 0, 0, 0.09)'
    : isDark
      ? 'rgba(255, 255, 255, 0.08)'
      : 'rgba(0, 0, 0, 0.07)';

  const shellStyle: StyleProp<ViewStyle> = [
    styles.base,
    {
      borderRadius,
      backgroundColor,
      borderColor: borderSideColor,
      borderTopColor,
      borderTopWidth: isLiquid ? 1.25 : 1,
    },
    Platform.OS !== 'web' && elevated ? styles.nativeElevation : undefined,
    style,
  ];

  if (canUseNativeGlass && NativeGlassView) {
    return (
      <NativeGlassView
        glassEffectStyle={tone === 'clear' ? 'clear' : 'regular'}
        isInteractive={isInteractive}
        style={[
          styles.nativeGlass,
          { borderRadius },
          elevated && styles.nativeElevation,
          style,
        ]}
      >
        <View style={[styles.content, contentStyle]}>{children}</View>
      </NativeGlassView>
    );
  }

  if (Platform.OS === 'web') {
    const filter = isLiquid
      ? `blur(${Math.max(12, Math.round(intensity * 0.38))}px) saturate(130%)`
      : `blur(${Math.max(24, Math.round(intensity * 0.72))}px) saturate(110%)`;

    const boxShadow = elevated
      ? isDark
        ? '0 10px 28px rgba(0, 0, 0, 0.30)'
        : '0 8px 24px rgba(0, 0, 0, 0.08)'
      : undefined;

    return (
      <View
        style={[
          shellStyle,
          {
            backdropFilter: filter,
            WebkitBackdropFilter: filter,
            borderRadius,
            overflow: 'hidden',
            ...(boxShadow ? { boxShadow } : {}),
          } as unknown as ViewStyle,
        ]}
      >
        <View style={[styles.content, contentStyle]}>{children}</View>
      </View>
    );
  }

  return (
    <View style={shellStyle}>
      {!reduceTransparency && NativeBlurView && (
        <NativeBlurView
          intensity={isLiquid ? Math.max(20, Math.round(intensity * 0.65)) : Math.max(58, intensity + 22)}
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
      )}
      <View style={[styles.content, contentStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  nativeGlass: {
    overflow: 'hidden',
    position: 'relative',
  },
  nativeElevation: {
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  content: {
    position: 'relative',
  },
});
