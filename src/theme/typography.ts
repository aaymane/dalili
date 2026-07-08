/**
 * Text styles as bound in the DALILI Figma file (fileKey CwOsCpBUPJczuQsJZFeQmB),
 * page "Prototypage premier version II". Keys mirror the Figma text style names.
 * These are the only text styles actually bound to text nodes on the page — the
 * static "01 Typography" documentation frame (H1-H4, "Poppins") is not bound to
 * any real style and is not reflected here.
 */
export interface TextStyleToken {
  fontFamily: string;
  fontStyle: string;
  fontSize: number;
  fontWeight: '400' | '500' | '700' | '800';
  lineHeight: number;
  letterSpacing: number;
  /**
   * The actual `expo-font`/`@expo-google-fonts` registration key for this
   * family+weight (wired up in `src/app/_layout.tsx`). `fontFamily` above
   * is kept as the literal Figma family name for documentation purposes,
   * but React Native (especially react-native-web) resolves custom weights
   * by exact registered family string, not by pairing a generic family name
   * with `fontWeight` — so renderers must use this field, not `fontFamily`.
   */
  loadedAs: string;
}

export const typography = {
  avantTcf: {
    fontFamily: 'Plus Jakarta Sans',
    fontStyle: 'Medium',
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 15,
    letterSpacing: 0,
    loadedAs: 'PlusJakartaSans_500Medium',
  },
  tcf: {
    fontFamily: 'Plus Jakarta Sans',
    fontStyle: 'ExtraBold',
    fontSize: 10,
    fontWeight: '800',
    lineHeight: 15,
    letterSpacing: 0,
    loadedAs: 'PlusJakartaSans_800ExtraBold',
  },
  openSansBold: {
    fontFamily: 'Open Sans',
    fontStyle: 'Bold',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
    letterSpacing: 0,
    loadedAs: 'OpenSans_700Bold',
  },
  ex: {
    fontFamily: 'Hanken Grotesk',
    fontStyle: 'Regular',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0,
    loadedAs: 'HankenGrotesk_400Regular',
  },
} as const satisfies Record<string, TextStyleToken>;

export type TypographyToken = keyof typeof typography;

export default typography;
