import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edges } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

import { Surface } from '@/components/ui';
import type { ThemeColor } from '@/theme';

export interface BackgroundGradient {
  /** At least two colors, in `expo-linear-gradient`'s own tuple shape. */
  colors: readonly [string, string, ...string[]];
  /** @default { x: 0, y: 0 } */
  start?: { x: number; y: number };
  /** @default { x: 1, y: 1 } */
  end?: { x: number; y: number };
  locations?: readonly [number, number, ...number[]];
}

export interface ScreenContainerProps {
  children: ReactNode;
  /** Semantic background color for the whole screen. Ignored when `backgroundGradient` is set. @default 'background' */
  background?: ThemeColor;
  /**
   * Renders a full-bleed `expo-linear-gradient` fill behind the whole
   * screen (behind the safe area too) instead of a flat theme color. Used
   * by fixed, non-theme-adaptive brand screens (Login, Splash) that render
   * the same dark gradient regardless of the app's light/dark scheme.
   * (Plain CSS-string `experimental_backgroundImage` was tried first but
   * react-native-web doesn't implement it — the gradient silently never
   * painted on web — so this uses the actual `expo-linear-gradient`
   * component instead, which is supported on iOS/Android/web.)
   */
  backgroundGradient?: BackgroundGradient;
  /** Safe-area edges to inset. @default ['top', 'right', 'bottom', 'left'] */
  edges?: Edges;
  style?: StyleProp<ViewStyle>;
  /**
   * Status bar icon/text style. `auto` (default) follows the active
   * light/dark scheme. Override to `light` on screens with a fixed dark
   * background (regardless of system scheme) so status bar content stays
   * legible.
   * @default 'auto'
   */
  statusBarStyle?: 'auto' | 'light' | 'dark';
}

const DEFAULT_EDGES: Edges = ['top', 'right', 'bottom', 'left'];
const DEFAULT_GRADIENT_START = { x: 0, y: 0 };
const DEFAULT_GRADIENT_END = { x: 1, y: 1 };

/**
 * Root wrapper for a screen: themed background, safe-area insets, and a
 * status bar that adapts to the active color scheme. Intentionally does not
 * manage scrolling — wrap `children` in a ScrollView/FlatList at the call
 * site when content can exceed the viewport, rather than forcing every
 * screen through the same scroll behavior.
 */
export function ScreenContainer({
  children,
  background = 'background',
  backgroundGradient,
  edges = DEFAULT_EDGES,
  style,
  statusBarStyle = 'auto',
}: ScreenContainerProps) {
  return (
    <Surface style={styles.fill}>
      {backgroundGradient ? (
        <LinearGradient
          colors={backgroundGradient.colors}
          start={backgroundGradient.start ?? DEFAULT_GRADIENT_START}
          end={backgroundGradient.end ?? DEFAULT_GRADIENT_END}
          locations={backgroundGradient.locations}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <Surface background={background} style={StyleSheet.absoluteFill} />
      )}
      <StatusBar style={statusBarStyle} />
      <SafeAreaView edges={edges} style={[styles.fill, style]}>
        {children}
      </SafeAreaView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
