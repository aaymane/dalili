import { forwardRef, useRef, useState } from 'react';
import { TextInput as RNTextInput, type TextInputSelectionChangeEvent } from 'react-native';

import { TextInput, type TextInputProps } from './text-input';

export interface PasswordInputProps
  extends Omit<
    TextInputProps,
    | 'secureTextEntry'
    | 'rightIcon'
    | 'onRightIconPress'
    | 'rightIconAccessibilityLabel'
    | 'autoCapitalize'
    | 'autoCorrect'
    | 'textContentType'
  > {}

/**
 * Password field built entirely on top of `TextInput` — this file owns only
 * the show/hide toggle and cursor-preservation behavior. Everything else
 * (label, helper/error text, disabled/required, border states, and the
 * accessibility label/hint resolution) is TextInput's own logic, reused
 * as-is via `onRightIconPress` rather than duplicated.
 *
 * Keyboard-dismiss note: whether tapping the toggle dismisses the keyboard
 * on the first tap is governed by the nearest ancestor `ScrollView`, not by
 * this component — if `PasswordInput` sits inside one, that `ScrollView`
 * needs `keyboardShouldPersistTaps="handled"` (or `"always"`) so the touch
 * reaches the toggle directly instead of first closing the keyboard. The
 * /dev playground's ScrollView sets this for exactly that reason.
 */
export const PasswordInput = forwardRef<RNTextInput, PasswordInputProps>(function PasswordInput(
  { onSelectionChange, ...rest },
  forwardedRef,
) {
  const inputRef = useRef<RNTextInput>(null);
  const lastSelection = useRef({ start: 0, end: 0 });
  const [isVisible, setVisible] = useState(false);

  function setRefs(node: RNTextInput | null) {
    inputRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  }

  function handleSelectionChange(event: TextInputSelectionChangeEvent) {
    lastSelection.current = event.nativeEvent.selection;
    onSelectionChange?.(event);
  }

  function toggleVisibility() {
    setVisible((prev) => !prev);
    // Flipping secureTextEntry reconfigures the native input under the
    // hood; both platforms tend to snap the cursor to the end afterwards,
    // so the last known selection is re-applied once the new render lands.
    // react-native-web doesn't implement the native setSelection method (it
    // has no equivalent in its ref API), so this is a no-op there — the
    // browser falls back to its own default caret placement instead of
    // crashing.
    requestAnimationFrame(() => {
      const { start, end } = lastSelection.current;
      if (typeof inputRef.current?.setSelection === 'function') {
        inputRef.current.setSelection(start, end);
      }
    });
  }

  return (
    <TextInput
      ref={setRefs}
      secureTextEntry={!isVisible}
      autoCapitalize="none"
      autoCorrect={false}
      textContentType="password"
      onSelectionChange={handleSelectionChange}
      rightIcon={isVisible ? 'eye-off-outline' : 'eye-outline'}
      onRightIconPress={toggleVisibility}
      rightIconAccessibilityLabel={isVisible ? 'Hide password' : 'Show password'}
      {...rest}
    />
  );
});
