import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { Fonts, type ThemeColor, colors, typography } from '@/theme';

/**
 * `body` and `smallBold` are backed by the real Figma-bound text styles
 * `typography.ex` and `typography.openSansBold` (near-identical metrics,
 * now with the correct font family). `caption`/`captionBold` expose the
 * two remaining bound styles (`avantTcf`/`tcf`) under readable names —
 * see each style below for the literal Figma name it maps to.
 * `title`/`subtitle`/`link`/`linkPrimary`/`code` have no Figma-bound
 * equivalent and keep their existing pre-Figma values unchanged.
 */
export type TextVariant =
  | 'title'
  | 'subtitle'
  | 'body'
  | 'small'
  | 'smallBold'
  | 'caption'
  | 'captionBold'
  | 'link'
  | 'linkPrimary'
  | 'code';

export interface TextProps extends RNTextProps {
  /** Typographic style to apply. @default 'body' */
  variant?: TextVariant;
  /** Semantic theme color key (light/dark aware). @default 'text' */
  color?: ThemeColor;
}

const HEADER_VARIANTS: ReadonlySet<TextVariant> = new Set(['title', 'subtitle']);

/** Variants whose Figma-bound style implies its own color, used only when `color` isn't passed explicitly. */
const variantColorFallback: Partial<Record<TextVariant, string>> = {
  linkPrimary: colors.bleuDalili,
};

/**
 * Foundation text primitive. Renders one of the app's typographic variants
 * with a theme-aware (light/dark) color. Always accepts OS font-scaling
 * (Dynamic Type / Android font size) — never disable `allowFontScaling`.
 */
export function Text({ style, variant = 'body', color, accessibilityRole, ...rest }: TextProps) {
  const theme = useTheme();
  const resolvedColor = color ? theme[color] : (variantColorFallback[variant] ?? theme.text);

  return (
    <RNText
      accessibilityRole={accessibilityRole ?? (HEADER_VARIANTS.has(variant) ? 'header' : undefined)}
      style={[{ color: resolvedColor }, variantStyles[variant], style]}
      {...rest}
    />
  );
}

const variantStyles: Record<TextVariant, TextStyle> = {
  title: {
    fontSize: 48,
    lineHeight: 52,
    fontWeight: 600,
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: 600,
  },
  body: {
    fontFamily: typography.ex.loadedAs,
    fontSize: typography.ex.fontSize,
    lineHeight: typography.ex.lineHeight,
    fontWeight: typography.ex.fontWeight,
    letterSpacing: typography.ex.letterSpacing,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontFamily: typography.openSansBold.loadedAs,
    fontSize: typography.openSansBold.fontSize,
    lineHeight: typography.openSansBold.lineHeight,
    fontWeight: typography.openSansBold.fontWeight,
    letterSpacing: typography.openSansBold.letterSpacing,
  },
  caption: {
    fontFamily: typography.avantTcf.loadedAs,
    fontSize: typography.avantTcf.fontSize,
    lineHeight: typography.avantTcf.lineHeight,
    fontWeight: typography.avantTcf.fontWeight,
    letterSpacing: typography.avantTcf.letterSpacing,
  },
  captionBold: {
    fontFamily: typography.tcf.loadedAs,
    fontSize: typography.tcf.fontSize,
    lineHeight: typography.tcf.lineHeight,
    fontWeight: typography.tcf.fontWeight,
    letterSpacing: typography.tcf.letterSpacing,
  },
  link: {
    fontSize: 14,
    lineHeight: 30,
  },
  linkPrimary: {
    fontSize: 14,
    lineHeight: 30,
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: 500,
  },
};
