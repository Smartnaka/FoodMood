import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Card, Surface, IconButton, Chip, FAB, Portal, Dialog, Button } from 'react-native-paper';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { getJournalEntries, deleteJournalEntry, JournalEntry } from '../lib/db';

export default function JournalScreen() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const { isDarkMode } = useTheme();

  const loadEntries = async () => {
    try {
      const journalEntries = await getJournalEntries();
      setEntries(journalEntries);
    } catch (error) {
      console.error('Error loading journal entries:', error);
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadEntries();
    setRefreshing(false);
  };

  const handleDeleteEntry = async () => {
    if (selectedEntry?.id) {
      try {
        await deleteJournalEntry(selectedEntry.id);
        await loadEntries();
        setDeleteDialogVisible(false);
        setSelectedEntry(null);
      } catch (error) {
        console.error('Error deleting entry:', error);
      }
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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
        <Text variant="headlineMedium" style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
          Mood Journal
        </Text>
        <IconButton
          icon="plus"
          size={24}
          onPress={() => router.push('/mood')}
          iconColor={isDarkMode ? '#fff' : '#000'}
        />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {entries.length === 0 ? (
          <Surface style={[styles.emptyCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]} elevation={4}>
            <Text variant="headlineSmall" style={[styles.emptyTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
              No journal entries yet
            </Text>
            <Text variant="bodyLarge" style={[styles.emptyText, { color: isDarkMode ? '#ccc' : '#666' }]}>
              Start by selecting your mood and trying some recipes!
            </Text>
            <Button
              mode="contained"
              onPress={() => router.push('/mood')}
              style={styles.emptyButton}
            >
              Start Your Journey
            </Button>
          </Surface>
        ) : (
          entries.map((entry) => (
            <Card
              key={entry.id}
              style={[styles.entryCard, { backgroundColor: isDarkMode ? '#333' : '#fff' }]}
              elevation={4}
            >
              <Card.Content style={styles.entryContent}>
                <View style={styles.entryHeader}>
                  <View style={styles.moodSection}>
                    <Text style={styles.moodEmoji}>{entry.mood}</Text>
                    <Text style={[styles.moodLabel, { color: isDarkMode ? '#fff' : '#000' }]}>
                      {getMoodLabel(entry.mood)}
                    </Text>
                  </View>
                  <Text style={[styles.timestamp, { color: isDarkMode ? '#ccc' : '#666' }]}>
                    {formatDate(entry.timestamp)}
                  </Text>
                </View>

                {entry.text && (
                  <Text style={[styles.entryText, { color: isDarkMode ? '#ccc' : '#666' }]}>
                    "{entry.text}"
                  </Text>
                )}

                <View style={styles.recipeSection}>
                  <Text style={[styles.recipeTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
                    {entry.recipeTitle}
                  </Text>
                  {entry.rating && (
                    <Chip
                      icon={entry.rating === 'yes' ? 'thumb-up' : 'thumb-down'}
                      style={[
                        styles.ratingChip,
                        { backgroundColor: entry.rating === 'yes' ? '#4CAF50' : '#f44336' }
                      ]}
                    >
                      {entry.rating === 'yes' ? 'Liked it!' : 'Not for me'}
                    </Chip>
                  )}
                </View>

                <View style={styles.entryActions}>
                  <Button
                    mode="text"
                    onPress={() => {
                      setSelectedEntry(entry);
                      setDeleteDialogVisible(true);
                    }}
                    textColor={isDarkMode ? '#ff6b6b' : '#f44336'}
                  >
                    Delete
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>

      <Portal>
        <Dialog visible={deleteDialogVisible} onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Delete Entry</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to delete this journal entry? This action cannot be undone.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleDeleteEntry} textColor="#f44336">Delete</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: isDarkMode ? '#4CAF50' : '#4CAF50' }]}
        onPress={() => router.push('/mood')}
      />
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
  headerTitle: {
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  emptyTitle: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  emptyButton: {
    borderRadius: 12,
  },
  entryCard: {
    marginBottom: 16,
    borderRadius: 12,
  },
  entryContent: {
    padding: 16,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  moodSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 24,
    marginRight: 8,
  },
  moodLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  timestamp: {
    fontSize: 12,
  },
  entryText: {
    fontStyle: 'italic',
    marginBottom: 12,
    lineHeight: 20,
  },
  recipeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  ratingChip: {
    marginLeft: 8,
  },
  entryActions: {
    alignItems: 'flex-end',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
}); 