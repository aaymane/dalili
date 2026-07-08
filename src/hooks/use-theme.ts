/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useTheme() {
  const scheme = useColorScheme();
  const mode = scheme === 'unspecified' ? 'light' : scheme;

  // `mode` is additive — existing `theme[colorKey]` lookups are unaffected —
  // and lets components (Divider, GlassSurface, ...) branch on light/dark
  // without a second hook call.
  return { ...Colors[mode], mode };
}
