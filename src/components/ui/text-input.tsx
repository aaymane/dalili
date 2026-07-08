import { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type BlurEvent,
  type FocusEvent,
  type TextInputProps as RNTextInputProps,
} from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { Colors, Spacing, colors } from '@/theme';
import { Icon, type IconName } from './icon';
import { Surface } from './surface';
import { Text } from './text';

export type TextInputVariant = 'outline' | 'filled';

export interface TextInputProps
  extends Omit<RNTextInputProps, 'style' | 'editable' | 'placeholderTextColor'> {
  /** Field label. In `outline` (default), shown above the field. In `filled`, docked inside the pill above the value line. Always folded into the field's accessibility label. */
  label?: string;
  /** Helper copy shown below the input. Replaced by `errorMessage` when present. */
  helperText?: string;
  /** Validation error, shown below the input in the danger color and takes over as the accessibility hint. */
  errorMessage?: string;
  disabled?: boolean;
  /** Adds a visible (and accessible) required marker next to the label. */
  required?: boolean;
  /** Decorative icon rendered before the input. Always non-interactive. */
  leftIcon?: IconName;
  /** Icon rendered after the input. Decorative unless `onRightIconPress` is set. */
  rightIcon?: IconName;
  /** Makes `rightIcon` tappable (e.g. a password visibility toggle) instead of purely decorative. */
  onRightIconPress?: () => void;
  /** Accessible label for the tappable right icon. Ignored unless `onRightIconPress` is set. */
  rightIconAccessibilityLabel?: string;
  /**
   * Visual style. `outline` (default) is the standard theme-aware bordered
   * field with an external label. `filled` is a fixed, always-white pill
   * with the label docked inside above the value line — used on brand/auth
   * screens (Login, Sign-up) that render on a fixed dark background
   * independent of the app's light/dark scheme, so the field intentionally
   * does not use theme colors.
   * @default 'outline'
   */
  variant?: TextInputVariant;
}

const RADIUS = 12;
const DISABLED_OPACITY = 0.5;
const MULTILINE_MIN_HEIGHT = 96;
const BORDER_WIDTH = StyleSheet.hairlineWidth * 2;
const ICON_SIZE = 20;

const FILLED_RADIUS = 28;
const FILLED_BADGE_SIZE = 28;
const FILLED_BADGE_RADIUS = 10;
const FILLED_ICON_SIZE = 18;
/**
 * Sampled directly from the Figma "Login" screenshot export
 * (ecrans/Login/Login.png) while MCP access was rate-limited — not yet
 * cross-checked against a real Figma variable name via get_variable_defs.
 * Reconcile with `@/theme/colors` once the MCP quota resets.
 */
const FILLED_ICON_BADGE_BACKGROUND = '#EBF1FE';

/**
 * Foundation text input. Label/helper/error live outside the field itself;
 * the field is a `Surface` (border/radius/background) wrapping RN's native
 * `TextInput` (forwarded via ref so callers can `.focus()` it, e.g. to move
 * focus to the next field or refocus after a validation error). Pass
 * `onRightIconPress` to make `rightIcon` tappable instead of decorative
 * (e.g. `PasswordInput`'s visibility toggle) without losing this field's
 * layout/spacing — the icon keeps the exact same reserved space either way.
 *
 * Border color encodes state with existing tokens only, in priority order
 * disabled > error > focused > filled > default: neutral gray
 * (`bordureRegtangleBarreEnGris`) when empty, a blue-tinted gray
 * (`bordureRegtanleBarre`) once it has content, solid brand blue
 * (`bleuDalili`) while focused, and `theme.danger` on error.
 */
