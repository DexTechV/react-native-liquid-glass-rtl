import { Platform, type ViewStyle } from 'react-native';

/**
 * Prevents the classic React Native Web double-flip bug where CSS `dir="rtl"`
 * AND `flexDirection: 'row-reverse'` cancel each other out.
 *
 * Returns `'row-reverse'` on native iOS/Android in RTL mode, and `'row'` on Web
 * (letting the document's `dir="rtl"` handle reversal naturally).
 */
export function getRowDirection(isRtl: boolean): 'row' | 'row-reverse' {
  return isRtl && Platform.OS !== 'web' ? 'row-reverse' : 'row';
}

/**
 * Forces a control container (e.g. a top-left Back pill or top-right theme/language
 * cluster) to remain in the exact same physical corner in both Arabic (RTL) and English (LTR).
 */
export function getPhysicalCornerStyle(
  corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right',
  topOrBottom = 16,
  leftOrRight = 16,
): ViewStyle {
  return {
    position: 'absolute',
    ...(corner.startsWith('top') ? { top: topOrBottom } : { bottom: topOrBottom }),
    ...(corner.endsWith('left') ? { left: leftOrRight } : { right: leftOrRight }),
  };
}

/**
 * Keeps directional icons (back chevrons, progress arrows) visually aligned with
 * the physical reading direction without flipping symmetrical icons.
 */
export function getChevronFlipStyle(isRtl: boolean): ViewStyle {
  return isRtl ? { transform: [{ scaleX: -1 }] } : {};
}

/**
 * Logical text alignment helper that works consistently on iOS, Android, and Web.
 */
export function getTextAlign(isRtl: boolean): 'left' | 'right' {
  return isRtl ? 'right' : 'left';
}
