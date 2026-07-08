import type { ComponentProps } from 'react';
import { Platform } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { SymbolView, type SFSymbol } from 'expo-symbols';

import { useTheme } from '@/hooks/use-theme';
import type { ThemeColor } from '@/theme';

/**
 * Cross-platform glyph name, sourced from `@expo/vector-icons`'s own Ionicons
 * typings — every name below is guaranteed to exist, nothing invented here.
 * This set renders on iOS, Android, and web.
 */
export type IconName = ComponentProps<typeof Ionicons>['name'];

export interface IconProps {
  /** Cross-platform glyph, always used on Android/web and as the iOS fallback. */
  name: IconName;
  /**
   * Optional native SF Symbol name, rendered instead of `name` on iOS only
   * (e.g. for pixel-perfect fidelity with a Figma spec drawn in SF Symbols).
   * Ignored on Android/web, where `name` always renders.
   */
  sfSymbolName?: SFSymbol;
  /** @default 24 */
  size?: number;
  /** Semantic theme color key (light/dark aware), or a raw color string. @default 'text' */
  color?: ThemeColor | (string & {});
  /**
   * Set when the icon conveys meaning on its own (e.g. a standalone icon
   * button with no visible label). Leave unset for purely decorative icons
   * next to their own text label — they'll be hidden from screen readers.
   */
  accessibilityLabel?: string;
}

/**
 * Foundation icon primitive. Decorative by default (hidden from assistive
 * technology) — pass `accessibilityLabel` when the icon is the only
 * indication of what a control does.
 */
export function Icon({ name, sfSymbolName, size = 24, color, accessibilityLabel }: IconProps) {
  const theme = useTheme();
  const resolvedColor = color && color in theme ? theme[color as ThemeColor] : (color ?? theme.text);
  const isDecorative = !accessibilityLabel;

  if (Platform.OS === 'ios' && sfSymbolName) {
    return (
      <SymbolView
        name={sfSymbolName}
        size={size}
        tintColor={resolvedColor}
        accessibilityLabel={accessibilityLabel}
        accessibilityElementsHidden={isDecorative}
        importantForAccessibility={isDecorative ? 'no-hide-descendants' : 'yes'}
      />
    );
  }

  return (
    <Ionicons
      name={name}
      size={size}
      color={resolvedColor}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={isDecorative}
      importantForAccessibility={isDecorative ? 'no-hide-descendants' : 'yes'}
    />
  );
}
