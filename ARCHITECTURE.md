# Project Structure

This project follows a feature-based architecture where components are organized by their purpose and reusability.

## Directory Structure

```
src/
├── components/          # Reusable UI components (no business logic)
│   ├── CustomButton.tsx
│   ├── CustomCard.tsx
│   ├── CustomTextInput.tsx
│   ├── CustomSelect.tsx
│   ├── CustomFAB.tsx
│   ├── CustomModal.tsx
│   ├── Snackbar.tsx
│   ├── LoadingState.tsx
│   ├── ErrorState.tsx
│   ├── EmptyState.tsx
│   ├── StatCard.tsx
│   └── ResponsiveContainer.tsx
│
├── screens/             # Screen-level components with business logic
│   ├── HomeScreen/
│   │   ├── index.tsx           # Main screen component
│   │   └── CreateListModal.tsx # Feature-specific modal
│   │
│   ├── ProfileScreen/
│   │   ├── index.tsx           # Main screen component
│   │   └── EditProfileModal.tsx # Feature-specific modal
│   │
│   ├── HistoryScreen.tsx
│   ├── FriendsScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SetupProfileScreen.tsx
│   └── SessionDetailScreen.tsx
│
├── redux/              # State management
│   ├── store.ts
│   ├── authSlice.ts
│   ├── authSelectors.ts
│   ├── hooks.ts
│   └── api/
│       ├── itemsApi.ts
│       ├── listsApi.ts
│       └── userApi.ts
│
├── navigation/         # Navigation configuration
│   ├── MainNavigator.tsx
│   └── RootNavigator.tsx
│
├── services/          # External services
│   └── supabase.ts
│
├── types/             # TypeScript type definitions
│   ├── index.ts
│   └── env.d.ts
│
└── utils/             # Utility functions
    └── helpers.ts
```

## Component Organization Principles

### Reusable Components (`src/components/`)

- **Pure UI components** with no business logic
- Can be used across multiple features/screens
- Accept data and callbacks via props
- Examples: CustomButton, CustomTextInput, LoadingState

### Feature Components (`src/screens/[ScreenName]/`)

- Components specific to a single screen or feature
- May contain business logic, API calls, or complex state
- Examples: CreateListModal (only used in HomeScreen), EditProfileModal (only used in ProfileScreen)

## Benefits of This Structure

1. **Clear Separation of Concerns**: Reusable UI components are separated from feature-specific logic
2. **Better Maintainability**: Related files are colocated (screen + its modals/components)
3. **Easier Navigation**: Finding feature-specific code is straightforward
4. **Scalability**: Easy to add new features without cluttering shared components
5. **Team Collaboration**: Multiple developers can work on different features with minimal conflicts

## Import Patterns

### Reusable Components

```typescript
import { CustomButton, LoadingState } from "../../components";
```

### Feature Components

```typescript
import { CreateListModal } from "./CreateListModal";
import EditProfileModal from "./EditProfileModal";
```

### API & Redux

```typescript
import { useGetListsQuery } from "../../redux/api/listsApi";
import { getUserId } from "../../redux/authSelectors";
```

## Migration Notes

Components moved to feature folders:

- `CreateListModal`: `components/` → `screens/HomeScreen/`
- `EditProfileModal`: `components/` → `screens/ProfileScreen/`

Screens converted to folder structure:

- `HomeScreen.tsx` → `HomeScreen/index.tsx`
- `ProfileScreen.tsx` → `ProfileScreen/index.tsx`
