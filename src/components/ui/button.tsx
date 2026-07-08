import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type TextStyle,
} from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { Spacing, colors, type ShadowToken } from '@/theme';
import { Icon, type IconName } from './icon';
import { Surface } from './surface';
import { Text, type TextVariant } from './text';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children' | 'disabled'> {
  /** Visible label, always rendered through the `Text` component. */
  label: string;
  /** @default 'primary' */
  variant?: ButtonVariant;
  /** @default 'medium' */
  size?: ButtonSize;
  /** Shows a spinner in place of the label/icons and blocks interaction. Implies `disabled`. */
  loading?: boolean;
  disabled?: boolean;
  /** Icon rendered before the label. Decorative — the button's own accessibility label covers meaning. */
  leftIcon?: IconName;
  /** Icon rendered after the label. */
  rightIcon?: IconName;
  /** Extra style merged onto the label `Text`, e.g. a bolder weight for a high-emphasis CTA. Applied after the variant's foreground color, so it can override weight/size without touching color. */
  labelStyle?: StyleProp<TextStyle>;
}

interface VariantColors {
  background: string;
  foreground: string;
  borderColor?: string;
  shadow?: ShadowToken;
}

/**
 * `destructive`'s fill and the `textOnColor` foreground shared by
 * `primary`/`destructive` are not bound in the DALILI Figma file (no
 * danger/red color exists there) — both live in `theme.ts` as new semantic
 * tokens, not inlined here. Everything else below is an existing token.
 */
function getVariantColors(variant: ButtonVariant, theme: ReturnType<typeof useTheme>): VariantColors {
  switch (variant) {
    case 'primary':
      return { background: colors.bleuDalili, foreground: theme.textOnColor, shadow: 'shadowBoutonBleu' };
    case 'secondary':
      return { background: theme.backgroundSelected, foreground: theme.text, shadow: 'shadow3Shadow' };
    case 'outline':
      return { background: 'transparent', foreground: colors.bleuDalili, borderColor: colors.bleuDalili };
    case 'ghost':
      return { background: 'transparent', foreground: colors.bleuDalili };
    case 'destructive':
      return { background: theme.danger, foreground: theme.textOnColor };
  }
}

interface SizeConfig {
  paddingHorizontal: keyof typeof Spacing;
  paddingVertical: keyof typeof Spacing;
  textVariant: TextVariant;
  iconSize: number;
  /** Extends the tappable area without growing the visual footprint — keeps compact sizes accessible. */
  hitSlop?: number;
}

const SIZE_CONFIG: Record<ButtonSize, SizeConfig> = {
  small: {
    paddingHorizontal: 'three',
    paddingVertical: 'one',
    textVariant: 'small',
    iconSize: 16,
    hitSlop: Spacing.two,
  },
  medium: {
    paddingHorizontal: 'four',
    paddingVertical: 'two',
    textVariant: 'body',
    iconSize: 20,
  },
  large: {
    paddingHorizontal: 'five',
    paddingVertical: 'three',
    textVariant: 'body',
    iconSize: 24,
  },
};

const RADIUS = 12;
const PRESSED_OPACITY = 0.7;
const DISABLED_OPACITY = 0.4;

/**
 * Foundation button: 5 variants × 3 sizes, with loading/disabled/pressed
 * states and optional leading/trailing icons. The label always renders
 * through `Text`; the container is a `Surface` (reused for its padding/
 * radius/shadow-token support) wrapped in a `Pressable` (interaction +
 * accessibility state) — visual styling and interaction are kept separate.
 */
export function Button({
  label,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  labelStyle,
  accessibilityLabel,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  const sizeConfig = SIZE_CONFIG[size];
  const variantColors = getVariantColors(variant, theme);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={isDisabled}
      hitSlop={sizeConfig.hitSlop}
      {...rest}
    >
      {({ pressed }) => (
        <Surface
          radius={RADIUS}
          shadow={!isDisabled ? variantColors.shadow : undefined}
          style={[
            styles.container,
            {
              paddingHorizontal: Spacing[sizeConfig.paddingHorizontal],
              paddingVertical: Spacing[sizeConfig.paddingVertical],
              backgroundColor: variantColors.background,
              borderColor: variantColors.borderColor,
              borderWidth: variantColors.borderColor ? StyleSheet.hairlineWidth * 2 : 0,
              opacity: isDisabled ? DISABLED_OPACITY : pressed ? PRESSED_OPACITY : 1,
            },
          ]}
        >
          {loading ? (
            <ActivityIndicator color={variantColors.foreground} />
          ) : (
            <>
              {leftIcon && <Icon name={leftIcon} size={sizeConfig.iconSize} color={variantColors.foreground} />}
              <Text
                variant={sizeConfig.textVariant}
                numberOfLines={1}
                style={[{ color: variantColors.foreground }, labelStyle]}
              >
                {label}
              </Text>
              {rightIcon && <Icon name={rightIcon} size={sizeConfig.iconSize} color={variantColors.foreground} />}
            </>
          )}
        </Surface>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
});
