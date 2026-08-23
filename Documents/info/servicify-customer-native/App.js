import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

const ThemedStatusBar = () => {
  const { isDark } = useTheme();
  return <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor="transparent" translucent={true} />;
};

const ThemedNavigation = () => {
  const { isDark, theme } = useTheme();
  const navigationTheme = isDark ? DarkTheme : DefaultTheme;

  // Optional: override the React Navigation theme colors with our custom theme
  const customNavTheme = {
    ...navigationTheme,
    colors: {
      ...navigationTheme.colors,
      background: theme.background,
      card: theme.card,
      text: theme.textPrimary,
      border: theme.border,
      primary: theme.primary,
    },
  };

  return (
    <NavigationContainer theme={customNavTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ThemedStatusBar />
        <ThemedNavigation />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
