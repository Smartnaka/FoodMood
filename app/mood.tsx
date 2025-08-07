import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Button, TextInput, Surface, IconButton } from 'react-native-paper';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const MOODS = [
  { emoji: '😊', label: 'Happy', color: '#FFD700' },
  { emoji: '😢', label: 'Sad', color: '#87CEEB' },
  { emoji: '😡', label: 'Angry', color: '#FF6B6B' },
  { emoji: '😴', label: 'Tired', color: '#A8A8A8' },
  { emoji: '🤗', label: 'Excited', color: '#FFB6C1' },
  { emoji: '😌', label: 'Relaxed', color: '#98FB98' },
  { emoji: '😋', label: 'Hungry', color: '#FFA500' },
  { emoji: '😍', label: 'In Love', color: '#FF69B4' },
];

export default function MoodScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodText, setMoodText] = useState('');
  const { isDarkMode } = useTheme();

  const handleMoodSelect = (emoji: string) => {
    setSelectedMood(emoji);
  };

  const handleGetRecipes = () => {
    if (selectedMood) {
      router.push({
        pathname: '/recipes',
        params: { mood: selectedMood, text: moodText }
      });
    }
  };

  return (
    <LinearGradient
      colors={isDarkMode ? ['#1a1a1a', '#2d2d2d'] : ['#4CAF50', '#2196F3']}
      style={styles.container}
    >
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
          iconColor={isDarkMode ? '#fff' : '#000'}
        />
        <Text variant="headlineMedium" style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
          How are you feeling?
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Surface style={[styles.card, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Pick your mood
          </Text>
          
          <View style={styles.moodGrid}>
            {MOODS.map((mood) => (
              <Surface
                key={mood.emoji}
                style={[
                  styles.moodItem,
                  {
                    backgroundColor: selectedMood === mood.emoji ? mood.color : (isDarkMode ? '#444' : '#f5f5f5'),
                    borderColor: selectedMood === mood.emoji ? mood.color : 'transparent',
                  }
                ]}
                elevation={selectedMood === mood.emoji ? 8 : 2}
              >
                <Text
                  style={styles.moodEmoji}
                  onPress={() => handleMoodSelect(mood.emoji)}
                >
                  {mood.emoji}
                </Text>
                <Text
                  variant="bodySmall"
                  style={[styles.moodLabel, { color: isDarkMode ? '#fff' : '#000' }]}
                >
                  {mood.label}
                </Text>
              </Surface>
            ))}
          </View>

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Tell us more (optional)
          </Text>
          
          <TextInput
            mode="outlined"
            placeholder="How are you feeling today?"
            value={moodText}
            onChangeText={setMoodText}
            multiline
            numberOfLines={3}
            style={styles.textInput}
            theme={{ colors: { primary: '#4CAF50' } }}
          />
        </Surface>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleGetRecipes}
          disabled={!selectedMood}
          style={[styles.button, !selectedMood && styles.buttonDisabled]}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Get Recipes
        </Button>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  moodItem: {
    width: (width - 80) / 4,
    aspectRatio: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  textInput: {
    marginTop: 8,
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
  },
  button: {
    borderRadius: 12,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 