import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Image } from 'react-native';
import { Text, Card, Button, Surface, IconButton, Chip } from 'react-native-paper';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import recipesData from '../data/recipes.json';

const { width } = Dimensions.get('window');

interface Recipe {
  id: number;
  title: string;
  description: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  moods: string[];
  prepTime: string;
  cookTime: string;
}

export default function RecipesScreen() {
  const { mood, text } = useLocalSearchParams<{ mood: string; text: string }>();
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    if (mood) {
      const recipes = recipesData.recipes.filter((recipe: Recipe) =>
        recipe.moods.includes(mood)
      );
      setFilteredRecipes(recipes);
    }
  }, [mood]);

  const handleRecipePress = (recipe: Recipe) => {
    router.push({
      pathname: `/recipe/${recipe.id}`,
      params: { mood, text }
    });
  };

  const getMoodLabel = (emoji: string) => {
    const moodLabels: { [key: string]: string } = {
      '😊': 'Happy',
      '😢': 'Sad',
      '😡': 'Angry',
      '😴': 'Tired',
      '🤗': 'Excited',
      '😌': 'Relaxed',
      '😋': 'Hungry',
      '😍': 'In Love',
    };
    return moodLabels[emoji] || emoji;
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
        <View style={styles.headerContent}>
          <Text variant="headlineSmall" style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Recipes for your mood
          </Text>
          <View style={styles.moodChip}>
            <Text style={styles.moodEmoji}>{mood}</Text>
            <Text style={[styles.moodText, { color: isDarkMode ? '#fff' : '#000' }]}>
              {getMoodLabel(mood || '')}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {text && (
          <Surface style={[styles.textCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
            <Text variant="bodyMedium" style={[styles.moodDescription, { color: isDarkMode ? '#fff' : '#000' }]}>
              "{text}"
            </Text>
          </Surface>
        )}

        <Text variant="titleLarge" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
          Recommended Recipes ({filteredRecipes.length})
        </Text>

        {filteredRecipes.map((recipe) => (
          <Card
            key={recipe.id}
            style={[styles.recipeCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]}
            onPress={() => handleRecipePress(recipe)}
          >
            <Card.Cover source={{ uri: recipe.image }} style={styles.recipeImage} />
            <Card.Content style={styles.recipeContent}>
              <Text variant="titleLarge" style={[styles.recipeTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
                {recipe.title}
              </Text>
              <Text variant="bodyMedium" style={[styles.recipeDescription, { color: isDarkMode ? '#ccc' : '#666' }]}>
                {recipe.description}
              </Text>
              <View style={styles.recipeMeta}>
                <Chip icon="clock" style={styles.chip}>
                  {recipe.prepTime}
                </Chip>
                <Chip icon="fire" style={styles.chip}>
                  {recipe.cookTime}
                </Chip>
              </View>
            </Card.Content>
          </Card>
        ))}

        {filteredRecipes.length === 0 && (
          <Surface style={[styles.emptyCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
            <Text variant="bodyLarge" style={[styles.emptyText, { color: isDarkMode ? '#fff' : '#000' }]}>
              No recipes found for this mood. Try selecting a different mood!
            </Text>
          </Surface>
        )}
      </ScrollView>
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
  headerContent: {
    flex: 1,
    marginLeft: 8,
  },
  headerTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 24,
    marginRight: 8,
  },
  moodText: {
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  textCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  moodDescription: {
    fontStyle: 'italic',
    textAlign: 'center',
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  recipeCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 4,
  },
  recipeImage: {
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  recipeContent: {
    padding: 16,
  },
  recipeTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  recipeDescription: {
    marginBottom: 12,
    lineHeight: 20,
  },
  recipeMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    marginRight: 8,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 24,
  },
}); 