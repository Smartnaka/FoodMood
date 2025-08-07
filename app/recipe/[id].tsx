import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, Button, Surface, IconButton, Divider, Chip } from 'react-native-paper';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import recipesData from '../../data/recipes.json';
import * as Sharing from 'expo-sharing';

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

export default function RecipeDetailScreen() {
  const { id, mood, text } = useLocalSearchParams<{ id: string; mood: string; text: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [rating, setRating] = useState<'yes' | 'no' | null>(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    if (id) {
      const foundRecipe = recipesData.recipes.find((r: Recipe) => r.id === parseInt(id));
      setRecipe(foundRecipe || null);
    }
  }, [id]);

  const handleRating = (value: 'yes' | 'no') => {
    setRating(value);
    // TODO: Save rating to SQLite database
  };

  const handleShare = async () => {
    if (recipe) {
      const shareText = `🍽️ ${recipe.title}\n\nI'm feeling ${mood} today and this recipe looks perfect!\n\n${recipe.description}\n\nShared from FoodMood app`;
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(shareText);
      }
    }
  };

  const handleSaveToJournal = () => {
    // TODO: Save to SQLite journal
    console.log('Saving to journal:', { recipe, mood, text, rating });
  };

  if (!recipe) {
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
          <Text variant="headlineSmall" style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Recipe not found
          </Text>
        </View>
      </LinearGradient>
    );
  }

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
        <View style={styles.headerActions}>
          <IconButton
            icon="share"
            size={24}
            onPress={handleShare}
            iconColor={isDarkMode ? '#fff' : '#000'}
          />
          <IconButton
            icon="bookmark"
            size={24}
            onPress={handleSaveToJournal}
            iconColor={isDarkMode ? '#fff' : '#000'}
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={[styles.recipeCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]}>
          <Card.Cover source={{ uri: recipe.image }} style={styles.recipeImage} />
          <Card.Content style={styles.recipeContent}>
            <Text variant="headlineMedium" style={[styles.recipeTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
              {recipe.title}
            </Text>
            <Text variant="bodyLarge" style={[styles.recipeDescription, { color: isDarkMode ? '#ccc' : '#666' }]}>
              {recipe.description}
            </Text>
            
            <View style={styles.recipeMeta}>
              <Chip icon="clock" style={styles.chip}>
                Prep: {recipe.prepTime}
              </Chip>
              <Chip icon="fire" style={styles.chip}>
                Cook: {recipe.cookTime}
              </Chip>
            </View>
          </Card.Content>
        </Card>

        <Surface style={[styles.section, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Ingredients
          </Text>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <Text style={[styles.bullet, { color: isDarkMode ? '#fff' : '#000' }]}>•</Text>
              <Text style={[styles.ingredientText, { color: isDarkMode ? '#fff' : '#000' }]}>
                {ingredient}
              </Text>
            </View>
          ))}
        </Surface>

        <Surface style={[styles.section, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Instructions
          </Text>
          {recipe.instructions.map((instruction, index) => (
            <View key={index} style={styles.instructionItem}>
              <Text style={[styles.stepNumber, { color: isDarkMode ? '#fff' : '#000' }]}>
                {index + 1}.
              </Text>
              <Text style={[styles.instructionText, { color: isDarkMode ? '#fff' : '#000' }]}>
                {instruction}
              </Text>
            </View>
          ))}
        </Surface>

        <Surface style={[styles.section, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
          <Text variant="titleLarge" style={[styles.sectionTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Did this match your mood?
          </Text>
          <View style={styles.ratingButtons}>
            <Button
              mode={rating === 'yes' ? 'contained' : 'outlined'}
              onPress={() => handleRating('yes')}
              style={[styles.ratingButton, rating === 'yes' && styles.ratingButtonActive]}
              labelStyle={styles.ratingButtonLabel}
            >
              😊 Yes!
            </Button>
            <Button
              mode={rating === 'no' ? 'contained' : 'outlined'}
              onPress={() => handleRating('no')}
              style={[styles.ratingButton, rating === 'no' && styles.ratingButtonActive]}
              labelStyle={styles.ratingButtonLabel}
            >
              😔 Not really
            </Button>
          </View>
        </Surface>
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
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  recipeCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 4,
  },
  recipeImage: {
    height: 250,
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
    marginBottom: 16,
    lineHeight: 22,
  },
  recipeMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    marginRight: 8,
  },
  section: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
  },
  ingredientText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
    marginTop: 2,
    minWidth: 20,
  },
  instructionText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  ratingButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  ratingButton: {
    flex: 1,
    marginHorizontal: 8,
    borderRadius: 12,
  },
  ratingButtonActive: {
    backgroundColor: '#4CAF50',
  },
  ratingButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 