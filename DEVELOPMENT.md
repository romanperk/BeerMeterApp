# BeerMeter Development Guide

## Project Overview

BeerMeter is a TypeScript-based React Native application built with Expo. It uses React Native Paper for UI components and React Navigation for navigation.

## Architecture

### Folder Structure

```
src/
├── components/       # Reusable UI components
├── navigation/       # Navigation configuration
├── screens/         # Screen components
├── types/           # TypeScript type definitions
└── utils/           # Helper functions and utilities
```

### Navigation Structure

```
RootNavigator (Stack)
├── LoginScreen
└── MainNavigator (Bottom Tabs)
    ├── HomeScreen
    ├── HistoryScreen
    ├── FriendsScreen
    └── ProfileScreen
```

## Key Technologies

- **Expo SDK 54**: Development platform
- **TypeScript**: Type safety and better IDE support
- **React Navigation v6**: Navigation library
  - Native Stack Navigator for auth flow
  - Bottom Tabs Navigator for main app
- **React Native Paper**: Material Design components
- **React Native Safe Area Context**: Safe area handling

## Screens Overview

### LoginScreen.tsx

- Authentication interface
- Email/password inputs
- Toggle between login/signup modes
- Navigation to Main app

### HomeScreen.tsx

- Current session tracking
- Real-time item list with prices
- Total amount calculation
- Session management (share, end)
- FAB for adding items

### HistoryScreen.tsx

- Past sessions list
- Search functionality
- Statistics cards (total spent, sessions count)
- Detailed session information

### FriendsScreen.tsx

- Friends list with avatars
- Online/offline status indicators
- Invitation system
- Session collaboration features

### ProfileScreen.tsx

- User information display
- Statistics overview
- Settings and preferences
- Logout functionality

## Type Definitions

Located in `src/types/index.ts`:

- `DrinkItem`: Individual item in a session
- `Session`: Complete session data
- `User`: User profile information
- `Friend`: Extended user with friend-specific data

## Utility Functions

Located in `src/utils/helpers.ts`:

- `formatCurrency()`: Format numbers as currency
- `formatDate()`: Format dates for display
- `formatTime()`: Format times for display
- `getInitials()`: Extract initials from names
- `calculateTotal()`: Calculate totals from item arrays

## Styling Guidelines

- Use React Native Paper theme colors
- Primary color: `#ff9800` (Orange)
- Maintain consistent spacing (8px, 16px, 24px)
- Use elevation for cards (2, 4)
- Follow Material Design principles

## State Management

Currently using local state with React hooks:

- `useState` for component state
- Future: Consider Context API or Redux for global state

## Next Steps for Development

### Backend Integration

1. Set up authentication API
2. Implement session CRUD operations
3. Add real-time sync with friends
4. Store user data persistently

### Features to Implement

1. Add item modal/screen
2. Split bill functionality
3. Payment integration
4. Push notifications
5. Dark mode support
6. Multi-currency support
7. Export history to PDF
8. Venue/location picker with maps

### Testing

1. Set up Jest for unit tests
2. Add React Native Testing Library
3. Implement E2E tests with Detox
4. Add TypeScript type checking in CI/CD

### Performance

1. Optimize FlatList rendering
2. Implement image caching
3. Add loading states
4. Implement pagination for history

## Running the App

### Development

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS (macOS only)
npm run web        # Run in browser
```

### Building

```bash
eas build --platform android
eas build --platform ios
```

## Code Style

- Use functional components with hooks
- Prefer TypeScript interfaces over types
- Use arrow functions for consistency
- Add JSDoc comments for complex functions
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks

## Environment Variables

Create `.env` file for configuration:

## Debugging

- Use React Native Debugger
- Enable Fast Refresh for quick iterations
- Use TypeScript errors to catch issues early
- Test on both iOS and Android

## Contributing

1. Create feature branch from `main`
2. Follow existing code style
3. Add TypeScript types for new code
4. Test on both platforms
5. Submit PR with description

## Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Navigation Docs](https://reactnavigation.org)
- [React Native Paper](https://reactnativepaper.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
