import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { HankenGrotesk_400Regular, HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk';
import { OpenSans_700Bold } from '@expo-google-fonts/open-sans';
import { PlusJakartaSans_500Medium, PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

// Matches the font families bound in the DALILI Figma file (see
// `@/theme/typography`) — 'Plus Jakarta Sans' (avantTcf/tcf), 'Open Sans'
// (openSansBold), and 'Hanken Grotesk' (ex/body). Kept out of the render
// tree until loaded so text never silently falls back to the platform's
// default serif.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_500Medium,
    PlusJakartaSans_800ExtraBold,
    OpenSans_700Bold,
    HankenGrotesk_400Regular,
    HankenGrotesk_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
