import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { ScreenContainer } from '@/components/layout';
import { Button, Surface, Text, type IconName } from '@/components/ui';
import { Spacing } from '@/theme';

/**
 * Internal-only developer launcher — replaces the app's root ("/") while the
 * real product screens are still being built. Links to every screen that
 * exists today (/dev, /login) and lists what's still to come, disabled.
 * Built entirely from existing components (ScreenContainer, Text, Button,
 * Surface, Icon via Button's leftIcon) — no new reusable components, no
 * navigation/business logic beyond router.push to already-existing routes.
 */

interface FutureScreen {
  label: string;
  icon: IconName;
}

const FUTURE_SCREENS: readonly FutureScreen[] = [
  { label: 'Splash', icon: 'sparkles-outline' },
  { label: 'Register', icon: 'person-add-outline' },
  { label: 'Forgot Password', icon: 'key-outline' },
  { label: 'Student Home', icon: 'school-outline' },
  { label: 'Mentor Home', icon: 'people-outline' },
  { label: 'Profile', icon: 'person-circle-outline' },
  { label: 'Settings', icon: 'settings-outline' },
];

export function DeveloperLauncherScreen() {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text variant="title">DALILI Development</Text>
          <Text variant="body" color="textSecondary">
            Development Navigation
          </Text>
        </View>

        <View style={styles.section}>
          <Text variant="subtitle">UI Library</Text>
          <Button
            label="Open Development Playground (/dev)"
            variant="primary"
            size="large"
            leftIcon="color-palette-outline"
            rightIcon="chevron-forward"
            onPress={() => router.push('/dev')}
          />
        </View>

        <View style={styles.section}>
          <Text variant="subtitle">Screens</Text>
          <Button
            label="Open Login (/login)"
            variant="primary"
            size="large"
            leftIcon="log-in-outline"
            rightIcon="chevron-forward"
            onPress={() => router.push('/login')}
          />
        </View>

        <View style={styles.section}>
          <Text variant="subtitle">Future Screens (disabled for now)</Text>
          <Surface background="backgroundElement" radius={16} padding="three" style={styles.futureList}>
            {FUTURE_SCREENS.map((screen) => (
              <Button key={screen.label} label={screen.label} variant="secondary" leftIcon={screen.icon} disabled />
            ))}
          </Surface>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
    gap: Spacing.five,
  },
  header: {
    gap: Spacing.one,
  },
  section: {
    gap: Spacing.three,
  },
  futureList: {
    gap: Spacing.three,
  },
});
