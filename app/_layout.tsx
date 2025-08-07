import { Stack } from 'expo-router';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import { useState, useEffect } from 'react';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');

  const theme = isDarkMode ? MD3DarkTheme : MD3LightTheme;

  return (
    <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
      <PaperProvider theme={theme}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="mood" />
          <Stack.Screen name="recipes" />
          <Stack.Screen name="recipe/[id]" />
          <Stack.Screen name="journal" />
        </Stack>
      </PaperProvider>
    </ThemeContext.Provider>
  );
} 