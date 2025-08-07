import 'expo-router/entry';
import { useEffect } from 'react';
import { initDatabase } from './lib/db';

export default function App() {
  useEffect(() => {
    // Initialize the database when the app starts
    initDatabase().catch(console.error);
  }, []);

  return null; // Expo Router will handle the rest
}
