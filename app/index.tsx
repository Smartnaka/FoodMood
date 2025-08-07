import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, Button, Surface } from 'react-native-paper';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const handleGetStarted = () => {
    router.push('/mood');
  };

  return (
    <LinearGradient
      colors={['#4CAF50', '#2196F3']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Surface style={styles.card} elevation={8}>
          <Text variant="displayMedium" style={styles.title}>
            🍽️ FoodMood
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Discover delicious Nigerian recipes based on your mood
          </Text>
          <Text variant="bodyMedium" style={styles.description}>
            Pick your mood, get personalized recipe suggestions, and enjoy cooking with joy!
          </Text>
        </Surface>
        
        <Button
          mode="contained"
          onPress={handleGetStarted}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Get Started
        </Button>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    padding: 32,
    borderRadius: 16,
    marginBottom: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    width: width * 0.9,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#666',
  },
  description: {
    textAlign: 'center',
    color: '#888',
    lineHeight: 24,
  },
  button: {
    borderRadius: 12,
    paddingHorizontal: 32,
    elevation: 4,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 