# FoodMood 🍽️

A React Native mobile app that suggests delicious Nigerian recipes based on your current mood. Built with Expo, TypeScript, and React Native Paper.

## Features

### ✅ MVP Features Implemented

1. **Onboarding Flow**
   - Welcome screen with app purpose
   - Beautiful gradient design
   - "Get Started" CTA

2. **Mood Selection Screen**
   - Emoji-based mood picker (8 moods)
   - Optional text input for feelings
   - Smooth animations and transitions

3. **Recipe List Screen**
   - Displays 3-5 Nigerian recipes based on selected mood
   - Recipe cards with images, titles, and descriptions
   - Prep time and cook time indicators

4. **Recipe Detail Screen**
   - Full recipe information
   - Ingredients and instructions
   - Mood rating system (Yes/No)
   - Share functionality
   - Save to journal option

5. **Mood Journal Screen**
   - List of past mood entries
   - Recipe history with ratings
   - Delete functionality
   - Pull-to-refresh

6. **Dark Mode Support**
   - Toggle between light and dark themes
   - Theme-aware UI components

7. **Offline Capability**
   - Local SQLite database
   - No internet required after setup

## Tech Stack

- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **Navigation**: Expo Router
- **UI Library**: React Native Paper
- **Database**: expo-sqlite
- **Animations**: react-native-reanimated
- **Sharing**: Expo Share API
- **Gradients**: expo-linear-gradient

## Project Structure

```
FoodMood/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout with theme provider
│   ├── index.tsx          # Onboarding screen
│   ├── mood.tsx           # Mood selection screen
│   ├── recipes.tsx        # Recipe list screen
│   ├── recipe/[id].tsx    # Recipe detail screen
│   └── journal.tsx        # Mood journal screen
├── components/            # Reusable components
├── context/              # React Context
│   └── ThemeContext.tsx  # Theme management
├── data/                 # Static data
│   └── recipes.json      # Recipe database
├── lib/                  # Utilities
│   └── db.ts            # SQLite database operations
├── assets/              # Images, fonts, etc.
├── App.tsx              # Main app entry
└── package.json         # Dependencies
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FoodMood
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

4. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## Usage

1. **Onboarding**: Welcome screen introduces the app
2. **Mood Selection**: Pick your mood emoji and optionally describe your feelings
3. **Recipe Discovery**: Browse recipes tailored to your mood
4. **Recipe Details**: View full recipe with ingredients and instructions
5. **Journal**: Track your mood and recipe history
6. **Sharing**: Share recipes with friends

## Database Schema

### Journal Entries Table
```sql
CREATE TABLE journal_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mood TEXT NOT NULL,
  text TEXT,
  recipe_id INTEGER NOT NULL,
  recipe_title TEXT NOT NULL,
  rating TEXT,
  timestamp TEXT NOT NULL
);
```

## Design System

### Colors
- Primary: #4CAF50 (Green)
- Secondary: #2196F3 (Blue)
- Background: Gradient from green to blue
- Dark mode: Dark grays with green accents

### Typography
- Headings: Large, bold
- Body: Regular size with good line height
- Captions: Smaller, muted colors

### Components
- Cards: Rounded corners, shadows
- Buttons: Rounded, gradient backgrounds
- Chips: Small, colored indicators
- Icons: Material Design icons

## Future Enhancements

- [ ] User authentication
- [ ] Cloud sync
- [ ] Push notifications
- [ ] AI-generated recipes
- [ ] Recipe categories
- [ ] Cooking timer
- [ ] Shopping list
- [ ] Social features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue on GitHub or contact the development team. 