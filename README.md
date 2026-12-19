<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg">
  <img alt="react-native-liquid-glass-rtl" src="./assets/banner-dark.svg" width="100%">
</picture>

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-18181B?style=flat-square&labelColor=09090B)](./LICENSE)
[![Stars](https://img.shields.io/github/stars/DexTechV/react-native-liquid-glass-rtl?style=flat-square&color=27272A&labelColor=09090B)](https://github.com/DexTechV/react-native-liquid-glass-rtl/stargazers)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-18181B?style=flat-square&labelColor=09090B)
![Platforms](https://img.shields.io/badge/Platforms-iOS%20%7C%20Android%20%7C%20Web-18181B?style=flat-square&labelColor=09090B)

</div>

<br/>

One lightweight, zero-crash component for **Liquid Glass** and **Frosted Glass** surfaces across **iOS 26+**, **Android**, and **Web** — paired with RTL-safe layout helpers that eliminate React Native Web `dir="rtl"` double-flip bugs.

## Why this exists

Building polished glassmorphism in bilingual (Arabic / Hebrew / Persian + English) Expo apps usually breaks in three places:

1. **`expo-glass-effect` crashes or disappears** on Android, Web, and older iOS devices.
2. **React Native Web shadows leak rectangular corner boxes** outside rounded `backdrop-filter` views.
3. **`flexDirection: 'row-reverse'` double-flips on Web** when `dir="rtl"` is already active.

`react-native-liquid-glass-rtl` solves all three in under 250 lines of strict TypeScript with **optional** peer dependencies and automatic **Reduce Transparency** accessibility support.

## Platform Behavior

| Platform | Rendering Engine | Accessibility |
|---|---|---|
| **iOS 26+** | Native `UIGlassEffect` via optional `expo-glass-effect` | Respects `Reduce Transparency` |
| **Android / older iOS** | Calibrated `BlurView` via optional `expo-blur` | Respects `Reduce Transparency` |
| **Web** | Clean GPU-safe CSS `backdrop-filter` with clipped `boxShadow` | Light & Dark adaptive |

## Install

Install directly from GitHub *(npm package release coming soon)*:

```bash
npm install github:DexTechV/react-native-liquid-glass-rtl
```

Optional native blur/glass peer dependencies (Expo):

```bash
npx expo install expo-blur expo-glass-effect
```

## Quick Start

```tsx
import {
  GlassThemeProvider,
  GlassSurface,
  getRowDirection,
  getPhysicalCornerStyle,
  getTextAlign,
} from 'react-native-liquid-glass-rtl';
import { Text, View } from 'react-native';

export function App() {
  const isRtl = true;

  return (
    <GlassThemeProvider
      appearance="dark"
      surfaceStyle="liquid"
      direction={isRtl ? 'rtl' : 'ltr'}
    >
      <View style={getPhysicalCornerStyle('top-right', 48, 16)}>
        <GlassSurface borderRadius={999} contentStyle={{ paddingHorizontal: 14, paddingVertical: 8 }}>
          <Text style={{ color: '#F4F4F5' }}>EN</Text>
        </GlassSurface>
      </View>

      <GlassSurface
        borderRadius={26}
        intensity={44}
        contentStyle={{ padding: 20, gap: 8 }}
      >
        <View style={{ flexDirection: getRowDirection(isRtl), justifyContent: 'space-between' }}>
          <Text style={{ color: '#F4F4F5', textAlign: getTextAlign(isRtl) }}>
            Calm glass surface
          </Text>
        </View>
      </GlassSurface>
    </GlassThemeProvider>
  );
}
```

## API

### `<GlassThemeProvider />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `appearance` | `'light' \| 'dark'` | `'light'` | Global color scheme for glass fills and borders |
| `surfaceStyle` | `'liquid' \| 'frosted'` | `'liquid'` | Switch between airy translucent glass and high-contrast matte frost |
| `direction` | `'ltr' \| 'rtl'` | `'ltr'` | Active reading direction exposed via `useGlassTheme()` |

### `<GlassSurface />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `borderRadius` | `number` | `24` | Corner radius applied uniformly across native and Web clipping |
| `intensity` | `number` | `42` | Blur intensity for Android, older iOS, and Web (`1–100`) |
| `tone` | `'regular' \| 'clear' \| 'dark'` | `'regular'` | Surface opacity density preset |
| `elevated` | `boolean` | `true` | Applies clean rounded shadow without Web corner box artifacts |
| `isInteractive` | `boolean` | `false` | Enables iOS 26 interactive glass press response |
| `appearance` | `'light' \| 'dark'` | theme | Per-surface appearance override |
| `surfaceStyle` | `'liquid' \| 'frosted'` | theme | Per-surface style override |

### RTL Helpers

- `getRowDirection(isRtl)` — Returns `'row-reverse'` on native RTL and `'row'` on Web RTL (prevents double-flipping).
- `getPhysicalCornerStyle(corner, y, x)` — Pins controls (`Back`, language switcher) to a fixed physical corner regardless of RTL/LTR.
- `getChevronFlipStyle(isRtl)` — Mirrors directional chevrons horizontally in RTL.
- `getTextAlign(isRtl)` — Consistent `'right'` / `'left'` text alignment.

## License

MIT — built and maintained by [DexTechV](https://github.com/DexTechV). If this saved you debugging time on iOS 26 glass or Arabic RTL layouts, consider starring the repository.
