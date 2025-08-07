import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('foodmood.db');

export interface JournalEntry {
  id?: number;
  mood: string;
  text?: string;
  recipeId: number;
  recipeTitle: string;
  rating?: 'yes' | 'no';
  timestamp: string;
}

export const initDatabase = () => {
  return new Promise<void>((resolve, reject) => {
    db.transaction(
      (tx) => {
        // Create journal entries table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS journal_entries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mood TEXT NOT NULL,
            text TEXT,
            recipe_id INTEGER NOT NULL,
            recipe_title TEXT NOT NULL,
            rating TEXT,
            timestamp TEXT NOT NULL
          );`
        );
      },
      (error) => {
        console.error('Error initializing database:', error);
        reject(error);
      },
      () => {
        console.log('Database initialized successfully');
        resolve();
      }
    );
  });
};

export const saveJournalEntry = (entry: Omit<JournalEntry, 'id'>) => {
  return new Promise<number>((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `INSERT INTO journal_entries (mood, text, recipe_id, recipe_title, rating, timestamp)
           VALUES (?, ?, ?, ?, ?, ?);`,
          [entry.mood, entry.text || null, entry.recipeId, entry.recipeTitle, entry.rating || null, entry.timestamp],
          (_, result) => {
            resolve(result.insertId || 0);
          },
          (_, error) => {
            reject(error);
            return false;
          }
        );
      },
      (error) => {
        console.error('Error saving journal entry:', error);
        reject(error);
      }
    );
  });
};

export const getJournalEntries = (): Promise<JournalEntry[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `SELECT * FROM journal_entries ORDER BY timestamp DESC;`,
          [],
          (_, result) => {
            const entries: JournalEntry[] = [];
            for (let i = 0; i < result.rows.length; i++) {
              entries.push(result.rows.item(i));
            }
            resolve(entries);
          },
          (_, error) => {
            reject(error);
            return false;
          }
        );
      },
      (error) => {
        console.error('Error getting journal entries:', error);
        reject(error);
      }
    );
  });
};

export const updateJournalEntryRating = (id: number, rating: 'yes' | 'no') => {
  return new Promise<void>((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `UPDATE journal_entries SET rating = ? WHERE id = ?;`,
          [rating, id],
          () => {
            resolve();
          },
          (_, error) => {
            reject(error);
            return false;
          }
        );
      },
      (error) => {
        console.error('Error updating journal entry rating:', error);
        reject(error);
      }
    );
  });
};

export const deleteJournalEntry = (id: number) => {
  return new Promise<void>((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `DELETE FROM journal_entries WHERE id = ?;`,
          [id],
          () => {
            resolve();
          },
          (_, error) => {
            reject(error);
            return false;
          }
        );
      },
      (error) => {
        console.error('Error deleting journal entry:', error);
        reject(error);
      }
    );
  });
}; 