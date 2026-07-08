import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { colors } from '@/theme';

export interface DividerProps {
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
  /** Overrides the default line color for both color schemes. */
  color?: string;
  /** Line thickness in px. @default StyleSheet.hairlineWidth (thinnest crisp line on the current device) */
  thickness?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Thin separator line. Purely decorative — always hidden from assistive
 * technology, since a visual rule conveys no information a screen reader
 * user needs (the surrounding content's structure already implies it).
 *
 * Color note: the DALILI Figma file only binds one divider color
 * (`Line/2-Dot line`, #DCDCDC) with no dark-mode counterpart. Rather than
 * invent a new hex, dark mode reuses the theme's existing
 * `backgroundSelected` token — revisit once a real dark divider color
 * exists in the design.
 */
export function Divider({
  orientation = 'horizontal',
  color,
  thickness = StyleSheet.hairlineWidth,
  style,
}: DividerProps) {
  const theme = useTheme();
  const resolvedColor = color ?? (theme.mode === 'dark' ? theme.backgroundSelected : colors.line2DotLine);

  const dimensionStyle: ViewStyle =
    orientation === 'vertical' ? { width: thickness, height: '100%' } : { width: '100%', height: thickness };

  return (
    <View
      style={[{ backgroundColor: resolvedColor }, dimensionStyle, style]}
      accessibilityRole="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
