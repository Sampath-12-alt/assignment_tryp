# Tryp

Tryp is a modern travel discovery experience built with Expo and React Native. The app showcases curated travel packages with a polished UI, category filtering, and animated detail transitions.

## Features

- Browse travel packages in a visually rich home screen
- Search and category-based filtering
- Tap into detailed package information with smooth navigation transitions
- Responsive layout that works well on mobile and web
- Modern styling with custom spacing, colors, and typography

## Tech Stack

- Expo SDK 52
- React Native
- TypeScript
- React Navigation
- Expo Font, Splash Screen, Linear Gradient, Haptics
- Reanimated and Gesture Handler

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the development server

   ```bash
   npx expo start
   ```

3. Open the app in your preferred environment:
   - iOS simulator
   - Android emulator
   - Expo Go
   - Web browser

### Web Preview

```bash
npx expo start --web
```

### Build for Web

```bash
npm run build:web
```

## Project Structure

```text
src/
  components/
  data/
  navigation/
  screens/
  theme/
  types/
  utils/
```

## Development Notes

- The app entry point is `App.tsx`
- Navigation is handled in `src/navigation/RootNavigator.tsx`
- Travel package content is defined in `src/data/packages.ts`

## License

This project is for demonstration and development purposes.


