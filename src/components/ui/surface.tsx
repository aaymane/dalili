import { View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { Spacing, shadows, type ShadowToken, type ThemeColor } from '@/theme';

export interface SurfaceProps extends ViewProps {
  /** Semantic background color. Left unset, Surface paints nothing (transparent), like a plain `View`. */
  background?: ThemeColor;
  /** Uniform padding, taken from the theme's spacing scale. */
  padding?: keyof typeof Spacing;
  /**
   * Corner radius in px. Numeric only for now — the project has no bound
   * Figma radius scale yet (`radius.ts` is still pending); once it exists
   * this should accept token keys instead of a raw number.
   */
  radius?: number;
  /** Applies one of the theme's exact Figma drop-shadow tokens. */
  shadow?: ShadowToken;
}

/**
 * Foundation container primitive: a themed `View` with token-driven
 * background, padding, radius, and shadow. Unopinionated by default (no
 * background/padding/radius/shadow applied) so it composes cleanly as a
 * plain layout box — opt in to each visual property explicitly.
 */
export function Surface({ style, background, padding, radius, shadow, ...rest }: SurfaceProps) {
  const theme = useTheme();

  const computedStyle: ViewStyle = {
    ...(background && { backgroundColor: theme[background] }),
    ...(padding && { padding: Spacing[padding] }),
    ...(radius !== undefined && { borderRadius: radius }),
    // Structurally identical to RN's BoxShadowValue — passed through with no conversion.
    ...(shadow && { boxShadow: shadows[shadow] }),
  };

  return <View style={[computedStyle, style]} {...rest} />;
}
