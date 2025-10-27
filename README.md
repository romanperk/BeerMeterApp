# BeerMeter App 🍺

BeerMeter is a React Native mobile application built with Expo that helps you track your spending at pubs, restaurants, clubs, and other venues. You can view your history and collaborate on lists with your friends.

## Features

- **Current Session Tracking**: Monitor your ongoing expenses in real-time
- **History**: View all your past sessions with detailed breakdowns
- **Friends & Collaboration**: Connect with friends and share sessions
- **Profile Management**: Manage your account settings and preferences
- **Beautiful UI**: Built with React Native Paper for a modern, material design look

## Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **React Navigation** - Navigation library
- **React Native Paper** - UI component library
- **React Native Safe Area Context** - Safe area handling

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:

```bash
git clone https://github.com/romanperk/BeerMeterApp.git
cd BeerMeterApp
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Run on your device:

- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app
- **Web**: Press `w`

## Project Structure

```
BeerMeterApp/
├── src/
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   └── MainNavigator.tsx
│   ├── screens/
│   │   ├── LoginScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── FriendsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── components/
│   └── types/
│       └── index.ts
├── App.tsx
├── package.json
└── tsconfig.json
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device (macOS only)
- `npm run web` - Run in web browser

## Screens

### Login Screen

- Email/password authentication
- Toggle between login and sign up

### Home Screen (Current Session)

- View active session
- Track items and quantities
- See total amount in real-time
- Share session with friends
- End session

### History Screen

- View all past sessions
- Search functionality
- Statistics (total spent, number of sessions)
- Detailed session information

### Friends Screen

- View your friends list
- Search friends
- Invite new friends
- See online/offline status
- Track sessions with friends

### Profile Screen

- User information
- Statistics
- Account settings
- Preferences (currency, language, theme)
- Privacy and help sections

## Future Enhancements

- [ ] Backend integration with authentication
- [ ] Real-time session sharing
- [ ] Split bill functionality
- [ ] Payment integration
- [ ] Push notifications
- [ ] Dark mode
- [ ] Multiple currency support
- [ ] Export history to PDF
- [ ] Venue database integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Roman Perk

## Acknowledgments

- React Native Paper for the beautiful UI components
- Expo team for the amazing development platform
- React Navigation for seamless navigation
