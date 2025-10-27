# Quick Start Guide - BeerMeter App 🍺

## Prerequisites

Before you begin, make sure you have:

- **Node.js** (v16 or later) - [Download here](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com)
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

## Installation Steps

### 1. Navigate to the project directory

```bash
cd BeerMeterApp
```

### 2. Install dependencies (if not already done)

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

This will open the Expo Developer Tools in your browser.

## Running the App

### On Your Phone (Recommended for first run)

#### iOS

1. Open the Camera app
2. Scan the QR code shown in the terminal or browser
3. Tap the notification to open in Expo Go

#### Android

1. Open the Expo Go app
2. Tap "Scan QR Code"
3. Scan the QR code shown in the terminal or browser

### On Emulator/Simulator

#### Android Emulator

```bash
npm run android
```

_Note: Requires Android Studio with an emulator set up_

#### iOS Simulator (macOS only)

```bash
npm run ios
```

_Note: Requires Xcode installed_

### In Web Browser

```bash
npm run web
```

## Project Structure

```
BeerMeterApp/
├── src/
│   ├── components/        # Reusable UI components
│   │   └── StatCard.tsx
│   ├── navigation/        # Navigation configuration
│   │   ├── MainNavigator.tsx
│   │   └── RootNavigator.tsx
│   ├── screens/          # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── FriendsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   └── utils/            # Helper functions
│       └── helpers.ts
├── App.tsx               # Main app component
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config
```

## Available Commands

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm start`       | Start the Expo dev server         |
| `npm run android` | Run on Android emulator/device    |
| `npm run ios`     | Run on iOS simulator (macOS only) |
| `npm run web`     | Run in web browser                |

## Next Steps

1. **Customize the theme**: Edit colors in `App.tsx`
2. **Add new screens**: Create files in `src/screens/`
3. **Build components**: Add reusable components to `src/components/`
4. **Implement backend**: Add API integration
5. **Add features**: Check `ROADMAP.md` for ideas

## Need Help?

- 📖 Read the full [README.md](./README.md)
- 🔧 Check [DEVELOPMENT.md](./DEVELOPMENT.md) for detailed docs
- 🗺️ See [ROADMAP.md](./ROADMAP.md) for planned features
- 🐛 Report issues on GitHub
- 💬 Ask questions in discussions

## Quick Reference

### Theme Colors

- Primary: `#ff9800` (Orange)
- Secondary: `#ffc107` (Amber)
- Background: `#f5f5f5` (Light Gray)

### Key Libraries

- **UI**: React Native Paper
- **Navigation**: React Navigation
- **Icons**: Expo Vector Icons (MaterialCommunityIcons)
- **Language**: TypeScript

---

**Happy Coding! 🍺**

If you encounter any issues, please check the troubleshooting section or create an issue on GitHub.
