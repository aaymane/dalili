import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ScreenContainer } from '@/components/layout';
import { Button, Text, TextInput } from '@/components/ui';
import { Spacing } from '@/theme';

/**
 * DALILI Login screen — reproduces the Figma "Login" screenshot export
 * (ecrans/Login/Login.png) pixel-for-pixel as closely as the token system
 * allows, while the Figma MCP is rate-limited. The gradient, headline
 * accent, and subtitle colors below were sampled directly from that PNG,
 * not from Figma's `get_variable_defs` — reconcile with real Figma
 * variable/style names once MCP access returns.
 *
 * The screenshot also shows a very soft radial highlight behind the logo;
 * `expo-linear-gradient` can't express a radial gradient, so that highlight
 * is dropped rather than faked with a blurred circle overlay that could
 * render inconsistently across iOS/Android/web — the diagonal linear
 * gradient below is the dominant, load-bearing part of the effect.
 *
 * UI only: every control renders with no `onPress`/submit handler, ready
 * to be wired to real navigation/auth later.
 */
const BACKGROUND_GRADIENT = {
  colors: ['#051A57', '#0B2266', '#2B2968'] as const,
  start: { x: 0.5, y: 0 },
  end: { x: 0, y: 1 },
  locations: [0, 0.45, 1] as const,
};
const HEADLINE_ACCENT = '#2E66FB';
const SUBTITLE_COLOR = '#828EB1';

export function LoginScreen() {
  return (
    <ScreenContainer backgroundGradient={BACKGROUND_GRADIENT} statusBarStyle="light">
      <View style={styles.content}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/dalili-logo.png')}
            style={styles.logo}
            contentFit="contain"
          />
          <Text style={styles.wordmark}>DALILI</Text>

          <View style={styles.headlineBlock}>
            <Text style={styles.headline}>Bienvenue dans</Text>
            <Text style={[styles.headline, styles.headlineAccent]}>ton arrivée.</Text>
          </View>

          <Text style={styles.subtitle}>{"Mentors, hôtes, IA — tout pour t'aider à\nposer tes valises en France."}</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            variant="filled"
            label="Email"
            leftIcon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="emailAddress"
          />
          <TextInput
            variant="filled"
            label="Mot de passe"
            leftIcon="lock-closed-outline"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="password"
          />
        </View>

        <View style={styles.spacer} />

        <Button
          label="Se connecter"
          variant="primary"
          size="large"
          rightIcon="arrow-forward"
          labelStyle={styles.buttonLabel}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: Spacing.six,
  },
  header: {
    alignItems: 'center',
  },
  logo: {
    width: 88,
    height: 84,
  },
  wordmark: {
    marginTop: Spacing.three,
    fontFamily: 'HankenGrotesk_700Bold',
    fontSize: 20,
    letterSpacing: 3,
    color: '#FFFFFF',
  },
  headlineBlock: {
    marginTop: Spacing.three,
    alignItems: 'center',
  },
  headline: {
    fontFamily: 'HankenGrotesk_700Bold',
    fontSize: 24,
    lineHeight: 28,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headlineAccent: {
    color: HEADLINE_ACCENT,
  },
  subtitle: {
    marginTop: Spacing.five,
    fontSize: 13,
    lineHeight: 18,
    color: SUBTITLE_COLOR,
    textAlign: 'center',
  },
  form: {
    marginTop: Spacing.six,
    gap: Spacing.three,
  },
  spacer: {
    flex: 1,
  },
  buttonLabel: {
    fontFamily: 'HankenGrotesk_700Bold',
  },
});