export const TextInput = forwardRef<RNTextInput, TextInputProps>(function TextInput(
  {
    label,
    helperText,
    errorMessage,
    disabled = false,
    required = false,
    leftIcon,
    rightIcon,
    onRightIconPress,
    rightIconAccessibilityLabel,
    variant = 'outline',
    multiline = false,
    value,
    defaultValue,
    onChangeText,
    onFocus,
    onBlur,
    accessibilityLabel,
    accessibilityHint,
    ...rest
  },
  ref,
) {
  const theme = useTheme();
  const [isFocused, setFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  const hasError = Boolean(errorMessage);
  const currentValue = value ?? internalValue;
  const isFilled = currentValue.length > 0;
  const isPill = variant === 'filled';

  function handleChangeText(text: string) {
    if (value === undefined) {
      setInternalValue(text);
    }
    onChangeText?.(text);
  }

  function handleFocus(event: FocusEvent) {
    setFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: BlurEvent) {
    setFocused(false);
    onBlur?.(event);
  }

  const borderColor = disabled
    ? colors.bordureRegtangleBarreEnGris
    : hasError
      ? theme.danger
      : isFocused
        ? colors.bleuDalili
        : isFilled
          ? colors.bordureRegtanleBarre
          : colors.bordureRegtangleBarreEnGris;

  const resolvedAccessibilityLabel =
    accessibilityLabel ?? (label ? (required ? `${label}, required` : label) : undefined);
  const resolvedAccessibilityHint = accessibilityHint ?? errorMessage ?? helperText;

  return (
    <View style={styles.wrapper}>
      {label && !isPill ? (
        <View style={styles.labelRow} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Text variant="smallBold">{label}</Text>
          {required ? (
            <Text variant="smallBold" style={{ color: theme.danger }}>
              {' *'}
            </Text>
          ) : null}
        </View>
      ) : null}

      <Surface
        background={isPill ? undefined : disabled ? 'backgroundElement' : 'background'}
        radius={isPill ? FILLED_RADIUS : RADIUS}
        style={[
          styles.field,
          isPill && styles.fieldPill,
          multiline && styles.fieldMultiline,
          isPill
            ? { backgroundColor: Colors.light.background, opacity: disabled ? DISABLED_OPACITY : 1 }
            : { borderWidth: BORDER_WIDTH, borderColor, opacity: disabled ? DISABLED_OPACITY : 1 },
        ]}
      >
        {leftIcon ? (
          isPill ? (
            <View style={styles.pillBadge}>
              <Icon name={leftIcon} color={colors.bleuDalili} size={FILLED_ICON_SIZE} />
            </View>
          ) : (
            <Icon name={leftIcon} color="textSecondary" size={ICON_SIZE} />
          )
        ) : null}

        <View style={isPill ? styles.pillColumn : styles.inputFlex}>
          {isPill && label ? (
            <Text style={styles.pillLabel} numberOfLines={1}>
              {label}
              {required ? <Text style={[styles.pillLabel, { color: theme.danger }]}>{' *'}</Text> : null}
            </Text>
          ) : null}
          <RNTextInput
            ref={ref}
            value={value}
            defaultValue={defaultValue}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            editable={!disabled}
            multiline={multiline}
            textAlignVertical={multiline ? 'top' : 'center'}
            placeholderTextColor={isPill ? Colors.light.textSecondary : theme.textSecondary}
            accessibilityLabel={resolvedAccessibilityLabel}
            accessibilityHint={resolvedAccessibilityHint}
            accessibilityState={{ disabled }}
            style={[
              styles.input,
              multiline && styles.inputMultiline,
              isPill && styles.pillInput,
              { color: isPill ? Colors.light.text : theme.text },
            ]}
            {...rest}
          />
        </View>

        {rightIcon ? (
          onRightIconPress ? (
            <Pressable
              onPress={onRightIconPress}
              accessibilityRole="button"
              accessibilityLabel={rightIconAccessibilityLabel}
              hitSlop={Spacing.two}
            >
              <Icon name={rightIcon} color="textSecondary" size={ICON_SIZE} />
            </Pressable>
          ) : (
            <Icon name={rightIcon} color="textSecondary" size={ICON_SIZE} />
          )
        ) : null}
      </Surface>

      {errorMessage ? (
        <Text variant="caption" style={{ color: theme.danger }} accessibilityLiveRegion="polite">
          {errorMessage}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color="textSecondary">
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.one,
  },
  labelRow: {
    flexDirection: 'row',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  fieldMultiline: {
    alignItems: 'flex-start',
  },
  fieldPill: {
    gap: Spacing.three,
  },
  inputFlex: {
    flex: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    padding: 0,
  },
  inputMultiline: {
    minHeight: MULTILINE_MIN_HEIGHT,
  },
  pillBadge: {
    width: FILLED_BADGE_SIZE,
    height: FILLED_BADGE_SIZE,
    borderRadius: FILLED_BADGE_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: FILLED_ICON_BADGE_BACKGROUND,
  },
  pillColumn: {
    flex: 1,
    gap: Spacing.half,
  },
  pillLabel: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Colors.light.textSecondary,
  },
  pillInput: {
    fontSize: 16,
    lineHeight: 20,
  },
});
