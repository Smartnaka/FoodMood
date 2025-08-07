import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomNavigation, useTheme } from 'react-native-paper';
import { router, usePathname } from 'expo-router';

export default function BottomNavigationComponent() {
  const pathname = usePathname();
  const { isDarkMode } = useTheme();

  const [index, setIndex] = React.useState(0);

  const routes = [
    {
      key: 'mood',
      title: 'Mood',
      focusedIcon: 'emoticon',
      unfocusedIcon: 'emoticon-outline',
    },
    {
      key: 'journal',
      title: 'Journal',
      focusedIcon: 'book',
      unfocusedIcon: 'book-outline',
    },
  ];

  const renderScene = BottomNavigation.SceneMap({
    mood: () => null,
    journal: () => null,
  });

  const handleIndexChange = (newIndex: number) => {
    setIndex(newIndex);
    const route = routes[newIndex];
    if (route.key === 'mood') {
      router.push('/mood');
    } else if (route.key === 'journal') {
      router.push('/journal');
    }
  };

  // Don't show bottom navigation on onboarding screen
  if (pathname === '/') {
    return null;
  }

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={handleIndexChange}
      renderScene={renderScene}
      barStyle={{
        backgroundColor: isDarkMode ? '#333' : '#fff',
        borderTopColor: isDarkMode ? '#444' : '#e0e0e0',
      }}
      activeColor={isDarkMode ? '#4CAF50' : '#4CAF50'}
      inactiveColor={isDarkMode ? '#ccc' : '#666'}
    />
  );
} 